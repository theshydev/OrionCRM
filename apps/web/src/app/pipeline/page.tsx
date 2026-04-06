'use client';

/**
 * Pipeline Page
 * Displays sales pipeline stages in a kanban-style board
 */

interface PipelineColumnProps {
  title: string;
  count: number;
}

function PipelineColumn({ title, count }: PipelineColumnProps): React.ReactElement {
  return (
    <div className="bg-navy-900 rounded-lg border border-navy-800 hover:border-navy-700 transition-colors">
      <div className="p-4 border-b border-navy-800">
        <h3 className="text-white font-semibold">{title}</h3>
        <p className="text-gray-400 text-sm mt-1">{count} opportunities</p>
      </div>
      <div className="p-4">
        <p className="text-gray-500 text-sm text-center py-12">No opportunities in this stage</p>
      </div>
    </div>
  );
}

export default function PipelinePage(): React.ReactElement {
  const stages = [
    { title: 'Prospecting', count: 12 },
    { title: 'Qualification', count: 8 },
    { title: 'Proposal', count: 5 },
    { title: 'Negotiation', count: 3 },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Sales Pipeline</h1>
        <p className="text-gray-400">Visualize and manage your sales pipeline</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stages.map((stage) => (
          <PipelineColumn key={stage.title} title={stage.title} count={stage.count} />
        ))}
      </div>
    </div>
  );
}
