/**
 * Admin Admissions Page
 * 
 * Manages admission applications and inquiries
 */

import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/config";
import { ContactRepository } from "@/lib/db/repositories";
import { requireSchoolContext } from "@/lib/auth/rbac";
import AdmissionsManager from "./components/AdmissionsManager";

export default async function AdminAdmissionsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  try {
    // Get school context
    const schoolId = await requireSchoolContext();
    
    // Get contact submissions (used for admissions inquiries)
    const contacts = await ContactRepository.getBySchoolId(schoolId);

    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admissions Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage admission inquiries and applications</p>
        </div>

        {/* Admissions Manager */}
        <AdmissionsManager contacts={contacts} schoolId={schoolId} />
      </div>
    );
  } catch (error) {
    console.error("Admissions page error:", error);
    redirect("/admin/dashboard");
  }
}
