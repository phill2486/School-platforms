/**
 * Admin Dashboard Page
 * 
 * Main dashboard for admin users showing:
 * - Key statistics and metrics
 * - Recent activity feed
 * - Quick action buttons
 * - School overview information
 */

import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/config";
import { SchoolRepository, UserRepository } from "@/lib/db/repositories";
import DashboardStats from "../components/DashboardStats";
import QuickActions from "../components/QuickActions";
import RecentActivity from "../components/RecentActivity";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/admin/login");
  }

  // Get user and school data
  let user = null;
  let school = null;

  try {
    user = await UserRepository.getById(session.user.id);
    school = await SchoolRepository.getById(user?.school_id || "");
  } catch (error) {
    console.error("Error loading dashboard data:", error);
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back, {user?.name || session.user.name}! Here's what's happening at {school?.name || "your school"}.
        </p>
      </div>

      {/* Dashboard Stats */}
      <DashboardStats school={school} />

      {/* Quick Actions and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <QuickActions />
        <RecentActivity />
      </div>
    </div>
  );
}
