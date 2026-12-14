import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";

/**
 * 1. "/" and old "/projects/<slug>" links go to the visitor's language
 *    (Arabic if their browser prefers it, otherwise English).
 * 2. First line of defence for the dashboard: send signed-out visitors to the
 *    login page. Pages and Server Actions check the session again themselves.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/" || pathname.startsWith("/projects/")) {
    const prefersArabic = /^\s*ar\b/i.test(request.headers.get("accept-language") ?? "");
    const url = request.nextUrl.clone();
    url.pathname = `/${prefersArabic ? "ar" : "en"}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url, pathname === "/" ? 307 : 308);
  }

  if (pathname === "/admin/login") return NextResponse.next();

  const ok = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (ok) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/", "/projects/:path*", "/admin/:path*"],
};
