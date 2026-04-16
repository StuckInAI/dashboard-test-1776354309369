import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Activity } from 'lucide-react';

const stats = [
  {
    label: 'Total Revenue',
    value: '$84,254',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'blue',
    bg: 'bg-blue-50',
    iconBg: 'bg-blue-500',
    description: 'vs last month',
  },
  {
    label: 'Total Users',
    value: '24,521',
    change: '+8.2%',
    trend: 'up',
    icon: Users,
    color: 'green',
    bg: 'bg-green-50',
    iconBg: 'bg-green-500',
    description: 'vs last month',
  },
  {
    label: 'Total Orders',
    value: '3,842',
    change: '-2.4%',
    trend: 'down',
    icon: ShoppingCart,
    color: 'orange',
    bg: 'bg-orange-50',
    iconBg: 'bg-orange-500',
    description: 'vs last month',
  },
  {
    label: 'Active Sessions',
    value: '1,429',
    change: '+5.7%',
    trend: 'up',
    icon: Activity,
    color: 'purple',
    bg: 'bg-purple-50',
    iconBg: 'bg-purple-500',
    description: 'vs last month',
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${stat.iconBg} rounded-xl flex items-center justify-center`}>
              <stat.icon size={24} className="text-white" />
            </div>
            <span
              className={`flex items-center gap-1 text-sm font-medium ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {stat.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              {stat.change}
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          <p className="text-xs text-gray-400 mt-0.5">{stat.description}</p>
        </div>
      ))}
    </div>
  );
}
