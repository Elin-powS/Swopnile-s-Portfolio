"use client";
import { useEffect, useState } from "react";

const BATCH = 6;

// One-click move of all site content into the database and all files it uses
// (images, PDFs, videos in public/) into Vercel Blob. Safe to run again.
export default function DatabasePanel({ onDone }) {
  const [info, setInfo] = useState(null);
  const [status, setStatus] = useState({ kind: "", text: "" });
  const [progress, setProgress] = useState(null);
  const [busy, setBusy] = useState(false);

  async function refresh() {
    const res = await fetch("/api/admin/migrate", { cache: "no-store" });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || "Could not read the database status");
    setInfo(json);
  }

  useEffect(() => {
    refresh().catch((err) => setStatus({ kind: "error", text: err.message }));
  }, []);

  async function post(body) {
    const res = await fetch("/api/admin/migrate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || `Request failed (${res.status})`);
    return json;
  }

  async function migrate() {
    setBusy(true);
    setStatus({ kind: "", text: "" });
    try {
      const files = info.files;
      const map = {};
      const failed = [];
      for (let i = 0; i < files.length; i += BATCH) {
        setProgress({ done: i, total: files.length });
        const out = await post({ action: "upload", paths: files.slice(i, i + BATCH) });
        Object.assign(map, out.map);
        failed.push(...out.failed);
      }
      setProgress({ done: files.length, total: files.length });
      const saved = await post({ action: "save", map });
      await refresh();
      onDone?.();
      setStatus({
        kind: failed.length ? "error" : "ok",
        text: failed.length
          ? `Saved ${saved.sections} sections; ${saved.replaced} files moved to Blob, ${failed.length} failed: ${failed.map((f) => f.path).join(", ")}. Run it again to retry.`
          : `Done: all ${saved.sections} sections are in the database and ${saved.replaced} files are in Vercel Blob. The site now loads from the database.`,
      });
    } catch (err) {
      setStatus({ kind: "error", text: err.message });
    } finally {
      setBusy(false);
      setProgress(null);
    }
  }

  if (!info) return <p className="text-sm text-gray-600">{status.text || "Checking the database…"}</p>;

  const allStored = info.storedSections.length === info.sections && info.files.length === 0;

  return (
    <div className="space-y-5 rounded-xl bg-white p-5 text-sm text-gray-700">
      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-gray-50 p-3">
          <dt className="text-gray-500">Sections in the database</dt>
          <dd className="text-xl font-semibold">
            {info.storedSections.length} / {info.sections}
          </dd>
        </div>
        <div className="rounded-lg bg-gray-50 p-3">
          <dt className="text-gray-500">Files still served from the code</dt>
          <dd className="text-xl font-semibold">{info.files.length}</dd>
        </div>
      </dl>

      {allStored ? (
        <p className="rounded-lg bg-green-50 px-4 py-2 text-green-800">
          Everything is loaded from the database, and every file is in Vercel Blob.
        </p>
      ) : (
        <p>
          Copies every section into the database and uploads every photo, logo, PDF and video the site
          uses to Vercel Blob, then the site loads all of it from there. Running it again is safe: it
          overwrites the same files and rows.
        </p>
      )}

      {info.problem && <p className="rounded-lg bg-amber-50 px-4 py-2 text-amber-900">{info.problem}</p>}

      <button
        onClick={migrate}
        disabled={busy || !info.ready}
        className="rounded-lg bg-gray-900 px-5 py-2 font-medium text-white hover:bg-gray-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
      >
        {busy
          ? progress && progress.done < progress.total
            ? `Uploading files… ${progress.done} / ${progress.total}`
            : "Saving sections…"
          : allStored
            ? "Run again"
            : "Move everything to the database"}
      </button>

      {status.text && (
        <p role="status" className={status.kind === "error" ? "text-red-600" : "text-green-700"}>
          {status.text}
        </p>
      )}
    </div>
  );
}
