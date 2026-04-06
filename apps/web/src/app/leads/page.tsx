'use client';

import { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';

/**
 * Leads Page
 * Displays a list of all leads with filtering and search capabilities
 */
export default function LeadsPage(): React.ReactElement {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Leads</h1>
            <p className="text-gray-400">Manage and track your sales leads</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center gap-2 transition-colors duration-200">
            <Plus className="w-5 h-5" />
            New Lead
          </button>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search leads by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-navy-900 border border-navy-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-600 transition-colors"
            />
          </div>
          <button className="px-4 py-2 bg-navy-900 border border-navy-800 rounded-lg text-gray-300 hover:text-white hover:border-navy-700 flex items-center gap-2 transition-colors duration-200">
            <Filter className="w-5 h-5" />
            Filter
          </button>
        </div>
      </div>

      {/* Placeholder for leads list */}
      <div className="bg-navy-900 rounded-lg p-12 border border-navy-800 text-center">
        <p className="text-gray-400 text-lg">No leads added yet. Create your first lead to get started.</p>
      </div>
    </div>
  );
}
