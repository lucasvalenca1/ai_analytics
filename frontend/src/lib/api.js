/**
 * API service for connecting to the backend
 */

import { auth } from './firebase';

// API base URL - update for production
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

/**
 * Get authorization headers with Firebase token
 */
const getAuthHeaders = async () => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('User not authenticated');
  }

  const token = await user.getIdToken();
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

/**
 * Make authenticated API request
 */
const apiRequest = async (endpoint, options = {}) => {
  const headers = await getAuthHeaders();

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...headers,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Request failed' }));
    throw new Error(error.detail || `HTTP ${response.status}`);
  }

  return response.json();
};

/**
 * Analytics API
 */
export const analyticsApi = {
  // Get dashboard metrics
  getDashboardMetrics: (days = 30) =>
    apiRequest(`/analytics/dashboard?days=${days}`),

  // Get time series data
  getTimeSeries: (metric, days = 90) =>
    apiRequest(`/analytics/time-series/${metric}?days=${days}`),

  // Get device breakdown
  getDevices: () =>
    apiRequest('/analytics/devices'),

  // Get feature usage
  getFeatures: () =>
    apiRequest('/analytics/features'),

  // Get retention data
  getRetention: () =>
    apiRequest('/analytics/retention'),

  // Get funnel data
  getFunnel: (funnelId = 'signup') =>
    apiRequest(`/analytics/funnels?funnel_id=${funnelId}`),

  // Get realtime data
  getRealtime: () =>
    apiRequest('/analytics/realtime'),
};

/**
 * Events API
 */
export const eventsApi = {
  // Create single event
  createEvent: (event, sessionId) =>
    apiRequest(`/events?session_id=${sessionId}`, {
      method: 'POST',
      body: JSON.stringify(event),
    }),

  // Create batch events
  createBatch: (events, sessionId) =>
    apiRequest(`/events/batch?session_id=${sessionId}`, {
      method: 'POST',
      body: JSON.stringify({ events }),
    }),

  // Get events
  getEvents: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/events?${query}`);
  },

  // Get event counts
  getEventCounts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/events/counts?${query}`);
  },

  // Start session
  startSession: (data = {}) => {
    const query = new URLSearchParams(data).toString();
    return apiRequest(`/events/session/start?${query}`, {
      method: 'POST',
    });
  },

  // End session
  endSession: (sessionId, exitPage = null) => {
    const params = { session_id: sessionId };
    if (exitPage) params.exit_page = exitPage;
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/events/session/end?${query}`, {
      method: 'POST',
    });
  },
};

/**
 * Users API
 */
export const usersApi = {
  // Get current user
  getMe: () =>
    apiRequest('/users/me'),

  // Update settings
  updateSettings: (settings) =>
    apiRequest('/users/me/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    }),

  // Record login
  recordLogin: () =>
    apiRequest('/users/me/login', {
      method: 'POST',
    }),

  // Get usage stats
  getUsage: () =>
    apiRequest('/users/me/usage'),
};

/**
 * Insights API
 */
export const insightsApi = {
  // Get dashboard insights
  getDashboardInsights: () =>
    apiRequest('/insights/dashboard'),

  // Get funnel insights
  getFunnelInsights: (funnelId) =>
    apiRequest(`/insights/funnel/${funnelId}`),

  // Generate custom insights
  generateCustom: (data) =>
    apiRequest('/insights/custom', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

/**
 * Health check
 */
export const checkHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL.replace('/api', '')}/health`);
    return response.ok;
  } catch {
    return false;
  }
};

export default {
  analytics: analyticsApi,
  events: eventsApi,
  users: usersApi,
  insights: insightsApi,
  checkHealth,
};
