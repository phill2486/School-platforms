/**
 * Admin Sidebar Component
 * 
 * Provides navigation sidebar for admin dashboard with:
 * - Role-based menu items
 * - School context display
 * - Responsive design
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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

interface AdminSidebarProps {
  user: User;
  school: School;
}

export default function AdminSidebar({ user, school }: AdminSidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: "🏠",
      roles: ["super_admin", "school_admin", "editor"]
    },
    {
      name: "Programs",
      href: "/admin/programs",
      icon: "📚",
      roles: ["super_admin", "school_admin", "editor"]
    },
    {
      name: "Events",
      href: "/admin/events",
      icon: "📅",
      roles: ["super_admin", "school_admin", "editor"]
    },
    {
      name: "Gallery",
      href: "/admin/gallery",
      icon: "🖼️",
      roles: ["super_admin", "school_admin", "editor"]
    },
    {
      name: "Admissions",
      href: "/admin/admissions",
      icon: "🎓",
      roles: ["super_admin", "school_admin"]
    },
    {
      name: "Settings",
      href: "/admin/settings",
      icon: "⚙️",
      roles: ["super_admin", "school_admin"]
    },
    {
      name: "Users",
      href: "/admin/users",
      icon: "👥",
      roles: ["super_admin", "school_admin"]
    }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user.role)
  );

  return (
    <div className="w-64 bg-white shadow-lg h-full fixed left-0 top-16 z-40">
      <div className="p-6">
        {/* School Context */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Current School
          </h3>
          <p className="text-lg font-semibold text-gray-900 mt-1">
            {school.name}
          </p>
          <p className="text-sm text-gray-600 capitalize">
            {school.type} School
          </p>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2">
          {filteredMenuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
