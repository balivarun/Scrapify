/*
 This middleware ensures that only authenticated users can access your
  core scraping functionality while keeping the landing and authentication
  pages publicly accessible.

  Step-by-step execution:

  1. Check if route is protected: isProtectedRoute(req)
    - If user visits /scrape → true (protected)
    - If user visits / → false (public)
  2. Get authentication status: await auth()
    - Returns user object if authenticated
    - Returns null/undefined if not authenticated
  3. Check for user ID: !authObj.userId
    - If no userId → user is not authenticated
  4. Redirect to sign-in:
    - Creates sign-in URL: /sign-in
    - Adds redirect parameter: ?redirect_url=/scrape/123
    - User will be sent back to original page after signing in


*/


import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher([
  '/scrape(.*)',
  '/history(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    const authObj = await auth();
    if (!authObj.userId) {
      const signInUrl = new URL('/sign-in', req.url);
      signInUrl.searchParams.set('redirect_url', req.url);
      return NextResponse.redirect(signInUrl);
    }
  }
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};