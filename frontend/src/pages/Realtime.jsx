import { useState, useEffect, useRef } from 'react';
import Sidebar from '../components/Dashboard/Sidebar';
import Header from '../components/Dashboard/Header';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Realtime = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [liveUsers, setLiveUsers] = useState(247);
  const [realtimeData, setRealtimeData] = useState([]);
  const [recentEvents, setRecentEvents] = useState([]);
  const [activePages, setActivePages] = useState([]);
  const intervalRef = useRef(null);

  // Load dark mode preference
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Initialize and update realtime data
  useEffect(() => {
    // Initial data
    const initialData = [];
    for (let i = 59; i >= 0; i--) {
      initialData.push({
        time: new Date(Date.now() - i * 1000).toLocaleTimeString('en-US', { hour12: false }),
        users: Math.floor(200 + Math.random() * 100),
      });
    }
    setRealtimeData(initialData);

    // Initial active pages
    setActivePages([
      { path: '/dashboard', users: 89, percentage: 36 },
      { path: '/analytics', users: 52, percentage: 21 },
      { path: '/reports', users: 43, percentage: 17 },
      { path: '/settings', users: 31, percentage: 13 },
      { path: '/profile', users: 32, percentage: 13 },
    ]);

    // Initial recent events
    setRecentEvents(generateRecentEvents());

    // Update every second
    intervalRef.current = setInterval(() => {
      // Update live users count
      setLiveUsers(prev => {
        const change = Math.floor(Math.random() * 10) - 4;
        return Math.max(100, Math.min(400, prev + change));
      });

      // Update chart data
      setRealtimeData(prev => {
        const newData = [...prev.slice(1)];
        newData.push({
          time: new Date().toLocaleTimeString('en-US', { hour12: false }),
          users: Math.floor(200 + Math.random() * 100),
        });
        return newData;
      });

      // Occasionally add new events
      if (Math.random() > 0.7) {
        setRecentEvents(prev => {
          const newEvent = generateSingleEvent();
          return [newEvent, ...prev.slice(0, 9)];
        });
      }
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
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

  const generateRecentEvents = () => {
    const events = [
      { type: 'pageview', name: 'Page View', path: '/dashboard', user: 'user_8a3f...' },
      { type: 'click', name: 'Button Click', element: 'Export PDF', user: 'user_2b7c...' },
      { type: 'conversion', name: 'Signup Complete', user: 'user_9d4e...' },
      { type: 'pageview', name: 'Page View', path: '/reports', user: 'user_1f5a...' },
      { type: 'error', name: 'API Error', endpoint: '/api/data', user: 'user_6c8b...' },
      { type: 'click', name: 'Feature Toggle', element: 'Dark Mode', user: 'user_3e2d...' },
      { type: 'pageview', name: 'Page View', path: '/analytics', user: 'user_7a9f...' },
      { type: 'conversion', name: 'Upgrade Plan', plan: 'Pro', user: 'user_4b1c...' },
      { type: 'click', name: 'Navigation', element: 'Settings', user: 'user_5d8e...' },
      { type: 'pageview', name: 'Page View', path: '/profile', user: 'user_0c7a...' },
    ];

    return events.map((event, index) => ({
      ...event,
      timestamp: new Date(Date.now() - index * 3000).toLocaleTimeString(),
      id: `event_${Date.now()}_${index}`,
    }));
  };

  const generateSingleEvent = () => {
    const types = ['pageview', 'click', 'conversion', 'error'];
    const type = types[Math.floor(Math.random() * types.length)];
    const paths = ['/dashboard', '/analytics', '/reports', '/settings', '/profile'];

    const event = {
      type,
      timestamp: new Date().toLocaleTimeString(),
      user: `user_${Math.random().toString(36).substring(2, 6)}...`,
      id: `event_${Date.now()}`,
    };

    switch (type) {
      case 'pageview':
        event.name = 'Page View';
        event.path = paths[Math.floor(Math.random() * paths.length)];
        break;
      case 'click':
        event.name = 'Button Click';
        event.element = ['Export', 'Filter', 'Search', 'Menu'][Math.floor(Math.random() * 4)];
        break;
      case 'conversion':
        event.name = ['Signup', 'Purchase', 'Upgrade'][Math.floor(Math.random() * 3)];
        break;
      case 'error':
        event.name = 'Error';
        event.endpoint = '/api/' + ['data', 'user', 'events'][Math.floor(Math.random() * 3)];
        break;
    }

    return event;
  };

  const getEventIcon = (type) => {
    switch (type) {
      case 'pageview':
        return (
          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
        );
      case 'click':
        return (
          <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            </svg>
          </div>
        );
      case 'conversion':
        return (
          <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
            <svg className="w-4 h-4 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
      case 'error':
        return (
          <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
            <svg className="w-4 h-4 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <div className="flex h-screen overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} activePage="realtime" />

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
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Real-time Analytics</h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Live user activity and events
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Live</span>
                </div>
              </div>

              {/* Live Users Counter */}
              <div className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-lg p-6">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Users Right Now
                  </p>
                  <p className="text-6xl font-bold text-primary-600 dark:text-primary-400 tabular-nums">
                    {liveUsers}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    Active on your site
                  </p>
                </div>
              </div>

              {/* Realtime Chart */}
              <div className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Users Over Last 60 Seconds
                </h2>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={realtimeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis
                        dataKey="time"
                        tick={{ fontSize: 10, fill: '#6b7280' }}
                        tickLine={false}
                        interval={14}
                      />
                      <YAxis
                        tick={{ fontSize: 12, fill: '#6b7280' }}
                        tickLine={false}
                        domain={['auto', 'auto']}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: darkMode ? '#1e293b' : '#ffffff',
                          border: `1px solid ${darkMode ? '#334155' : '#e5e7eb'}`,
                          borderRadius: '8px',
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="users"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={false}
                        animationDuration={0}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Active Pages */}
                <div className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Active Pages
                  </h2>
                  <div className="space-y-3">
                    {activePages.map((page, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {page.path}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-2 bg-gray-100 dark:bg-dark-bg rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary-500 rounded-full"
                              style={{ width: `${page.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400 w-12 text-right">
                            {page.users}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Events */}
                <div className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Live Event Stream
                  </h2>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {recentEvents.map((event) => (
                      <div
                        key={event.id}
                        className="flex items-center gap-3 animate-fade-in"
                      >
                        {getEventIcon(event.type)}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {event.name}
                            {event.path && <span className="text-gray-500 dark:text-gray-400"> {event.path}</span>}
                            {event.element && <span className="text-gray-500 dark:text-gray-400"> ({event.element})</span>}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {event.user} • {event.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Realtime;
