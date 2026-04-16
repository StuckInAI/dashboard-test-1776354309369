import { TrendingUp, TrendingDown } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Pro Analytics Suite',
    category: 'Software',
    sales: 1842,
    revenue: '$32,400',
    trend: '+14.2%',
    direction: 'up',
    image: 'PA',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 2,
    name: 'Data Visualizer',
    category: 'Tools',
    sales: 1241,
    revenue: '$21,800',
    trend: '+8.7%',
    direction: 'up',
    image: 'DV',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    id: 3,
    name: 'Report Generator',
    category: 'Software',
    sales: 984,
    revenue: '$17,200',
    trend: '-3.1%',
    direction: 'down',
    image: 'RG',
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 4,
    name: 'Dashboard Templates',
    category: 'Design',
    sales: 762,
    revenue: '$14,100',
    trend: '+22.4%',
    direction: 'up',
    image: 'DT',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    id: 5,
    name: 'API Connector Pro',
    category: 'Integration',
    sales: 531,
    revenue: '$9,750',
    trend: '+5.3%',
    direction: 'up',
    image: 'AC',
    color: 'bg-red-100 text-red-600',
  },
];

export default function TopProducts() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Top Products</h2>
          <p className="text-sm text-gray-500">Best performing products this month</p>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all</button>
      </div>
      <div className="space-y-4">
        {products.map((product, index) => (
          <div key={product.id} className="flex items-center gap-3">
            <span className="text-xs font-medium text-gray-400 w-4">{index + 1}</span>
            <div className={`w-9 h-9 rounded-lg ${product.color} flex items-center justify-center text-xs font-bold flex-shrink-0`}>
              {product.image}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
              <p className="text-xs text-gray-500">{product.category} &bull; {product.sales} sales</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-sm font-semibold text-gray-900">{product.revenue}</p>
              <p className={`text-xs font-medium flex items-center gap-0.5 justify-end ${
                product.direction === 'up' ? 'text-green-600' : 'text-red-500'
              }`}>
                {product.direction === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {product.trend}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
