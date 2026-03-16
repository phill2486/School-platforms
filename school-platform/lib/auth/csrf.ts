/**
 * CSRF Protection Service
 * 
 * Provides Cross-Site Request Forgery protection using secure tokens.
 * Tokens are stored in httpOnly cookies and validated on mutating requests.
 */

import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

/**
 * CSRF token cookie configuration
 */
const CSRF_COOKIE_NAME = "csrf-token";
const CSRF_HEADER_NAME = "x-csrf-token";
const CSRF_TOKEN_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

/**
 * Generate a new CSRF token using crypto.randomUUID()
 */
export function generateCSRFToken(): string {
  return crypto.randomUUID();
}

/**
 * Set CSRF token in httpOnly cookie
 */
export function setCSRFToken(response: NextResponse): string {
  const token = generateCSRFToken();
  
  response.cookies.set(CSRF_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: CSRF_TOKEN_EXPIRY / 1000, // Convert to seconds
    path: "/",
  });
  
  return token;
}

/**
 * Get CSRF token from cookie
 */
export function getCSRFTokenFromCookie(request: NextRequest): string | null {
  return request.cookies.get(CSRF_COOKIE_NAME)?.value || null;
}

/**
 * Get CSRF token from request header
 */
export function getCSRFTokenFromHeader(request: NextRequest): string | null {
  return request.headers.get(CSRF_HEADER_NAME);
}

/**
 * Validate CSRF token from request
 */
export function validateCSRFToken(request: NextRequest): boolean {
  const cookieToken = getCSRFTokenFromCookie(request);
  const headerToken = getCSRFTokenFromHeader(request);
  
  // Both tokens must exist and match
  if (!cookieToken || !headerToken) {
    return false;
  }
  
  return cookieToken === headerToken;
}

/**
 * Check if request method requires CSRF protection
 */
export function requiresCSRFProtection(method: string): boolean {
  return ["POST", "PATCH", "PUT", "DELETE"].includes(method.toUpperCase());
}

/**
 * Server-side function to get CSRF token for injection into pages
 */
export async function getServerCSRFToken(): Promise<string> {
  const cookieStore = await cookies();
  const existingToken = cookieStore.get(CSRF_COOKIE_NAME)?.value;
  
  if (existingToken) {
    return existingToken;
  }
  
  // Generate new token if none exists
  const newToken = generateCSRFToken();
  
  // Set the cookie (this will be sent with the response)
  cookieStore.set(CSRF_COOKIE_NAME, newToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: CSRF_TOKEN_EXPIRY / 1000,
    path: "/",
  });
  
  return newToken;
}

/**
 * Create a CSRF-protected response with token
 */
export function createCSRFResponse(data: any, status: number = 200): NextResponse {
  const response = NextResponse.json(data, { status });
  setCSRFToken(response);
  return response;
}