// Helpers for moving the site content (and the files it points to) out of the
// code and into the database + Vercel Blob. Used by /api/admin/migrate.

// Paths of files served from public/ that the content refers to, e.g.
// "/content/KUET.png", "/Magpie/Magpie_Demo.mp4", "/CV_Aciful_Islam_Khan.pdf"
// (older entries also use the relative forms "./Dummy_Video.mp4" and
// "Trigger_Dev/Dash_Board.png"). Full URLs ("https://...", "//cdn...") never match.
const LOCAL_FILE =
  /^(?![a-z][a-z0-9+.-]*:)(?!\/\/)(?!\.?\/?(?:_next\/|api\/|admin))(?:\.?\/)?[^?#\s:]+\.(png|jpe?g|gif|webp|svg|pdf|mp4|webm)$/i;

export function isLocalFilePath(value) {
  return typeof value === "string" && LOCAL_FILE.test(value);
}

export function collectLocalFiles(value, found = new Set()) {
  if (isLocalFilePath(value)) found.add(value);
  else if (Array.isArray(value)) value.forEach((v) => collectLocalFiles(v, found));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => collectLocalFiles(v, found));
  return found;
}

export function rewritePaths(value, map) {
  if (typeof value === "string") return map[value] ?? value;
  if (Array.isArray(value)) return value.map((v) => rewritePaths(v, map));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rewritePaths(v, map)]));
  }
  return value;
}

export function isBlobUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname.endsWith(".public.blob.vercel-storage.com");
  } catch {
    return false;
  }
}

const TYPES = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  pdf: "application/pdf",
  mp4: "video/mp4",
  webm: "video/webm",
};

export function contentTypeFor(filePath) {
  return TYPES[filePath.split(".").pop().toLowerCase()] || "application/octet-stream";
}

// "./Dummy_Video.mp4" -> "/Dummy_Video.mp4", "Trigger_Dev/a.png" -> "/Trigger_Dev/a.png"
export function sitePath(p) {
  if (p.startsWith("./")) return p.slice(1);
  return p.startsWith("/") ? p : `/${p}`;
}
