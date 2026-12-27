import type { Metadata } from "next";
import { shareImage } from "@/data/share-image";
import { siteName } from "@/data/site";
import {
  alternates,
  type Locale,
  localePath,
  locales,
  regionTags,
} from "@/i18n/config";

const ogLocale = (locale: Locale) => regionTags[locale].replace("-", "_");

/**
 * A page's title, description, addresses and share card. Next replaces
 * `openGraph` and `twitter` whole, so every page builds them here.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  imageAlt,
  image: picture = { path: shareImage.path(locale), type: "image/png" },
}: {
  locale: Locale;
  /** The English address. */
  path: string;
  title: string;
  description: string;
  imageAlt: string;
  /** Another share picture of the same size. */
  image?: { path: string; type: string };
}): Metadata {
  const image = {
    url: picture.path,
    width: shareImage.width,
    height: shareImage.height,
    alt: imageAlt,
    type: picture.type,
  };
  return {
    title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: localePath(locale, path),
      locale: ogLocale(locale),
      alternateLocale: locales
        .filter((other) => other !== locale)
        .map(ogLocale),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
