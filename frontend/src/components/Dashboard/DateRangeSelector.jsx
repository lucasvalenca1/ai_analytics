import { useState } from 'react';

const DateRangeSelector = ({ selectedRange, onRangeChange, onCustomRange }) => {
  const [showCustom, setShowCustom] = useState(false);
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  const ranges = [
    { label: '7D', value: 7, description: 'Last 7 days' },
    { label: '30D', value: 30, description: 'Last 30 days' },
    { label: '90D', value: 90, description: 'Last 90 days' },
    { label: 'Custom', value: 'custom', description: 'Custom range' },
  ];

  const handleRangeClick = (range) => {
    if (range.value === 'custom') {
      setShowCustom(true);
    } else {
      setShowCustom(false);
      onRangeChange(range.value);
    }
  };

  const handleCustomApply = () => {
    if (customStart && customEnd) {
      onCustomRange(customStart, customEnd);
      setShowCustom(false);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Time Range:
      </span>

      <div className="flex flex-wrap items-center gap-2">
        {ranges.map((range) => (
          <button
            key={range.value}
            onClick={() => handleRangeClick(range)}
            className={`
              px-3 py-1.5 text-sm font-medium rounded-lg transition-colors
              ${
                selectedRange === range.value || (range.value === 'custom' && showCustom)
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-dark-bg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }
            `}
            title={range.description}
          >
            {range.label}
          </button>
        ))}
      </div>

      {/* Custom Date Picker */}
      {showCustom && (
        <div className="flex flex-wrap items-center gap-2 mt-2 sm:mt-0">
          <input
            type="date"
            value={customStart}
            onChange={(e) => setCustomStart(e.target.value)}
            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <span className="text-gray-500 dark:text-gray-400">to</span>
          <input
            type="date"
            value={customEnd}
            onChange={(e) => setCustomEnd(e.target.value)}
            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-surface text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <button
            onClick={handleCustomApply}
            disabled={!customStart || !customEnd}
            className="px-3 py-1.5 text-sm font-medium bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
};

export default DateRangeSelector;
