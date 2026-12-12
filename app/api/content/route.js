import { NextResponse } from "next/server";
import { getContent } from "@/lib/content/store";

// Public, read-only copy of the site content: exactly what the home page shows.
// Local development without a database reads from here (see store.js), so a
// fresh checkout shows the real content without any secrets.
export const revalidate = 300;

export async function GET() {
  return NextResponse.json(await getContent());
}

