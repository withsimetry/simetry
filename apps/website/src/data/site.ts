/**
 * The site's public address, used by canonical links, the sitemap, robots.txt
 * and structured data. Set SITE_URL where the site is built to change it.
 */
const deploymentUrl =
  process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : undefined;

export const siteUrl =
  process.env.SITE_URL ?? deploymentUrl ?? "https://www.simetry.app";

export const siteName = "Simetry";

/** `path` as a full address, as search engines need it. */
export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;
