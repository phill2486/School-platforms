/**
 * Admin Top Bar Component
 * 
 * Provides top navigation bar for admin dashboard with:
 * - User information display
 * - School selection (for super admins)
 * - Logout functionality
 * - Responsive design
 */

"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  school_id: string;
}

interface School {
  id: string;
  name: string;
  type: string;
}

interface AdminTopBarProps {
  user: User;
  school: School;
  availableSchools: School[];
}

export default function AdminTopBar({ user, school, availableSchools }: AdminTopBarProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/admin/login" });
  };

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case "super_admin":
        return "Super Admin";
      case "school_admin":
        return "School Admin";
      case "editor":
        return "Editor";
      default:
        return role;
    }
  };

  return (
    <div className="bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">
              School Platform Admin
            </h1>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 text-sm bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <div className="text-right">
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-500">{getRoleDisplayName(user.role)}</p>
              </div>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                <div className="px-4 py-2 text-sm text-gray-700 border-b">
                  <p className="font-medium">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                
                {user.role === "super_admin" && availableSchools.length > 1 && (
                  <div className="px-4 py-2 text-sm text-gray-700 border-b">
                    <p className="font-medium text-xs uppercase tracking-wide text-gray-500 mb-1">
                      Current School
                    </p>
                    <p>{school.name}</p>
                  </div>
                )}

                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
