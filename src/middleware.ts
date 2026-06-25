import { NextRequest, NextResponse } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;

const SUPPORTED_LOCALES = ["vi", "en", "cn"] as const;
const DEFAULT_LOCALE = "vi";

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // 1. Skip static & internal
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  // 2. ROOT "/" → redirect to default locale
  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = `/${DEFAULT_LOCALE}`;
    return NextResponse.redirect(url, 307);
  }

  // 3. Has valid locale → allow
  const hasValidLocale = SUPPORTED_LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (hasValidLocale) {
    return NextResponse.next();
  }

  // 4. Missing locale → prepend default locale
  const url = req.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
  url.search = search;

  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/:path*"],
};
