import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminRequest } from "@/lib/auth";
import { getContent, saveSection, resetSection, storageMode } from "@/lib/content/store";
import { getSection, isValidSectionValue } from "@/lib/content/schema";
import { uploadMode } from "@/lib/uploads";

export const dynamic = "force-dynamic";

const MAX_BYTES = 1_000_000; // one section's JSON

async function guard(request) {
  // Middleware already checks; this is defence in depth.
  return (await isAdminRequest(request))
    ? null
    : NextResponse.json({ error: "Not signed in" }, { status: 401 });
}

// GET -> all content plus which storage backends are active.
export async function GET(request) {
  const denied = await guard(request);
  if (denied) return denied;
  return NextResponse.json({
    content: await getContent(),
    storage: storageMode(),
    uploads: uploadMode(),
  });
}

// PUT { key, value } -> save one section and refresh the public page.
export async function PUT(request) {
  const denied = await guard(request);
  if (denied) return denied;

  const raw = await request.text();
  if (raw.length > MAX_BYTES) {
    return NextResponse.json({ error: "Section too large" }, { status: 413 });
  }
  let key, value;
  try {
    ({ key, value } = JSON.parse(raw));
  } catch {
    return NextResponse.json({ error: "Bad JSON" }, { status: 400 });
  }
  const section = getSection(key);
  if (!section) return NextResponse.json({ error: "Unknown section" }, { status: 400 });
  if (!isValidSectionValue(section, value)) {
    return NextResponse.json({ error: "Invalid data for this section" }, { status: 400 });
  }
  try {
    await saveSection(key, value);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 503 });
  }
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}

// DELETE ?key= -> drop the saved copy so the section falls back to assets.js.
export async function DELETE(request) {
  const denied = await guard(request);
  if (denied) return denied;
  const key = request.nextUrl.searchParams.get("key");
  if (!getSection(key)) return NextResponse.json({ error: "Unknown section" }, { status: 400 });
  await resetSection(key);
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
