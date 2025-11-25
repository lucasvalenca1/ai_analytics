/**
 * AI Analytics Tracking SDK
 *
 * Lightweight JavaScript library for tracking user analytics
 *
 * @version 1.0.0
 * @license MIT
 */

(function (window) {
  'use strict';

  // Default configuration
  const DEFAULT_CONFIG = {
    apiUrl: 'http://localhost:8000/api',
    autoTrack: true,
    trackPageViews: true,
    trackClicks: true,
    trackScrolls: false,
    trackForms: true,
    sessionTimeout: 30, // minutes
    batchSize: 10,
    batchInterval: 5000, // ms
    respectDoNotTrack: true,
    anonymizeIP: true,
    debug: false,
  };

  /**
   * Main Analytics class
   */
  class AIAnalytics {
    constructor(config = {}) {
      this.config = { ...DEFAULT_CONFIG, ...config };
      this.sessionId = null;
      this.userId = null;
      this.eventQueue = [];
      this.batchTimer = null;
      this.initialized = false;
      this.sessionStartTime = null;

      // Check Do Not Track
      if (this.config.respectDoNotTrack && this._isDNT()) {
        this.log('Do Not Track is enabled. Analytics disabled.');
        return;
      }

      this._init();
    }

    /**
     * Initialize the SDK
     */
    _init() {
      this.log('Initializing AI Analytics SDK');

      // Get or create session
      this._initSession();

      // Setup auto-tracking
      if (this.config.autoTrack) {
        this._setupAutoTracking();
      }

      // Setup batch sending
      this._startBatchTimer();

      // Track page visibility
      this._setupVisibilityTracking();

      // Send beacon on page unload
      this._setupUnloadTracking();

      this.initialized = true;
      this.log('SDK initialized', { sessionId: this.sessionId });
    }

    /**
     * Initialize or resume session
     */
    _initSession() {
      const stored = this._getFromStorage('ai_analytics_session');

      if (stored) {
        const { id, timestamp } = JSON.parse(stored);
        const age = Date.now() - timestamp;

        // Check if session is still valid (within timeout)
        if (age < this.config.sessionTimeout * 60 * 1000) {
          this.sessionId = id;
          this.sessionStartTime = timestamp;
          this.log('Resumed existing session', { sessionId: this.sessionId });
          return;
        }
      }

      // Create new session
      this._startNewSession();
    }

    /**
     * Start a new session
     */
    async _startNewSession() {
      this.sessionId = this._generateId();
      this.sessionStartTime = Date.now();

      // Save to storage
      this._saveToStorage('ai_analytics_session', JSON.stringify({
        id: this.sessionId,
        timestamp: this.sessionStartTime,
      }));

      // Notify backend
      try {
        const response = await fetch(`${this.config.apiUrl}/events/session/start`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            device_type: this._getDeviceType(),
            browser: this._getBrowser(),
            os: this._getOS(),
            entry_page: window.location.href,
          }),
        });

        const data = await response.json();
        this.sessionId = data.session_id || this.sessionId;

        this._saveToStorage('ai_analytics_session', JSON.stringify({
          id: this.sessionId,
          timestamp: this.sessionStartTime,
        }));

        this.log('New session started', { sessionId: this.sessionId });
      } catch (error) {
        this.log('Failed to start session', error);
      }
    }

    /**
     * End current session
     */
    async _endSession() {
      if (!this.sessionId) return;

      try {
        await fetch(
          `${this.config.apiUrl}/events/session/end?session_id=${this.sessionId}&exit_page=${encodeURIComponent(window.location.href)}`,
          { method: 'POST' }
        );

        this.log('Session ended', { sessionId: this.sessionId });
      } catch (error) {
        this.log('Failed to end session', error);
      }

      this._removeFromStorage('ai_analytics_session');
    }

    /**
     * Track custom event
     */
    track(eventName, properties = {}) {
      if (!this.initialized) {
        this.log('SDK not initialized');
        return;
      }

      const event = {
        name: eventName,
        category: 'custom',
        properties: {
          ...properties,
          url: window.location.href,
          title: document.title,
          referrer: document.referrer,
        },
        timestamp: new Date().toISOString(),
        page_url: window.location.href,
        page_title: document.title,
        referrer: document.referrer,
      };

      this._queueEvent(event);
      this.log('Event tracked', event);
    }

    /**
     * Track page view
     */
    page(title = null, properties = {}) {
      this.track('page_view', {
        ...properties,
        page_title: title || document.title,
        page_url: window.location.href,
        category: 'navigation',
      });
    }

    /**
     * Identify user
     */
    identify(userId, traits = {}) {
      this.userId = userId;
      this._saveToStorage('ai_analytics_user', userId);

      this.track('user_identified', {
        user_id: userId,
        traits,
      });

      this.log('User identified', { userId });
    }

    /**
     * Reset user identity
     */
    reset() {
      this.userId = null;
      this._removeFromStorage('ai_analytics_user');
      this._endSession();
      this._startNewSession();

      this.log('User reset');
    }

    /**
     * Setup auto-tracking
     */
    _setupAutoTracking() {
      // Track initial page view
      if (this.config.trackPageViews) {
        this.page();
      }

      // Track clicks
      if (this.config.trackClicks) {
        document.addEventListener('click', (e) => this._handleClick(e), true);
      }

      // Track scrolls
      if (this.config.trackScrolls) {
        let scrollDepth = 0;
        window.addEventListener('scroll', () => {
          const depth = Math.round(
            (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
          );

          // Track at 25%, 50%, 75%, 100%
          if (depth >= 25 && scrollDepth < 25) {
            this.track('scroll_depth', { depth: 25 });
            scrollDepth = 25;
          } else if (depth >= 50 && scrollDepth < 50) {
            this.track('scroll_depth', { depth: 50 });
            scrollDepth = 50;
          } else if (depth >= 75 && scrollDepth < 75) {
            this.track('scroll_depth', { depth: 75 });
            scrollDepth = 75;
          } else if (depth >= 100 && scrollDepth < 100) {
            this.track('scroll_depth', { depth: 100 });
            scrollDepth = 100;
          }
        });
      }

      // Track forms
      if (this.config.trackForms) {
        document.addEventListener('submit', (e) => this._handleFormSubmit(e), true);
      }
    }

    /**
     * Handle click events
     */
    _handleClick(event) {
      const element = event.target;
      const tag = element.tagName.toLowerCase();

      // Get element identifier
      const id = element.id || null;
      const classes = element.className || null;
      const text = element.innerText?.substring(0, 100) || null;

      // Track link clicks
      if (tag === 'a') {
        this.track('link_click', {
          category: 'interaction',
          link_url: element.href,
          link_text: text,
          element_id: id,
          element_class: classes,
        });
      }

      // Track button clicks
      if (tag === 'button' || element.type === 'button' || element.type === 'submit') {
        this.track('button_click', {
          category: 'interaction',
          button_text: text,
          element_id: id,
          element_class: classes,
        });
      }
    }

    /**
     * Handle form submit
     */
    _handleFormSubmit(event) {
      const form = event.target;
      const formId = form.id || form.name || null;

      this.track('form_submit', {
        category: 'conversion',
        form_id: formId,
        form_action: form.action,
      });
    }

    /**
     * Queue event for batch sending
     */
    _queueEvent(event) {
      this.eventQueue.push(event);

      // Send immediately if batch size reached
      if (this.eventQueue.length >= this.config.batchSize) {
        this._sendBatch();
      }
    }

    /**
     * Send batched events
     */
    async _sendBatch() {
      if (this.eventQueue.length === 0) return;

      const events = this.eventQueue.splice(0, this.config.batchSize);

      try {
        await fetch(`${this.config.apiUrl}/events/batch?session_id=${this.sessionId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ events }),
          keepalive: true, // Important for unload events
        });

        this.log('Batch sent', { count: events.length });
      } catch (error) {
        // Re-queue failed events
        this.eventQueue.unshift(...events);
        this.log('Failed to send batch', error);
      }
    }

    /**
     * Start batch timer
     */
    _startBatchTimer() {
      this.batchTimer = setInterval(() => {
        if (this.eventQueue.length > 0) {
          this._sendBatch();
        }
      }, this.config.batchInterval);
    }

    /**
     * Setup visibility tracking
     */
    _setupVisibilityTracking() {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.track('page_hidden', { category: 'navigation' });
          this._sendBatch(); // Send immediately on hide
        } else {
          this.track('page_visible', { category: 'navigation' });
        }
      });
    }

    /**
     * Setup unload tracking
     */
    _setupUnloadTracking() {
      window.addEventListener('beforeunload', () => {
        this._sendBatch();
        this._endSession();
      });

      // Use pagehide for better mobile support
      window.addEventListener('pagehide', () => {
        this._sendBatch();
      });
    }

    /**
     * Utility methods
     */
    _generateId() {
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    }

    _getDeviceType() {
      const ua = navigator.userAgent;
      if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
        return 'tablet';
      }
      if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
        return 'mobile';
      }
      return 'desktop';
    }

    _getBrowser() {
      const ua = navigator.userAgent;
      if (ua.indexOf('Firefox') > -1) return 'Firefox';
      if (ua.indexOf('Chrome') > -1) return 'Chrome';
      if (ua.indexOf('Safari') > -1) return 'Safari';
      if (ua.indexOf('Edge') > -1) return 'Edge';
      if (ua.indexOf('MSIE') > -1 || ua.indexOf('Trident/') > -1) return 'IE';
      return 'Unknown';
    }

    _getOS() {
      const ua = navigator.userAgent;
      if (ua.indexOf('Win') > -1) return 'Windows';
      if (ua.indexOf('Mac') > -1) return 'MacOS';
      if (ua.indexOf('Linux') > -1) return 'Linux';
      if (ua.indexOf('Android') > -1) return 'Android';
      if (ua.indexOf('iOS') > -1) return 'iOS';
      return 'Unknown';
    }

    _isDNT() {
      return navigator.doNotTrack === '1' || window.doNotTrack === '1';
    }

    _saveToStorage(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (e) {
        this.log('LocalStorage not available', e);
      }
    }

    _getFromStorage(key) {
      try {
        return localStorage.getItem(key);
      } catch (e) {
        return null;
      }
    }

    _removeFromStorage(key) {
      try {
        localStorage.removeItem(key);
      } catch (e) {
        this.log('Failed to remove from storage', e);
      }
    }

    log(...args) {
      if (this.config.debug) {
        console.log('[AI Analytics]', ...args);
      }
    }
  }

  // Export for different environments
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIAnalytics;
  } else {
    window.AIAnalytics = AIAnalytics;
  }
})(typeof window !== 'undefined' ? window : this);
