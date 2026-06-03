import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// While the site is under construction, every page should show the
// "currently catnapping" homepage. We rewrite (not redirect) so the
// URL the visitor typed is preserved but the homepage content is rendered.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only rewrite app routes — let Next internals and static files through.
  if (
    pathname === "/" ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".") // favicon.ico, images, etc.
  ) {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = "/";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
