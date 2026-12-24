"use server";

import { headers } from "next/headers";
import { isLocale } from "@/i18n/config";
import { callSimetryApi } from "@/lib/simetry-api";

export type WaitlistResult =
  | "ok"
  | "supported"
  | "invalid"
  | "limited"
  | "failed";

// The backend sees this server's address for every visitor, so one visitor is
// held back here. Best effort: each server instance counts its own.
const tries = new Map<string, { count: number; until: number }>();

function tooMany(address: string) {
  const now = Date.now();
  for (const [key, entry] of tries) if (entry.until <= now) tries.delete(key);
  const entry = tries.get(address) ?? { count: 0, until: now + 10 * 60_000 };
  entry.count += 1;
  tries.set(address, entry);
  return entry.count > 5;
}

export async function joinCampusWaitlist(entry: {
  email: string;
  domain: string;
  language: string;
  /** A field people never see. Only a script fills it in. */
  website: string;
}): Promise<WaitlistResult> {
  const { email, domain, language, website } = entry;
  // A server action takes whatever it is sent.
  if (
    typeof email !== "string" ||
    typeof domain !== "string" ||
    email.length > 254 ||
    domain.length > 253 ||
    !isLocale(language)
  )
    return "invalid";
  if (website) return "ok";
  if (!process.env.SIMETRY_API_URL) return "failed";
  const forwarded = (await headers()).get("x-forwarded-for");
  if (tooMany(forwarded?.split(",")[0]?.trim() ?? "")) return "limited";
  try {
    const { status } = await callSimetryApi("/v1/campus-waitlist", {
      method: "POST",
      body: JSON.stringify({ email, domain }),
      language,
    });
    if (status === 200) return "ok";
    if (status === 409) return "supported";
    if (status === 400) return "invalid";
    if (status === 429) return "limited";
    console.error(`campus waitlist: the API answered ${status}`);
  } catch {
    console.error("campus waitlist: the API could not be reached");
  }
  return "failed";
}
