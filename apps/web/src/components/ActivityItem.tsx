/**
 * Activity Item Component
 * Displays a single activity entry with title, description, and timestamp
 */

interface ActivityItemProps {
  title: string;
  description: string;
  time: string;
  type?: 'lead' | 'deal' | 'meeting' | 'task';
}

export function ActivityItem({ title, description, time, type = 'task' }: ActivityItemProps) {
  const typeColors = {
    lead: 'bg-blue-500/20 text-blue-400',
    deal: 'bg-green-500/20 text-green-400',
    meeting: 'bg-purple-500/20 text-purple-400',
    task: 'bg-yellow-500/20 text-yellow-400',
  };

  return (
    <div className="border-l-2 border-navy-800 pl-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-medium text-[#cdd6f4] text-sm">{title}</h3>
          <p className="text-gray-400 text-xs mt-1">{description}</p>
        </div>
        <span className={`px-2.5 py-1 rounded text-xs font-medium ${typeColors[type]} whitespace-nowrap ml-2`}>
          {type}
        </span>
      </div>
      <p className="text-gray-500 text-xs mt-2">{time}</p>
    </div>
  );
}


