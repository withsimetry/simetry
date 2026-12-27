import { type NextRequest, NextResponse } from "next/server";
import { cookie, gateway, sameOrigin, save } from "@/lib/gateway";

// No arbitrary upstream URLs or headers. IDs occupy one path segment.
const allowed = [
  "GET account/emails",
  "GET account/sign-in-methods",
  "PUT profile/photo-order",
  "POST plans/:id/share",
  "GET billing/entitlements",
  "GET discovery/privacy",
  "PUT discovery/privacy",
  "GET profile/photo-insights",
  "GET discovery",
  "GET discovery/filters",
  "PUT discovery/filters",
  "GET likes/received",
  "POST likes",
  "POST passes",
  "POST passes/rewind",
  "GET profiles/:id",
  "GET matches",
  "DELETE matches/:id",
  "POST conversations/summaries",
  "GET blocks",
  "POST blocks",
  "DELETE blocks/:id",
  "POST reports",
  "GET plans",
  "POST plans",
  "GET plans/:id",
  "DELETE plans/:id",
  "GET plans/:id/cover",
  "POST plans/:id/lock",
  "POST plans/:id/requests",
  "PUT plans/:id/requests/:id",
  "DELETE plans/:id/requests/:id",
  ...["plans", "matches"].flatMap((kind) =>
    [
      "GET messages",
      "POST messages",
      "PUT read",
      "GET read",
      "GET media/:id",
      "POST media",
    ].map((op) => op.replace(" ", ` ${kind}/:id/`)),
  ),
].map(
  (route) => new RegExp(`^${route.replaceAll(":id", "[a-zA-Z0-9_-]{1,90}")}$`),
);
const headers = { "Cache-Control": "private, no-store" };
const error = (status: number, reason?: string) =>
  NextResponse.json({ error: reason }, { status, headers });
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return error(403);
  const token = req.cookies.get(cookie("session_token"))?.value;
  if (!token) return error(401);
  const path = req.nextUrl.searchParams.get("path") ?? "",
    method = req.nextUrl.searchParams.get("method") ?? "GET";
  const [name, query] = path.split("?");
  if (!allowed.some((re) => re.test(`${method} ${name}`))) return error(404);
  const search = new URLSearchParams(query);
  for (const key of search.keys())
    if (
      ![
        "page_token",
        "page_size",
        "categories",
        "mine",
        "query",
        "date_from",
        "date_to",
        "utc_offset_minutes",
      ].includes(key)
    )
      return error(400);
  const upload = name.endsWith("/media");
  const max = upload
    ? 4194304
    : name === "plans" && method === "POST"
      ? 2900000
      : 32768;
  if (Number(req.headers.get("content-length")) > max) return error(413);
  let body: object | undefined, key: string | undefined;
  if (method === "POST" || method === "PUT") {
    const blob = await req.blob();
    if (blob.size > max) return error(413);
    if (upload) {
      key = req.headers.get("idempotency-key") ?? "";
      if (
        !blob.size ||
        !["image/jpeg", "video/mp4", "video/quicktime"].includes(blob.type) ||
        !/^[a-f0-9]{32}$/.test(key)
      )
        return error(400);
      body = blob;
    } else {
      if (blob.type.split(";")[0] !== "application/json") return error(415);
      try {
        body = JSON.parse(await blob.text());
      } catch {
        return error(400);
      }
      if (!body || typeof body !== "object" || Array.isArray(body))
        return error(400);
    }
  }
  try {
    const response = await gateway(
      search.size ? `${name}?${search}` : name,
      method,
      body,
      token,
      key,
    );
    if (response.status === 401) await save("session_token", "");
    if (response.ok && (name.endsWith("/cover") || name.includes("/media/"))) {
      const type = response.headers.get("Content-Type")?.split(";")[0] ?? "";
      if (
        ![
          "image/jpeg",
          "image/png",
          "video/mp4",
          "video/quicktime",
          "video/webm",
        ].includes(type)
      )
        return error(415);
      return new Response(response.body, {
        headers: { ...headers, "Content-Type": type },
      });
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) return error(response.status, data.error);
    return NextResponse.json(data, { headers });
  } catch {
    return error(503);
  }
}
