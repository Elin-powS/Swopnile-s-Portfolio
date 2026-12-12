"use client";
import { useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";

const input =
  "w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-gray-900 focus:outline-none";

async function post(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Request failed");
  return json;
}

export default function AdminLogin() {
  const [mode, setMode] = useState("login"); // "login" | "reset"
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function login(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await post("/api/admin/login", { password });
      window.location.href = "/admin";
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  async function reset(e) {
    e.preventDefault();
    if (newPassword !== confirm) return setError("The new passwords don't match.");
    setBusy(true);
    setError("");
    try {
      await post("/api/admin/password/reset", { code, newPassword });
      setMode("login");
      setPassword("");
      setCode("");
      setNewPassword("");
      setConfirm("");
      setNotice("Password reset. Sign in with your new password.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const switchTo = (m) => {
    setMode(m);
    setError("");
    setNotice("");
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form
        onSubmit={mode === "login" ? login : reset}
        className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow-sm"
      >
        <div className="flex flex-col items-center gap-2 pb-2">
          <Image src={assets.logo} alt="Portfolio logo" className="w-36 h-auto" priority />
          <h1 className="text-lg font-semibold">
            {mode === "login" ? "Portfolio admin" : "Reset password"}
          </h1>
        </div>

        {mode === "login" ? (
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">Password</span>
            <input
              type="password"
              autoFocus
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={input}
            />
          </label>
        ) : (
          <>
            <p className="text-sm text-gray-600">
              Enter the reset code (the <code>ADMIN_RESET_CODE</code> value from your Vercel environment
              variables) and choose a new password.
            </p>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">Reset code</span>
              <input type="password" autoFocus autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} className={input} />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">New password (8+ characters)</span>
              <input type="password" autoComplete="new-password" minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={input} />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium">Confirm new password</span>
              <input type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={input} />
            </label>
          </>
        )}

        {notice && <p className="text-sm text-green-700">{notice}</p>}
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          disabled={busy || (mode === "login" ? !password : !code || !newPassword)}
          className="w-full rounded-lg bg-gray-900 py-2 font-medium text-white hover:bg-gray-700 disabled:opacity-50 cursor-pointer"
        >
          {busy ? "Please wait…" : mode === "login" ? "Sign in" : "Reset password"}
        </button>

        <button
          type="button"
          onClick={() => switchTo(mode === "login" ? "reset" : "login")}
          className="w-full text-center text-sm text-gray-600 underline cursor-pointer"
        >
          {mode === "login" ? "Forgot password?" : "Back to sign in"}
        </button>
      </form>
    </main>
  );
}
