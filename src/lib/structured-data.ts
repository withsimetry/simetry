// schema.org descriptions for search engines. Only what is true today: the app
// is not released, so no ratings, reviews, prices or store links.
import { shareImage } from "@/data/share-image";
import { absoluteUrl, siteName } from "@/data/site";
import { type Locale, localePath, locales } from "@/i18n/config";

const organisationId = absoluteUrl("/#organization");
const websiteId = absoluteUrl("/#website");

type Page = {
  locale: Locale;
  /** The English address. */
  path: string;
  title: string;
  description: string;
};

function webPage({ locale, path, title, description }: Page) {
  const url = absoluteUrl(localePath(locale, path));
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": websiteId },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(shareImage.path(locale)),
      width: shareImage.width,
      height: shareImage.height,
    },
  };
}

/** The home page: who runs the site, the site, and the page. */
export function homeData(page: Page) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organisationId,
        name: siteName,
        url: absoluteUrl("/"),
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/icon.png"),
          width: 512,
          height: 512,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteName,
        url: absoluteUrl("/"),
        inLanguage: locales,
        publisher: { "@id": organisationId },
      },
      webPage(page),
    ],
  };
}

/** One of the written pages, with its place under the home page. */
export function documentData({
  crumb,
  ...page
}: Page & { /** The page's short name. */ crumb: string }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPage(page),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          [siteName, "/"],
          [crumb, page.path],
        ].map(([name, path], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: absoluteUrl(localePath(page.locale, path)),
        })),
      },
    ],
  };
}
