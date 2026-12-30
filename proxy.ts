import { NextResponse, type NextRequest } from "next/server";

const DRAFT_BYPASS_COOKIE = "__prerender_bypass";
const DRAFT_OFF_PARAM = "cms_draft";

export function proxy(request: NextRequest) {
  if (!request.cookies.has(DRAFT_BYPASS_COOKIE)) return NextResponse.next();
  if (request.nextUrl.searchParams.get(DRAFT_OFF_PARAM) === "off") return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = url.pathname === "/" ? "/next/draft" : `/next/draft${url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|admin|_next|next/|favicon\\.ico|.*\\..*).*)"],
};
