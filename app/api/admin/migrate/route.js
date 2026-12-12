import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { put } from "@vercel/blob";
import { isAdminRequest } from "@/lib/auth";
import { getContent, saveSection, storageMode, storedSectionKeys } from "@/lib/content/store";
import { SECTION_KEYS, getSection, isValidSectionValue } from "@/lib/content/schema";
import { collectLocalFiles, rewritePaths, isBlobUrl, contentTypeFor, sitePath } from "@/lib/content/migrate";
import { uploadMode } from "@/lib/uploads";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_PER_BATCH = 8;

async function guard(request) {
  return (await isAdminRequest(request))
    ? null
    : NextResponse.json({ error: "Not signed in" }, { status: 401 });
}

function notReady() {
  if (storageMode() !== "database") return "Connect a database (DATABASE_URL) first.";
  if (uploadMode() !== "blob") return "Connect a Vercel Blob store (BLOB_READ_WRITE_TOKEN) first.";
  return null;
}

// GET -> what is still served from the code: local files and unsaved sections.
export async function GET(request) {
  const denied = await guard(request);
  if (denied) return denied;
  const content = await getContent();
  const stored = storageMode() === "database" ? await storedSectionKeys() : [];
  return NextResponse.json({
    ready: !notReady(),
    problem: notReady(),
    files: [...collectLocalFiles(content)],
    sections: SECTION_KEYS.length,
    storedSections: stored.filter((k) => SECTION_KEYS.includes(k)),
  });
}

// POST { action: "upload", paths } -> copy those public/ files to Vercel Blob.
// POST { action: "save", map }     -> save every section to the database with
//                                     the local paths replaced by Blob URLs.
export async function POST(request) {
  const denied = await guard(request);
  if (denied) return denied;
  const problem = notReady();
  if (problem) return NextResponse.json({ error: problem }, { status: 503 });

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad JSON" }, { status: 400 });
  }
  const content = await getContent();
  const known = collectLocalFiles(content);

  if (body.action === "upload") {
    const paths = Array.isArray(body.paths) ? body.paths.slice(0, MAX_PER_BATCH) : [];
    const map = {};
    const failed = [];
    for (const p of paths) {
      if (!known.has(p)) {
        failed.push({ path: p, error: "Not a file used by the site" });
        continue;
      }
      try {
        const res = await fetch(new URL(encodeURI(sitePath(p)), request.nextUrl.origin), { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await put(`site${sitePath(p)}`, await res.arrayBuffer(), {
          access: "public",
          addRandomSuffix: false,
          allowOverwrite: true,
          contentType: contentTypeFor(p),
        });
        map[p] = blob.url;
      } catch (err) {
        failed.push({ path: p, error: err.message });
      }
    }
    return NextResponse.json({ map, failed });
  }

  if (body.action === "save") {
    const map = {};
    for (const [from, to] of Object.entries(body.map || {})) {
      if (known.has(from) && isBlobUrl(to)) map[from] = to;
    }
    const next = rewritePaths(content, map);
    for (const key of SECTION_KEYS) {
      if (!isValidSectionValue(getSection(key), next[key])) {
        return NextResponse.json({ error: `Section ${key} is not valid` }, { status: 400 });
      }
    }
    for (const key of SECTION_KEYS) await saveSection(key, next[key]);
    revalidatePath("/");
    revalidatePath("/api/content");
    return NextResponse.json({
      ok: true,
      sections: SECTION_KEYS.length,
      replaced: Object.keys(map).length,
      stillLocal: [...collectLocalFiles(next)],
    });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
