/**
 * File Upload API Route
 * 
 * Handles secure file uploads with school isolation using Cloudinary
 */

import { NextRequest, NextResponse } from "next/server";
import { withPermission } from "@/lib/auth/rbac";
import { uploadFile, validateFile } from "@/lib/storage";

/**
 * POST /api/admin/upload
 * Upload files with school context isolation
 */
export async function POST(request: NextRequest) {
  return withPermission("MANAGE_GALLERY", async (user) => {
    try {
      const formData = await request.formData();
      const file = formData.get("file") as File;
      const folder = formData.get("folder") as string || "gallery";
      
      if (!file) {
        return NextResponse.json(
          { error: "No file provided" },
          { status: 400 }
        );
      }
      
      // Validate file
      const validationError = validateFile(file, "image");
      if (validationError) {
        return NextResponse.json(
          { error: validationError },
          { status: 400 }
        );
      }
      
      // Upload file with school isolation
      const result = await uploadFile(
        file, 
        user.school_id, 
        folder as "logos" | "heroes" | "gallery" | "events" | "documents"
      );
      
      return NextResponse.json({
        message: "File uploaded successfully",
        file: result
      });
      
    } catch (error) {
      console.error("Upload error:", error);
      return NextResponse.json(
        { error: "Failed to upload file" },
        { status: 500 }
      );
    }
  });
}