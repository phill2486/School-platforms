/**
 * Gallery Item API Routes
 * 
 * Handles individual gallery operations
 */

import { NextRequest, NextResponse } from "next/server";
import { withPermission, requireSchoolContext } from "@/lib/auth/rbac";
import { GalleryRepository } from "@/lib/db/repositories";
import { UpdateGallerySchema } from "@/lib/db/validation";

/**
 * PUT /api/admin/gallery/[id]
 * Update gallery
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return withPermission("MANAGE_GALLERY", async (user) => {
    try {
      const { id } = await params;
      const body = await request.json();
      
      // Get existing gallery to verify school ownership
      const existingGallery = await GalleryRepository.getById(id);
      if (!existingGallery) {
        return NextResponse.json(
          { error: "Gallery not found" },
          { status: 404 }
        );
      }
      
      // Verify school context
      await requireSchoolContext(existingGallery.school_id);
      
      // Validate update data
      const validatedData = UpdateGallerySchema.parse(body);
      
      // Update gallery
      const updatedRows = await GalleryRepository.update(id, validatedData);
      
      if (updatedRows === 0) {
        return NextResponse.json(
          { error: "Gallery not found or no changes made" },
          { status: 404 }
        );
      }
      
      // Get updated gallery
      const gallery = await GalleryRepository.getById(id);
      
      return NextResponse.json({ 
        message: "Gallery updated successfully",
        gallery 
      });
      
    } catch (error) {
      console.error("Error updating gallery:", error);
      
      if (error instanceof Error && error.message.includes("validation")) {
        return NextResponse.json(
          { error: "Invalid gallery data" },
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
        { error: "Failed to update gallery" },
        { status: 500 }
      );
    }
  });
}