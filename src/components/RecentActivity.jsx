import { Users, Briefcase, CheckCircle } from 'lucide-react';

export default function RecentActivity() {
  const activities = [
    {
      icon: Users,
      action: 'New resident registered',
      name: 'Jane Cooper',
      time: '2 mins ago',
      color: 'blue',
    },
    {
      icon: Briefcase,
      action: 'New booking created',
      name: 'Mike Johnson',
      time: '15 mins ago',
      color: 'purple',
    },
    {
      icon: Users,
      action: 'New provider registered',
      name: 'Robert Fox',
      time: '1 hour ago',
      color: 'green',
    },
    {
      icon: CheckCircle,
      action: 'Service completed',
      name: 'Sarah Smith',
      time: '2 hours ago',
      color: 'green',
    },
  ];

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <h2 className="text-lg font-bold text-gray-800 mb-6">Recent Activity</h2>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-b-0">
            <div className={`rounded-lg p-2 shrink-0 ${colorClasses[activity.color]}`}>
              <activity.icon size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-800 font-medium">
                {activity.action} – <span className="text-gray-600">{activity.name}</span>
              </p>
              <p className="text-gray-500 text-sm mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
