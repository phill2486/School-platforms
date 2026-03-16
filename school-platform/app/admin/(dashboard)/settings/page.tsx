/**
 * Admin Settings Page
 * 
 * Allows school admins to edit their school profile information
 */

import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/config";
import { SchoolRepository } from "@/lib/db/repositories";
import { requireSchoolContext } from "@/lib/auth/rbac";
import SchoolProfileEditor from "./components/SchoolProfileEditor";

export default async function AdminSettingsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  try {
    // Get school context
    const schoolId = await requireSchoolContext();
    
    // Get school data
    const school = await SchoolRepository.getById(schoolId);
    
    if (!school) {
      throw new Error("School not found");
    }

    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">School Settings</h1>
          <p className="text-gray-600 mt-1">Manage your school's profile and branding</p>
        </div>

        {/* School Profile Editor */}
        <SchoolProfileEditor school={school} />
      </div>
    );
  } catch (error) {
    console.error("Settings page error:", error);
    redirect("/admin/dashboard");
  }
}
