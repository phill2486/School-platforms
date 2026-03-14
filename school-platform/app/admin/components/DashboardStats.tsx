/**
 * Dashboard Statistics Component
 * 
 * Displays key metrics and statistics for the admin dashboard.
 * Shows different stats based on user role.
 */

"use client";

interface DashboardStatsProps {
  stats: {
    programs: number;
    events: number;
    contacts: number;
    users: number;
  };
  userRole: string;
}

interface StatCard {
  title: string;
  value: number;
  icon: string;
  color: string;
  bgColor: string;
  roles: string[];
}

export default function DashboardStats({ stats, userRole }: DashboardStatsProps) {
  const statCards: StatCard[] = [
    {
      title: "Programs",
      value: stats.programs,
      icon: "📚",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      roles: ["super_admin", "school_admin", "editor"]
    },
    {
      title: "Events",
      value: stats.events,
      icon: "📅",
      color: "text-green-600",
      bgColor: "bg-green-50",
      roles: ["super_admin", "school_admin", "editor"]
    },
    {
      title: "New Contacts",
      value: stats.contacts,
      icon: "📧",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      roles: ["super_admin", "school_admin"]
    },
    {
      title: "Users",
      value: stats.users,
      icon: "👥",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      roles: ["super_admin", "school_admin"]
    }
  ];

  // Filter stats based on user role
  const visibleStats = statCards.filter(stat => 
    stat.roles.includes(userRole)
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {visibleStats.map((stat) => (
        <div
          key={stat.title}
          className={`${stat.bgColor} rounded-xl p-6 border border-gray-100`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className={`text-3xl font-bold ${stat.color} mt-2`}>
                {stat.value}
              </p>
            </div>
            <div className="text-3xl">{stat.icon}</div>
          </div>
          
          {/* Trend indicator (placeholder for future enhancement) */}
          <div className="mt-4 flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <span>Active</span>
          </div>
        </div>
      ))}
    </div>
  );
}