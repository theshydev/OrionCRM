export default function Home() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome to Orion CRM</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Leads" value="243" change="+12%" />
        <StatCard title="Active Opportunities" value="48" change="+8%" />
        <StatCard title="Closed Deals" value="32" change="+23%" />
        <StatCard title="Revenue" value="$1.2M" change="+15%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-navy-900 rounded-lg p-6 border border-navy-800">
          <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <ActivityItem
              title="New lead created"
              description="John Doe from Acme Corp"
              time="2 minutes ago"
            />
            <ActivityItem
              title="Deal closed"
              description="Enterprise plan - $50,000"
              time="1 hour ago"
            />
            <ActivityItem
              title="Meeting scheduled"
              description="Demo with Tech Solutions Inc"
              time="3 hours ago"
            />
          </div>
        </div>

        <div className="bg-navy-900 rounded-lg p-6 border border-navy-800">
          <h2 className="text-xl font-semibold text-white mb-4">Pipeline Overview</h2>
          <div className="space-y-3">
            <PipelineItem stage="Prospecting" count={45} value="$320K" />
            <PipelineItem stage="Qualification" count={28} value="$580K" />
            <PipelineItem stage="Proposal" count={15} value="$720K" />
            <PipelineItem stage="Negotiation" count={8} value="$450K" />
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, change }: { title: string; value: string; change: string }) {
  return (
    <div className="bg-navy-900 rounded-lg p-6 border border-navy-800">
      <p className="text-gray-400 text-sm mb-2">{title}</p>
      <div className="flex items-end justify-between">
        <p className="text-3xl font-bold text-white">{value}</p>
        <span className="text-green-400 text-sm font-medium">{change}</span>
      </div>
    </div>
  )
}

function ActivityItem({ title, description, time }: { title: string; description: string; time: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-white font-medium">{title}</p>
        <p className="text-gray-400 text-sm">{description}</p>
        <p className="text-gray-500 text-xs mt-1">{time}</p>
      </div>
    </div>
  )
}

function PipelineItem({ stage, count, value }: { stage: string; count: number; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-white font-medium">{stage}</p>
        <p className="text-gray-400 text-sm">{count} opportunities</p>
      </div>
      <p className="text-white font-semibold">{value}</p>
    </div>
  )
}
