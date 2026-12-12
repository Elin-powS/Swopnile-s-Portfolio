"use client";
import { useState } from "react";

const input =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-gray-900 focus:outline-none";

export default function PasswordPanel() {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirm: "" });
  const [status, setStatus] = useState({ kind: "", text: "" });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (form.newPassword !== form.confirm) {
      return setStatus({ kind: "error", text: "The new passwords don't match." });
    }
    setBusy(true);
    setStatus({ kind: "", text: "" });
    try {
      const res = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: form.currentPassword, newPassword: form.newPassword }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Could not change the password");
      setForm({ currentPassword: "", newPassword: "", confirm: "" });
      setStatus({ kind: "ok", text: "Password changed. Use the new one next time you sign in." });
    } catch (err) {
      setStatus({ kind: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md space-y-4 rounded-xl bg-white p-5">
      <p className="text-sm text-gray-600">
        Passwords are stored only as a salted PBKDF2-SHA256 hash. Forgot it? Use “Forgot password?” on the
        sign-in page with your reset code.
      </p>
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">Current password</span>
        <input type="password" autoComplete="current-password" className={input} value={form.currentPassword} onChange={set("currentPassword")} />
      </label>
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">New password (8+ characters)</span>
        <input type="password" autoComplete="new-password" minLength={8} className={input} value={form.newPassword} onChange={set("newPassword")} />
      </label>
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">Confirm new password</span>
        <input type="password" autoComplete="new-password" className={input} value={form.confirm} onChange={set("confirm")} />
      </label>
      {status.text && (
        <p role="status" className={`text-sm ${status.kind === "error" ? "text-red-600" : "text-green-700"}`}>
          {status.text}
        </p>
      )}
      <button
        disabled={busy || !form.currentPassword || !form.newPassword}
        className="rounded-lg bg-gray-900 px-5 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-40 cursor-pointer"
      >
        {busy ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}
