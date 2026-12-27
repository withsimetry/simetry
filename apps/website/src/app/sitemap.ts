import type { MetadataRoute } from "next";
import { shareImage } from "@/data/share-image";
import { absoluteUrl } from "@/data/site";
import { alternates, localePath, locales } from "@/i18n/config";
import { documentNames } from "./[lang]/[document]/_content/names";
import {
  lastUpdatedOn,
  privacyUpdatedOn,
} from "./[lang]/[document]/_content/operator";

// The home page's own pictures, for image search. The washes and blurs
// behind them are decoration and stay out.
const homeImages = [
  "/app/feature-date-logo.webp",
  "/app/feature-profile-common.webp",
  "/app/feature-friends.webp",
  "/good-times/social-chat.webp",
  ...[
    "reading-lists",
    "library",
    "cafe",
    "playlist",
    "study-break",
    "note",
    "yoga",
    "rec-centre",
    "writing",
    "call",
    "market",
  ].map((name) => `/good-times/date-${name}.webp`),
];

/** Every page in every language, each naming its twins. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...documentNames.map((name) => `/${name}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      ...(path === "/"
        ? {
            images: [shareImage.path(locale), ...homeImages].map(absoluteUrl),
          }
        : {
            lastModified:
              path === "/privacy" ? privacyUpdatedOn : lastUpdatedOn,
          }),
      alternates: {
        languages: Object.fromEntries(
          Object.entries(alternates(locale, path).languages).map(
            ([language, address]) => [language, absoluteUrl(address)],
          ),
        ),
      },
    })),
  );
}
