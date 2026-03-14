/**
 * Admin Top Bar Component
 * 
 * Provides the top navigation bar for admin interface including:
 * - School selector (for super admins)
 * - User profile dropdown
 * - Logout functionality
 * - Responsive mobile menu toggle
 */

"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { User, School } from "@/lib/db/validation";

interface AdminTopBarProps {
  user: User;
  school: School;
  availableSchools: School[];
}

export default function AdminTopBar({ user, school, availableSchools }: AdminTopBarProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSchoolSelector, setShowSchoolSelector] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({ 
      callbackUrl: "/admin/login",
      redirect: true 
    });
  };

  const handleSchoolChange = (schoolId: string) => {
    // For super admins, allow switching school context
    // This would typically update the session or redirect with school parameter
    router.push(`/admin/dashboard?school=${schoolId}`);
    setShowSchoolSelector(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white shadow-sm border-b border-gray-200 z-40">
      <div className="flex items-center justify-between h-full px-6">
        {/* Left Side - Logo/Brand */}
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-gray-900">
            School Admin
          </h1>
          
          {/* School Selector (Super Admin Only) */}
          {user.role === "super_admin" && availableSchools.length > 1 && (
            <div className="relative">
              <button
                onClick={() => setShowSchoolSelector(!showSchoolSelector)}
                className="flex items-center space-x-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <span>{school.name}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showSchoolSelector && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  {availableSchools.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => handleSchoolChange(s.id)}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 ${
                        s.id === school.id ? "bg-blue-50 text-blue-700" : "text-gray-700"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold"
                          style={{ backgroundColor: s.primary_color }}
                        >
                          {s.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium">{s.name}</p>
                          <p className="text-xs text-gray-500 capitalize">{s.type} • {s.city}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Side - User Menu */}
        <div className="flex items-center space-x-4">
          {/* Notifications (Future Enhancement) */}
          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-gray-700">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user.role.replace("_", " ")}</p>
              </div>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showUserMenu && (
              <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-200">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                
                <button
                  onClick={() => router.push("/admin/profile")}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Profile Settings
                </button>
                
                <button
                  onClick={() => router.push(`/${school.id}`)}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  View Public Site
                </button>
                
                <div className="border-t border-gray-200 mt-2 pt-2">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}