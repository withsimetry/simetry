/** The four footer pages, by their address. */
export const documentNames = [
  "privacy",
  "terms",
  "support",
  "changelog",
] as const;

export type DocumentName = (typeof documentNames)[number];
