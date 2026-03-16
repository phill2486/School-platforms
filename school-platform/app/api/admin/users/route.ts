/**
 * User Management API Routes
 * 
 * Handles CRUD operations for users with proper authentication and school isolation
 */

import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth/rbac";
import { UserRepository } from "@/lib/db/repositories";
import { CreateUserSchema } from "@/lib/db/validation";
import { hashPassword } from "@/lib/auth/password";

/**
 * GET /api/admin/users
 * Get users for the current user's school context
 */
export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth();
    
    // Get pagination parameters
    const page = Number(request.nextUrl.searchParams.get("page") || 1);
    const pageSize = Number(request.nextUrl.searchParams.get("pageSize") || 20);
    const role = request.nextUrl.searchParams.get("role") || undefined;
    
    let users;
    if (user.role === "super_admin") {
      // Super admin can see all users
      users = await UserRepository.getAll(page, pageSize, role);
    } else {
      // School admin can only see users in their school
      users = await UserRepository.getBySchoolId(user.school_id, page, pageSize, role);
    }
    
    // Remove password hashes from response
    const sanitizedUsers = users.map(u => {
      const { password_hash, ...userWithoutPassword } = u;
      return userWithoutPassword;
    });
    
    return NextResponse.json({ users: sanitizedUsers });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { error: "Unauthorized or failed to fetch users" },
      { status: 401 }
    );
  }
}

/**
 * POST /api/admin/users
 * Create a new user
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth();
    const body = await request.json();
    
    // Validate request data
    const validatedData = CreateUserSchema.parse(body);
    
    // Ensure school context matches user's permissions
    let targetSchoolId = validatedData.school_id;
    if (user.role !== "super_admin") {
      // Non-super admins can only create users in their own school
      targetSchoolId = user.school_id;
      validatedData.school_id = targetSchoolId;
    }
    
    // Prevent privilege escalation
    if (user.role !== "super_admin" && validatedData.role === "super_admin") {
      return NextResponse.json(
        { error: "Cannot create super admin users" },
        { status: 403 }
      );
    }
    
    // Hash password
    const passwordHash = await hashPassword(validatedData.password);
    
    // Create user
    const userId = await UserRepository.create({
      school_id: targetSchoolId,
      email: validatedData.email,
      password_hash: passwordHash,
      role: validatedData.role,
      name: validatedData.name,
      is_active: true
    });
    
    // Get created user (without password)
    const createdUser = await UserRepository.getById(userId);
    if (createdUser) {
      const { password_hash, ...userWithoutPassword } = createdUser;
      return NextResponse.json({ 
        message: "User created successfully",
        user: userWithoutPassword 
      }, { status: 201 });
    }
    
    return NextResponse.json({ 
      message: "User created successfully",
      userId 
    }, { status: 201 });
    
  } catch (error) {
    console.error("Error creating user:", error);
    
    if (error instanceof Error) {
      if (error.message.includes("validation")) {
        return NextResponse.json(
          { error: "Invalid user data", details: error.message },
          { status: 400 }
        );
      }
      if (error.message.includes("duplicate") || error.message.includes("unique")) {
        return NextResponse.json(
          { error: "Email already exists for this school" },
          { status: 409 }
        );
      }
    }
    
    return NextResponse.json(
      { error: "Unauthorized or failed to create user" },
      { status: 401 }
    );
  }
}