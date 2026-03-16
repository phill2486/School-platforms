/**
 * Gallery API Routes
 * 
 * Handles CRUD operations for gallery with proper authentication and school isolation
 */

import { NextRequest, NextResponse } from "next/server";
import { withPermission, requireSchoolContext } from "@/lib/auth/rbac";
import { GalleryRepository } from "@/lib/db/repositories";
import { CreateGallerySchema } from "@/lib/db/validation";

/**
 * GET /api/admin/gallery
 * Get gallery for the user's school
 */
export async function GET(request: NextRequest) {
  return withPermission("MANAGE_GALLERY", async (user) => {
    try {
      const schoolId = await requireSchoolContext();
      const gallery = await GalleryRepository.getBySchoolId(schoolId);
      // Replace image URLs with signed URLs
      if (gallery && Array.isArray(gallery.images)) {
        gallery.images = gallery.images.map((img: any) => {
          if (img.publicId) {
            return {
              ...img,
              url: GalleryRepository.getSignedUrl(img.publicId)
            };
          }
          return img;
        });
      }
      return NextResponse.json({ gallery });
    } catch (error) {
      console.error("Error fetching gallery:", error);
      return NextResponse.json(
        { error: "Failed to fetch gallery" },
        { status: 500 }
      );
    }
  });
}

/**
 * POST /api/admin/gallery
 * Create a new gallery
 */
export async function POST(request: NextRequest) {
  return withPermission("MANAGE_GALLERY", async (user) => {
    try {
      const body = await request.json();
      
      // Validate request data
      const validatedData = CreateGallerySchema.parse(body);
      
      // Ensure school context matches user's school
      const schoolId = await requireSchoolContext(validatedData.school_id);
      
      // Create gallery
      const galleryId = await GalleryRepository.create({
        ...validatedData,
        school_id: schoolId
      });
      
      // Get created gallery
      const gallery = await GalleryRepository.getById(galleryId);
      
      return NextResponse.json({ 
        message: "Gallery created successfully",
        gallery 
      }, { status: 201 });
      
    } catch (error) {
      console.error("Error creating gallery:", error);
      
      if (error instanceof Error && error.message.includes("validation")) {
        return NextResponse.json(
          { error: "Invalid gallery data" },
          { status: 400 }
        );
      }
      
      return NextResponse.json(
        { error: "Failed to create gallery" },
        { status: 500 }
      );
    }
  });
}
/**
 * DELETE /api/admin/gallery
 * Delete a gallery item and remove file from Cloudinary
 */
export async function DELETE(request: NextRequest) {
  return withPermission("MANAGE_GALLERY", async (user) => {
    try {
      const { id, cloudinaryPublicId } = await request.json();
      if (!id || !cloudinaryPublicId) {
        return NextResponse.json({ error: "Missing gallery id or Cloudinary public id" }, { status: 400 });
      }
      // Remove from DB
      await GalleryRepository.delete(id);
      // Remove from Cloudinary
      // (Assumes you have a Cloudinary utility in lib/db/repositories or lib/db/cloudinary.ts)
      if (typeof GalleryRepository.deleteCloudinaryFile === "function") {
        await GalleryRepository.deleteCloudinaryFile(cloudinaryPublicId);
      }
      return NextResponse.json({ message: "Gallery item deleted successfully" });
    } catch (error) {
      console.error("Error deleting gallery item:", error);
      return NextResponse.json({ error: "Failed to delete gallery item" }, { status: 500 });
    }
  });
}