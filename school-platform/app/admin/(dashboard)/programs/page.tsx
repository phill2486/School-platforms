/**
 * Admin Programs Page
 * 
 * Displays and manages academic programs
 */

import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/config";
import { ProgramRepository } from "@/lib/db/repositories";
import { requireSchoolContext } from "@/lib/auth/rbac";
import ProgramsManager from "./components/ProgramsManager";

export default async function AdminProgramsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  try {
    // Get school context
    const schoolId = await requireSchoolContext();
    
    // Get programs data from database
    const programs = await ProgramRepository.getBySchoolId(schoolId);

    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Programs</h1>
          <p className="text-gray-600 mt-1">Manage your school's academic programs</p>
        </div>

        {/* Programs Manager */}
        <ProgramsManager programs={programs} schoolId={schoolId} />
      </div>
    );
  } catch (error) {
    console.error("Programs page error:", error);
    redirect("/admin/dashboard");
  }
}
