'use client';

import { useState } from 'react';
import { Save } from 'lucide-react';

/**
 * Settings Page
 * Allows users to configure CRM settings and preferences
 */
export default function SettingsPage(): React.ReactElement {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    // Settings would be saved to the API here
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your CRM preferences and configuration</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* General Settings */}
        <div className="bg-navy-900 rounded-lg p-6 border border-navy-800">
          <h2 className="text-xl font-semibold text-white mb-6">General Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Company Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 bg-navy-800 border border-navy-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors"
                placeholder="Orion Corporation"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Time Zone
              </label>
              <select className="w-full px-4 py-2 bg-navy-800 border border-navy-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors">
                <option>UTC - Coordinated Universal Time</option>
                <option>EST - Eastern Standard Time</option>
                <option>CST - Central Standard Time</option>
                <option>PST - Pacific Standard Time</option>
              </select>
            </div>
          </div>
        </div>

        {/* API Configuration */}
        <div className="bg-navy-900 rounded-lg p-6 border border-navy-800">
          <h2 className="text-xl font-semibold text-white mb-6">API Configuration</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                API Endpoint
              </label>
              <input
                type="url"
                className="w-full px-4 py-2 bg-navy-800 border border-navy-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors"
                placeholder="http://localhost:3001"
                defaultValue="http://localhost:3001"
              />
              <p className="text-xs text-gray-400 mt-1">
                The base URL for API requests. Make sure this matches your backend server.
              </p>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-start">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white font-medium py-2 px-6 rounded-lg flex items-center gap-2 transition-colors duration-200"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
