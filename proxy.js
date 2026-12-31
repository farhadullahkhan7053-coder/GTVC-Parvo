import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/admin") || pathname === "/admin/login") return NextResponse.next();
  const token = request.cookies.get("gpiw_admin")?.value;
  if (!token) return NextResponse.redirect(new URL("/admin/login", request.url));
  try {
    const secret=process.env.JWT_SECRET;
    if(process.env.NODE_ENV==="production"&&(!secret||secret.length<32||secret==="replace-with-a-long-random-secret"))throw Error("Admin not configured");
    const {payload}=await jwtVerify(token,new TextEncoder().encode(secret||"development-secret-change-me"));
    if(payload.role!=="admin")throw Error("Unauthorized");
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
}

export const config = { matcher: ["/admin/:path*"] };

