import { readFileSync } from "fs";
import path from "path";
import { SECTIONS } from "./schema";

// The site content lives in the database (and its files in Vercel Blob); none
// of it is in the code. These defaults are only used for sections that have
// never been saved, or when no database is configured:
//  - data/content.seed.json, when present: a local copy of the content
//    (git-ignored, so local development can show real content offline);
//  - otherwise empty sections, which the admin can fill in from /admin.
const SEED_FILE = path.join(process.cwd(), "data", "content.seed.json");

function emptyContent() {
  return Object.fromEntries(SECTIONS.map((s) => [s.key, s.kind === "list" ? [] : {}]));
}

export function getDefaultContent() {
  const empty = emptyContent();
  try {
    const seed = JSON.parse(readFileSync(SEED_FILE, "utf8"));
    for (const key of Object.keys(empty)) {
      if (seed[key] !== undefined) empty[key] = seed[key];
    }
  } catch {}
  return empty;
}
