import { createHash, randomBytes } from "node:crypto";
import { type NextRequest, NextResponse } from "next/server";
import {
  cookie,
  gateway,
  origin,
  receive,
  sameOrigin,
  save,
} from "@/lib/gateway";
import { config } from "@/lib/providers";

type Context = { params: Promise<{ provider: string }> };
const random = () => randomBytes(32).toString("base64url");
const challenge = (s: string) =>
  createHash("sha256").update(s).digest("base64url");

async function handle(req: NextRequest, ctx: Context) {
  const name = (await ctx.params).provider;
  const client = config(name);
  const back = (status: string) =>
    NextResponse.redirect(new URL(`/?oauth=${status}`, origin(req)), 303);
  const slot = name === "google" ? "oauth_google" : "oauth";
  if (
    !client ||
    req.headers.get("host") !== new URL(origin(req)).host ||
    req.cookies.has(cookie("session_token"))
  )
    return back("failed");
  if (req.method === "POST" && name !== "apple" && !sameOrigin(req))
    return back("failed");
  if (req.nextUrl.searchParams.get("start") === "1") {
    if ((name === "google") !== (req.method === "POST")) return back("failed");
    const verifier = random();
    const state = name === "linkedin" ? `web.${challenge(verifier)}` : random();
    const nonce = random();
    await save(
      slot,
      JSON.stringify({ name, state, nonce, verifier }),
      600,
      name === "apple",
    );
    if (name === "google")
      return NextResponse.json(
        { client_id: client.id, state, nonce },
        { headers: { "Cache-Control": "no-store" } },
      );
    const url = new URL(client.authorize);
    url.search = new URLSearchParams({
      client_id: client.id,
      redirect_uri: client.redirect,
      state,
      response_type: name === "apple" ? "code id_token" : "code",
      scope: name === "apple" ? "name email" : "openid email profile",
      ...(name === "apple"
        ? { response_mode: "form_post", nonce }
        : name === "microsoft"
          ? {
              nonce,
              code_challenge: challenge(verifier),
              code_challenge_method: "S256",
            }
          : {}),
    }).toString();
    return NextResponse.redirect(url);
  }
  try {
    const params =
      req.method === "POST" ? await req.formData() : req.nextUrl.searchParams;
    const transaction = JSON.parse(
      req.cookies.get(cookie(slot))?.value ?? "null",
    );
    if (!transaction || transaction.name !== name) return back("failed");
    const fragment =
      name === "linkedin" && req.method === "GET" && !req.nextUrl.search;
    if (!fragment && params.get("state") !== transaction.state)
      return back("failed");
    const code = params.get("code");
    if (
      fragment ||
      (name === "microsoft" &&
        req.method === "GET" &&
        code &&
        !params.has("error"))
    ) {
      const verifier = fragment ? "" : transaction.verifier;
      if (
        ![transaction.state, verifier, client.id].every(
          (v) => typeof v === "string" && /^[A-Za-z0-9_.-]*$/.test(v),
        )
      )
        return back("failed");
      return new NextResponse(
        `<!doctype html><meta charset="utf-8"><title>Simetry</title><body data-client-id="${client.id}" data-state="${transaction.state}" data-verifier="${verifier}"><script src="/oauth-return.js"></script></body>`,
        {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
            "Content-Security-Policy":
              "default-src 'none'; script-src 'self'; connect-src https://login.microsoftonline.com; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
          },
        },
      );
    }
    await save(slot, "");
    if (params.has("error")) return back("failed");
    let idToken: string;
    if (name === "linkedin") {
      const ticket = params.get("ticket");
      if (typeof ticket !== "string" || !ticket || req.method !== "POST")
        return back("failed");
      idToken = `${ticket}.${transaction.verifier}`;
    } else {
      if (
        req.method !== "POST" ||
        (name === "apple" && (typeof code !== "string" || !code))
      )
        return back("failed");
      const raw = params.get("id_token");
      if (
        typeof raw !== "string" ||
        raw.length > 16384 ||
        raw.split(".").length !== 3
      )
        return back("failed");
      idToken = raw;
      // Bind the response to this browser. The gateway verifies signature, issuer, audience and replay.
      const claims = JSON.parse(
        Buffer.from(raw.split(".")[1], "base64url").toString(),
      );
      if (
        !transaction.nonce ||
        claims.nonce !== transaction.nonce ||
        claims.aud !== client.id
      )
        return back("failed");
    }
    const response = await gateway("auth/continue/provider", "POST", {
      provider: name,
      id_token: idToken,
      ...(name === "apple" ? { authorization_code: code } : {}),
    });
    if (!response.ok) return back("failed");
    const data = await receive(await response.json());
    await save(
      "pending",
      JSON.stringify({
        providerSignup: data.providerSignup,
        campus_verified: data.campus_verified,
        prove_email: data.prove_email,
        link_email: data.link_email,
        suggested_name: data.suggested_name,
      }),
      600,
    );
    return back("done");
  } catch {
    return back("failed");
  }
}
export const GET = handle;
export const POST = handle;
