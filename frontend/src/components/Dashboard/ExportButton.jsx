import { useState } from 'react';

const ExportButton = ({ data, filename = 'analytics-export' }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [exporting, setExporting] = useState(false);

  const exportToCSV = () => {
    setExporting(true);
    try {
      // Flatten data for CSV export
      const csvData = [];

      // Export metrics
      if (data.metrics) {
        csvData.push(['Metric', 'Value', 'Change %', 'Trend']);
        Object.entries(data.metrics).forEach(([key, value]) => {
          csvData.push([key.toUpperCase(), value.value, value.change, value.trend]);
        });
        csvData.push([]);
      }

      // Export time series data
      const timeSeries = ['dau', 'mau', 'churn', 'engagement', 'revenue', 'sessionDuration'];
      timeSeries.forEach(series => {
        if (data[series] && data[series].length > 0) {
          csvData.push([`${series.toUpperCase()} Data`]);
          csvData.push(['Date', 'Value']);
          data[series].forEach(point => {
            csvData.push([point.date, point.value]);
          });
          csvData.push([]);
        }
      });

      // Convert to CSV string
      const csvString = csvData.map(row => row.join(',')).join('\n');

      // Download
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${filename}.csv`;
      link.click();
    } finally {
      setExporting(false);
      setShowDropdown(false);
    }
  };

  const exportToJSON = () => {
    setExporting(true);
    try {
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${filename}.json`;
      link.click();
    } finally {
      setExporting(false);
      setShowDropdown(false);
    }
  };

  const exportToPDF = () => {
    setExporting(true);
    try {
      // Create a printable HTML version
      const printWindow = window.open('', '_blank');

      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Analytics Report - ${new Date().toLocaleDateString()}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; }
            h1 { color: #1e40af; }
            h2 { color: #374151; margin-top: 30px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #e5e7eb; padding: 12px; text-align: left; }
            th { background-color: #f3f4f6; font-weight: 600; }
            .metric-card { display: inline-block; padding: 20px; margin: 10px; border: 1px solid #e5e7eb; border-radius: 8px; }
            .metric-value { font-size: 24px; font-weight: bold; color: #1e40af; }
            .metric-label { font-size: 14px; color: #6b7280; }
            .positive { color: #10b981; }
            .negative { color: #ef4444; }
            @media print { body { padding: 20px; } }
          </style>
        </head>
        <body>
          <h1>Analytics Dashboard Report</h1>
          <p>Generated on: ${new Date().toLocaleString()}</p>

          <h2>Key Metrics</h2>
          <div>
            ${Object.entries(data.metrics || {}).map(([key, value]) => `
              <div class="metric-card">
                <div class="metric-label">${key.toUpperCase()}</div>
                <div class="metric-value">${value.value}</div>
                <div class="${value.change >= 0 ? 'positive' : 'negative'}">
                  ${value.change >= 0 ? '+' : ''}${value.change}%
                </div>
              </div>
            `).join('')}
          </div>

          <h2>Feature Usage</h2>
          <table>
            <tr><th>Feature</th><th>Users</th><th>Percentage</th></tr>
            ${(data.featureUsage || []).map(f => `
              <tr><td>${f.name}</td><td>${f.users}</td><td>${f.percentage}%</td></tr>
            `).join('')}
          </table>

          <h2>Device Breakdown</h2>
          <table>
            <tr><th>Device</th><th>Users</th><th>Percentage</th></tr>
            ${(data.devices || []).map(d => `
              <tr><td>${d.name}</td><td>${d.value}</td><td>${d.percentage}%</td></tr>
            `).join('')}
          </table>

          <h2>AI Insights</h2>
          ${(data.insights || []).map(insight => `
            <div style="padding: 15px; margin: 10px 0; background: #f9fafb; border-radius: 8px;">
              <strong>${insight.title}</strong>
              <p>${insight.description}</p>
              <em>Recommended: ${insight.action}</em>
            </div>
          `).join('')}
        </body>
        </html>
      `;

      printWindow.document.write(htmlContent);
      printWindow.document.close();
      printWindow.onload = () => {
        printWindow.print();
      };
    } finally {
      setExporting(false);
      setShowDropdown(false);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        disabled={exporting}
        className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-dark-surface border border-gray-300 dark:border-dark-border rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-bg transition-colors disabled:opacity-50"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        {exporting ? 'Exporting...' : 'Export'}
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {showDropdown && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowDropdown(false)}
          />
          <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-lg shadow-lg z-20">
            <button
              onClick={exportToCSV}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-bg rounded-t-lg"
            >
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export as CSV
            </button>
            <button
              onClick={exportToJSON}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-bg"
            >
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              Export as JSON
            </button>
            <button
              onClick={exportToPDF}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-bg rounded-b-lg"
            >
              <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Export as PDF
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ExportButton;
