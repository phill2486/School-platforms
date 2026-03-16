/**
 * Admin Gallery Page
 * 
 * Manages gallery images with upload, delete, and reorder functionality
 */

import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/config";
import { GalleryRepository } from "@/lib/db/repositories";
import { requireSchoolContext } from "@/lib/auth/rbac";
import GalleryManager from "./components/GalleryManager";

export default async function AdminGalleryPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  try {
    // Get school context
    const schoolId = await requireSchoolContext();
    
    // Get gallery data
    const gallery = await GalleryRepository.getBySchoolId(schoolId);

    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gallery Manager</h1>
          <p className="text-gray-600 mt-1">Upload and manage your school's photo gallery</p>
        </div>

        {/* Gallery Manager */}
        <GalleryManager gallery={gallery} schoolId={schoolId} />
      </div>
    );
  } catch (error) {
    console.error("Gallery page error:", error);
    redirect("/admin/dashboard");
  }
}
