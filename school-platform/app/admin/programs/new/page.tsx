/**
 * Create New Program Page
 * 
 * Form for creating new academic programs with validation and error handling.
 */

import { redirect } from "next/navigation";
import { requirePermission } from "@/lib/auth/rbac";
import { SchoolRepository } from "@/lib/db/repositories";
import ProgramForm from "../../components/ProgramForm";

export default async function NewProgramPage() {
  // Require permission to manage programs
  let user;
  try {
    user = await requirePermission("MANAGE_PROGRAMS");
  } catch (error) {
    redirect("/admin/login");
  }

  // Get school data
  let school = null;
  try {
    school = await SchoolRepository.getById(user.school_id);
  } catch (error) {
    console.error("Error loading school:", error);
  }

  if (!school) {
    redirect("/admin/login?error=no_school");
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Create New Program</h1>
        <p className="text-gray-600 mt-1">
          Add a new academic program or department to {school.name}
        </p>
      </div>

      {/* Program Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <ProgramForm 
          schoolId={school.id}
          mode="create"
        />
      </div>
    </div>
  );
}