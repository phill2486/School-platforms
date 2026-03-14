/**
 * Admin Dashboard Page
 * 
 * Main dashboard providing overview of school data and quick actions.
 * Shows different content based on user role and permissions.
 */

import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/config";
import { 
  SchoolRepository, 
  UserRepository, 
  ProgramRepository, 
  EventRepository, 
  ContactRepository 
} from "@/lib/db/repositories";
import DashboardStats from "../components/DashboardStats";
import RecentActivity from "../components/RecentActivity";
import QuickActions from "../components/QuickActions";

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  // Get user and school data
  const user = await UserRepository.getById(session.user.id);
  const school = await SchoolRepository.getById(session.user.school_id);

  if (!user || !school) {
    redirect("/admin/login?error=no_school");
  }

  // Get dashboard statistics
  let stats = {
    programs: 0,
    events: 0,
    contacts: 0,
    users: 0
  };

  try {
    const [programs, events, contacts, users] = await Promise.all([
      ProgramRepository.getBySchoolId(school.id),
      EventRepository.getBySchoolId(school.id),
      ContactRepository.getBySchoolId(school.id),
      user.role === "super_admin" 
        ? UserRepository.getSuperAdmins()
        : UserRepository.getBySchoolId(school.id)
    ]);

    stats = {
      programs: programs.length,
      events: events.length,
      contacts: contacts.filter(c => c.status === "new").length,
      users: users.length
    };
  } catch (error) {
    console.error("Error loading dashboard stats:", error);
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back, {user.name}! Here's what's happening at {school.name}.
          </p>
        </div>
        
        {/* Quick School Link */}
        <a
          href={`/${school.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          View Public Site
        </a>
      </div>

      {/* Dashboard Statistics */}
      <DashboardStats stats={stats} userRole={user.role} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <QuickActions userRole={user.role} schoolId={school.id} />
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <RecentActivity schoolId={school.id} userRole={user.role} />
        </div>
      </div>

      {/* School Overview Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">School Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div 
              className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
              style={{ backgroundColor: school.primary_color }}
            >
              {school.name.charAt(0)}
            </div>
            <h4 className="font-medium text-gray-900">{school.name}</h4>
            <p className="text-sm text-gray-500 capitalize">{school.type} School</p>
          </div>
          
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Location</h5>
            <p className="text-sm text-gray-600">{school.city}</p>
            <p className="text-sm text-gray-500">{school.address}</p>
          </div>
          
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Contact</h5>
            <p className="text-sm text-gray-600">{school.email}</p>
            <p className="text-sm text-gray-500">{school.phone}</p>
          </div>
          
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Theme</h5>
            <p className="text-sm text-gray-600 capitalize">{school.theme_id}</p>
            <div className="flex space-x-2 mt-2">
              <div 
                className="w-4 h-4 rounded"
                style={{ backgroundColor: school.primary_color }}
                title="Primary Color"
              />
              <div 
                className="w-4 h-4 rounded"
                style={{ backgroundColor: school.secondary_color }}
                title="Secondary Color"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}