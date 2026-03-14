/**
 * School Settings API Route
 * 
 * Handles updating school profile information with proper
 * authentication and authorization checks.
 */

import { NextRequest, NextResponse } from "next/server";
import { withPermission, requireSchoolContext } from "@/lib/auth/rbac";
import { SchoolRepository } from "@/lib/db/repositories";
import { UpdateSchoolSchema } from "@/lib/db/validation";

/**
 * PUT /api/admin/schools/[id]
 * Update school settings
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return withPermission("MANAGE_SCHOOL_SETTINGS", async (user) => {
    try {
      const { id } = await params;
      const body = await request.json();
      
      // Verify school context - users can only edit their own school
      const schoolId = await requireSchoolContext(id);
      
      // Validate update data
      const validatedData = UpdateSchoolSchema.parse(body);
      
      // Update school
      const updatedRows = await SchoolRepository.update(schoolId, validatedData);
      
      if (updatedRows === 0) {
        return NextResponse.json(
          { error: "School not found or no changes made" },
          { status: 404 }
        );
      }
      
      // Get updated school
      const school = await SchoolRepository.getById(schoolId);
      
      return NextResponse.json({ 
        message: "School settings updated successfully",
        school 
      });
      
    } catch (error) {
      console.error("Error updating school settings:", error);
      
      if (error instanceof Error && error.message.includes("validation")) {
        return NextResponse.json(
          { error: "Invalid school data" },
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
        { error: "Failed to update school settings" },
        { status: 500 }
      );
    }
  });
}