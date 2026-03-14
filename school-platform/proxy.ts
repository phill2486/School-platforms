/**
 * NextAuth.js Middleware for Route Protection
 * 
 * Protects admin routes and API endpoints with authentication.
 * Automatically redirects unauthenticated users to login page.
 * 
 * Protected Routes:
 * - /admin/* - Admin dashboard and management pages
 * - /api/admin/* - Admin API endpoints
 * 
 * Public Routes:
 * - /admin/login - Login page (accessible without authentication)
 * - /admin/error - Error page (accessible without authentication)
 * - All other routes remain public
 */

import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token
    },
    pages: {
      signIn: "/admin/login",
    }
  }
);

export const config = {
  matcher: [
    "/admin/((?!login|error).*)",
    "/api/admin/:path*"
  ]
};