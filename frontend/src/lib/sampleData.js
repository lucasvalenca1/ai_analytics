import dayjs from 'dayjs';

/**
 * Generate sample analytics data for the dashboard
 * Creates 90 days of realistic product analytics metrics
 */

// Helper function to generate random number within range
const randomInRange = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Helper function to add some randomness with trend
const generateTrendingValue = (baseValue, trendFactor, variance) => {
  const trend = baseValue * trendFactor;
  const randomVariance = (Math.random() - 0.5) * variance;
  return Math.max(0, Math.round(baseValue + trend + randomVariance));
};

/**
 * Generate Daily Active Users (DAU) data
 */
export const generateDAUData = (days = 90) => {
  const data = [];
  const baseDAU = 1200;

  for (let i = days - 1; i >= 0; i--) {
    const date = dayjs().subtract(i, 'day').format('YYYY-MM-DD');
    const dayOfWeek = dayjs().subtract(i, 'day').day();

    // Lower activity on weekends
    const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.7 : 1;

    // Growth trend over time
    const growthFactor = (days - i) / days * 0.3;

    const dau = Math.round(
      (baseDAU + generateTrendingValue(baseDAU * 0.2, growthFactor, 150)) * weekendFactor
    );

    data.push({
      date,
      value: dau,
      label: dayjs(date).format('MMM DD'),
    });
  }

  return data;
};

/**
 * Generate Monthly Active Users (MAU) data
 */
export const generateMAUData = (days = 90) => {
  const data = [];
  const baseMAU = 8500;

  for (let i = days - 1; i >= 0; i--) {
    const date = dayjs().subtract(i, 'day').format('YYYY-MM-DD');
    const growthFactor = (days - i) / days * 0.25;

    const mau = baseMAU + generateTrendingValue(baseMAU * 0.15, growthFactor, 300);

    data.push({
      date,
      value: mau,
      label: dayjs(date).format('MMM DD'),
    });
  }

  return data;
};

/**
 * Generate Churn Rate data (percentage)
 */
export const generateChurnData = (days = 90) => {
  const data = [];
  const baseChurn = 5.5;

  for (let i = days - 1; i >= 0; i--) {
    const date = dayjs().subtract(i, 'day').format('YYYY-MM-DD');

    // Decreasing churn trend (improvement)
    const improvementFactor = -(days - i) / days * 0.15;

    const churn = Math.max(
      2,
      baseChurn + generateTrendingValue(baseChurn * 0.1, improvementFactor, 0.3)
    );

    data.push({
      date,
      value: parseFloat(churn.toFixed(2)),
      label: dayjs(date).format('MMM DD'),
    });
  }

  return data;
};

/**
 * Generate Engagement Score data (0-100)
 */
export const generateEngagementData = (days = 90) => {
  const data = [];
  const baseEngagement = 68;

  for (let i = days - 1; i >= 0; i--) {
    const date = dayjs().subtract(i, 'day').format('YYYY-MM-DD');
    const dayOfWeek = dayjs().subtract(i, 'day').day();

    // Higher engagement mid-week
    const weekdayFactor = (dayOfWeek >= 2 && dayOfWeek <= 4) ? 1.1 : 1;

    // Increasing engagement trend
    const growthFactor = (days - i) / days * 0.2;

    const engagement = Math.min(
      100,
      Math.round((baseEngagement + generateTrendingValue(10, growthFactor, 5)) * weekdayFactor)
    );

    data.push({
      date,
      value: engagement,
      label: dayjs(date).format('MMM DD'),
    });
  }

  return data;
};

/**
 * Generate Revenue data
 */
export const generateRevenueData = (days = 90) => {
  const data = [];
  const baseRevenue = 12000;

  for (let i = days - 1; i >= 0; i--) {
    const date = dayjs().subtract(i, 'day').format('YYYY-MM-DD');
    const growthFactor = (days - i) / days * 0.4;

    const revenue = baseRevenue + generateTrendingValue(baseRevenue * 0.3, growthFactor, 2000);

    data.push({
      date,
      value: revenue,
      label: dayjs(date).format('MMM DD'),
    });
  }

  return data;
};

/**
 * Generate Session Duration data (in minutes)
 */
export const generateSessionDurationData = (days = 90) => {
  const data = [];
  const baseDuration = 12;

  for (let i = days - 1; i >= 0; i--) {
    const date = dayjs().subtract(i, 'day').format('YYYY-MM-DD');
    const growthFactor = (days - i) / days * 0.15;

    const duration = baseDuration + generateTrendingValue(3, growthFactor, 2);

    data.push({
      date,
      value: parseFloat(duration.toFixed(1)),
      label: dayjs(date).format('MMM DD'),
    });
  }

  return data;
};

/**
 * Generate User Retention data by cohort
 */
export const generateRetentionData = () => {
  return [
    { day: 'Day 1', rate: 85 },
    { day: 'Day 7', rate: 65 },
    { day: 'Day 14', rate: 52 },
    { day: 'Day 30', rate: 45 },
    { day: 'Day 60', rate: 38 },
    { day: 'Day 90', rate: 32 },
  ];
};

/**
 * Generate Feature Usage data
 */
export const generateFeatureUsageData = () => {
  return [
    { name: 'Dashboard', users: 8234, percentage: 95 },
    { name: 'Reports', users: 7123, percentage: 82 },
    { name: 'Analytics', users: 6542, percentage: 75 },
    { name: 'Settings', users: 5431, percentage: 62 },
    { name: 'Integrations', users: 4321, percentage: 50 },
    { name: 'API Access', users: 2156, percentage: 25 },
  ];
};

/**
 * Generate Device Breakdown data
 */
export const generateDeviceData = () => {
  return [
    { name: 'Desktop', value: 5245, percentage: 62 },
    { name: 'Mobile', value: 2522, percentage: 30 },
    { name: 'Tablet', value: 673, percentage: 8 },
  ];
};

/**
 * Calculate current metrics with comparisons
 */
export const getCurrentMetrics = () => {
  const dauData = generateDAUData(90);
  const mauData = generateMAUData(90);
  const churnData = generateChurnData(90);
  const engagementData = generateEngagementData(90);
  const revenueData = generateRevenueData(90);

  // Get last 30 days for comparison
  const last30Days = dauData.slice(-30);
  const previous30Days = dauData.slice(-60, -30);

  const currentDAU = last30Days[last30Days.length - 1].value;
  const previousDAU = previous30Days[previous30Days.length - 1].value;
  const dauChange = ((currentDAU - previousDAU) / previousDAU * 100).toFixed(1);

  const currentMAU = mauData[mauData.length - 1].value;
  const previousMAU = mauData[mauData.length - 30].value;
  const mauChange = ((currentMAU - previousMAU) / previousMAU * 100).toFixed(1);

  const currentChurn = churnData[churnData.length - 1].value;
  const previousChurn = churnData[churnData.length - 30].value;
  const churnChange = ((currentChurn - previousChurn) / previousChurn * 100).toFixed(1);

  const currentEngagement = engagementData[engagementData.length - 1].value;
  const previousEngagement = engagementData[engagementData.length - 30].value;
  const engagementChange = ((currentEngagement - previousEngagement) / previousEngagement * 100).toFixed(1);

  const currentRevenue = revenueData[revenueData.length - 1].value;
  const previousRevenue = revenueData[revenueData.length - 30].value;
  const revenueChange = ((currentRevenue - previousRevenue) / previousRevenue * 100).toFixed(1);

  return {
    dau: {
      value: currentDAU,
      change: parseFloat(dauChange),
      trend: dauChange > 0 ? 'up' : 'down',
    },
    mau: {
      value: currentMAU,
      change: parseFloat(mauChange),
      trend: mauChange > 0 ? 'up' : 'down',
    },
    churn: {
      value: currentChurn,
      change: parseFloat(churnChange),
      trend: churnChange < 0 ? 'up' : 'down', // Lower churn is better
    },
    engagement: {
      value: currentEngagement,
      change: parseFloat(engagementChange),
      trend: engagementChange > 0 ? 'up' : 'down',
    },
    revenue: {
      value: currentRevenue,
      change: parseFloat(revenueChange),
      trend: revenueChange > 0 ? 'up' : 'down',
    },
  };
};

/**
 * Generate AI-powered insights
 */
export const generateAIInsights = () => {
  const metrics = getCurrentMetrics();

  const insights = [
    {
      type: 'positive',
      title: 'Strong User Growth',
      description: `DAU increased by ${Math.abs(metrics.dau.change)}% in the last 30 days, indicating healthy user acquisition and retention.`,
      action: 'Continue current marketing strategies',
    },
    {
      type: 'warning',
      title: 'Monitor Churn Rate',
      description: `Current churn rate is ${metrics.churn.value}%. Consider implementing user feedback surveys to identify pain points.`,
      action: 'Launch user satisfaction survey',
    },
    {
      type: 'positive',
      title: 'High Engagement Levels',
      description: `User engagement score of ${metrics.engagement.value}/100 shows strong product-market fit and user satisfaction.`,
      action: 'Identify and replicate engagement drivers',
    },
    {
      type: 'info',
      title: 'Revenue Optimization Opportunity',
      description: `Revenue growth of ${Math.abs(metrics.revenue.change)}% suggests potential for premium feature expansion.`,
      action: 'A/B test premium tier pricing',
    },
  ];

  return insights;
};

/**
 * Get all dashboard data
 */
export const getAllDashboardData = () => {
  return {
    dau: generateDAUData(),
    mau: generateMAUData(),
    churn: generateChurnData(),
    engagement: generateEngagementData(),
    revenue: generateRevenueData(),
    sessionDuration: generateSessionDurationData(),
    retention: generateRetentionData(),
    featureUsage: generateFeatureUsageData(),
    devices: generateDeviceData(),
    metrics: getCurrentMetrics(),
    insights: generateAIInsights(),
  };
};
