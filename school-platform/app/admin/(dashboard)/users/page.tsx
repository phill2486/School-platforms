/**
 * Admin Users Page
 * 
 * Manages school users with create, edit, and deactivate functionality
 */

import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/config";
import UserManagementComponent from "./components/UserManagementComponent";

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  // Transform session user to match UserManagementComponent interface
  const currentUser = {
    id: session.user.id,
    role: session.user.role as "super_admin" | "school_admin" | "editor",
    school_id: session.user.school_id,
    name: session.user.name,
    email: session.user.email,
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        <p className="text-gray-600 mt-1">Manage user accounts and permissions</p>
      </div>

      {/* User Management Component */}
      <UserManagementComponent currentUser={currentUser} />
    </div>
  );
}
