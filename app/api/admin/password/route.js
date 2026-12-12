import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { checkPassword, changePassword } from "@/lib/adminPassword";
import { MIN_PASSWORD_LENGTH } from "@/lib/password";

export const dynamic = "force-dynamic";

// POST { currentPassword, newPassword } -> change the admin password (signed in).
export async function POST(request) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
  let currentPassword, newPassword;
  try {
    ({ currentPassword, newPassword } = await request.json());
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  if (!(await checkPassword(currentPassword))) {
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json({ error: "Current password is wrong" }, { status: 401 });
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
