/**
 * CSRF Middleware
 * 
 * Reusable middleware for validating CSRF tokens on API routes.
 * Protects against Cross-Site Request Forgery attacks.
 */

import { NextRequest, NextResponse } from "next/server";
import { requiresCSRFProtection, validateCSRFToken } from "@/lib/auth/csrf";

/**
 * CSRF validation middleware for API routes
 * 
 * @param request - The incoming request
 * @returns NextResponse with error if CSRF validation fails, null if validation passes
 */
export function validateCSRF(request: NextRequest): NextResponse | null {
  // Only validate CSRF for mutating requests
  if (!requiresCSRFProtection(request.method)) {
    return null; // No validation needed for GET requests
  }

  // Validate CSRF token
  if (!validateCSRFToken(request)) {
    return NextResponse.json(
      { error: "Invalid CSRF token" },
      { status: 403 }
    );
  }

  return null; // Validation passed
}

/**
 * Higher-order function to wrap API route handlers with CSRF protection
 * 
 * @param handler - The API route handler function
 * @returns Wrapped handler with CSRF protection
 */
export function withCSRFProtection(
  handler: (request: NextRequest, ...args: any[]) => Promise<NextResponse>
) {
  return async (request: NextRequest, ...args: any[]): Promise<NextResponse> => {
    // Validate CSRF token
    const csrfError = validateCSRF(request);
    if (csrfError) {
      return csrfError;
    }

    // Call the original handler
    return handler(request, ...args);
  };
}

/**
 * Middleware function for use in API routes
 * Call this at the beginning of your API route handlers
 * 
 * @param request - The incoming request
 * @throws Response with 403 status if CSRF validation fails
 */
export async function requireCSRF(request: NextRequest): Promise<void> {
  const csrfError = validateCSRF(request);
  if (csrfError) {
    throw csrfError;
  }
}