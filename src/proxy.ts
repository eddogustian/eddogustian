import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/id" || pathname.startsWith("/id/")) {
    const stripped = pathname === "/id" ? "/" : pathname.slice(3);
    const targetUrl = new URL(`${stripped}${search}`, request.url);
    return NextResponse.redirect(targetUrl, { status: 301 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/id", "/id/:path*"],
};
