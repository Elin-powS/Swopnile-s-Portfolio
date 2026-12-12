"use client";
import { createContext, useContext, useState } from "react";

// Upload mode ("blob" | "local" | "none") from the content API.
export const UploadModeContext = createContext("none");

const input =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm leading-6 text-gray-900 focus:border-gray-900 focus:outline-none";
const smallBtn =
  "rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer";

export async function uploadFile(file, mode) {
  if (mode === "blob") {
    const { upload } = await import("@vercel/blob/client");
    const blob = await upload(`portfolio/${file.name}`, file, {
      access: "public",
      handleUploadUrl: "/api/admin/upload",
      multipart: file.size > 20 * 1024 * 1024,
    });
    return blob.url;
  }
  if (mode === "local") {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Upload failed");
    return json.url;
  }
  throw new Error("Uploads are not set up (connect a Vercel Blob store).");
}

function UploadButton({ accept, multiple, onUploaded, label = "Upload" }) {
  const mode = useContext(UploadModeContext);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <span className="inline-flex items-center gap-2">
      <label className={`${smallBtn} ${busy ? "opacity-60" : ""}`}>
        {busy ? "Uploading…" : label}
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          disabled={busy}
          onChange={async (e) => {
            const files = Array.from(e.target.files || []);
            e.target.value = "";
            if (!files.length) return;
            setBusy(true);
            setError("");
            try {
              const urls = [];
              for (const f of files) urls.push(await uploadFile(f, mode));
              onUploaded(urls);
            } catch (err) {
              setError(err.message);
            } finally {
              setBusy(false);
            }
          }}
        />
      </label>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </span>
  );
}

function Preview({ type, url }) {
  if (!url) return null;
  if (type === "image")
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" className="h-16 w-16 rounded-md border object-contain bg-gray-50" />;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-700 underline">
      Open {type === "video" ? "video" : "file"}
    </a>
  );
}

function MediaField({ field, value, onChange }) {
  const accept =
    field.accept || (field.type === "image" ? "image/*" : field.type === "video" ? "video/mp4,video/webm" : undefined);
  return (
    <div className="flex items-start gap-3">
      <Preview type={field.type} url={value} />
      <div className="flex-1 space-y-2">
        <input
          className={input}
          value={value || ""}
          placeholder="URL, or upload a file"
          onChange={(e) => onChange(e.target.value)}
        />
        <div className="flex gap-2">
          <UploadButton accept={accept} onUploaded={([url]) => onChange(url)} />
          {value && (
            <button type="button" className={smallBtn} onClick={() => onChange("")}>
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function move(arr, from, to) {
  const copy = [...arr];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

function ImagesField({ value = [], onChange }) {
  const [url, setUrl] = useState("");
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-3">
        {value.map((src, i) => (
          <div key={`${src}-${i}`} className="w-24 space-y-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-24 w-24 rounded-md border bg-gray-50 object-contain" />
            <div className="flex justify-between">
              <button type="button" className={smallBtn} disabled={i === 0} onClick={() => onChange(move(value, i, i - 1))} aria-label="Move left">←</button>
              <button type="button" className={smallBtn} onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label="Remove image">✕</button>
              <button type="button" className={smallBtn} disabled={i === value.length - 1} onClick={() => onChange(move(value, i, i + 1))} aria-label="Move right">→</button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <UploadButton accept="image/*" multiple label="Upload images" onUploaded={(urls) => onChange([...value, ...urls])} />
        <input className={`${input} max-w-xs`} value={url} placeholder="…or paste an image URL" onChange={(e) => setUrl(e.target.value)} />
        <button
          type="button"
          className={smallBtn}
          disabled={!url.trim()}
          onClick={() => {
            onChange([...value, url.trim()]);
            setUrl("");
          }}
        >
          Add URL
        </button>
      </div>
    </div>
  );
}

function StringsField({ value = [], onChange }) {
  // Keep the raw text while typing so blank lines don't vanish mid-edit.
  const [text, setText] = useState(value.join("\n"));
  return (
    <textarea
      className={`${input} min-h-24`}
      value={text}
      placeholder="One per line"
      onChange={(e) => {
        setText(e.target.value);
        onChange(e.target.value.split("\n").map((s) => s.trim()).filter(Boolean));
      }}
    />
  );
}

function ParagraphsField({ value = [], onChange }) {
  return (
    <div className="space-y-3">
      {value.map((p, i) => (
        <div key={i} className="flex gap-2">
          <textarea
            className={`${input} min-h-32`}
            value={p}
            onChange={(e) => onChange(value.map((v, j) => (j === i ? e.target.value : v)))}
          />
          <div className="flex flex-col gap-1">
            <button type="button" className={smallBtn} disabled={i === 0} onClick={() => onChange(move(value, i, i - 1))} aria-label="Move up">↑</button>
            <button type="button" className={smallBtn} disabled={i === value.length - 1} onClick={() => onChange(move(value, i, i + 1))} aria-label="Move down">↓</button>
            <button type="button" className={smallBtn} onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label="Delete paragraph">✕</button>
          </div>
        </div>
      ))}
      <button type="button" className={smallBtn} onClick={() => onChange([...value, ""])}>
        + Add paragraph
      </button>
    </div>
  );
}

export function Field({ field, value, onChange }) {
  let control;
  switch (field.type) {
    case "textarea":
      control = <textarea className={`${input} min-h-28`} value={value || ""} onChange={(e) => onChange(e.target.value)} />;
      break;
    case "select":
      control = (
        <select className={input} value={value || ""} onChange={(e) => onChange(e.target.value)}>
          <option value="">—</option>
          {field.options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      );
      break;
    case "image":
    case "file":
    case "video":
      control = <MediaField field={field} value={value} onChange={onChange} />;
      break;
    case "images":
      control = <ImagesField value={value} onChange={onChange} />;
      break;
    case "strings":
      control = <StringsField value={value} onChange={onChange} />;
      break;
    case "paragraphs":
      control = <ParagraphsField value={value} onChange={onChange} />;
      break;
    case "group":
      control = (
        <div className="space-y-4 rounded-lg border border-gray-200 bg-gray-50/60 p-4">
          <Fields fields={field.fields} value={value || {}} onChange={onChange} />
        </div>
      );
      break;
    case "list":
      control = <ListEditor fields={field.fields} itemTitle={field.itemTitle} value={value || []} onChange={onChange} nested />;
      break;
    default:
      control = (
        <input
          className={input}
          type={field.type === "url" ? "url" : "text"}
          value={value || ""}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
  return (
    <div className="space-y-1.5">
      <div className="text-sm font-medium text-gray-800">
        {field.label}
        {field.required && <span className="text-red-600"> *</span>}
      </div>
      {control}
    </div>
  );
}

export function Fields({ fields, value, onChange }) {
  return fields.map((f) => (
    <Field key={f.name} field={f} value={value?.[f.name]} onChange={(v) => onChange({ ...value, [f.name]: v })} />
  ));
}

export function ListEditor({ fields, itemTitle, value, onChange, nested = false }) {
  const [open, setOpen] = useState(null);
  const label = (item, i) => (item?.[itemTitle] || "").toString().trim() || `Untitled #${i + 1}`;

  return (
    <div className="space-y-2">
      <button
        type="button"
        className={nested ? smallBtn : "rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 cursor-pointer"}
        onClick={() => {
          onChange([{}, ...value]);
          setOpen(0);
        }}
      >
        + Add new {nested ? "" : "(appears first)"}
      </button>
      {value.length === 0 && <p className="text-sm text-gray-500">Nothing here yet.</p>}
      {value.map((item, i) => (
        <div key={i} className="rounded-lg border border-gray-200 bg-white">
          <div className="flex items-center gap-2 px-3 py-2">
            <button
              type="button"
              className="flex-1 truncate text-left text-sm font-medium text-gray-900 cursor-pointer"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              <span className="mr-2 text-gray-400">{open === i ? "▾" : "▸"}</span>
              {label(item, i)}
            </button>
            <button type="button" className={smallBtn} disabled={i === 0} onClick={() => { onChange(move(value, i, i - 1)); setOpen(null); }} aria-label="Move up">↑</button>
            <button type="button" className={smallBtn} disabled={i === value.length - 1} onClick={() => { onChange(move(value, i, i + 1)); setOpen(null); }} aria-label="Move down">↓</button>
            <button
              type="button"
              className={`${smallBtn} text-red-700`}
              onClick={() => {
                if (confirm(`Delete “${label(item, i)}”?`)) {
                  onChange(value.filter((_, j) => j !== i));
                  setOpen(null);
                }
              }}
            >
              Delete
            </button>
          </div>
          {open === i && (
            <div className="space-y-4 border-t border-gray-200 p-4">
              <Fields fields={fields} value={item} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Drop empty strings, empty arrays and empty objects before saving, so an
// untouched optional field (e.g. an experience's detail pop-up) stays absent.
export function clean(v) {
  if (Array.isArray(v)) return v.map(clean).filter((x) => x !== undefined);
  if (v && typeof v === "object") {
    const out = {};
    for (const [k, x] of Object.entries(v)) {
      const c = clean(x);
      if (c !== undefined) out[k] = c;
    }
    return Object.keys(out).length ? out : undefined;
  }
  if (typeof v === "string") return v.trim() === "" ? undefined : v;
  return v === null ? undefined : v;
}
