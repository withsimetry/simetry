/** The picture shown when a link is shared: `public/og/<language>.png`. */
export const shareImage = {
  width: 1200,
  height: 630,
  path: (locale: string) => `/og/${locale}.png`,
};
