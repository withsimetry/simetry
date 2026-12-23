import { type NextRequest, NextResponse } from "next/server";
import {
  defaultLocale,
  isLocale,
  languageCookie,
  preferredLocale,
} from "@/i18n/config";

/**
 * Picks the language of a plain address: the visitor's own choice, else the
 * browser's. `/id` and `/ms` are served as they are, so a shared link and a
 * search engine always get the language in the address.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  const url = request.nextUrl.clone();

  // English has no prefix. Asking for one is choosing English.
  if (first === defaultLocale) {
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    const response = NextResponse.redirect(url);
    response.cookies.set(languageCookie, defaultLocale, {
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }
  if (isLocale(first)) return;

  const chosen = request.cookies.get(languageCookie)?.value;
  const locale = isLocale(chosen)
    ? chosen
    : preferredLocale(request.headers.get("accept-language"));
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const response =
    locale === defaultLocale
      ? NextResponse.rewrite(url)
      : NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  // Pages only: files have a dot in their name.
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
