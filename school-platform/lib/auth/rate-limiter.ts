/**
 * Rate Limiter for Authentication Endpoints
 * 
 * Limits login attempts to prevent brute force attacks.
 * Uses in-memory cache for development; Upstash/Redis for production.
 */

import type { NextRequest } from 'next/server';

const ATTEMPT_LIMIT = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

// Simple in-memory store (replace with Redis/Upstash for production)
const attempts: Record<string, { count: number; expires: number }> = {};

export function checkRateLimit(req: NextRequest): boolean {
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
  const now = Date.now();

  if (!attempts[ip] || now > attempts[ip].expires) {
    attempts[ip] = { count: 1, expires: now + WINDOW_MS };
    return true;
  }

  if (attempts[ip].count >= ATTEMPT_LIMIT) {
    return false;
  }

  attempts[ip].count++;
  return true;
}

export function resetRateLimit(req: NextRequest): void {
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
  delete attempts[ip];
}
