import { type NextRequest, NextResponse } from "next/server";
import {
  cookie,
  type Data,
  gateway,
  receive,
  sameOrigin,
  save,
} from "@/lib/gateway";

const routes = {
  check: "auth/signup/email/check",
  login: "auth/password/session",
  send: "auth/password/verification",
  verify: "auth/password/verify",
  password: "auth/password/set",
  campusStart: "auth/signup/campus/start",
  campusVerify: "auth/signup/campus/verify",
  campusStatus: "auth/signup/campus/status",
  signup: "auth/signup/complete",
  proofCode: "auth/verification",
  proof: "auth/continue/provider/email",
  request: "auth/campus-requests",
  requestMember: "campus-requests",
  link: "account/sign-in-methods/link",
  account: "account",
  logout: "auth/session",
  deleteAccount: "account",
  accept: "account/guidelines",
  campusSend: "account/campus/verification",
  campus: "account/campus",
  profile: "profile",
  draft: "profile",
  upload: "profile/photos",
  remove: "profile/photos",
  faculties: "faculties",
  photo: "photos",
} as const;
type Action = keyof typeof routes;
type Context = { params: Promise<{ action: string }> };
const headers = { "Cache-Control": "private, no-store" };
const json = (data: Data, status = 200) =>
  NextResponse.json(data, { status, headers });
export async function POST(req: NextRequest, ctx: Context) {
  if (!sameOrigin(req)) return json({}, 403);
  const action = (await ctx.params).action as Action | "resume";
  const get = (key: string) => req.cookies.get(cookie(key))?.value;
  const token = get("session_token");
  if (action === "resume") {
    const pending = get("pending");
    await save("pending", "");
    return json(pending ? JSON.parse(pending) : {});
  }
  if (!Object.hasOwn(routes, action)) return json({}, 404);
  const member = !routes[action].startsWith("auth/") || action === "logout";
  if (member && !token) return json({}, 401);
  if (!member && token) return json({}, 409);
  const media = req.headers.get("content-type")?.split(";")[0];
  if (
    Number(req.headers.get("content-length")) >
    (action === "upload" ? 2097152 : 32768)
  )
    return json({}, 413);
  let body: Data = {};
  let file: Blob | undefined;
  if (action === "upload") {
    if (media !== "image/jpeg" && media !== "image/png") return json({}, 415);
    file = await req.blob();
    if (file.size > 2097152 || !file.size) return json({}, 413);
  } else {
    if (media !== "application/json") return json({}, 415);
    try {
      body = await req.json();
    } catch {
      return json({}, 400);
    }
    if (!body || typeof body !== "object" || Array.isArray(body))
      return json({}, 400);
  }
  const grant =
    action === "password"
      ? "grant"
      : action === "signup"
        ? "signup_grant"
        : action === "proof"
          ? "proof_grant"
          : action === "link"
            ? "link_grant"
            : ["campusStart", "campusStatus", "campusVerify"].includes(action)
              ? body.provider
                ? "signup_grant"
                : "grant"
              : null;
  if (grant) {
    delete body.provider;
    const value = get(grant);
    if (!value) return json({ error: "expired" }, 401);
    body[action === "link" ? "link_grant" : "grant"] = value;
  }
  let path: string = routes[action];
  if (action === "photo" || action === "remove") {
    if (typeof body.id !== "string" || !/^[a-zA-Z0-9_-]{1,90}$/.test(body.id))
      return json({}, 400);
    path += `/${body.id}`;
  }
  const method = ["photo", "profile", "account", "faculties"].includes(action)
    ? "GET"
    : ["remove", "logout", "deleteAccount"].includes(action)
      ? "DELETE"
      : action === "draft"
        ? "PUT"
        : "POST";
  try {
    const result = await gateway(
      path,
      method,
      method === "GET" || method === "DELETE" ? undefined : (file ?? body),
      member ? token : undefined,
    );
    if (result.status === 401 && member && action !== "link")
      await save("session_token", "");
    if (action === "photo" && result.ok)
      return new Response(result.body, {
        headers: {
          ...headers,
          "Content-Type": result.headers.get("Content-Type") ?? "image/jpeg",
        },
      });
    const out = await result.json().catch(() => ({}));
    if (!result.ok) return json({ error: out.error }, result.status);
    if (action === "deleteAccount") await save("session_token", "");
    if (
      action === "password" ||
      action === "signup" ||
      action === "proof" ||
      action === "link"
    )
      await save(grant ?? "grant", "");
    return json(await receive(out));
  } catch {
    return json({}, 503);
  } finally {
    if (action === "logout") {
      for (const name of [
        "session_token",
        "grant",
        "signup_grant",
        "proof_grant",
        "link_grant",
        "pending",
        "oauth",
      ])
        await save(name, "");
    }
  }
}
