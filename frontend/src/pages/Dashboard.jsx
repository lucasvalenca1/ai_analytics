import { useState, useEffect } from 'react';
import Sidebar from '../components/Dashboard/Sidebar';
import Header from '../components/Dashboard/Header';
import MetricCard from '../components/Charts/MetricCard';
import LineChartComponent from '../components/Charts/LineChartComponent';
import BarChartComponent from '../components/Charts/BarChartComponent';
import RetentionChart from '../components/Charts/RetentionChart';
import AIInsightCard from '../components/Dashboard/AIInsightCard';
import DateRangeSelector from '../components/Dashboard/DateRangeSelector';
import ExportButton from '../components/Dashboard/ExportButton';
import FilterPanel from '../components/Dashboard/FilterPanel';
import { getAllDashboardData } from '../lib/sampleData';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [dateRange, setDateRange] = useState(90);
  const [filters, setFilters] = useState({
    device: 'All Devices',
    location: 'All Locations',
    userType: 'All Users',
  });

  const handleDateRangeChange = (range) => {
    setDateRange(range);
  };

  const handleCustomRange = (start, end) => {
    console.log('Custom range:', start, end);
    setDateRange('custom');
  };

  // Load dark mode preference
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Load dashboard data
  useEffect(() => {
    const data = getAllDashboardData();
    setDashboardData(data);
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

  if (!dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const { metrics, dau, mau, churn, engagement, revenue, sessionDuration, retention, featureUsage, devices, insights } = dashboardData;

  // Filter data based on date range
  const filterDataByRange = (data) => {
    if (dateRange === 'custom' || !data) return data;
    return data.slice(-dateRange);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <Header
            onMenuClick={() => setSidebarOpen(true)}
            darkMode={darkMode}
            onToggleDarkMode={toggleDarkMode}
          />

          {/* Content */}
          <main className="flex-1 overflow-y-auto p-4 lg:p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Page Header with Controls */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Track your key metrics and performance
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <DateRangeSelector
                    selectedRange={dateRange}
                    onRangeChange={handleDateRangeChange}
                    onCustomRange={handleCustomRange}
                  />
                  <ExportButton data={dashboardData} filename={`analytics-${new Date().toISOString().split('T')[0]}`} />
                </div>
              </div>

              {/* Filters */}
              <FilterPanel filters={filters} onFiltersChange={setFilters} />

              {/* AI Insights */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {insights.slice(0, 2).map((insight, index) => (
                  <AIInsightCard key={index} insight={insight} />
                ))}
              </div>

              {/* Metrics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                  title="Daily Active Users"
                  value={metrics.dau.value.toLocaleString()}
                  change={metrics.dau.change}
                  trend={metrics.dau.trend}
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  }
                />

                <MetricCard
                  title="Monthly Active Users"
                  value={metrics.mau.value.toLocaleString()}
                  change={metrics.mau.change}
                  trend={metrics.mau.trend}
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  }
                />

                <MetricCard
                  title="Churn Rate"
                  value={`${metrics.churn.value}%`}
                  change={metrics.churn.change}
                  trend={metrics.churn.trend}
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                    </svg>
                  }
                />

                <MetricCard
                  title="Engagement Score"
                  value={`${metrics.engagement.value}/100`}
                  change={metrics.engagement.change}
                  trend={metrics.engagement.trend}
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  }
                />
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LineChartComponent
                  title={`Daily Active Users (${dateRange === 'custom' ? 'Custom' : dateRange + ' Days'})`}
                  data={filterDataByRange(dau)}
                  dataKey="value"
                  color="#3b82f6"
                />

                <LineChartComponent
                  title={`Monthly Active Users (${dateRange === 'custom' ? 'Custom' : dateRange + ' Days'})`}
                  data={filterDataByRange(mau)}
                  dataKey="value"
                  color="#8b5cf6"
                />

                <LineChartComponent
                  title={`Churn Rate (${dateRange === 'custom' ? 'Custom' : dateRange + ' Days'})`}
                  data={filterDataByRange(churn)}
                  dataKey="value"
                  color="#ef4444"
                  suffix="%"
                />

                <LineChartComponent
                  title={`Engagement Score (${dateRange === 'custom' ? 'Custom' : dateRange + ' Days'})`}
                  data={filterDataByRange(engagement)}
                  dataKey="value"
                  color="#10b981"
                />
              </div>

              {/* Revenue & Session Duration */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LineChartComponent
                  title={`Revenue (${dateRange === 'custom' ? 'Custom' : dateRange + ' Days'})`}
                  data={filterDataByRange(revenue)}
                  dataKey="value"
                  color="#f59e0b"
                  prefix="$"
                />

                <LineChartComponent
                  title={`Session Duration (${dateRange === 'custom' ? 'Custom' : dateRange + ' Days'})`}
                  data={filterDataByRange(sessionDuration)}
                  dataKey="value"
                  color="#06b6d4"
                  suffix=" min"
                />
              </div>

              {/* Additional Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <BarChartComponent
                  title="Feature Usage"
                  data={featureUsage}
                  dataKey="users"
                  xAxisKey="name"
                  color="#3b82f6"
                />

                <BarChartComponent
                  title="Device Breakdown"
                  data={devices}
                  dataKey="value"
                  xAxisKey="name"
                  color="#8b5cf6"
                />
              </div>

              {/* Retention Chart */}
              <div className="grid grid-cols-1 gap-6">
                <RetentionChart
                  title="User Retention by Cohort"
                  data={retention}
                />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
