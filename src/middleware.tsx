// middleware.ts
import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("auth_token");

  const protectedPaths = ["/", "/profile", "/dashboard"];
  const isProtectedPath = protectedPaths.includes(request.nextUrl.pathname);

  // A log to help you debug:
  console.log(`Middleware running for ${request.nextUrl.pathname}. Token present: ${!!token}`);

  if (isProtectedPath && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  
  // If the user is on the login page but is already authenticated, redirect to the dashboard.
  if (request.nextUrl.pathname === "/login" && token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Allow the request to continue.
  return NextResponse.next();
}

// Configure which paths the middleware should apply to
export const config = {
  matcher: ["/", "/profile", "/dashboard"],
};