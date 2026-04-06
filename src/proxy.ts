import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  if (pathname === "/mumtaz-login" && token) {
    try {
      jwt.verify(token, process.env.JWT_SECRET_KEY!);
      return NextResponse.redirect(new URL("/admin", request.url));
    } catch (err) {
      console.log(err);
    }
  }

  if (pathname.startsWith("/admin")) {
    if (!token) {
      return NextResponse.redirect(new URL("/mumtaz-login", request.url));
    }

    try {
      jwt.verify(token, process.env.JWT_SECRET_KEY!);
      return NextResponse.next();
    } catch (err) {
      const res = NextResponse.redirect(new URL("/mumtaz-login", request.url));
      res.cookies.delete("token");
      return res;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/mumtaz-login", "/admin/:path*"],
};
