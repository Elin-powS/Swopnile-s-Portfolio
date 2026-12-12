import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";

// Guards the admin UI and every admin API. Only the login page and login API
// (and the reset-code password reset) are reachable without a session cookie.
const PUBLIC_PATHS = ["/admin/login", "/api/admin/login", "/api/admin/password/reset"];

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  if (PUBLIC_PATHS.includes(pathname)) return NextResponse.next();

  if (await isAdminRequest(request)) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
