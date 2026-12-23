import type { Locale } from "@/i18n/config";
import { community as communityEn } from "./en/community";
import { privacy as privacyEn } from "./en/privacy";
import { support as supportEn } from "./en/support";
import { changelog as changelogEn } from "./en/updates";
import { community as communityId } from "./id/community";
import { privacy as privacyId } from "./id/privacy";
import { support as supportId } from "./id/support";
import { changelog as changelogId } from "./id/updates";
import { community as communityMs } from "./ms/community";
import { privacy as privacyMs } from "./ms/privacy";
import { support as supportMs } from "./ms/support";
import { changelog as changelogMs } from "./ms/updates";
import type { DocumentName } from "./names";
import type { DocumentPage } from "./types";

export const documents: Record<Locale, Record<DocumentName, DocumentPage>> = {
  en: {
    privacy: privacyEn,
    terms: communityEn,
    support: supportEn,
    changelog: changelogEn,
  },
  id: {
    privacy: privacyId,
    terms: communityId,
    support: supportId,
    changelog: changelogId,
  },
  ms: {
    privacy: privacyMs,
    terms: communityMs,
    support: supportMs,
    changelog: changelogMs,
  },
};
