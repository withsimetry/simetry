import { type NextRequest, NextResponse } from "next/server";
import { cookie } from "@/lib/gateway";

/** A signed-out visitor signs in first and then lands on the screen asked for. */
export function proxy(req: NextRequest) {
  if (req.cookies.has(cookie("session_token"))) return NextResponse.next();
  const { pathname, search } = req.nextUrl;
  const to = new URL("/", req.url);
  to.searchParams.set("next", pathname + search);
  return NextResponse.redirect(to);
}
export const config = {
  matcher: [
    "/friends/:path*",
    "/likes/:path*",
    "/date/:path*",
    "/chats/:path*",
    "/profile/:path*",
    "/settings/:path*",
  ],
};
