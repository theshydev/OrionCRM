'use client';

import { Plus } from 'lucide-react';

/**
 * Opportunities Page
 * Displays all sales opportunities with stage and value information
 */
export default function OpportunitiesPage(): React.ReactElement {
  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Opportunities</h1>
            <p className="text-gray-400">Track and manage your sales opportunities</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center gap-2 transition-colors duration-200">
            <Plus className="w-5 h-5" />
            Create Opportunity
          </button>
        </div>
      </div>

      <div className="bg-navy-900 rounded-lg p-12 border border-navy-800 text-center">
        <p className="text-gray-400 text-lg">No opportunities created yet. Start by creating your first opportunity.</p>
      </div>
    </div>
  );
}
