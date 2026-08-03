import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  CLIENT_SESSION_COOKIE,
  SESSION_COOKIE,
  verifyClientSessionToken,
  verifySessionToken,
} from "@/lib/auth";

/**
 * Gates two private areas:
 * - /admin/* behind the shared-password admin session (login page excepted).
 * - /dashboard/[client]/* behind a per-client passcode session; a valid
 *   admin session also passes so the team can preview without the passcode.
 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/dashboard")) {
    return dashboardMiddleware(req);
  }

  if (pathname === "/admin/login") {
    // Already signed in? Skip the login screen.
    const token = req.cookies.get(SESSION_COOKIE)?.value;
    if (await verifySessionToken(token)) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
    return NextResponse.next();
  }

  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (await verifySessionToken(token)) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/admin/login", req.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

async function dashboardMiddleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const [, , slug, sub] = pathname.split("/");

  // Bare /dashboard has nothing to show.
  if (!slug) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  const clientToken = req.cookies.get(CLIENT_SESSION_COOKIE)?.value;
  const adminToken = req.cookies.get(SESSION_COOKIE)?.value;
  const unlocked =
    (await verifyClientSessionToken(clientToken, slug)) ||
    (await verifySessionToken(adminToken));

  if (sub === "unlock") {
    // Already unlocked? Skip the gate.
    if (unlocked) {
      return NextResponse.redirect(new URL(`/dashboard/${slug}`, req.url));
    }
    return NextResponse.next();
  }

  if (unlocked) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL(`/dashboard/${slug}/unlock`, req.url));
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
