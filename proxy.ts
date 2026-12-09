import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// The site sits behind Cloudflare (Access on /admin), but Vercel still
// answers directly on *.vercel.app — a way around it. Cloudflare adds this
// secret header to every request it forwards (Rules → Transform Rules →
// Modify Request Header), so a request without it didn't come through
// Cloudflare and is refused. Production only: previews have no domain
// behind Cloudflare. No-op until ORIGIN_SECRET is set.
const ORIGIN_SECRET = process.env.ORIGIN_SECRET;
const enforceOrigin =
  Boolean(ORIGIN_SECRET) && process.env.VERCEL_ENV === "production";

// The admin and API have no locale; they pass through only for the check
// above.
const SKIP_INTL = /^\/(admin|api)(\/|$)/;

export default function proxy(request: NextRequest) {
  if (
    enforceOrigin &&
    request.headers.get("x-origin-secret") !== ORIGIN_SECRET
  ) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  if (SKIP_INTL.test(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  return intl(request);
}

export const config = {
  // Everything except Next's build assets and files with an extension
  // (public/, robots.txt, sitemap.xml, icons) — those are public anyway.
  matcher: ["/((?!_next|.*\\..*).*)"],
};
