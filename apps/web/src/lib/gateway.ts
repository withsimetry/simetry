import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

const secure = process.env.NODE_ENV === "production";
const prefix = secure ? "__Host-simetry-" : "simetry-";
export const cookie = (name: string) => prefix + name;
export async function save(
  name: string,
  value: string,
  seconds = 900,
  post = false,
) {
  const jar = await cookies();
  jar.set(cookie(name), value, {
    path: "/",
    secure,
    httpOnly: true,
    sameSite: post ? "none" : "lax",
    maxAge: value ? seconds : 0,
  });
}
export function origin(request: NextRequest) {
  return (
    process.env.SIMETRY_WEB_ORIGIN ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : request.nextUrl.origin)
  );
}
export function sameOrigin(r: NextRequest) {
  const from = r.headers.get("origin");
  const expected = new URL(origin(r));
  return (
    from === expected.origin ||
    (process.env.VERCEL_ENV === "preview" &&
      from === `https://${r.headers.get("host")}` &&
      r.headers.get("sec-fetch-site") === "same-origin")
  );
}

export function apiOrigin() {
  const url = process.env.SIMETRY_API_URL;
  if (
    !url ||
    !(
      url.startsWith("https://") ||
      (!process.env.VERCEL &&
        /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(url))
    )
  )
    throw Error("API not configured");
  const parsed = new URL(url);
  if (
    process.env.VERCEL_ENV === "preview" &&
    parsed.origin !== "https://api-stg.simetry.app"
  )
    throw Error("Staging API required");
  return parsed.origin;
}

export async function gateway(
  route: string,
  method: string,
  data?: object,
  session?: string,
  idempotency?: string,
) {
  const url = apiOrigin();
  const binary = data instanceof Blob;
  return fetch(new URL(`/v1/${route}`, url), {
    method,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(idempotency ? 60000 : 15000),
    headers: {
      ...(session ? { Authorization: `Bearer ${session}` } : {}),
      ...(idempotency ? { "Idempotency-Key": idempotency } : {}),
      ...(data
        ? { "Content-Type": binary ? data.type : "application/json" }
        : {}),
    },
    body: binary ? data : data ? JSON.stringify(data) : undefined,
  });
}

export type Data = Record<string, unknown>;
export async function receive(data: Data) {
  // Session tokens and one-time proofs stay in HTTP-only cookies.
  for (const key of [
    "grant",
    "signup_grant",
    "link_grant",
    "proof_grant",
    "session_token",
  ]) {
    const value = data[key];
    if (typeof value === "string" && value) {
      await save(key, value, key === "session_token" ? 7 * 86400 : 900);
      delete data[key];
      if (key === "session_token") data.signedIn = true;
      if (key === "signup_grant") data.providerSignup = true;
    }
  }
  return data;
}
