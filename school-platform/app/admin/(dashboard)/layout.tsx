/**
 * Admin Layout Component
 * 
 * Provides the main layout structure for all admin pages including:
 * - Sidebar navigation with role-based menu items
 * - Top navigation bar with user info and logout
 * - School context display and selection (for super admins)
 * - Responsive design with mobile menu support
 * - CSRF token injection for secure API requests
 * 
 * This layout is applied to all /admin/* routes except login and error pages.
 */

import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/config";
import { SchoolRepository, UserRepository } from "@/lib/db/repositories";
import { getServerCSRFToken } from "@/lib/auth/csrf";
import AdminSidebar from "./components/AdminSidebar";
import AdminTopBar from "./components/AdminTopBar";
import CSRFProvider from "./components/CSRFProvider";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Get session on server side
  const session = await getServerSession(authOptions);

  // Redirect to login if not authenticated
  if (!session?.user) {
    redirect("/admin/login");
  }

  // Get user details and school information
  let user = null;
  let school = null;
  let availableSchools = [];
  let csrfToken = "";

  try {
    // Get user details
    user = await UserRepository.getById(session.user.id);
    
    if (!user || !user.is_active) {
      redirect("/admin/login?error=inactive");
    }

    // Get school information
    if (user.role === "super_admin") {
      // Super admins can see all schools
      availableSchools = await SchoolRepository.getAll();
      // Default to first school or user's assigned school
      school = await SchoolRepository.getById(user.school_id);
    } else {
      // Regular admins only see their school
      school = await SchoolRepository.getById(user.school_id);
      availableSchools = school ? [school] : [];
    }

    if (!school) {
      redirect("/admin/login?error=no_school");
    }

    // Get CSRF token for client-side requests
    csrfToken = await getServerCSRFToken();
  } catch (error) {
    console.error("Error loading admin layout data:", error);
    redirect("/admin/login?error=server_error");
  }

  return (
    <CSRFProvider token={csrfToken}>
      <div className="min-h-screen bg-gray-50">
        {/* Admin Top Bar */}
        <AdminTopBar 
          user={user} 
          school={school} 
          availableSchools={availableSchools}
        />

        <div className="flex">
          {/* Admin Sidebar */}
          <AdminSidebar user={user} school={school} />

          {/* Main Content Area */}
          <main className="flex-1 ml-64 p-8">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </CSRFProvider>
  );
}
