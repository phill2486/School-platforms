/**
 * Admin Sidebar Navigation Component
 * 
 * Provides role-based navigation menu for admin users.
 * Different menu items are shown based on user role:
 * - super_admin: All menu items + user management
 * - school_admin: School content management + settings
 * - editor: Limited content editing (programs, events, gallery)
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, School } from "@/lib/db/validation";

interface AdminSidebarProps {
  user: User;
  school: School;
}

interface MenuItem {
  href: string;
  label: string;
  icon: string;
  roles: string[];
}

const menuItems: MenuItem[] = [
  {
    href: "/admin/dashboard",
    label: "Dashboard",
    icon: "📊",
    roles: ["super_admin", "school_admin", "editor"]
  },
  {
    href: "/admin/programs",
    label: "Programs",
    icon: "📚",
    roles: ["super_admin", "school_admin", "editor"]
  },
  {
    href: "/admin/events",
    label: "Events",
    icon: "📅",
    roles: ["super_admin", "school_admin", "editor"]
  },
  {
    href: "/admin/gallery",
    label: "Gallery",
    icon: "🖼️",
    roles: ["super_admin", "school_admin", "editor"]
  },
  {
    href: "/admin/admissions",
    label: "Admissions",
    icon: "📝",
    roles: ["super_admin", "school_admin"]
  },
  {
    href: "/admin/users",
    label: "User Management",
    icon: "👥",
    roles: ["super_admin", "school_admin"]
  },
  {
    href: "/admin/settings",
    label: "School Settings",
    icon: "⚙️",
    roles: ["super_admin", "school_admin"]
  },
  {
    href: "/admin/system",
    label: "System Admin",
    icon: "🔧",
    roles: ["super_admin"]
  }
];

export default function AdminSidebar({ user, school }: AdminSidebarProps) {
  const pathname = usePathname();

  // Filter menu items based on user role
  const allowedItems = menuItems.filter(item => 
    item.roles.includes(user.role)
  );

  return (
    <div className="fixed left-0 top-16 h-full w-64 bg-white shadow-lg border-r border-gray-200 z-30">
      {/* School Info Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md"
            style={{ backgroundColor: school.primary_color }}
          >
            {school.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">{school.name}</h3>
            <p className="text-xs text-gray-500 capitalize">{school.type} School</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="p-4">
        <ul className="space-y-2">
          {allowedItems.map((item) => {
            const isActive = pathname === item.href || 
              (item.href !== "/admin/dashboard" && pathname.startsWith(item.href));
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-700 border-l-4 border-blue-700"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Role Badge */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-gray-100 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Logged in as</p>
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
            </div>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              user.role === "super_admin" 
                ? "bg-purple-100 text-purple-800"
                : user.role === "school_admin"
                ? "bg-blue-100 text-blue-800"
                : "bg-green-100 text-green-800"
            }`}>
              {user.role.replace("_", " ")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}