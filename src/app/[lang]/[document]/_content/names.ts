/** The five footer pages, by their address. */
export const documentNames = [
  "privacy",
  "terms",
  "community",
  "support",
  "changelog",
] as const;

export type DocumentName = (typeof documentNames)[number];
