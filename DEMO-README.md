# 🔍 Advanced Scroll Behavior Tracker - Demo Implementation

A complete sample implementation demonstrating the AdvancedScrollBehaviorTracker library.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open your browser at `http://localhost:5174` and start scrolling to see the tracker in action!

## 📋 What's Included

### Demo Features

1. **Real-time Dashboard** - Shows live tracking metrics:
   - Total scroll distance
   - Direction changes
   - Rapid scrolls count
   - Engagement pattern classification

2. **Interest Analysis** - Real-time display of:
   - Top interests with probability scores
   - Confidence levels
   - Hold counts and dwell times

3. **Interactive Controls**:
   - 📊 **Analyze** - Get detailed analysis with recommendations
   - 💾 **Export** - Download tracking data as JSON
   - 🔄 **Reset** - Clear all tracking data

4. **Sample Content**:
   - Product cards (various categories)
   - Article cards
   - Different engagement signals to demonstrate tracking

## 🎯 How It Works

### Initialization

```typescript
import AdvancedScrollBehaviorTracker from './scroll-tracker'

const tracker = new AdvancedScrollBehaviorTracker({
  scrollThreshold: 150,      // ms to detect scroll stop
  holdThreshold: 1500,       // ms to detect hold
  microHoldThreshold: 700,   // ms for micro-holds
  visibilityThreshold: 25,   // % of element visible to track
  items: [
    { 
      id: 'product-1', 
      selector: '#product-1',
      metadata: { 
        type: 'product',
        category: 'software', 
        price: 999 
      }
    }
    // ... more items
  ],
  enablePerformanceTracking: true
})

tracker.init()
```

### Real-time Updates

```typescript
// Update dashboard every 2 seconds
setInterval(() => {
  const insights = tracker.getInsights()
  const topInterests = tracker.getTopInterests(5, 0.3)
  // Update UI with insights
}, 2000)
```

### Get Insights

```typescript
const insights = tracker.getInsights()

console.log(insights)
// {
//   topInterests: [...],
//   scrollBehavior: {
//     totalDistance: 5432,
//     avgSpeed: 1.2,
//     directionChanges: 8,
//     rapidScrolls: 3,
//     sessionDuration: 45000
//   },
//   engagementPattern: 'engaged-reader',
//   recommendations: [...]
// }
```

### Export Data

```typescript
const data = tracker.exportData()
// Download as JSON or send to analytics
```

## 📊 Tracking Metrics

The tracker analyzes:

### Engagement Signals
- **Holds** - User stopped scrolling on content (1500ms+)
- **Micro-holds** - Brief pauses (700ms+)
- **Dwell time** - Total time content was visible
- **Visibility** - How much of the content was in viewport

### Behavioral Signals
- **Scroll velocity** - Speed of scrolling
- **Direction changes** - Scroll-backs indicate interest
- **Re-visits** - How many times user returned to content
- **Skip detection** - High-velocity exits

### Interest Probability
Combines 14 weighted signals to calculate interest probability (0-100%):
- Hold patterns
- Dwell time metrics
- Visibility scores
- Intent signals (scroll-backs, re-visits)
- Negative signals (skips, high velocity)

## 🎨 Engagement Patterns

The tracker classifies users into patterns:

- **Scanner** - Quickly scrolling, no deep engagement
- **Engaged Reader** - Multiple high-interest items
- **Explorer** - Many direction changes, comparing content
- **Careful Reader** - Slow, methodical scrolling
- **Casual Browser** - Default pattern

## 💡 Use Cases

### E-commerce
```typescript
// Track product interest
const topProducts = tracker.getTopInterests()
  .filter(item => item.metadata.type === 'product')

// Personalize recommendations
if (topProducts[0]?.probability > 0.7) {
  showRelatedProducts(topProducts[0].id)
}
```

### Content Sites
```typescript
// Identify engaging articles
const insights = tracker.getInsights()

if (insights.engagementPattern === 'engaged-reader') {
  // Show newsletter signup
  // Reduce ad frequency
}
```

### Analytics
```typescript
// Export for analysis
const data = tracker.exportData()
sendToAnalytics(data)
```

## 🔧 Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `scrollThreshold` | number | 150 | ms before scroll stop detected |
| `holdThreshold` | number | 1000 | ms for hold event |
| `microHoldThreshold` | number | 500 | ms for micro-hold |
| `velocityThreshold` | number | 0.5 | px/ms for rapid scroll |
| `visibilityThreshold` | number | 30 | % visible to track |
| `sessionTimeout` | number | 300000 | Session timeout (5 min) |
| `items` | array | [] | Elements to track |
| `enablePerformanceTracking` | boolean | false | Monitor performance |

## 📱 Responsive Design

The demo is fully responsive and works on:
- Desktop browsers
- Tablets
- Mobile devices

## 🧪 Testing the Tracker

Try these scrolling behaviors:

1. **Quick Scroll** - Scroll rapidly through content
2. **Pause & Read** - Stop on a product/article for 1-2 seconds
3. **Scroll Back** - Go back to re-read something
4. **Compare** - Scroll up and down between items
5. **Speed Read** - Quick glances at multiple items

Watch the dashboard update in real-time!

## 📦 API Reference

### Methods

#### `init()`
Initialize the tracker and start monitoring.

#### `getTopInterests(limit?: number, minConfidence?: number)`
Get top interests filtered by confidence.

#### `getInsights()`
Get comprehensive analysis including patterns and recommendations.

#### `calculateAdvancedInterestProbability()`
Get detailed probability scores for all tracked items.

#### `exportData()`
Export all tracking data for external analysis.

#### `destroy()`
Clean up and stop tracking.

## 🎓 Learning Resources

The demo demonstrates:
- TypeScript best practices
- Real-time data visualization
- Efficient scroll event handling
- User behavior analysis
- Advanced engagement metrics

## 📄 License

MIT - Feel free to use in your projects!

---

Built with TypeScript, Vite, and ❤️
