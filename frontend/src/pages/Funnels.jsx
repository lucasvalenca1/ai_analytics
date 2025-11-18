import { useState, useEffect } from 'react';
import Sidebar from '../components/Dashboard/Sidebar';
import Header from '../components/Dashboard/Header';
import { generateFunnelData } from '../lib/sampleData';

const Funnels = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [funnelData, setFunnelData] = useState(null);
  const [selectedFunnel, setSelectedFunnel] = useState('signup');

  // Load dark mode preference
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Load funnel data
  useEffect(() => {
    const data = generateFunnelData();
    setFunnelData(data);
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  if (!funnelData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading funnels...</p>
        </div>
      </div>
    );
  }

  const currentFunnel = funnelData[selectedFunnel];
  const maxUsers = currentFunnel.steps[0].users;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <div className="flex h-screen overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} activePage="funnels" />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Header
            onMenuClick={() => setSidebarOpen(true)}
            darkMode={darkMode}
            onToggleDarkMode={toggleDarkMode}
          />

          <main className="flex-1 overflow-y-auto p-4 lg:p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Page Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Funnel Analysis</h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Analyze user journeys and identify conversion bottlenecks
                  </p>
                </div>

                {/* Funnel Selector */}
                <div className="flex gap-2">
                  {Object.keys(funnelData).map(key => (
                    <button
                      key={key}
                      onClick={() => setSelectedFunnel(key)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                        selectedFunnel === key
                          ? 'bg-primary-600 text-white'
                          : 'bg-white dark:bg-dark-surface text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-bg'
                      }`}
                    >
                      {funnelData[key].name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Funnel Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-lg p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Entries</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {currentFunnel.steps[0].users.toLocaleString()}
                  </p>
                </div>
                <div className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-lg p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Completions</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {currentFunnel.steps[currentFunnel.steps.length - 1].users.toLocaleString()}
                  </p>
                </div>
                <div className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-lg p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Conversion Rate</p>
                  <p className="text-2xl font-bold text-green-600 mt-1">
                    {((currentFunnel.steps[currentFunnel.steps.length - 1].users / currentFunnel.steps[0].users) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>

              {/* Funnel Visualization */}
              <div className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                  {currentFunnel.name} Funnel
                </h2>

                <div className="space-y-4">
                  {currentFunnel.steps.map((step, index) => {
                    const widthPercent = (step.users / maxUsers) * 100;
                    const dropoff = index > 0
                      ? currentFunnel.steps[index - 1].users - step.users
                      : 0;
                    const dropoffPercent = index > 0
                      ? ((dropoff / currentFunnel.steps[index - 1].users) * 100).toFixed(1)
                      : 0;

                    return (
                      <div key={index}>
                        {/* Dropoff indicator */}
                        {index > 0 && dropoff > 0 && (
                          <div className="flex items-center gap-2 mb-2 ml-4">
                            <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                            </svg>
                            <span className="text-sm text-red-600 dark:text-red-400">
                              {dropoff.toLocaleString()} users dropped ({dropoffPercent}%)
                            </span>
                          </div>
                        )}

                        {/* Step bar */}
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-sm font-medium text-primary-600 dark:text-primary-400">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-gray-900 dark:text-white">
                                {step.name}
                              </span>
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {step.users.toLocaleString()} users ({step.conversionRate}%)
                              </span>
                            </div>
                            <div className="h-8 bg-gray-100 dark:bg-dark-bg rounded-lg overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg transition-all duration-500"
                                style={{ width: `${widthPercent}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step Details Table */}
              <div className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-dark-border">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Step Details</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-dark-bg">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Step
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Users
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Conversion
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Dropoff
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Avg Time
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-dark-border">
                      {currentFunnel.steps.map((step, index) => {
                        const dropoff = index > 0
                          ? currentFunnel.steps[index - 1].users - step.users
                          : 0;

                        return (
                          <tr key={index} className="hover:bg-gray-50 dark:hover:bg-dark-bg">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <span className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-xs font-medium text-primary-600 dark:text-primary-400 mr-3">
                                  {index + 1}
                                </span>
                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                  {step.name}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                              {step.users.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`text-sm font-medium ${
                                step.conversionRate >= 50 ? 'text-green-600' :
                                step.conversionRate >= 30 ? 'text-yellow-600' : 'text-red-600'
                              }`}>
                                {step.conversionRate}%
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                              {dropoff > 0 ? `-${dropoff.toLocaleString()}` : '-'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                              {step.avgTime}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Funnels;
