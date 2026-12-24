"use server";

import { readFile } from "node:fs/promises";
import { request } from "node:https";
import { headers } from "next/headers";
import { isLocale } from "@/i18n/config";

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

async function post(path: string, body: string, language: string) {
  // Only the local stack needs this: it signs its own certificate.
  const caFile = process.env.SIMETRY_API_CA;
  const ca = caFile
    ? await readFile(/* turbopackIgnore: true */ caFile)
    : undefined;
  return new Promise<number>((resolve, reject) => {
    const call = request(
      new URL(path, process.env.SIMETRY_API_URL),
      {
        method: "POST",
        ca,
        timeout: 8000,
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
          "Accept-Language": language,
        },
      },
      (response) => {
        response.resume();
        resolve(response.statusCode ?? 0);
      },
    );
    call.on("timeout", () => call.destroy(new Error("timed out")));
    call.on("error", reject);
    call.end(body);
  });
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
    const status = await post(
      "/v1/campus-waitlist",
      JSON.stringify({ email, domain }),
      language,
    );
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
