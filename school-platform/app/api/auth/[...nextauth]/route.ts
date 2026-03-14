/**
 * NextAuth.js API Route Handler
 * 
 * Handles all authentication requests:
 * - /api/auth/signin - Sign in
 * - /api/auth/signout - Sign out
 * - /api/auth/session - Get session
 * - /api/auth/csrf - Get CSRF token
 * - /api/auth/providers - Get available providers
 * 
 * Requirements: 2.1, 2.5
 */

import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth/config';

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
