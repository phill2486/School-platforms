/**
 * Dashboard Stats Component
 * 
 * Displays key statistics and metrics for the admin dashboard
 */

interface School {
  id: string;
  name: string;
  type: string;
}

interface DashboardStatsProps {
  school: School | null;
}

export default function DashboardStats({ school }: DashboardStatsProps) {
  // Mock data - in a real app, this would come from your database
  const stats = [
    {
      name: "Total Programs",
      value: "12",
      icon: "📚",
      color: "bg-blue-500"
    },
    {
      name: "Active Events",
      value: "8",
      icon: "📅",
      color: "bg-green-500"
    },
    {
      name: "Gallery Items",
      value: "45",
      icon: "🖼️",
      color: "bg-purple-500"
    },
    {
      name: "Applications",
      value: "23",
      icon: "🎓",
      color: "bg-orange-500"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.name} className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className={`${stat.color} rounded-lg p-3 mr-4`}>
              <span className="text-white text-xl">{stat.icon}</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
