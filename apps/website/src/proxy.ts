import { type NextRequest, NextResponse } from "next/server";
import { documentNames } from "@/app/[lang]/[document]/_content/names";
import {
  defaultLocale,
  isLocale,
  type Locale,
  languageCookie,
  languageHeader,
} from "@/i18n/config";

// Every page there is, without its language. A new page goes here too.
const pages = new Set<string>([
  "",
  "design-system",
  "invite",
  ...documentNames,
]);
// A shared plan: any well-formed id, as the page itself says if it is closed.
const sharedPlan = /^plan\/[a-f0-9]{32}$/;
const isPage = (segments: string[]) => {
  const path = segments.join("/");
  return pages.has(path) || sharedPlan.test(path);
};

// No route matches this, so Next answers with a real 404 (`global-not-found`).
// Its own `notFound()` would answer 200, because the page streams. That page
// has no `[lang]`, so the language goes with the request.
function missing(request: NextRequest, locale: Locale) {
  const url = request.nextUrl.clone();
  url.pathname = "/_/missing/page";
  const headers = new Headers(request.headers);
  headers.set(languageHeader, locale);
  return NextResponse.rewrite(url, { request: { headers } });
}

/**
 * A plain address is in English, whatever the browser speaks, unless the
 * visitor picked another language. `/id` and `/ms` are served as they are, so a
 * shared link and a search engine always get the language in the address.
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
  if (isLocale(first)) {
    if (isPage(pathname.split("/").slice(2).filter(Boolean))) return;
    return missing(request, first);
  }

  const chosen = request.cookies.get(languageCookie)?.value;
  const locale = isLocale(chosen) ? chosen : defaultLocale;
  if (!isPage(pathname.split("/").filter(Boolean)))
    return missing(request, locale);
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const response =
    locale === defaultLocale
      ? NextResponse.rewrite(url)
      : NextResponse.redirect(url);
  response.headers.set("Vary", "Cookie");
  return response;
}

export const config = {
  // Pages only: files have a dot in their name.
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
