/**
 * Individual User Management API Routes
 * 
 * Handles operations on specific users
 */

import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth/rbac";
import { UserRepository } from "@/lib/db/repositories";
import { UpdateUserSchema } from "@/lib/db/validation";
import { hashPassword } from "@/lib/auth/password";

/**
 * GET /api/admin/users/[id]
 * Get a specific user by ID
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth();
    const { id } = await params;
    const targetUser = await UserRepository.getById(id);
    
    if (!targetUser) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }
    
    // Check school context permissions
    if (user.role !== "super_admin") {
      if (targetUser.school_id !== user.school_id) {
        return NextResponse.json(
          { error: "Access denied" },
          { status: 403 }
        );
      }
    }
    
    // Remove password hash from response
    const { password_hash, ...userWithoutPassword } = targetUser;
    
    return NextResponse.json({ user: userWithoutPassword });
  } catch (error) {
    console.error("Error fetching user:", error);
    return NextResponse.json(
      { error: "Unauthorized or failed to fetch user" },
      { status: 401 }
    );
  }
}

/**
 * PATCH /api/admin/users/[id]
 * Update a specific user
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth();
    const { id } = await params;
    const body = await request.json();
    
    // Get existing user
    const existingUser = await UserRepository.getById(id);
    if (!existingUser) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }
    
    // Check school context permissions
    if (user.role !== "super_admin") {
      if (existingUser.school_id !== user.school_id) {
        return NextResponse.json(
          { error: "Access denied" },
          { status: 403 }
        );
      }
    }
    
    // Validate request data
    const validatedData = UpdateUserSchema.parse(body);
    
    // Prevent privilege escalation
    if (user.role !== "super_admin" && validatedData.role === "super_admin") {
      return NextResponse.json(
        { error: "Cannot assign super admin role" },
        { status: 403 }
      );
    }
    
    // Handle password update if provided
    let updateData = { ...validatedData };
    if (body.password) {
      const passwordHash = await hashPassword(body.password);
      await UserRepository.updatePassword(id, passwordHash);
    }
    
    // Update user (excluding password which is handled separately)
    await UserRepository.update(id, updateData);
    
    // Get updated user (without password)
    const updatedUser = await UserRepository.getById(id);
    if (updatedUser) {
      const { password_hash, ...userWithoutPassword } = updatedUser;
      return NextResponse.json({ 
        message: "User updated successfully",
        user: userWithoutPassword 
      });
    }
    
    return NextResponse.json({ 
      message: "User updated successfully"
    });
    
  } catch (error) {
    console.error("Error updating user:", error);
    
    if (error instanceof Error && error.message.includes("validation")) {
      return NextResponse.json(
        { error: "Invalid user data", details: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: "Unauthorized or failed to update user" },
      { status: 401 }
    );
  }
}

/**
 * DELETE /api/admin/users/[id]
 * Deactivate a user (soft delete)
 */
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireAuth();
    const { id } = await params;
    
    // Get existing user
    const existingUser = await UserRepository.getById(id);
    if (!existingUser) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }
    
    // Check school context permissions
    if (user.role !== "super_admin") {
      if (existingUser.school_id !== user.school_id) {
        return NextResponse.json(
          { error: "Access denied" },
          { status: 403 }
        );
      }
    }
    
    // Prevent self-deactivation
    if (existingUser.id === user.id) {
      return NextResponse.json(
        { error: "Cannot deactivate your own account" },
        { status: 400 }
      );
    }
    
    // Deactivate user (soft delete)
    await UserRepository.deactivate(id);
    
    return NextResponse.json({ 
      message: "User deactivated successfully"
    });
    
  } catch (error) {
    console.error("Error deactivating user:", error);
    return NextResponse.json(
      { error: "Unauthorized or failed to deactivate user" },
      { status: 401 }
    );
  }
}