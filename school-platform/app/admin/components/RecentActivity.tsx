/**
 * Recent Activity Component
 * 
 * Shows recent activity and updates for the school.
 * This is a placeholder component that can be enhanced with real activity tracking.
 */

"use client";

interface RecentActivityProps {
  schoolId: string;
  userRole: string;
}

interface ActivityItem {
  id: string;
  type: "program" | "event" | "contact" | "user" | "setting";
  title: string;
  description: string;
  timestamp: string;
  icon: string;
  color: string;
}

export default function RecentActivity({ schoolId, userRole }: RecentActivityProps) {
  // Placeholder activity data - in a real implementation, this would come from an audit log
  const activities: ActivityItem[] = [
    {
      id: "1",
      type: "program",
      title: "New Program Added",
      description: "Mathematics Program was created",
      timestamp: "2 hours ago",
      icon: "📚",
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: "2",
      type: "event",
      title: "Event Updated",
      description: "Sports Day event details were modified",
      timestamp: "4 hours ago",
      icon: "📅",
      color: "bg-green-100 text-green-600"
    },
    {
      id: "3",
      type: "contact",
      title: "New Inquiry",
      description: "Parent inquiry about admission process",
      timestamp: "6 hours ago",
      icon: "📧",
      color: "bg-orange-100 text-orange-600"
    },
    {
      id: "4",
      type: "user",
      title: "User Access",
      description: "New editor account was activated",
      timestamp: "1 day ago",
      icon: "👤",
      color: "bg-purple-100 text-purple-600"
    },
    {
      id: "5",
      type: "setting",
      title: "Settings Updated",
      description: "School contact information was updated",
      timestamp: "2 days ago",
      icon: "⚙️",
      color: "bg-gray-100 text-gray-600"
    }
  ];

  // Filter activities based on user role (editors see limited activities)
  const visibleActivities = userRole === "editor" 
    ? activities.filter(activity => ["program", "event"].includes(activity.type))
    : activities;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {visibleActivities.length > 0 ? (
          visibleActivities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activity.color}`}>
                <span className="text-sm">{activity.icon}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm">{activity.title}</p>
                <p className="text-sm text-gray-600">{activity.description}</p>
                <p className="text-xs text-gray-400 mt-1">{activity.timestamp}</p>
              </div>
              
              <button className="text-gray-400 hover:text-gray-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">📊</div>
            <p className="text-gray-500">No recent activity</p>
            <p className="text-sm text-gray-400">Activity will appear here as you use the system</p>
          </div>
        )}
      </div>

      {/* Activity Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-gray-900">{visibleActivities.length}</p>
            <p className="text-xs text-gray-500">This Week</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {visibleActivities.filter(a => a.type === "contact").length}
            </p>
            <p className="text-xs text-gray-500">New Contacts</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {visibleActivities.filter(a => ["program", "event"].includes(a.type)).length}
            </p>
            <p className="text-xs text-gray-500">Content Updates</p>
          </div>
        </div>
      </div>
    </div>
  );
}