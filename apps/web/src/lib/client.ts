import type en from "./en.json";

export type Words = typeof en;
export type Language = "en" | "id" | "ms";
/** Another language, read when someone picks it. */
export const wordsOf = async (lang: Language): Promise<Words> =>
  (
    await {
      en: () => import("./en.json"),
      id: () => import("./id.json"),
      ms: () => import("./ms.json"),
    }[lang]()
  ).default;
/** Remembered for the server, which sends every page in it. */
export function keepLanguage(lang: Language) {
  // biome-ignore lint/suspicious/noDocumentCookie: Public locale preference for server rendering.
  document.cookie = `language=${lang}; Max-Age=31536000; Path=/; SameSite=Lax`;
  document.documentElement.lang = lang;
}
export const site = (lang: Language) =>
  `https://www.simetry.app${lang === "en" ? "" : `/${lang}`}`;

export type Details = {
  faculty?: string;
  gender?: string;
  intents?: string[];
  interested_in?: string[];
  looking_for?: string[];
  interests?: string[];
  height_cm?: number;
  drinking?: string;
  smoking?: string;
  religion?: string;
  politics?: string;
  prompts?: { prompt_id: string; answer: string }[];
  onboarding_draft?: boolean;
};
export type Profile = {
  display_name?: string;
  bio?: string;
  photo_ids?: string[];
  visible?: boolean;
  details?: Details;
};
export type Result = {
  account?: { id: string; campus_id?: string; guidelines_accepted?: boolean };
  profile?: Profile;
  faculties?: { id: string; name: string }[];
  photo_id?: string;
  registered?: boolean;
  requires_birth_date?: boolean;
  campus_verified?: boolean;
  providerSignup?: boolean;
  prove_email?: string;
  link_email?: string;
  suggested_name?: string;
  signedIn?: boolean;
};
export class ApiError extends Error {
  constructor(
    readonly action: string,
    readonly status: number,
    readonly reason?: string,
  ) {
    super(action);
  }
  messageFor(t: Words) {
    if (this.status === 429) return t.errorRateLimited;
    if (this.reason === "content_rejected") return t.errorContentRejected;
    if (this.status >= 500) return t.serverError;
    if (this.reason === "expired") return t.passwordGrantExpired;
    if (this.action === "login" && this.status === 401)
      return t.passwordIncorrect;
    if (this.status === 409)
      return this.action === "campus" || this.action === "campusVerify"
        ? t.campusTaken
        : t.exists;
    if (["verify", "proof", "campusVerify", "campus"].includes(this.action))
      return t.signInWrongCode;
    if (this.status === 401)
      return ["signup", "password"].includes(this.action)
        ? t.passwordGrantExpired
        : t.expired;
    if (this.action === "upload") return t.uploadError;
    if (this.action === "campusStart" || this.action === "campusSend")
      return t.signInUnsupportedCampus;
    if (this.action === "password") return t.passwordChooseAnother;
    return t.invalid;
  }
}
export async function request(action: string, body: object = {}) {
  const result = await fetch(`/api/${action}`, {
    method: "POST",
    headers: {
      "Content-Type": body instanceof Blob ? body.type : "application/json",
    },
    body: body instanceof Blob ? body : JSON.stringify(body),
  });
  if (!result.ok)
    throw new ApiError(
      action,
      result.status,
      (await result.json().catch(() => ({}))).error,
    );
  return result;
}
export async function api(action: string, body: object = {}): Promise<Result> {
  return (await request(action, body)).json();
}
export function complete(p: Profile) {
  const d = p.details;
  return (
    !!p.photo_ids?.length &&
    !d?.onboarding_draft &&
    ((d?.intents?.includes("plans") && !d.intents.includes("dating")) ||
      (!!d?.gender &&
        (p.visible || (!!d.interested_in?.length && !!d.looking_for?.length))))
  );
}
