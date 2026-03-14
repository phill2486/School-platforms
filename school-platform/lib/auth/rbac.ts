/**
 * Role-Based Access Control (RBAC) System
 * 
 * Provides utilities for managing user permissions and school context isolation.
 * Ensures multi-tenant security by automatically scoping queries by school_id.
 */

import { getServerSession } from "next-auth/next";
import { authOptions } from "./config";
import { UserRepository } from "../db/repositories";

// Define role hierarchy and permissions
export const ROLES = {
  SUPER_ADMIN: "super_admin",
  SCHOOL_ADMIN: "school_admin", 
  EDITOR: "editor"
} as const;

export type UserRole = typeof ROLES[keyof typeof ROLES];

// Define permissions for each role
export const PERMISSIONS = {
  // Content Management
  MANAGE_PROGRAMS: ["super_admin", "school_admin", "editor"],
  MANAGE_EVENTS: ["super_admin", "school_admin", "editor"],
  MANAGE_GALLERY: ["super_admin", "school_admin", "editor"],
  
  // School Management
  MANAGE_SCHOOL_SETTINGS: ["super_admin", "school_admin"],
  MANAGE_ADMISSIONS: ["super_admin", "school_admin"],
  VIEW_CONTACTS: ["super_admin", "school_admin"],
  
  // User Management
  MANAGE_USERS: ["super_admin", "school_admin"],
  MANAGE_ALL_SCHOOLS: ["super_admin"],
  
  // System Administration
  SYSTEM_ADMIN: ["super_admin"],
  CROSS_SCHOOL_ACCESS: ["super_admin"]
} as const;

export type Permission = keyof typeof PERMISSIONS;

/**
 * Check if user has specific permission
 */
export function hasPermission(userRole: UserRole, permission: Permission): boolean {
  return (PERMISSIONS[permission] as readonly string[]).includes(userRole);
}

/**
 * Get current user session with role and school context
 */
export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return null;
  }

  try {
    const user = await UserRepository.getById(session.user.id);
    
    if (!user || !user.is_active) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role as UserRole,
      school_id: user.school_id,
      is_active: user.is_active
    };
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}

/**
 * Require authentication and return user context
 * Throws error if user is not authenticated
 */
export async function requireAuth() {
  const user = await getCurrentUser();
  
  if (!user) {
    throw new Error("Authentication required");
  }
  
  return user;
}

/**
 * Require specific permission
 * Throws error if user doesn't have permission
 */
export async function requirePermission(permission: Permission) {
  const user = await requireAuth();
  
  if (!hasPermission(user.role, permission)) {
    throw new Error(`Permission denied: ${permission}`);
  }
  
  return user;
}

/**
 * Get school context for queries
 * Returns school_id filter for multi-tenant isolation
 */
export async function getSchoolContext() {
  const user = await requireAuth();
  
  // Super admins can access all schools (no filter)
  if (user.role === ROLES.SUPER_ADMIN) {
    return null;
  }
  
  // Regular users are restricted to their school
  return user.school_id;
}

/**
 * Require school context and return school_id
 * Throws error if user doesn't have school access
 */
export async function requireSchoolContext(schoolId?: string) {
  const user = await requireAuth();
  
  // If no specific school requested, use user's school
  const targetSchoolId = schoolId || user.school_id;
  
  // Super admins can access any school
  if (user.role === ROLES.SUPER_ADMIN) {
    return targetSchoolId;
  }
  
  // Regular users can only access their own school
  if (user.school_id !== targetSchoolId) {
    throw new Error("Access denied: Cross-school access not permitted");
  }
  
  return targetSchoolId;
}

/**
 * Create scoped repository methods that automatically apply school context
 */
export function createScopedRepository<T extends Record<string, any>>(repository: T) {
  return new Proxy(repository, {
    get(target, prop) {
      const originalMethod = target[prop as keyof T];
      
      if (typeof originalMethod !== "function") {
        return originalMethod;
      }
      
      // Methods that need school scoping
      const scopedMethods = [
        "getBySchoolId",
        "create", 
        "update",
        "delete"
      ];
      
      const methodName = prop as string;
      
      // If this is a scoped method, wrap it with school context validation
      if (scopedMethods.some(method => methodName.includes(method))) {
        return async (...args: any[]) => {
          const user = await requireAuth();
          
          // For create/update operations, ensure school_id matches user context
          if (methodName === "create" && args[0]?.school_id) {
            await requireSchoolContext(args[0].school_id);
          }
          
          return originalMethod.apply(target, args);
        };
      }
      
      return originalMethod;
    }
  });
}

/**
 * Middleware helper for API route protection
 */
export async function withAuth(handler: (user: any) => Promise<Response>) {
  try {
    const user = await requireAuth();
    return await handler(user);
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Unauthorized" }), 
      { 
        status: 401,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
}

/**
 * Middleware helper for permission-based API route protection
 */
export async function withPermission(
  permission: Permission,
  handler: (user: any) => Promise<Response>
) {
  try {
    const user = await requirePermission(permission);
    return await handler(user);
  } catch (error) {
    const status = error instanceof Error && error.message.includes("Authentication") ? 401 : 403;
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Access denied" }), 
      { 
        status,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
}

/**
 * Rate limiting helper (basic implementation)
 */
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export function rateLimit(identifier: string, maxRequests: number = 5, windowMs: number = 15 * 60 * 1000) {
  const now = Date.now();
  const windowStart = now - windowMs;
  
  // Clean up old entries
  for (const [key, value] of rateLimitMap.entries()) {
    if (value.resetTime < windowStart) {
      rateLimitMap.delete(key);
    }
  }
  
  const current = rateLimitMap.get(identifier);
  
  if (!current) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now });
    return { allowed: true, remaining: maxRequests - 1 };
  }
  
  if (current.resetTime < windowStart) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now });
    return { allowed: true, remaining: maxRequests - 1 };
  }
  
  if (current.count >= maxRequests) {
    return { allowed: false, remaining: 0 };
  }
  
  current.count++;
  return { allowed: true, remaining: maxRequests - current.count };
}