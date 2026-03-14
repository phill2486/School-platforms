/**
 * Individual Program API Routes
 * 
 * Handles operations on specific programs (GET, PUT, DELETE)
 * with proper authentication and school context validation.
 */

import { NextRequest, NextResponse } from "next/server";
import { withPermission, requireSchoolContext } from "@/lib/auth/rbac";
import { ProgramRepository } from "@/lib/db/repositories";
import { UpdateProgramSchema } from "@/lib/db/validation";

/**
 * GET /api/admin/programs/[id]
 * Get a specific program by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return withPermission("MANAGE_PROGRAMS", async (user) => {
    try {
      const { id } = await params;
      const program = await ProgramRepository.getById(id);
      
      if (!program) {
        return NextResponse.json(
          { error: "Program not found" },
          { status: 404 }
        );
      }
      
      // Verify school context
      await requireSchoolContext(program.school_id);
      
      return NextResponse.json({ program });
    } catch (error) {
      console.error("Error fetching program:", error);
      
      if (error instanceof Error && error.message.includes("Access denied")) {
        return NextResponse.json(
          { error: "Access denied" },
          { status: 403 }
        );
      }
      
      return NextResponse.json(
        { error: "Failed to fetch program" },
        { status: 500 }
      );
    }
  });
}

/**
 * PUT /api/admin/programs/[id]
 * Update a specific program
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return withPermission("MANAGE_PROGRAMS", async (user) => {
    try {
      const { id } = await params;
      const body = await request.json();
      
      // Get existing program to verify ownership
      const existingProgram = await ProgramRepository.getById(id);
      if (!existingProgram) {
        return NextResponse.json(
          { error: "Program not found" },
          { status: 404 }
        );
      }
      
      // Verify school context
      await requireSchoolContext(existingProgram.school_id);
      
      // Validate update data
      const validatedData = UpdateProgramSchema.parse(body);
      
      // Update program
      const updatedRows = await ProgramRepository.update(id, validatedData);
      
      if (updatedRows === 0) {
        return NextResponse.json(
          { error: "Program not found or no changes made" },
          { status: 404 }
        );
      }
      
      // Get updated program
      const program = await ProgramRepository.getById(id);
      
      return NextResponse.json({ 
        message: "Program updated successfully",
        program 
      });
      
    } catch (error) {
      console.error("Error updating program:", error);
      
      if (error instanceof Error && error.message.includes("validation")) {
        return NextResponse.json(
          { error: "Invalid program data" },
          { status: 400 }
        );
      }
      
      if (error instanceof Error && error.message.includes("Access denied")) {
        return NextResponse.json(
          { error: "Access denied" },
          { status: 403 }
        );
      }
      
      return NextResponse.json(
        { error: "Failed to update program" },
        { status: 500 }
      );
    }
  });
}

/**
 * DELETE /api/admin/programs/[id]
 * Delete a specific program
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return withPermission("MANAGE_PROGRAMS", async (user) => {
    try {
      const { id } = await params;
      
      // Get existing program to verify ownership
      const existingProgram = await ProgramRepository.getById(id);
      if (!existingProgram) {
        return NextResponse.json(
          { error: "Program not found" },
          { status: 404 }
        );
      }
      
      // Verify school context
      await requireSchoolContext(existingProgram.school_id);
      
      // Only school_admin and super_admin can delete programs
      if (!["super_admin", "school_admin"].includes(user.role)) {
        return NextResponse.json(
          { error: "Insufficient permissions to delete programs" },
          { status: 403 }
        );
      }
      
      // Delete program
      const deletedRows = await ProgramRepository.delete(id);
      
      if (deletedRows === 0) {
        return NextResponse.json(
          { error: "Program not found" },
          { status: 404 }
        );
      }
      
      return NextResponse.json({ 
        message: "Program deleted successfully" 
      });
      
    } catch (error) {
      console.error("Error deleting program:", error);
      
      if (error instanceof Error && error.message.includes("Access denied")) {
        return NextResponse.json(
          { error: "Access denied" },
          { status: 403 }
        );
      }
      
      return NextResponse.json(
        { error: "Failed to delete program" },
        { status: 500 }
      );
    }
  });
}