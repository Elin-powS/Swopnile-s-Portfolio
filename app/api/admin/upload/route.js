import { NextResponse } from "next/server";
import { handleUpload } from "@vercel/blob/client";
import { promises as fs } from "fs";
import path from "path";
import { isAdminRequest } from "@/lib/auth";
import { ALLOWED_TYPES, MAX_UPLOAD_BYTES, uploadMode } from "@/lib/uploads";

export const dynamic = "force-dynamic";

// Blob mode: the browser uploads straight to Vercel Blob (no 4.5 MB function
// body limit); this route only issues the short-lived upload token.
// Local mode (dev only): multipart POST, file saved under public/uploads/.
export async function POST(request) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
  const mode = uploadMode();

  if (mode === "blob") {
    try {
      const body = await request.json();
      const result = await handleUpload({
        body,
        request,
        onBeforeGenerateToken: async () => ({
          allowedContentTypes: ALLOWED_TYPES,
          maximumSizeInBytes: MAX_UPLOAD_BYTES,
          addRandomSuffix: true,
        }),
      });
      return NextResponse.json(result);
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
  }

  if (mode === "local") {
    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No file" }, { status: 400 });
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: `File type ${file.type} not allowed` }, { status: 400 });
    }
    const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
    const name = `${Date.now()}-${safe}`;
    const dir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
    return NextResponse.json({ url: `/uploads/${name}` });
  }

  return NextResponse.json(
    { error: "Uploads are not set up: connect a Vercel Blob store (BLOB_READ_WRITE_TOKEN)." },
    { status: 503 },
  );
}
