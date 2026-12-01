import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";

const digest = (s: string) => createHash("sha256").update(s).digest();

/**
 * Keeps the unpublished concept private: every request needs SITE_PASSWORD
 * (any username, set at build and run time). Open only in `npm run dev`; a build without a password
 * stays locked. To make the site public, delete this file and SITE_PASSWORD.
 */
export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV === "development") return NextResponse.next();

  const expected = process.env.SITE_PASSWORD;
  if (!expected) return new NextResponse("Site locked: SITE_PASSWORD is not set.", { status: 503 });

  const [scheme, token = ""] = (request.headers.get("authorization") ?? "").split(" ");
  if (scheme.toLowerCase() === "basic") {
    const credentials = Buffer.from(token, "base64").toString("utf8");
    const given = credentials.slice(credentials.indexOf(":") + 1);
    if (timingSafeEqual(digest(given), digest(expected))) return NextResponse.next();
  }

  return new NextResponse("Password required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Silong preview", charset="UTF-8"', "Cache-Control": "no-store" },
  });
}
