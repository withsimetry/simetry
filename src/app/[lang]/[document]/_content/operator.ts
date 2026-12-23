/**
 * Company details the four pages need and the project does not have yet.
 * Fill a value here and every placeholder for it disappears. While a value is
 * empty the pages show it as a marked gap, so it cannot be published unnoticed.
 * The gaps' names are in the dictionaries, under `documents.operator`.
 */
export const operator = {
  company: "",
  address: "",
  privacyEmail: "",
  dpo: "",
  supportEmail: "",
  replyTime: "",
  hosting: "",
  storage: "",
  mailer: "",
  backups: "",
};

export type OperatorField = keyof typeof operator;

/** The same day for the sitemap. Change both together. */
export const lastUpdatedOn = "2026-12-24";

/** The day the pages were last changed, shown under each title. */
export const lastUpdated = {
  en: "24 December 2026",
  id: "24 Desember 2026",
  ms: "24 Disember 2026",
};
