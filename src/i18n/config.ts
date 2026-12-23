// The site's languages. English keeps the plain addresses; the others live
// under their code. The terms are in simetry_app/docs/localization.md.
export const locales = ["en", "id", "ms"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Each language's own name, as the picker shows it. */
export const languageNames: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
  ms: "Bahasa Melayu",
};

/** For dates and Open Graph. */
export const regionTags: Record<Locale, string> = {
  en: "en-GB",
  id: "id-ID",
  ms: "ms-MY",
};

/** Remembers the language a visitor picked. */
export const languageCookie = "lang";

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** The address of `path`, written as in English, in `locale`. */
export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale) return path;
  const rest = path === "/" || path.startsWith("/#") ? path.slice(1) : path;
  return `/${locale}${rest}`;
}

/** The canonical address of a page and its twins in the other languages. */
export function alternates(locale: Locale, path: string) {
  return {
    canonical: localePath(locale, path),
    languages: {
      ...Object.fromEntries(
        locales.map((other) => [other, localePath(other, path)]),
      ),
      "x-default": path,
    },
  };
}

/** The first of the browser's languages the site has, else English. */
export function preferredLocale(acceptLanguage: string | null): Locale {
  const ranked = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...parameters] = entry.trim().split(";");
      const quality = parameters
        .map((parameter) => parameter.trim())
        .find((parameter) => parameter.startsWith("q="));
      const code = tag.split("-")[0].toLowerCase();
      return {
        // Some browsers still send Indonesian by its old code.
        code: code === "in" ? "id" : code,
        quality: quality ? Number(quality.slice(2)) : 1,
      };
    })
    .filter(({ quality }) => quality > 0)
    .sort((a, b) => b.quality - a.quality);
  return ranked.map(({ code }) => code).find(isLocale) ?? defaultLocale;
}
