import { CheckCircle, Clock, AlertCircle, XCircle } from 'lucide-react';

const activities = [
  {
    id: 1,
    user: 'Alice Johnson',
    action: 'Completed order #4821',
    time: '2 min ago',
    status: 'success',
    avatar: 'AJ',
    avatarColor: 'from-blue-400 to-blue-600',
  },
  {
    id: 2,
    user: 'Bob Smith',
    action: 'Pending payment for order #4820',
    time: '15 min ago',
    status: 'pending',
    avatar: 'BS',
    avatarColor: 'from-yellow-400 to-orange-500',
  },
  {
    id: 3,
    user: 'Carol White',
    action: 'New account registration',
    time: '1 hr ago',
    status: 'info',
    avatar: 'CW',
    avatarColor: 'from-purple-400 to-purple-600',
  },
  {
    id: 4,
    user: 'David Lee',
    action: 'Order #4818 was cancelled',
    time: '3 hr ago',
    status: 'error',
    avatar: 'DL',
    avatarColor: 'from-red-400 to-red-600',
  },
  {
    id: 5,
    user: 'Eva Martinez',
    action: 'Completed order #4815',
    time: '5 hr ago',
    status: 'success',
    avatar: 'EM',
    avatarColor: 'from-green-400 to-green-600',
  },
  {
    id: 6,
    user: 'Frank Chen',
    action: 'Processing shipment #4812',
    time: '8 hr ago',
    status: 'pending',
    avatar: 'FC',
    avatarColor: 'from-indigo-400 to-indigo-600',
  },
];

function StatusIcon({ status }: { status: string }) {
  if (status === 'success') return <CheckCircle size={14} className="text-green-500" />;
  if (status === 'pending') return <Clock size={14} className="text-yellow-500" />;
  if (status === 'error') return <XCircle size={14} className="text-red-500" />;
  return <AlertCircle size={14} className="text-blue-500" />;
}

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          <p className="text-sm text-gray-500">Latest user actions</p>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</button>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${activity.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
              {activity.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{activity.user}</p>
              <p className="text-xs text-gray-500 truncate">{activity.action}</p>
            </div>
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <StatusIcon status={activity.status} />
              <span className="text-xs text-gray-400">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
