import { neon } from "@neondatabase/serverless";
import { promises as fs } from "fs";
import path from "path";
import { getDefaultContent } from "./defaults";
import { SECTION_KEYS } from "./schema";

// Storage backends, in order of preference:
//  1. Neon Postgres when DATABASE_URL (or POSTGRES_URL) is set: table site_content.
//  2. Local JSON file (data/content.local.json) in development only, so the
//     admin can be tried without any cloud setup. Sections not saved there
//     come from the live site's public /api/content (CONTENT_SOURCE_URL), so
//     local development shows the real content without database secrets.
//  3. Read-only defaults (see defaults.js): empty sections, or the local seed
//     file data/content.seed.json when it exists (never committed).

const DB_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const IS_DEV = process.env.NODE_ENV !== "production";
const LOCAL_FILE = path.join(process.cwd(), "data", "content.local.json");

export function storageMode() {
  if (DB_URL) return "database";
  if (IS_DEV) return "local-file";
  return "read-only";
}

const CONTENT_SOURCE_URL = (
  process.env.CONTENT_SOURCE_URL || "https://swopnile-s-portfolio.vercel.app"
).replace(/\/$/, "");

// Development only: the published content, fetched from the live site and
// cached for a minute. Returns null when it cannot be reached.
let liveCache = { at: 0, data: null };
async function liveContent() {
  if (Date.now() - liveCache.at < 60_000) return liveCache.data;
  let data = null;
  try {
    const res = await fetch(`${CONTENT_SOURCE_URL}/api/content`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) data = await res.json();
  } catch (err) {
    console.warn("[content] live content unavailable:", err.message);
  }
  liveCache = { at: Date.now(), data };
  return data;
}

let sqlClient;
function sql() {
  if (!sqlClient) sqlClient = neon(DB_URL);
  return sqlClient;
}

let tableReady = false;
async function ensureTable() {
  if (tableReady) return;
  await sql()`
    create table if not exists site_content (
      key text primary key,
      data jsonb not null,
      updated_at timestamptz not null default now()
    )`;
  tableReady = true;
}

async function readStored() {
  const mode = storageMode();
  if (mode === "database") {
    await ensureTable();
    const rows = await sql()`select key, data from site_content`;
    return Object.fromEntries(rows.map((r) => [r.key, r.data]));
  }
  if (mode === "local-file") {
    try {
      return JSON.parse(await fs.readFile(LOCAL_FILE, "utf8"));
    } catch {
      return {};
    }
  }
  return {};
}

// Keys of the sections that have a saved copy in the database.
export async function storedSectionKeys() {
  if (storageMode() !== "database") return [];
  await ensureTable();
  const rows = await sql()`select key from site_content`;
  return rows.map((r) => r.key);
}

// Full site content: saved sections override the defaults. With a database
// configured, a failed read throws, so the page keeps its last good version
// instead of being rebuilt with empty sections. Without one it never throws.
export async function getContent() {
  const defaults = getDefaultContent();
  if (storageMode() === "local-file") {
    const live = await liveContent();
    if (live) {
      for (const key of SECTION_KEYS) {
        if (live[key] !== undefined) defaults[key] = live[key];
      }
    }
  }
  try {
    const stored = await readStored();
    const merged = { ...defaults };
    for (const key of SECTION_KEYS) {
      if (stored[key] !== undefined) merged[key] = stored[key];
    }
    return merged;
  } catch (err) {
    if (storageMode() === "database") throw err;
    console.error("[content] falling back to defaults:", err.message);
    return defaults;
  }
}

export async function saveSection(key, value) {
  const mode = storageMode();
  if (mode === "database") {
    await ensureTable();
    await sql()`
      insert into site_content (key, data, updated_at)
      values (${key}, ${JSON.stringify(value)}::jsonb, now())
      on conflict (key) do update set data = excluded.data, updated_at = now()`;
    return;
  }
  if (mode === "local-file") {
    let stored = {};
    try {
      stored = JSON.parse(await fs.readFile(LOCAL_FILE, "utf8"));
    } catch {}
    stored[key] = value;
    await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
    await fs.writeFile(LOCAL_FILE, JSON.stringify(stored, null, 2));
    return;
  }
  throw new Error(
    "No database configured. Set DATABASE_URL in your Vercel project to enable saving.",
  );
}

// ── Admin settings (e.g. the password hash). Kept apart from site_content so
// they are never sent to the public page. Local dev file: data/admin.local.json.
const SETTINGS_FILE = path.join(process.cwd(), "data", "admin.local.json");

let settingsReady = false;
async function ensureSettingsTable() {
  if (settingsReady) return;
  await sql()`
    create table if not exists admin_settings (
      key text primary key,
      value text not null,
      updated_at timestamptz not null default now()
    )`;
  settingsReady = true;
}

async function readSettingsFile() {
  try {
    return JSON.parse(await fs.readFile(SETTINGS_FILE, "utf8"));
  } catch {
    return {};
  }
}

export async function getSetting(key) {
  const mode = storageMode();
  if (mode === "database") {
    await ensureSettingsTable();
    const rows = await sql()`select value from admin_settings where key = ${key}`;
    return rows[0]?.value ?? null;
  }
  if (mode === "local-file") return (await readSettingsFile())[key] ?? null;
  return null;
}

export async function setSetting(key, value) {
  const mode = storageMode();
  if (mode === "database") {
    await ensureSettingsTable();
    await sql()`
      insert into admin_settings (key, value, updated_at) values (${key}, ${value}, now())
      on conflict (key) do update set value = excluded.value, updated_at = now()`;
    return;
  }
  if (mode === "local-file") {
    const s = await readSettingsFile();
    s[key] = value;
    await fs.mkdir(path.dirname(SETTINGS_FILE), { recursive: true });
    await fs.writeFile(SETTINGS_FILE, JSON.stringify(s, null, 2));
    return;
  }
  throw new Error("No database configured, so the password can only be changed via ADMIN_PASSWORD_HASH in Vercel.");
}

export async function deleteSetting(key) {
  const mode = storageMode();
  if (mode === "database") {
    await ensureSettingsTable();
    await sql()`delete from admin_settings where key = ${key}`;
  } else if (mode === "local-file") {
    const s = await readSettingsFile();
    delete s[key];
    await fs.writeFile(SETTINGS_FILE, JSON.stringify(s, null, 2)).catch(() => {});
  }
}

