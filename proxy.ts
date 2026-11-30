import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // ?skin=tactile|kit on any page: remember it and drop the parameter.
  const skin = searchParams.get("skin");
  if (skin === "tactile" || skin === "kit") {
    const url = request.nextUrl.clone();
    url.searchParams.delete("skin");
    const res = NextResponse.redirect(url);
    res.cookies.set("skin", skin, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return res;
  }

  // QR codes encode the URL in uppercase (a smaller, easier-to-engrave code),
  // so phones open /D/K7M2X. Serve it as /d/K7M2X without an extra redirect hop
  // on slow mobile data. (next.config redirects match case-insensitively, so they
  // can't do this.)
  if (pathname.startsWith("/D/")) {
    const url = request.nextUrl.clone();
    url.pathname = "/d/" + pathname.slice(3);
    return NextResponse.rewrite(url);
  }
}

// Everything except Next internals, photos, QR images and static files.
export const config = { matcher: ["/((?!_next/|photos/|qr/|home/|favicon.ico|icon.svg|apple-icon.png).*)"] };
