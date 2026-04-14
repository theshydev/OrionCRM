/**
 * Pipeline Item Component
 * Displays a single pipeline stage with count and value information
 */

interface PipelineItemProps {
  stage: string;
  count: number;
  value: string;
}

export function PipelineItem({ stage, count, value }: PipelineItemProps) {
  return (
    <div className="bg-navy-800 rounded-lg p-4 hover:bg-navy-700 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-[#cdd6f4] text-sm">{stage}</h3>
        <span className="bg-blue-600/20 text-blue-400 px-2 py-1 rounded text-xs font-medium">
          {count}
        </span>
      </div>
      <p className="text-gray-400 text-sm font-semibold">{value}</p>
      <div className="mt-2 w-full bg-navy-900 rounded-full h-1.5">
        <div
          className="bg-gradient-to-r from-blue-600 to-blue-500 h-1.5 rounded-full"
          style={{ width: `${Math.min((count / 50) * 100, 100)}%` }}
        />
      </div>
    </div>
  );
}


