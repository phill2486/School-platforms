/**
 * Programs API Routes
 * 
 * Handles CRUD operations for programs with proper authentication,
 * authorization, and school context isolation.
 */

import { NextRequest, NextResponse } from "next/server";
import { withPermission, requireSchoolContext } from "@/lib/auth/rbac";
import { ProgramRepository } from "@/lib/db/repositories";
import { CreateProgramSchema } from "@/lib/db/validation";

/**
 * GET /api/admin/programs
 * Get all programs for the user's school
 */
export async function GET(request: NextRequest) {
  return withPermission("MANAGE_PROGRAMS", async (user) => {
    try {
      const schoolId = await requireSchoolContext();
      const programs = await ProgramRepository.getBySchoolId(schoolId);
      
      return NextResponse.json({ programs });
    } catch (error) {
      console.error("Error fetching programs:", error);
      return NextResponse.json(
        { error: "Failed to fetch programs" },
        { status: 500 }
      );
    }
  });
}

/**
 * POST /api/admin/programs
 * Create a new program
 */
export async function POST(request: NextRequest) {
  return withPermission("MANAGE_PROGRAMS", async (user) => {
    try {
      const body = await request.json();
      
      // Validate request data
      const validatedData = CreateProgramSchema.parse(body);
      
      // Ensure school context matches user's school
      const schoolId = await requireSchoolContext(validatedData.school_id);
      
      // Create program
      const programId = await ProgramRepository.create({
        ...validatedData,
        school_id: schoolId
      });
      
      // Get created program
      const program = await ProgramRepository.getById(programId);
      
      return NextResponse.json({ 
        message: "Program created successfully",
        program 
      }, { status: 201 });
      
    } catch (error) {
      console.error("Error creating program:", error);
      
      if (error instanceof Error && error.message.includes("validation")) {
        return NextResponse.json(
          { error: "Invalid program data" },
          { status: 400 }
        );
      }
      
      return NextResponse.json(
        { error: "Failed to create program" },
        { status: 500 }
      );
    }
  });
}