/**
 * Recent Activity Component
 * 
 * Displays recent activity feed for the admin dashboard
 */

export default function RecentActivity() {
  // Mock data - in a real app, this would come from your database
  const activities = [
    {
      id: 1,
      type: "program",
      message: "New program 'Advanced Mathematics' was created",
      time: "2 hours ago",
      icon: "📚"
    },
    {
      id: 2,
      type: "event",
      message: "Sports Day event was updated",
      time: "4 hours ago",
      icon: "📅"
    },
    {
      id: 3,
      type: "gallery",
      message: "5 new photos were added to the gallery",
      time: "1 day ago",
      icon: "🖼️"
    },
    {
      id: 4,
      type: "admission",
      message: "New admission application received",
      time: "2 days ago",
      icon: "🎓"
    },
    {
      id: 5,
      type: "settings",
      message: "School contact information was updated",
      time: "3 days ago",
      icon: "⚙️"
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3">
              <span className="text-lg">{activity.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900">{activity.message}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            View all activity →
          </button>
        </div>
      </div>
    </div>
  );
}
