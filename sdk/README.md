# AI Analytics - JavaScript Tracking SDK

Lightweight JavaScript SDK for tracking user analytics on your website.

## Features

- 📊 **Auto-tracking** - Automatic pageviews, clicks, and form submissions
- 🔒 **Privacy-first** - GDPR compliant, respects Do Not Track
- ⚡ **Lightweight** - ~5KB minified and gzipped
- 📦 **Batch sending** - Efficient event batching
- 💾 **Session management** - Automatic session tracking
- 🎯 **Custom events** - Track anything with custom events

## Quick Start

### Option 1: Script Tag (Recommended)

Add this snippet to your HTML `<head>`:

```html
<script src="https://cdn.yoursite.com/ai-analytics.min.js"></script>
<script>
  // Initialize the SDK
  const analytics = new AIAnalytics({
    apiUrl: 'https://your-api-url.com/api',
    debug: false, // Set to true for development
  });
</script>
```

### Option 2: NPM Package

```bash
npm install @your-org/ai-analytics
```

```javascript
import AIAnalytics from '@your-org/ai-analytics';

const analytics = new AIAnalytics({
  apiUrl: 'https://your-api-url.com/api',
});
```

## Configuration

```javascript
const analytics = new AIAnalytics({
  // API endpoint (required)
  apiUrl: 'https://your-api-url.com/api',

  // Auto-tracking settings
  autoTrack: true,           // Enable auto-tracking
  trackPageViews: true,      // Track page views
  trackClicks: true,         // Track button/link clicks
  trackScrolls: false,       // Track scroll depth
  trackForms: true,          // Track form submissions

  // Session settings
  sessionTimeout: 30,        // Session timeout in minutes

  // Batch settings
  batchSize: 10,            // Send events after N events
  batchInterval: 5000,      // Send events every N ms

  // Privacy settings
  respectDoNotTrack: true,  // Respect browser DNT setting
  anonymizeIP: true,        // Anonymize IP addresses

  // Debug mode
  debug: false,             // Enable console logging
});
```

## Usage

### Track Page Views

Page views are automatically tracked if `trackPageViews` is enabled. You can also manually track them:

```javascript
// Track current page
analytics.page();

// Track with custom title
analytics.page('Custom Page Title');

// Track with properties
analytics.page('Checkout Page', {
  category: 'ecommerce',
  product_id: '12345',
});
```

### Track Custom Events

```javascript
// Simple event
analytics.track('button_clicked');

// Event with properties
analytics.track('product_added_to_cart', {
  product_id: '12345',
  product_name: 'Cool Widget',
  price: 29.99,
  quantity: 1,
});

// Conversion event
analytics.track('purchase_completed', {
  order_id: 'ORD-12345',
  total: 149.99,
  items: 3,
});
```

### Identify Users

```javascript
// Identify user
analytics.identify('user_12345', {
  name: 'John Doe',
  email: 'john@example.com',
  plan: 'premium',
});
```

### Reset User

```javascript
// Clear user identity (e.g., on logout)
analytics.reset();
```

## Auto-Tracked Events

When auto-tracking is enabled, these events are automatically captured:

| Event | Description | Properties |
|-------|-------------|------------|
| `page_view` | User views a page | `page_title`, `page_url`, `referrer` |
| `link_click` | User clicks a link | `link_url`, `link_text`, `element_id` |
| `button_click` | User clicks a button | `button_text`, `element_id` |
| `form_submit` | User submits a form | `form_id`, `form_action` |
| `scroll_depth` | User scrolls (25%, 50%, 75%, 100%) | `depth` |
| `page_hidden` | User switches tabs/minimizes | - |
| `page_visible` | User returns to tab | - |

## Session Management

Sessions are automatically managed:

- **Auto-start**: New session created on first page load
- **Auto-resume**: Existing session resumed within timeout period
- **Auto-end**: Session ends on page unload or timeout
- **Persistent**: Session ID stored in localStorage

## Privacy & Compliance

### GDPR Compliance

The SDK is GDPR compliant by default:

- No PII collected automatically
- Respects Do Not Track browser setting
- IP address anonymization (last octet removed)
- No cookies used (localStorage only)
- User can opt-out with DNT

### Disable Tracking

```javascript
// Check DNT before initializing
if (navigator.doNotTrack !== '1') {
  const analytics = new AIAnalytics({ /*...*/ });
}
```

## Examples

### E-commerce Tracking

```javascript
// Product view
analytics.track('product_viewed', {
  product_id: '12345',
  product_name: 'Cool Widget',
  category: 'Widgets',
  price: 29.99,
});

// Add to cart
analytics.track('product_added_to_cart', {
  product_id: '12345',
  quantity: 1,
  price: 29.99,
});

// Purchase
analytics.track('purchase_completed', {
  order_id: 'ORD-12345',
  total: 149.99,
  items: 5,
  currency: 'USD',
});
```

### SaaS Application Tracking

```javascript
// User signup
analytics.identify(userId, {
  email: 'user@example.com',
  plan: 'free',
  signup_date: new Date().toISOString(),
});

// Feature usage
analytics.track('feature_used', {
  feature_name: 'export_data',
  format: 'csv',
});

// Upgrade
analytics.track('plan_upgraded', {
  from_plan: 'free',
  to_plan: 'pro',
  annual: true,
});
```

### Content Site Tracking

```javascript
// Article view
analytics.track('article_viewed', {
  article_id: '123',
  article_title: 'How to Use Analytics',
  category: 'tutorials',
  author: 'Jane Doe',
});

// Video play
analytics.track('video_played', {
  video_id: '456',
  video_title: 'Product Demo',
  duration: 180,
});

// Newsletter signup
analytics.track('newsletter_subscribed', {
  location: 'sidebar',
});
```

## Advanced Usage

### Custom Session Management

```javascript
// Force new session
analytics.reset();

// Get current session ID
const sessionId = analytics.sessionId;

// Set custom user ID
analytics.userId = 'custom_user_id';
```

### Debug Mode

Enable debug mode to see events in console:

```javascript
const analytics = new AIAnalytics({
  debug: true,
});

// Now all events will be logged to console
```

### Manual Batch Sending

```javascript
// Force send queued events immediately
analytics._sendBatch();
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

**Minimum requirements**:
- ES6 support
- localStorage API
- Fetch API

## Performance

- **Size**: ~5KB minified + gzipped
- **Load time**: <50ms
- **Memory**: <1MB
- **CPU**: Negligible impact

## Troubleshooting

### Events not appearing

1. Check API URL configuration
2. Verify CORS settings on your API
3. Enable `debug: true` to see console logs
4. Check browser's network tab for API calls

### Session not persisting

1. Check localStorage is enabled
2. Verify session timeout setting
3. Check for localStorage quota errors

### Do Not Track blocking

If `respectDoNotTrack: true`, users with DNT enabled won't be tracked. Set to `false` to disable this check.

## License

MIT License - See LICENSE file for details

## Support

For issues and questions:
- GitHub Issues: https://github.com/your-org/ai-analytics/issues
- Documentation: https://docs.yoursite.com
- Email: support@yoursite.com
