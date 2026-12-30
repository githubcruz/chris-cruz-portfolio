import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

import { portfolioRouteKind, requiresPortfolioPassword, isApiRoute, isAdminRoute, NOT_FOUND_REWRITE } from "./lib/portfolioRoutePolicy.mjs";
export async function middleware(request) {
 const { pathname } = request.nextUrl;
 // No publicly exposed portfolio passwords in source code.
 const passwordConfigured = Boolean(process.env.PORTFOLIO_PASSWORD && process.env.PORTFOLIO_SESSION_SECRET);
 const kind = portfolioRouteKind(pathname);
 if (kind === "access" || kind === "asset") return NextResponse.next();

 // The optional visitor gate still covers public pages, downloadable résumés
 // and unmatched URLs when explicitly enabled. Private routes always need it.
 const requirePassword = requiresPortfolioPassword(kind, process.env.PORTFOLIO_PASSWORD_REQUIRED === "true");
 if (requirePassword) {
  const token = passwordConfigured ? request.cookies.get("portfolio_access")?.value : undefined;
  let allowed = false;
  if (token) {
   try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(process.env.PORTFOLIO_SESSION_SECRET), { issuer: "chris-cruz-portfolio" });
    allowed = payload.access === "granted";
   } catch {}
  }
  if (!allowed) {
   if (isApiRoute(pathname)) return NextResponse.json({error:"Unauthorized"},{status:401});
   const url = new URL("/portfolio-access", request.url);
   if (pathname !== "/") url.searchParams.set("next", pathname);
   return NextResponse.redirect(url);
  }
 }

 // Retain the separate admin login gate.
 if (isAdminRoute(pathname) && pathname !== "/admin/login" && pathname !== "/admin/login/") {
  const token = request.cookies.get("admin_token")?.value;
  if (!token) return NextResponse.redirect(new URL("/admin/login", request.url));
  try {
   await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET));
  } catch {
   const response = NextResponse.redirect(new URL("/admin/login", request.url));
   response.cookies.delete("admin_token");
   return response;
  }
 }
 // An unmatched URL remains in the address bar; the existing project
 // notFound() renders the real 404 page. New unknown routes stay fail-closed.
 if (kind === "not-found") return NextResponse.rewrite(new URL(NOT_FOUND_REWRITE, request.url));
 return NextResponse.next();
}
export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };
