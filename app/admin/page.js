"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { SECTIONS } from "@/lib/content/schema";
import { Fields, ListEditor, UploadModeContext, clean } from "@/Components/admin/FieldEditor";
import PasswordPanel from "@/Components/admin/PasswordPanel";
import DatabasePanel from "@/Components/admin/DatabasePanel";

const PASSWORD_TAB = "__password";
const DATABASE_TAB = "__database";

const STORAGE_NOTE = {
  database: null,
  "local-file": "No database connected: saving to data/content.local.json on this computer (development only).",
  "read-only": "No database connected: changes cannot be saved. Add DATABASE_URL in Vercel.",
};
const UPLOAD_NOTE = {
  blob: null,
  local: "No Blob store connected: uploads go to public/uploads on this computer (development only).",
  none: "Uploads are off: connect a Vercel Blob store (BLOB_READ_WRITE_TOKEN).",
};

export default function AdminDashboard() {
  const [content, setContent] = useState(null);
  const [saved, setSaved] = useState(null); // last saved copy, to detect unsaved edits
  const [modes, setModes] = useState({ storage: "read-only", uploads: "none" });
  const [active, setActive] = useState(SECTIONS[0].key);
  const [status, setStatus] = useState({ kind: "", text: "" });
  const [busy, setBusy] = useState(false);
  const [editorKey, setEditorKey] = useState(0);

  async function load() {
    const res = await fetch("/api/admin/content", { cache: "no-store" });
    if (res.status === 401) return (window.location.href = "/admin/login");
    const json = await res.json();
    setContent(json.content);
    setSaved(json.content);
    setModes({ storage: json.storage, uploads: json.uploads });
    setEditorKey((k) => k + 1);
  }

  useEffect(() => {
    load().catch((err) => setStatus({ kind: "error", text: err.message }));
  }, []);

  const dirtyKeys = content
    ? SECTIONS.filter((s) => JSON.stringify(content[s.key]) !== JSON.stringify(saved[s.key])).map((s) => s.key)
    : [];

  useEffect(() => {
    const warn = (e) => {
      if (dirtyKeys.length) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirtyKeys.length]);

  if (!content) {
    return <main className="p-10 text-gray-600">{status.text || "Loading…"}</main>;
  }

  const isDatabaseTab = active === DATABASE_TAB;
  const isPasswordTab = active === PASSWORD_TAB || isDatabaseTab;
  const section = SECTIONS.find((s) => s.key === active) || {
    key: active,
    label: isDatabaseTab ? "Database" : "Password",
    kind: "object",
    fields: [],
  };
  const value = content[active] ?? (section.kind === "list" ? [] : {});
  const setValue = (v) => setContent({ ...content, [active]: v });
  const isDirty = dirtyKeys.includes(active);

  async function save() {
    setBusy(true);
    setStatus({ kind: "", text: "" });
    try {
      const cleaned = clean(value) ?? (section.kind === "list" ? [] : {});
      if (section.kind === "list") {
        const req = section.fields.find((f) => f.required);
        const bad = req && cleaned.findIndex((item) => !item[req.name]);
        if (req && bad !== -1) throw new Error(`Item #${bad + 1} needs a ${req.label.toLowerCase()}.`);
      }
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: active, value: cleaned }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Save failed");
      setContent({ ...content, [active]: cleaned });
      setSaved({ ...saved, [active]: cleaned });
      setStatus({ kind: "ok", text: `${section.label} saved. The live site updates within a few seconds.` });
    } catch (err) {
      setStatus({ kind: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  async function resetToDefault() {
    if (!confirm(`Reset “${section.label}” to the version in assets.js? Your saved edits for this section will be lost.`)) return;
    setBusy(true);
    const res = await fetch(`/api/admin/content?key=${active}`, { method: "DELETE" });
    setBusy(false);
    if (!res.ok) return setStatus({ kind: "error", text: "Reset failed" });
    await load();
    setStatus({ kind: "ok", text: `${section.label} reset to default.` });
  }

  async function signOut() {
    await fetch("/api/admin/login", { method: "DELETE" });
    window.location.href = "/admin/login";
  }

  const notes = [STORAGE_NOTE[modes.storage], UPLOAD_NOTE[modes.uploads]].filter(Boolean);

  return (
    <UploadModeContext.Provider value={modes.uploads}>
      <div className="flex min-h-screen flex-col md:flex-row">
        <aside className="border-b border-gray-200 bg-white md:sticky md:top-0 md:h-screen md:w-60 md:border-b-0 md:border-r">
          <div className="flex items-center gap-3 px-5 py-4">
            <Image src={assets.logo} alt="Portfolio logo" className="w-24 h-auto" priority />
            <span className="text-sm font-semibold text-gray-500">Admin</span>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible">
            {SECTIONS.map((s) => (
              <button
                key={s.key}
                onClick={() => {
                  setActive(s.key);
                  setStatus({ kind: "", text: "" });
                }}
                className={`flex shrink-0 items-center justify-between rounded-lg px-3 py-2 text-left text-sm cursor-pointer ${
                  s.key === active ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {s.label}
                {dirtyKeys.includes(s.key) && <span className="ml-2 h-2 w-2 rounded-full bg-amber-500" aria-label="unsaved changes" />}
              </button>
            ))}
            <button
              onClick={() => {
                setActive(PASSWORD_TAB);
                setStatus({ kind: "", text: "" });
              }}
              className={`mt-0 shrink-0 rounded-lg px-3 py-2 text-left text-sm cursor-pointer md:mt-3 md:border-t md:border-gray-200 ${
                active === PASSWORD_TAB ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              🔒 Password
            </button>
            <button
              onClick={() => {
                setActive(DATABASE_TAB);
                setStatus({ kind: "", text: "" });
              }}
              className={`shrink-0 rounded-lg px-3 py-2 text-left text-sm cursor-pointer ${
                isDatabaseTab ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              🗄️ Database
            </button>
          </nav>
          <div className="hidden gap-2 px-5 py-4 md:flex md:flex-col">
            <a href="/" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-700 underline">
              View site ↗
            </a>
            <button onClick={signOut} className="text-left text-sm text-gray-600 underline cursor-pointer">
              Sign out
            </button>
          </div>
        </aside>

        <main className="flex-1 p-4 md:p-8">
          {notes.map((n) => (
            <p key={n} className="mb-3 rounded-lg bg-amber-50 px-4 py-2 text-sm text-amber-900">
              {n}
            </p>
          ))}

          <div className="sticky top-0 z-10 -mx-4 mb-6 flex flex-wrap items-center gap-3 bg-gray-100/95 px-4 py-3 backdrop-blur md:-mx-8 md:px-8">
            <h1 className="mr-auto text-2xl font-semibold">{section.label}</h1>
            {!isPasswordTab && status.text && (
              <span role="status" className={`text-sm ${status.kind === "error" ? "text-red-600" : "text-green-700"}`}>
                {status.text}
              </span>
            )}
            {!isPasswordTab && (
            <>
            <button onClick={resetToDefault} disabled={busy} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm hover:bg-gray-50 disabled:opacity-50 cursor-pointer">
              Reset to default
            </button>
            <button
              onClick={save}
              disabled={busy || !isDirty || modes.storage === "read-only"}
              className="rounded-lg bg-green-700 px-5 py-2 text-sm font-medium text-white hover:bg-green-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              {busy ? "Saving…" : isDirty ? "Save changes" : "Saved"}
            </button>
            </>
            )}
          </div>

          <div key={`${active}-${editorKey}`} className="max-w-3xl space-y-5">
            {isDatabaseTab ? (
              <DatabasePanel onDone={load} />
            ) : isPasswordTab ? (
              <PasswordPanel />
            ) : section.kind === "list" ? (
              <ListEditor fields={section.fields} itemTitle={section.itemTitle} value={value} onChange={setValue} />
            ) : (
              <div className="space-y-5 rounded-xl bg-white p-5">
                <Fields fields={section.fields} value={value} onChange={setValue} />
              </div>
            )}
          </div>
        </main>
      </div>
    </UploadModeContext.Provider>
  );
}
