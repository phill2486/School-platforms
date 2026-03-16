/**
 * Quick Actions Component
 * 
 * Provides quick action buttons for common admin tasks
 */

import Link from "next/link";

export default function QuickActions() {
  const actions = [
    {
      name: "Add Program",
      href: "/admin/programs/new",
      icon: "➕",
      description: "Create a new academic program"
    },
    {
      name: "Create Event",
      href: "/admin/events/new",
      icon: "📅",
      description: "Schedule a new school event"
    },
    {
      name: "Upload Photos",
      href: "/admin/gallery/upload",
      icon: "📸",
      description: "Add photos to the gallery"
    },
    {
      name: "School Settings",
      href: "/admin/settings",
      icon: "⚙️",
      description: "Update school information"
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="space-y-3">
          {actions.map((action) => (
            <Link
              key={action.name}
              href={action.href}
              className="flex items-center p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <span className="text-xl mr-3">{action.icon}</span>
              <div>
                <p className="font-medium text-gray-900">{action.name}</p>
                <p className="text-sm text-gray-600">{action.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
