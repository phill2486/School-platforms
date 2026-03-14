/**
 * NextAuth Configuration Tests
 * 
 * Tests the NextAuth.js configuration setup
 */

import { describe, it, expect } from '@jest/globals';
import { authOptions } from '../config';

describe('NextAuth Configuration', () => {
  it('should have credentials provider configured', () => {
    expect(authOptions.providers).toBeDefined();
    expect(authOptions.providers.length).toBeGreaterThan(0);
    
    const credentialsProvider = authOptions.providers[0];
    expect(credentialsProvider.id).toBe('credentials');
  });

  it('should use JWT session strategy', () => {
    expect(authOptions.session?.strategy).toBe('jwt');
  });

  it('should have 24 hour session max age', () => {
    expect(authOptions.session?.maxAge).toBe(24 * 60 * 60);
  });

  it('should have custom pages configured', () => {
    expect(authOptions.pages?.signIn).toBe('/admin/login');
    expect(authOptions.pages?.error).toBe('/admin/error');
  });

  it('should have JWT callback defined', () => {
    expect(authOptions.callbacks?.jwt).toBeDefined();
    expect(typeof authOptions.callbacks?.jwt).toBe('function');
  });

  it('should have session callback defined', () => {
    expect(authOptions.callbacks?.session).toBeDefined();
    expect(typeof authOptions.callbacks?.session).toBe('function');
  });

  it('should use NEXTAUTH_SECRET from environment', () => {
    expect(authOptions.secret).toBe(process.env.NEXTAUTH_SECRET);
  });
});

describe('NextAuth Callbacks', () => {
  it('should add custom fields to JWT token', async () => {
    const jwtCallback = authOptions.callbacks?.jwt;
    
    if (!jwtCallback) {
      throw new Error('JWT callback not defined');
    }

    const mockUser = {
      id: 'user_123',
      email: 'test@example.com',
      name: 'Test User',
      role: 'school_admin' as const,
      school_id: 'school_456',
    };

    const mockToken = {
      sub: 'user_123',
      email: 'test@example.com',
      name: 'Test User',
      id: 'user_123',
      role: 'school_admin',
      school_id: 'school_456',
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60,
      jti: 'jwt_123',
    };

    const result = await jwtCallback({
      token: mockToken,
      user: mockUser,
      account: null,
      trigger: 'signIn',
      isNewUser: false,
      session: undefined,
    });

    expect(result.sub).toBe('user_123');
    expect(result.role).toBe('school_admin');
    expect(result.school_id).toBe('school_456');
  });

  it('should add custom fields to session', async () => {
    const sessionCallback = authOptions.callbacks?.session;
    
    if (!sessionCallback) {
      throw new Error('Session callback not defined');
    }

    const mockSession = {
      user: {
        id: '',
        email: 'test@example.com',
        name: 'Test User',
        role: '',
        school_id: '',
      } as any,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    };

    const mockToken = {
      sub: 'user_123',
      id: 'user_123',
      email: 'test@example.com',
      name: 'Test User',
      role: 'school_admin',
      school_id: 'school_456',
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60,
      jti: 'jwt_123',
    };

    const result = await sessionCallback({
      session: mockSession,
      token: mockToken,
      user: undefined as any,
      newSession: undefined,
      trigger: 'update',
    });

    expect((result.user as any)?.id).toBe('user_123');
    expect((result.user as any)?.role).toBe('school_admin');
    expect((result.user as any)?.school_id).toBe('school_456');
  });
});
