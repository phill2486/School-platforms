/**
 * Quick Actions Component
 * 
 * Provides quick access buttons for common admin tasks.
 * Actions are filtered based on user role permissions.
 */

"use client";

import Link from "next/link";

interface QuickActionsProps {
  userRole: string;
  schoolId: string;
}

interface Action {
  title: string;
  description: string;
  href: string;
  icon: string;
  color: string;
  roles: string[];
}

export default function QuickActions({ userRole, schoolId }: QuickActionsProps) {
  const actions: Action[] = [
    {
      title: "Add Program",
      description: "Create a new academic program",
      href: "/admin/programs/new",
      icon: "➕",
      color: "bg-blue-500 hover:bg-blue-600",
      roles: ["super_admin", "school_admin", "editor"]
    },
    {
      title: "Add Event",
      description: "Create a new school event",
      href: "/admin/events/new",
      icon: "📅",
      color: "bg-green-500 hover:bg-green-600",
      roles: ["super_admin", "school_admin", "editor"]
    },
    {
      title: "Upload Images",
      description: "Add photos to gallery",
      href: "/admin/gallery/upload",
      icon: "🖼️",
      color: "bg-purple-500 hover:bg-purple-600",
      roles: ["super_admin", "school_admin", "editor"]
    },
    {
      title: "Manage Users",
      description: "Add or edit admin users",
      href: "/admin/users",
      icon: "👥",
      color: "bg-orange-500 hover:bg-orange-600",
      roles: ["super_admin", "school_admin"]
    },
    {
      title: "School Settings",
      description: "Update school information",
      href: "/admin/settings",
      icon: "⚙️",
      color: "bg-gray-500 hover:bg-gray-600",
      roles: ["super_admin", "school_admin"]
    },
    {
      title: "View Contacts",
      description: "Check admission inquiries",
      href: "/admin/admissions",
      icon: "📧",
      color: "bg-indigo-500 hover:bg-indigo-600",
      roles: ["super_admin", "school_admin"]
    }
  ];

  // Filter actions based on user role
  const allowedActions = actions.filter(action => 
    action.roles.includes(userRole)
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      
      <div className="space-y-3">
        {allowedActions.map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className="block p-4 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all group"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center text-white transition-colors`}>
                <span className="text-lg">{action.icon}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                  {action.title}
                </h4>
                <p className="text-sm text-gray-500">{action.description}</p>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}