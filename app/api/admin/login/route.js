import { NextResponse } from "next/server";
import { checkPassword } from "@/lib/adminPassword";
import {
  adminConfigured,
  createSessionToken,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
} from "@/lib/auth";

// POST { password } -> sets the session cookie. DELETE -> signs out.
export async function POST(request) {
  if (!adminConfigured()) {
    return NextResponse.json(
      { error: "Admin is not set up: add ADMIN_PASSWORD_HASH to the environment variables." },
      { status: 503 },
    );
  }
  let password;
  try {
    ({ password } = await request.json());
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  if (!(await checkPassword(password))) {
    // Small fixed delay to slow down password guessing.
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
