// Upload backends: Vercel Blob when BLOB_READ_WRITE_TOKEN is set; otherwise,
// in development only, files are written to public/uploads/.
export const ALLOWED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "video/mp4",
  "video/webm",
  "application/pdf",
];
export const MAX_UPLOAD_BYTES = 200 * 1024 * 1024; // 200 MB

export function uploadMode() {
  if (process.env.BLOB_READ_WRITE_TOKEN) return "blob";
  if (process.env.NODE_ENV !== "production") return "local";
  return "none";
}
