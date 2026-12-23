import type { MetadataRoute } from "next";
import { alternates, localePath, locales } from "@/i18n/config";
import { documentNames } from "./[lang]/[document]/_content/names";

const site = process.env.SITE_URL ?? "https://simetry.app";

/** Every page in every language, each naming its twins. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...documentNames.map((name) => `/${name}`)];
  const full = (path: string) => new URL(path, site).href;
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: full(localePath(locale, path)),
      alternates: {
        languages: Object.fromEntries(
          Object.entries(alternates(locale, path).languages).map(
            ([language, address]) => [language, full(address)],
          ),
        ),
      },
    })),
  );
}
