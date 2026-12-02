import { NextResponse, type NextRequest } from "next/server";

// Cheap gate: the Go API is the real authority.
export function proxy(req: NextRequest) {
  const hasSession = req.cookies.has("ss_session");
  const { pathname } = req.nextUrl;
  if (!hasSession && pathname !== "/login") {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  if (hasSession && pathname === "/login") {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!api|_next|favicon.ico|.*\\..*).*)"] };