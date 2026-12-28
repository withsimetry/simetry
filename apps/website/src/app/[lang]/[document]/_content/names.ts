/** The written pages, by their address. */
export const documentNames = [
  "privacy",
  "terms",
  "community",
  "support",
  "child-safety",
  "delete-account",
  "changelog",
] as const;

export type DocumentName = (typeof documentNames)[number];
