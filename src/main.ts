import './style.css'
import AdvancedScrollBehaviorTracker from './scroll-tracker'

// Create the demo HTML content
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="demo-container">
    <header class="header">
      <h1>🔍 Advanced Scroll Behavior Tracker Demo</h1>
      <p>Scroll through the page to see how the tracker analyzes your behavior</p>
      <div class="controls">
        <button id="analyze-btn" class="btn btn-primary">📊 Analyze Interests</button>
        <button id="export-btn" class="btn btn-secondary">💾 Export Data</button>
        <button id="reset-btn" class="btn btn-danger">🔄 Reset Tracker</button>
      </div>
    </header>

    <div class="dashboard" id="dashboard">
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Scroll</h3>
          <p id="total-scroll">0 px</p>
        </div>
        <div class="stat-card">
          <h3>Direction Changes</h3>
          <p id="direction-changes">0</p>
        </div>
        <div class="stat-card">
          <h3>Rapid Scrolls</h3>
          <p id="rapid-scrolls">0</p>
        </div>
        <div class="stat-card">
          <h3>Engagement</h3>
          <p id="engagement-pattern">-</p>
        </div>
      </div>
      <div class="interests-panel" id="interests-panel">
        <h3>🎯 Top Interests (Real-time)</h3>
        <div id="interests-list"></div>
      </div>
    </div>

    <main class="content">
      <section id="product-1" class="product-card premium">
        <div class="badge">Premium</div>
        <h2>🚀 Advanced Analytics Suite</h2>
        <p class="price">$999</p>
        <p class="description">
          Get deep insights into user behavior with our advanced analytics platform. 
          Features include real-time tracking, custom dashboards, and AI-powered predictions.
        </p>
        <ul class="features">
          <li>✓ Real-time data processing</li>
          <li>✓ Custom dashboard builder</li>
          <li>✓ AI-powered insights</li>
          <li>✓ 24/7 premium support</li>
        </ul>
        <button class="btn btn-buy">Learn More</button>
      </section>

      <section id="product-2" class="product-card">
        <h2>👕 Premium T-Shirt Collection</h2>
        <p class="price">$149</p>
        <p class="description">
          Elevate your wardrobe with our exclusive designer t-shirt collection. 
          Made from 100% organic cotton with sustainable practices.
        </p>
        <ul class="features">
          <li>✓ 100% Organic Cotton</li>
          <li>✓ Limited Edition Designs</li>
          <li>✓ Eco-friendly Production</li>
          <li>✓ Free Worldwide Shipping</li>
        </ul>
        <button class="btn btn-buy">Shop Now</button>
      </section>

      <article id="article-1" class="article-card">
        <div class="article-meta">
          <span class="category">Technology</span>
          <span class="read-time">5 min read</span>
        </div>
        <h2>📱 The Future of Web Tracking</h2>
        <p class="excerpt">
          Understanding user behavior is crucial for creating engaging web experiences. 
          Modern tracking techniques go beyond simple page views, analyzing micro-interactions 
          and engagement patterns to reveal true user interest.
        </p>
        <p>
          Traditional analytics tools tell you what users do, but advanced scroll tracking 
          reveals why they do it. By analyzing scroll velocity, dwell time, and interaction 
          patterns, we can predict user interest with unprecedented accuracy.
        </p>
        <button class="btn btn-read">Read Full Article</button>
      </article>

      <section id="product-3" class="product-card featured">
        <div class="badge">Hot Deal</div>
        <h2>💻 Pro Developer Tools</h2>
        <p class="price">$499</p>
        <p class="description">
          Complete toolkit for modern web developers. Includes code editor extensions, 
          debugging tools, and performance analyzers.
        </p>
        <ul class="features">
          <li>✓ 50+ VS Code Extensions</li>
          <li>✓ Advanced Debugging Suite</li>
          <li>✓ Performance Profiler</li>
          <li>✓ Free Updates Forever</li>
        </ul>
        <button class="btn btn-buy">Get Started</button>
      </section>

      <article id="article-2" class="article-card">
        <div class="article-meta">
          <span class="category">UX Design</span>
          <span class="read-time">8 min read</span>
        </div>
        <h2>🎨 Designing for Engagement</h2>
        <p class="excerpt">
          Great design isn't just about aesthetics—it's about understanding and guiding 
          user attention. Learn how scroll patterns reveal user priorities and help 
          optimize content placement.
        </p>
        <p>
          Eye-tracking studies show that users spend more time on content positioned 
          in the "golden zone" of the viewport. Combined with scroll tracking data, 
          we can create scientifically-optimized layouts.
        </p>
        <button class="btn btn-read">Continue Reading</button>
      </article>

      <section id="product-4" class="product-card">
        <h2>🎧 Wireless Headphones Pro</h2>
        <p class="price">$299</p>
        <p class="description">
          Experience premium sound quality with active noise cancellation. 
          Perfect for work, travel, and entertainment.
        </p>
        <ul class="features">
          <li>✓ 40-hour Battery Life</li>
          <li>✓ Active Noise Cancellation</li>
          <li>✓ Premium Audio Drivers</li>
          <li>✓ Multi-device Connectivity</li>
        </ul>
        <button class="btn btn-buy">Add to Cart</button>
      </section>
    </main>

    <footer class="footer">
      <p>Advanced Scroll Behavior Tracker Demo © 2026</p>
    </footer>
  </div>
`

// Initialize the tracker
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
        type: 'product',
        category: 'software', 
        price: 999,
        name: 'Advanced Analytics Suite'
      }
    },
    { 
      id: 'product-2', 
      selector: '#product-2',
      metadata: { 
        type: 'product',
        category: 'fashion', 
        price: 149,
        name: 'Premium T-Shirt Collection'
      }
    },
    { 
      id: 'product-3', 
      selector: '#product-3',
      metadata: { 
        type: 'product',
        category: 'software', 
        price: 499,
        name: 'Pro Developer Tools'
      }
    },
    { 
      id: 'product-4', 
      selector: '#product-4',
      metadata: { 
        type: 'product',
        category: 'electronics', 
        price: 299,
        name: 'Wireless Headphones Pro'
      }
    },
    { 
      id: 'article-1', 
      selector: '#article-1',
      metadata: { 
        type: 'article',
        topic: 'technology',
        category: 'blog-post',
        title: 'The Future of Web Tracking'
      }
    },
    { 
      id: 'article-2', 
      selector: '#article-2',
      metadata: { 
        type: 'article',
        topic: 'design',
        category: 'blog-post',
        title: 'Designing for Engagement'
      }
    }
  ],
  enablePerformanceTracking: true
})

tracker.init()

// Update dashboard in real-time
function updateDashboard() {
  const insights = tracker.getInsights()
  const topInterests = tracker.getTopInterests(5, 0.3)
  
  // Update stats
  document.getElementById('total-scroll')!.textContent = 
    `${Math.round(insights.scrollBehavior.totalDistance)} px`
  document.getElementById('direction-changes')!.textContent = 
    insights.scrollBehavior.directionChanges.toString()
  document.getElementById('rapid-scrolls')!.textContent = 
    insights.scrollBehavior.rapidScrolls.toString()
  document.getElementById('engagement-pattern')!.textContent = 
    insights.engagementPattern.replace(/-/g, ' ').toUpperCase()
  
  // Update interests list
  const interestsList = document.getElementById('interests-list')!
  if (topInterests.length === 0) {
    interestsList.innerHTML = '<p class="no-data">Start scrolling to see interests...</p>'
  } else {
    interestsList.innerHTML = topInterests.map(interest => `
      <div class="interest-item">
        <div class="interest-header">
          <span class="interest-name">${interest.metadata.name || interest.metadata.title || interest.id}</span>
          <span class="interest-score">${Math.round(interest.probability * 100)}%</span>
        </div>
        <div class="interest-bar">
          <div class="interest-fill" style="width: ${interest.probability * 100}%"></div>
        </div>
        <div class="interest-details">
          <small>Confidence: ${Math.round(interest.confidence * 100)}% | 
          Holds: ${interest.rawMetrics?.holds || 0} | 
          Dwell: ${Math.round((interest.rawMetrics?.totalDwellTime || 0) / 1000)}s</small>
        </div>
      </div>
    `).join('')
  }
}

// Real-time updates
setInterval(updateDashboard, 2000)

// Button handlers
document.getElementById('analyze-btn')?.addEventListener('click', () => {
  const insights = tracker.getInsights()
  console.log('📊 Full Analysis:', insights)
  
  alert(`
🎯 Analysis Results:
━━━━━━━━━━━━━━━━━━━━

Top Interest: ${insights.topInterests[0]?.metadata.name || 'None yet'}
Probability: ${Math.round((insights.topInterests[0]?.probability || 0) * 100)}%

Engagement Pattern: ${insights.engagementPattern}
Total Scroll Distance: ${Math.round(insights.scrollBehavior.totalDistance)}px
Direction Changes: ${insights.scrollBehavior.directionChanges}

${insights.recommendations.length > 0 ? 
  '\n💡 Recommendations:\n' + insights.recommendations.map(r => `• ${r.reason}`).join('\n') 
  : ''}

Check console for detailed analysis!
  `)
})

document.getElementById('export-btn')?.addEventListener('click', () => {
  const data = tracker.exportData()
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `scroll-tracking-data-${Date.now()}.json`
  a.click()
  URL.revokeObjectURL(url)
  console.log('📥 Data exported:', data)
})

document.getElementById('reset-btn')?.addEventListener('click', () => {
  if (confirm('Are you sure you want to reset all tracking data?')) {
    tracker.destroy()
    location.reload()
  }
})

// Initial dashboard update
updateDashboard()
console.log('🚀 Scroll Tracker initialized! Start scrolling to see the magic happen.')
