import type { Locale } from "@/i18n/config";
import { childSafety as childSafetyEn } from "./en/child-safety";
import { community as communityEn } from "./en/community";
import { deleteAccount as deleteAccountEn } from "./en/delete-account";
import { privacy as privacyEn } from "./en/privacy";
import { support as supportEn } from "./en/support";
import { terms as termsEn } from "./en/terms";
import { changelog as changelogEn } from "./en/updates";
import { childSafety as childSafetyId } from "./id/child-safety";
import { community as communityId } from "./id/community";
import { deleteAccount as deleteAccountId } from "./id/delete-account";
import { privacy as privacyId } from "./id/privacy";
import { support as supportId } from "./id/support";
import { terms as termsId } from "./id/terms";
import { changelog as changelogId } from "./id/updates";
import { childSafety as childSafetyMs } from "./ms/child-safety";
import { community as communityMs } from "./ms/community";
import { deleteAccount as deleteAccountMs } from "./ms/delete-account";
import { privacy as privacyMs } from "./ms/privacy";
import { support as supportMs } from "./ms/support";
import { terms as termsMs } from "./ms/terms";
import { changelog as changelogMs } from "./ms/updates";
import type { DocumentName } from "./names";
import type { DocumentPage } from "./types";

export const documents: Record<Locale, Record<DocumentName, DocumentPage>> = {
  en: {
    privacy: privacyEn,
    terms: termsEn,
    community: communityEn,
    support: supportEn,
    "child-safety": childSafetyEn,
    "delete-account": deleteAccountEn,
    changelog: changelogEn,
  },
  id: {
    privacy: privacyId,
    terms: termsId,
    community: communityId,
    support: supportId,
    "child-safety": childSafetyId,
    "delete-account": deleteAccountId,
    changelog: changelogId,
  },
  ms: {
    privacy: privacyMs,
    terms: termsMs,
    community: communityMs,
    support: supportMs,
    "child-safety": childSafetyMs,
    "delete-account": deleteAccountMs,
    changelog: changelogMs,
  },
};
