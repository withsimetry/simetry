import type { NextRequest } from "next/server";
import { cookie, gateway } from "@/lib/gateway";

const headers = { "Cache-Control": "private, no-store" };
const none = (status: number) => new Response(null, { status, headers });

/** The first photo of a page that came from the server. As an address it can
 * start loading with the page instead of after its scripts. */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if ((req.headers.get("sec-fetch-site") ?? "same-origin") !== "same-origin")
    return none(403);
  const token = req.cookies.get(cookie("session_token"))?.value;
  if (!token) return none(401);
  const { id } = await params;
  if (!/^[a-zA-Z0-9_-]{1,90}$/.test(id)) return none(400);
  try {
    const photo = await gateway(`photos/${id}`, "GET", undefined, token);
    const type = photo.headers.get("Content-Type")?.split(";")[0] ?? "";
    if (!photo.ok) return none(photo.status);
    if (!["image/jpeg", "image/png"].includes(type)) return none(415);
    return new Response(photo.body, {
      headers: { ...headers, "Content-Type": type },
    });
  } catch {
    return none(503);
  }
}
