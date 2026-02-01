# 🔍 Advanced Scroll Behavior Tracker

A powerful TypeScript library for tracking and analyzing user scroll behavior with advanced engagement metrics and interest probability calculations.

## ✨ Features

- 📊 **Real-time Scroll Tracking** - Monitor scroll events with optimized performance
- 🎯 **Interest Probability** - Calculate user interest using 14+ weighted signals
- ⏱️ **Engagement Metrics** - Track holds, micro-holds, dwell time, and visibility
- 🔄 **Behavioral Analysis** - Detect scroll-backs, re-visits, and skip patterns
- 📈 **Pattern Recognition** - Classify users into engagement patterns
- 💾 **Data Export** - Export comprehensive analytics data
- 🚀 **Performance Optimized** - Efficient caching and RAF-based event handling
- 📱 **Responsive** - Works seamlessly across all devices

## 🚀 Quick Start

```typescript
import AdvancedScrollBehaviorTracker from './scroll-tracker'

// Initialize tracker
const tracker = new AdvancedScrollBehaviorTracker({
  scrollThreshold: 150,
  holdThreshold: 1500,
  microHoldThreshold: 700,
  visibilityThreshold: 25,
  items: [
    { 
      id: 'product-1', 
      selector: '#product-1',
      metadata: { 
        category: 'electronics', 
        price: 999,
        name: 'Wireless Headphones'
      }
    }
  ]
})

// Start tracking
tracker.init()

// Get insights
const insights = tracker.getInsights()
console.log('Top interests:', insights.topInterests)
console.log('Engagement pattern:', insights.engagementPattern)
```

## 📦 Installation

```bash
# Clone or copy scroll-tracker.ts to your project
# The file is fully typed and has zero dependencies
```

## 🎯 Core Concepts

### Tracked Metrics

**Engagement Signals:**
- **Holds** - User stops scrolling for 1500ms+ on content
- **Micro-holds** - Brief pauses (700ms+) indicating attention
- **Dwell Time** - Total time content remains visible
- **Max Continuous Dwell** - Longest single viewing session
- **Visibility Percentage** - How much of content is in viewport

**Behavioral Signals:**
- **Scroll Velocity** - Speed of scrolling (px/ms)
- **Direction Changes** - Scroll up/down transitions
- **Scroll-backs** - Returning to previously viewed content
- **Re-visits** - Number of times user returns to item
- **Skip Detection** - High-velocity exits from content

### Interest Probability

The tracker calculates interest probability (0-100%) using a weighted algorithm combining:

| Signal | Weight | Description |
|--------|--------|-------------|
| Hold Score | 15% | Intentional stops on content |
| Dwell Time | 12% | Total viewing duration |
| Scroll-backs | 12% | Returning to re-read |
| Max Dwell | 10% | Longest continuous view |
| Re-visits | 8% | Multiple returns to content |
| Micro-holds | 8% | Brief attention pauses |
| Visibility | 8% | Average viewport coverage |
| Center View | 7% | Time in viewport center |
| View Count | 5% | Number of views |
| Skip Score | 5% | Inverse of skip behavior |
| Peak Visibility | 5% | Maximum visibility achieved |
| Velocity | 3% | Slower = more interested |
| Sequence | 1% | Engagement patterns |
| Timing | 1% | Early viewing priority |

### Engagement Patterns

Users are classified into behavioral patterns:

- **🔍 Scanner** - Quickly scrolling without deep engagement
- **📚 Engaged Reader** - Multiple high-interest items detected
- **🔄 Explorer** - Comparing content with many direction changes
- **🐢 Careful Reader** - Slow, methodical scrolling behavior
- **👀 Casual Browser** - Default pattern

## 📖 API Reference

### Constructor Options

```typescript
interface TrackerConfig {
  scrollThreshold?: number         // Default: 150ms
  holdThreshold?: number            // Default: 1000ms
  microHoldThreshold?: number       // Default: 500ms
  velocityThreshold?: number        // Default: 0.5 px/ms
  visibilityThreshold?: number      // Default: 30%
  sessionTimeout?: number           // Default: 300000ms (5 min)
  debounceInterval?: number         // Default: 50ms
  items?: TrackableItem[]          // Items to track
  enablePerformanceTracking?: boolean  // Default: false
}
```

### Methods

#### `init(): void`
Initialize tracking and attach event listeners.

```typescript
tracker.init()
```

#### `getTopInterests(limit?, minConfidence?): InterestProbability[]`
Get top interests sorted by probability.

```typescript
const topInterests = tracker.getTopInterests(5, 0.4)
// Returns top 5 items with min 40% confidence
```

#### `getInsights(): Insights`
Get comprehensive analysis including patterns and recommendations.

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

#### `calculateAdvancedInterestProbability(): InterestProbability[]`
Calculate detailed interest scores for all tracked items.

```typescript
const probabilities = tracker.calculateAdvancedInterestProbability()
```

#### `exportData()`
Export all tracking data for analysis.

```typescript
const data = tracker.exportData()
// Send to analytics or download as JSON
```

#### `destroy(): void`
Clean up timers and stop tracking.

```typescript
tracker.destroy()
```

## 💡 Usage Examples

### E-commerce Product Tracking

```typescript
const tracker = new AdvancedScrollBehaviorTracker({
  items: products.map(p => ({
    id: p.id,
    selector: `#product-${p.id}`,
    metadata: { 
      name: p.name,
      category: p.category,
      price: p.price 
    }
  }))
})

tracker.init()

// Check interest every 10 seconds
setInterval(() => {
  const interests = tracker.getTopInterests(3, 0.6)
  
  if (interests[0]?.probability > 0.75) {
    // User very interested - show special offer
    showSpecialOffer(interests[0].id)
  }
}, 10000)
```

### Content Recommendation

```typescript
// Track article engagement
const tracker = new AdvancedScrollBehaviorTracker({
  items: articles.map(a => ({
    id: a.id,
    selector: `.article[data-id="${a.id}"]`,
    metadata: { topic: a.topic, tags: a.tags }
  }))
})

tracker.init()

// On page exit, get recommendations
window.addEventListener('beforeunload', () => {
  const data = tracker.exportData()
  const topTopics = data.interests
    .slice(0, 3)
    .map(i => i.metadata.topic)
  
  saveUserPreferences(topTopics)
})
```

### A/B Testing Enhancement

```typescript
const insights = tracker.getInsights()

// Segment users by behavior
if (insights.engagementPattern === 'scanner') {
  // Show more visual content
  optimizeForQuickBrowsing()
} else if (insights.engagementPattern === 'engaged-reader') {
  // Show detailed content
  showDetailedDescriptions()
}
```

## 🎨 Demo

Run the included demo to see the tracker in action:

```bash
npm install
npm run dev
```

Open `http://localhost:5174` and scroll through the demo page. Watch real-time metrics update in the dashboard!

See [DEMO-README.md](DEMO-README.md) for detailed demo documentation.

## 🔧 Advanced Configuration

### Custom Weights

Modify signal weights in the `calculateAdvancedInterestProbability()` method:

```typescript
const weights: Record<keyof InterestSignals, number> = {
  holdScore: 0.20,           // Increase hold importance
  scrollBackScore: 0.15,     // Increase scroll-back weight
  dwellTimeScore: 0.10,
  // ... customize other weights
}
```

### Performance Monitoring

```typescript
const tracker = new AdvancedScrollBehaviorTracker({
  enablePerformanceTracking: true
})

// Check performance every 30 seconds
// Logs memory usage to console
```

### Custom Event Handling

Access raw events:

```typescript
const data = tracker.exportData()
const scrollEvents = data.rawEvents.filter(e => e.type === 'scroll')
const holdEvents = data.rawEvents.filter(e => e.type === 'hold')
```

## 📊 Data Structure

### InterestProbability

```typescript
{
  id: string
  metadata: Record<string, any>
  probability: number          // 0-1
  confidence: number           // 0-1
  signals: {
    holdScore: number,
    dwellTimeScore: number,
    scrollBackScore: number,
    // ... 14 total signals
  }
  rawMetrics: {
    holds: number,
    microHolds: number,
    totalDwellTime: number,
    avgVisibility: number,
    scrollBacks: number,
    reVisits: number,
    skipCount: number
  }
}
```

## 🚀 Performance

- **Optimized RAF-based scroll handling** - Smooth 60fps tracking
- **Intelligent caching** - Element positions cached for 2 seconds
- **Event array limiting** - Keeps last 800 events to prevent memory bloat
- **Passive event listeners** - No scroll blocking
- **Efficient calculations** - Debounced and batched updates

## 🧪 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 TypeScript

Fully typed with comprehensive interfaces:

```typescript
interface TrackerConfig { ... }
interface ScrollState { ... }
interface ItemInteraction { ... }
interface InterestProbability { ... }
interface Insights { ... }
// ... and more
```

## 🤝 Contributing

Contributions welcome! Areas for enhancement:

- [ ] Machine learning model integration
- [ ] Heatmap visualization
- [ ] Session replay capability
- [ ] Multi-page tracking
- [ ] Analytics platform integrations

## 📄 License

MIT License - use freely in personal and commercial projects.

## 🙏 Acknowledgments

Built with modern web APIs:
- IntersectionObserver (for visibility)
- RequestAnimationFrame (for performance)
- TypeScript (for type safety)

## 📞 Support

For questions or issues:
- Check the [demo implementation](DEMO-README.md)
- Review the TypeScript interfaces
- Examine the example code above

---

**Made with ❤️ and TypeScript**

Start tracking smarter, not harder! 🚀
