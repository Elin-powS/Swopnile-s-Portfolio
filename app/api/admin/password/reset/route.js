import { NextResponse } from "next/server";
import { changePassword, checkResetCode, resetCodeConfigured } from "@/lib/adminPassword";
import { MIN_PASSWORD_LENGTH } from "@/lib/password";

export const dynamic = "force-dynamic";

// Forgot-password reset. Public route, protected by the secret ADMIN_RESET_CODE
// environment variable (set in Vercel, never in the repo).
// POST { code, newPassword }
export async function POST(request) {
  if (!resetCodeConfigured()) {
    return NextResponse.json(
      { error: "Password reset is off. Set ADMIN_RESET_CODE in your Vercel environment variables, then redeploy." },
      { status: 503 },
    );
  }
  let code, newPassword;
  try {
    ({ code, newPassword } = await request.json());
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  if (!checkResetCode(code)) {
    await new Promise((r) => setTimeout(r, 1500));
    return NextResponse.json({ error: "Wrong reset code" }, { status: 401 });
  }
  if (typeof newPassword !== "string" || newPassword.length < MIN_PASSWORD_LENGTH) {
    return NextResponse.json(
      { error: `New password must be at least ${MIN_PASSWORD_LENGTH} characters` },
      { status: 400 },
    );
  }
  try {
    await changePassword(newPassword);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
