/**
 * Session Management Utilities
 * 
 * Provides helper functions for managing user sessions:
 * - Getting current session
 * - Checking authentication status
 * - Validating user roles
 * 
 * Requirements: 2.2, 3.3, 4.4
 */

import { getServerSession } from 'next-auth/next';
import { authOptions } from './config';

/**
 * Get the current user session on the server side
 * 
 * @returns The current session or null if not authenticated
 */
export async function getSession() {
  return await getServerSession(authOptions);
}

/**
 * Get the current authenticated user
 * 
 * @returns The current user or null if not authenticated
 */
export async function getCurrentUser() {
  const session = await getSession();
  return session?.user || null;
}

/**
 * Check if the current user is authenticated
 * 
 * @returns True if authenticated, false otherwise
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession();
  return !!session?.user;
}

/**
 * Check if the current user has a specific role
 * 
 * @param role - The role to check
 * @returns True if user has the role, false otherwise
 */
export async function hasRole(role: string): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === role;
}

/**
 * Check if the current user is a super admin
 * 
 * @returns True if user is super admin, false otherwise
 */
export async function isSuperAdmin(): Promise<boolean> {
  return await hasRole('super_admin');
}

/**
 * Check if the current user is a school admin
 * 
 * @returns True if user is school admin, false otherwise
 */
export async function isSchoolAdmin(): Promise<boolean> {
  return await hasRole('school_admin');
}

/**
 * Check if the current user is an editor
 * 
 * @returns True if user is editor, false otherwise
 */
export async function isEditor(): Promise<boolean> {
  return await hasRole('editor');
}

/**
 * Check if the current user can access a specific school
 * 
 * @param schoolId - The school ID to check access for
 * @returns True if user can access the school, false otherwise
 */
export async function canAccessSchool(schoolId: string): Promise<boolean> {
  const user = await getCurrentUser();
  
  if (!user) {
    return false;
  }

  // Super admins can access all schools
  if (user.role === 'super_admin') {
    return true;
  }

  // Other roles can only access their assigned school
  return user.school_id === schoolId;
}

/**
 * Require authentication - throws error if not authenticated
 * Use in server components and API routes
 * 
 * @throws Error if not authenticated
 * @returns The current user
 */
export async function requireAuth() {
  const user = await getCurrentUser();
  
  if (!user) {
    throw new Error('Authentication required');
  }
  
  return user;
}

/**
 * Require specific role - throws error if user doesn't have the role
 * 
 * @param role - The required role
 * @throws Error if user doesn't have the role
 * @returns The current user
 */
export async function requireRole(role: string) {
  const user = await requireAuth();
  
  if (user.role !== role) {
    throw new Error(`Role ${role} required`);
  }
  
  return user;
}

/**
 * Require super admin role
 * 
 * @throws Error if user is not super admin
 * @returns The current user
 */
export async function requireSuperAdmin() {
  return await requireRole('super_admin');
}

/**
 * Require school access - throws error if user can't access the school
 * 
 * @param schoolId - The school ID to check access for
 * @throws Error if user can't access the school
 * @returns The current user
 */
export async function requireSchoolAccess(schoolId: string) {
  const user = await requireAuth();
  
  const hasAccess = await canAccessSchool(schoolId);
  if (!hasAccess) {
    throw new Error(`Access denied to school ${schoolId}`);
  }
  
  return user;
}
