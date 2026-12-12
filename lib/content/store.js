import { neon } from "@neondatabase/serverless";
import { promises as fs } from "fs";
import path from "path";
import { getDefaultContent } from "./defaults";
import { SECTION_KEYS } from "./schema";

// Storage backends, in order of preference:
//  1. Neon Postgres when DATABASE_URL (or POSTGRES_URL) is set: table site_content.
//  2. Local JSON file (data/content.local.json) in development only, so the
//     admin can be tried without any cloud setup.
//  3. Read-only defaults from assets/assets.js.

const DB_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const IS_DEV = process.env.NODE_ENV !== "production";
const LOCAL_FILE = path.join(process.cwd(), "data", "content.local.json");

export function storageMode() {
  if (DB_URL) return "database";
  if (IS_DEV) return "local-file";
  return "read-only";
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

// Full site content: saved sections override the defaults. Never throws: if
// the database is unreachable the site renders the defaults instead of failing.
export async function getContent() {
  const defaults = getDefaultContent();
  try {
    const stored = await readStored();
    const merged = { ...defaults };
    for (const key of SECTION_KEYS) {
      if (stored[key] !== undefined) merged[key] = stored[key];
    }
    return merged;
  } catch (err) {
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

export async function resetSection(key) {
  const mode = storageMode();
  if (mode === "database") {
    await ensureTable();
    await sql()`delete from site_content where key = ${key}`;
  } else if (mode === "local-file") {
    try {
      const stored = JSON.parse(await fs.readFile(LOCAL_FILE, "utf8"));
      delete stored[key];
      await fs.writeFile(LOCAL_FILE, JSON.stringify(stored, null, 2));
    } catch {}
  }
}
