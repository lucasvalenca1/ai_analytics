/**
 * TypeScript definitions for AI Analytics SDK
 */

export interface AnalyticsConfig {
  /** API endpoint URL */
  apiUrl: string;

  /** Enable auto-tracking */
  autoTrack?: boolean;

  /** Track page views automatically */
  trackPageViews?: boolean;

  /** Track click events automatically */
  trackClicks?: boolean;

  /** Track scroll depth automatically */
  trackScrolls?: boolean;

  /** Track form submissions automatically */
  trackForms?: boolean;

  /** Session timeout in minutes */
  sessionTimeout?: number;

  /** Number of events before sending batch */
  batchSize?: number;

  /** Interval for sending batched events (ms) */
  batchInterval?: number;

  /** Respect browser Do Not Track setting */
  respectDoNotTrack?: boolean;

  /** Anonymize IP addresses */
  anonymizeIP?: boolean;

  /** Enable debug logging */
  debug?: boolean;
}

export interface EventProperties {
  [key: string]: any;
}

export interface UserTraits {
  [key: string]: any;
}

/**
 * AI Analytics SDK class
 */
export declare class AIAnalytics {
  /**
   * Initialize the analytics SDK
   * @param config Configuration options
   */
  constructor(config?: AnalyticsConfig);

  /**
   * Session ID for current user
   */
  sessionId: string | null;

  /**
   * User ID if identified
   */
  userId: string | null;

  /**
   * Whether SDK is initialized
   */
  initialized: boolean;

  /**
   * Track a custom event
   * @param eventName Name of the event
   * @param properties Event properties
   */
  track(eventName: string, properties?: EventProperties): void;

  /**
   * Track a page view
   * @param title Page title (optional)
   * @param properties Additional properties
   */
  page(title?: string | null, properties?: EventProperties): void;

  /**
   * Identify a user
   * @param userId Unique user identifier
   * @param traits User traits/attributes
   */
  identify(userId: string, traits?: UserTraits): void;

  /**
   * Reset user identity and start new session
   */
  reset(): void;

  /**
   * Log debug messages
   * @param args Arguments to log
   */
  log(...args: any[]): void;
}

export default AIAnalytics;
