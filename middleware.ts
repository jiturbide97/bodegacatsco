import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// While the site is under construction, every page shows the
// "currently catnapping" homepage — except /live, where the actual
// site is viewable. We rewrite (not redirect) so the URL the visitor
// typed is preserved but the homepage content is rendered.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Let the live preview, Next internals, and static files through.
  if (
    pathname === "/" ||
    pathname === "/live" ||
    pathname.startsWith("/live/") ||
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
