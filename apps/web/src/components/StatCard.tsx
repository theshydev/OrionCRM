/**
 * UI Components - Reusable dashboard card component
 * Displays a key metric with title, value, and trend
 */

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon?: React.ReactNode;
}

export function StatCard({ title, value, change, icon }: StatCardProps) {
  const isPositive = change?.startsWith('+');

  return (
    <div className="bg-navy-900 rounded-lg p-6 border border-navy-800 hover:border-blue-600 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium mb-2">{title}</p>
          <p className="text-3xl font-bold text-[#cdd6f4] mb-2">{value}</p>
          {change && (
            <p className={`text-sm font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {change}
            </p>
          )}
        </div>
        {icon && <div className="text-blue-600 text-2xl">{icon}</div>}
      </div>
    </div>
  );
}


