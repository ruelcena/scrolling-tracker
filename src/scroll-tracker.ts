// Type Definitions
type ScrollDirection = 'up' | 'down' | null;

interface TrackableItem {
  id: string;
  selector: string;
  metadata?: Record<string, any>;
}

interface TrackerConfig {
  scrollThreshold?: number;
  holdThreshold?: number;
  microHoldThreshold?: number;
  velocityThreshold?: number;
  visibilityThreshold?: number;
  sessionTimeout?: number;
  debounceInterval?: number;
  items?: TrackableItem[];
  enablePerformanceTracking?: boolean;
}

interface ScrollState {
  currentPosition: number;
  lastPosition: number;
  lastScrollTime: number;
  scrollDirection: ScrollDirection;
  previousDirection: ScrollDirection;
  isHolding: boolean;
  velocity: number;
  sessionStart: number;
  activeSession: boolean;
}

interface ScrollEvent {
  type: string;
  position: number;
  timestamp: number;
  direction?: ScrollDirection;
  velocity?: number;
  visibleItems?: string[];
  previousDirection?: ScrollDirection;
  from?: ScrollDirection;
  to?: ScrollDirection;
  duration?: number;
}

interface SpeedMetric {
  velocity: number;
  timestamp: number;
}

interface InteractionSequence {
  type: string;
  timestamp: number;
  visibility?: number;
  velocity?: number;
}

interface ViewContext {
  entryTime: number;
  entryPosition: number;
  entryDirection: ScrollDirection;
  entryVelocity: number;
  exitTime?: number;
  exitVelocity?: number;
  dwellTime?: number;
}

interface ItemInteraction {
  id: string;
  selector: string;
  metadata: Record<string, any>;
  totalViews: number;
  uniqueViews: number;
  currentlyVisible: boolean;
  firstViewTime: number | null;
  lastViewTime: number | null;
  totalDwellTime: number;
  currentDwellStart: number | null;
  maxContinuousDwell: number;
  holds: number;
  microHolds: number;
  scrollBacks: number;
  scrollPauses: number;
  peakVisibility: number;
  avgVisibility: number;
  visibilitySum: number;
  visibilityCount: number;
  entryVelocity: number[];
  exitVelocity: number[];
  reVisits: number;
  skipCount: number;
  viewContext: ViewContext[];
  interactionSequence: InteractionSequence[];
}

interface VisibleItem {
  id: string;
  selector: string;
  metadata?: Record<string, any>;
  visibilityPercentage: number;
  position: number;
  inViewportCenter: boolean;
  distanceFromCenter: number;
  normalizedPosition: number;
}

interface ViewportSnapshot {
  position: number;
  timestamp: number;
  visibleItems: { id: string; visibility: number }[];
  velocity: number;
  direction: ScrollDirection;
}

interface ItemPosition {
  top: number;
  bottom: number;
  height: number;
  element: Element;
}

interface InterestSignals {
  holdScore: number;
  microHoldScore: number;
  dwellTimeScore: number;
  maxDwellScore: number;
  visibilityScore: number;
  peakVisibilityScore: number;
  centerViewScore: number;
  scrollBackScore: number;
  reVisitScore: number;
  viewCountScore: number;
  skipScore: number;
  velocityScore: number;
  sequenceScore: number;
  timingScore: number;
}

interface InterestProbability {
  id: string;
  metadata: Record<string, any>;
  probability: number;
  confidence: number;
  signals: InterestSignals;
  rawMetrics?: {
    holds: number;
    microHolds: number;
    totalDwellTime: number;
    avgVisibility: number;
    scrollBacks: number;
    reVisits: number;
    skipCount: number;
  };
}

interface Recommendation {
  type: string;
  itemId?: string;
  items?: string[];
  action: string;
  reason: string;
}

interface ScrollBehavior {
  totalDistance: number;
  avgSpeed: number;
  directionChanges: number;
  rapidScrolls: number;
  sessionDuration: number;
}

interface Insights {
  topInterests: InterestProbability[];
  scrollBehavior: ScrollBehavior;
  engagementPattern: string;
  recommendations: Recommendation[];
}

class AdvancedScrollBehaviorTracker {
  private config: Required<TrackerConfig>;
  private items: TrackableItem[];
  private state: ScrollState;
  private events: ScrollEvent[];
  private itemInteractions: Map<string, ItemInteraction>;
  private viewportSnapshots: ViewportSnapshot[];
  private timers: {
    hold: ReturnType<typeof setTimeout> | null;
    microHold: ReturnType<typeof setTimeout> | null;
    stop: ReturnType<typeof setTimeout> | null;
    session: ReturnType<typeof setInterval> | null;
    performance: ReturnType<typeof setInterval> | null;
  };
  private cache: {
    itemPositions: Map<string, ItemPosition>;
    lastCacheUpdate: number;
    cacheInterval: number;
  };
  private metrics: {
    totalScrollDistance: number;
    scrollSpeed: SpeedMetric[];
    directionChanges: number;
    rapidScrolls: number;
    scrollSessions: any[];
    dwellTimes: Map<string, number[]>;
  };

  constructor(options: TrackerConfig = {}) {
    // Configuration
    this.config = {
      scrollThreshold: options.scrollThreshold ?? 150,
      holdThreshold: options.holdThreshold ?? 1000,
      microHoldThreshold: options.microHoldThreshold ?? 500,
      velocityThreshold: options.velocityThreshold ?? 0.5,
      visibilityThreshold: options.visibilityThreshold ?? 30,
      sessionTimeout: options.sessionTimeout ?? 300000,
      debounceInterval: options.debounceInterval ?? 50,
      items: options.items ?? [],
      enablePerformanceTracking: options.enablePerformanceTracking ?? false,
      ...options
    };

    // Trackable items
    this.items = this.config.items;
    
    // State management
    this.state = {
      currentPosition: 0,
      lastPosition: 0,
      lastScrollTime: Date.now(),
      scrollDirection: null,
      previousDirection: null,
      isHolding: false,
      velocity: 0,
      sessionStart: Date.now(),
      activeSession: true
    };

    // Data storage
    this.events = [];
    this.itemInteractions = new Map<string, ItemInteraction>();
    this.viewportSnapshots = [];
    
    // Timers
    this.timers = {
      hold: null,
      microHold: null,
      stop: null,
      session: null,
      performance: null
    };

    // Performance optimization
    this.cache = {
      itemPositions: new Map<string, ItemPosition>(),
      lastCacheUpdate: 0,
      cacheInterval: 2000
    };

    // Advanced metrics
    this.metrics = {
      totalScrollDistance: 0,
      scrollSpeed: [],
      directionChanges: 0,
      rapidScrolls: 0,
      scrollSessions: [],
      dwellTimes: new Map<string, number[]>()
    };

    this.initializeItemTracking();
  }

  private initializeItemTracking(): void {
    this.items.forEach(item => {
      this.itemInteractions.set(item.id, {
        id: item.id,
        selector: item.selector,
        metadata: item.metadata || {},
        
        // View metrics
        totalViews: 0,
        uniqueViews: 0,
        currentlyVisible: false,
        firstViewTime: null,
        lastViewTime: null,
        
        // Engagement metrics
        totalDwellTime: 0,
        currentDwellStart: null,
        maxContinuousDwell: 0,
        holds: 0,
        microHolds: 0,
        
        // Interaction patterns
        scrollBacks: 0,
        scrollPauses: 0,
        peakVisibility: 0,
        avgVisibility: 0,
        visibilitySum: 0,
        visibilityCount: 0,
        
        // Advanced signals
        entryVelocity: [],
        exitVelocity: [],
        reVisits: 0,
        skipCount: 0,
        
        // Context
        viewContext: [],
        interactionSequence: []
      });
    });
  }

  public init(): void {
    this.attachScrollListener();
    this.attachVisibilityListener();
    this.startSessionMonitoring();
    this.updateItemPositionsCache();
    
    // Performance monitoring
    if (this.config.enablePerformanceTracking) {
      this.startPerformanceMonitoring();
    }
  }

  private attachScrollListener(): void {
    let lastScrollY = window.scrollY;
    let lastTimestamp = Date.now();
    let rafId: number | null = null;

    const handleScroll = () => {
      const now = Date.now();
      const currentScrollY = window.scrollY;
      const timeDelta = now - lastTimestamp;
      const scrollDelta = currentScrollY - lastScrollY;

      // Calculate velocity (pixels per millisecond)
      this.state.velocity = Math.abs(scrollDelta) / Math.max(timeDelta, 1);
      
      // Track total distance
      this.metrics.totalScrollDistance += Math.abs(scrollDelta);

      // Detect direction and changes
      const newDirection = scrollDelta > 0 ? 'down' : scrollDelta < 0 ? 'up' : this.state.scrollDirection;
      
      if (newDirection !== this.state.scrollDirection && this.state.scrollDirection !== null) {
        this.metrics.directionChanges++;
        this.onDirectionChange(currentScrollY, now, newDirection);
      }

      this.state.previousDirection = this.state.scrollDirection;
      this.state.scrollDirection = newDirection;
      this.state.lastPosition = this.state.currentPosition;
      this.state.currentPosition = currentScrollY;

      // Track scroll speed
      this.metrics.scrollSpeed.push({
        velocity: this.state.velocity,
        timestamp: now
      });

      // Detect rapid scrolling (skimming)
      if (this.state.velocity > 2) {
        this.metrics.rapidScrolls++;
      }

      // Clear existing timers
      this.clearHoldTimers();

      // Process scroll event
      this.processScrollEvent(currentScrollY, now);

      // Set stop detection timer
      if (this.timers.stop) {
        clearTimeout(this.timers.stop);
      }
      this.timers.stop = setTimeout(() => {
        this.onScrollStop(currentScrollY, now);
      }, this.config.scrollThreshold);

      lastScrollY = currentScrollY;
      lastTimestamp = now;
      this.state.lastScrollTime = now;
    };

    // Use RAF for better performance
    const rafCallback = () => {
      handleScroll();
      rafId = null;
    };

    window.addEventListener('scroll', () => {
      if (!rafId) {
        rafId = requestAnimationFrame(rafCallback);
      }
    }, { passive: true });
  }

  private processScrollEvent(scrollY: number, timestamp: number): void {
    const visibleItems = this.getVisibleItems();
    
    // Update item interactions
    visibleItems.forEach(item => {
      this.updateItemInteraction(item, 'scroll', timestamp);
    });

    // Track viewport snapshot periodically
    if (this.viewportSnapshots.length === 0 || 
        timestamp - this.viewportSnapshots[this.viewportSnapshots.length - 1].timestamp > 500) {
      this.viewportSnapshots.push({
        position: scrollY,
        timestamp: timestamp,
        visibleItems: visibleItems.map(v => ({
          id: v.id,
          visibility: v.visibilityPercentage
        })),
        velocity: this.state.velocity,
        direction: this.state.scrollDirection
      });
    }

    // Record event
    this.events.push({
      type: 'scroll',
      position: scrollY,
      direction: this.state.scrollDirection,
      timestamp: timestamp,
      velocity: this.state.velocity,
      visibleItems: visibleItems.map(v => v.id)
    });

    // Limit event array size for performance
    if (this.events.length > 1000) {
      this.events = this.events.slice(-800);
    }
  }

  private onScrollStop(scrollY: number, timestamp: number): void {
    const visibleItems = this.getVisibleItems();
    
    this.events.push({
      type: 'stop',
      position: scrollY,
      timestamp: timestamp,
      visibleItems: visibleItems.map(v => v.id),
      previousDirection: this.state.previousDirection,
      velocity: this.state.velocity
    });

    visibleItems.forEach(item => {
      this.updateItemInteraction(item, 'stop', timestamp);
    });

    // Start micro-hold timer
    this.timers.microHold = setTimeout(() => {
      this.onMicroHold(scrollY, timestamp, visibleItems);
    }, this.config.microHoldThreshold);

    // Start hold timer
    this.timers.hold = setTimeout(() => {
      this.onHold(scrollY, timestamp, visibleItems);
    }, this.config.holdThreshold);
  }

  private onMicroHold(scrollY: number, timestamp: number, visibleItems: VisibleItem[]): void {
    this.events.push({
      type: 'micro-hold',
      position: scrollY,
      timestamp: timestamp,
      visibleItems: visibleItems.map(v => v.id),
      duration: this.config.microHoldThreshold
    });

    visibleItems.forEach(item => {
      const interaction = this.itemInteractions.get(item.id);
      if (interaction) {
        interaction.microHolds++;
        this.updateItemInteraction(item, 'micro-hold', timestamp);
      }
    });
  }

  private onHold(scrollY: number, timestamp: number, visibleItems: VisibleItem[]): void {
    this.state.isHolding = true;
    
    this.events.push({
      type: 'hold',
      position: scrollY,
      timestamp: timestamp,
      visibleItems: visibleItems.map(v => v.id),
      duration: this.config.holdThreshold
    });

    visibleItems.forEach(item => {
      const interaction = this.itemInteractions.get(item.id);
      if (interaction) {
        interaction.holds++;
        this.updateItemInteraction(item, 'hold', timestamp);
      }
    });
  }

  private onDirectionChange(scrollY: number, timestamp: number, newDirection: ScrollDirection): void {
    const visibleItems = this.getVisibleItems();
    
    this.events.push({
      type: 'direction-change',
      position: scrollY,
      timestamp: timestamp,
      from: this.state.previousDirection,
      to: newDirection,
      visibleItems: visibleItems.map(v => v.id)
    });

    // Track scroll-backs (going up)
    if (newDirection === 'up') {
      visibleItems.forEach(item => {
        const interaction = this.itemInteractions.get(item.id);
        if (interaction) {
          interaction.scrollBacks++;
          interaction.interactionSequence.push({
            type: 'scroll-back',
            timestamp: timestamp
          });
        }
      });
    }
  }

  private updateItemInteraction(visibleItem: VisibleItem, eventType: string, timestamp: number): void {
    const interaction = this.itemInteractions.get(visibleItem.id);
    if (!interaction) return;

    // Update visibility metrics
    interaction.visibilitySum += visibleItem.visibilityPercentage;
    interaction.visibilityCount++;
    interaction.avgVisibility = interaction.visibilitySum / interaction.visibilityCount;
    interaction.peakVisibility = Math.max(interaction.peakVisibility, visibleItem.visibilityPercentage);

    // Track first view
    if (!interaction.currentlyVisible) {
      interaction.currentlyVisible = true;
      interaction.totalViews++;
      
      if (!interaction.firstViewTime) {
        interaction.firstViewTime = timestamp;
      } else {
        interaction.reVisits++;
      }

      interaction.currentDwellStart = timestamp;
      interaction.entryVelocity.push(this.state.velocity);
      
      interaction.viewContext.push({
        entryTime: timestamp,
        entryPosition: this.state.currentPosition,
        entryDirection: this.state.scrollDirection,
        entryVelocity: this.state.velocity
      });
    }

    interaction.lastViewTime = timestamp;
    
    // Record interaction
    interaction.interactionSequence.push({
      type: eventType,
      timestamp: timestamp,
      visibility: visibleItem.visibilityPercentage,
      velocity: this.state.velocity
    });
  }

  private getVisibleItems(): VisibleItem[] {
    const now = Date.now();
    
    // Update cache if needed
    if (now - this.cache.lastCacheUpdate > this.cache.cacheInterval) {
      this.updateItemPositionsCache();
    }

    const viewport = {
      top: window.scrollY,
      bottom: window.scrollY + window.innerHeight,
      height: window.innerHeight
    };

    const visibleItems: VisibleItem[] = [];

    this.items.forEach(item => {
      const cachedPos = this.cache.itemPositions.get(item.id);
      if (!cachedPos) return;

      const { top, bottom, height } = cachedPos;

      // Calculate intersection
      const visibleTop = Math.max(viewport.top, top);
      const visibleBottom = Math.min(viewport.bottom, bottom);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const visibilityPercentage = (visibleHeight / height) * 100;

      if (visibilityPercentage >= this.config.visibilityThreshold) {
        // Calculate position in viewport (0-1, where 0.5 is center)
        const itemCenter = (top + bottom) / 2;
        const viewportCenter = (viewport.top + viewport.bottom) / 2;
        const distanceFromCenter = Math.abs(itemCenter - viewportCenter);
        const normalizedPosition = distanceFromCenter / (viewport.height / 2);
        
        visibleItems.push({
          id: item.id,
          selector: item.selector,
          metadata: item.metadata,
          visibilityPercentage: visibilityPercentage,
          position: top,
          inViewportCenter: normalizedPosition < 0.3,
          distanceFromCenter: distanceFromCenter,
          normalizedPosition: normalizedPosition
        });
      } else {
        // Handle item leaving viewport
        const interaction = this.itemInteractions.get(item.id);
        if (interaction && interaction.currentlyVisible) {
          this.onItemExitViewport(interaction, now);
        }
      }
    });

    return visibleItems;
  }

  private onItemExitViewport(interaction: ItemInteraction, timestamp: number): void {
    interaction.currentlyVisible = false;
    
    if (interaction.currentDwellStart) {
      const dwellTime = timestamp - interaction.currentDwellStart;
      interaction.totalDwellTime += dwellTime;
      interaction.maxContinuousDwell = Math.max(interaction.maxContinuousDwell, dwellTime);
      interaction.currentDwellStart = null;
      
      // Store dwell time
      if (!this.metrics.dwellTimes.has(interaction.id)) {
        this.metrics.dwellTimes.set(interaction.id, []);
      }
      const dwellTimesArray = this.metrics.dwellTimes.get(interaction.id);
      if (dwellTimesArray) {
        dwellTimesArray.push(dwellTime);
      }
    }

    interaction.exitVelocity.push(this.state.velocity);
    
    // Detect if item was skipped (high exit velocity)
    if (this.state.velocity > 1.5) {
      interaction.skipCount++;
    }

    // Update last context
    if (interaction.viewContext.length > 0) {
      const lastContext = interaction.viewContext[interaction.viewContext.length - 1];
      lastContext.exitTime = timestamp;
      lastContext.exitVelocity = this.state.velocity;
      lastContext.dwellTime = timestamp - lastContext.entryTime;
    }
  }

  private updateItemPositionsCache(): void {
    this.items.forEach(item => {
      const element = document.querySelector(item.selector);
      if (element) {
        const rect = element.getBoundingClientRect();
        this.cache.itemPositions.set(item.id, {
          top: rect.top + window.scrollY,
          bottom: rect.top + window.scrollY + rect.height,
          height: rect.height,
          element: element
        });
      }
    });
    this.cache.lastCacheUpdate = Date.now();
  }

  public calculateAdvancedInterestProbability(): InterestProbability[] {
    const results: InterestProbability[] = [];

    this.itemInteractions.forEach((interaction, itemId) => {
      if (interaction.totalViews === 0) {
        results.push({
          id: itemId,
          metadata: interaction.metadata,
          probability: 0,
          confidence: 0,
          signals: {
            holdScore: 0,
            microHoldScore: 0,
            dwellTimeScore: 0,
            maxDwellScore: 0,
            visibilityScore: 0,
            peakVisibilityScore: 0,
            centerViewScore: 0,
            scrollBackScore: 0,
            reVisitScore: 0,
            viewCountScore: 0,
            skipScore: 0,
            velocityScore: 0,
            sequenceScore: 0,
            timingScore: 0
          }
        });
        return;
      }

      // Calculate individual signal scores (0-1)
      const signals = {
        // Engagement signals
        holdScore: this.normalizeScore(interaction.holds, 0, 5),
        microHoldScore: this.normalizeScore(interaction.microHolds, 0, 10),
        dwellTimeScore: this.normalizeScore(interaction.totalDwellTime, 0, 30000),
        maxDwellScore: this.normalizeScore(interaction.maxContinuousDwell, 0, 15000),
        
        // Attention signals
        visibilityScore: interaction.avgVisibility / 100,
        peakVisibilityScore: interaction.peakVisibility / 100,
        centerViewScore: this.calculateCenterViewScore(interaction),
        
        // Intent signals
        scrollBackScore: this.normalizeScore(interaction.scrollBacks, 0, 3),
        reVisitScore: this.normalizeScore(interaction.reVisits, 0, 3),
        viewCountScore: this.normalizeScore(interaction.totalViews, 1, 5),
        
        // Negative signals (inverted)
        skipScore: 1 - this.normalizeScore(interaction.skipCount, 0, 3),
        velocityScore: this.calculateVelocityScore(interaction),
        
        // Context signals
        sequenceScore: this.calculateSequenceScore(interaction),
        timingScore: this.calculateTimingScore(interaction)
      };

      // Weighted combination (adjust weights based on your use case)
      const weights: Record<keyof InterestSignals, number> = {
        holdScore: 0.15,
        microHoldScore: 0.08,
        dwellTimeScore: 0.12,
        maxDwellScore: 0.10,
        visibilityScore: 0.08,
        peakVisibilityScore: 0.05,
        centerViewScore: 0.07,
        scrollBackScore: 0.12,
        reVisitScore: 0.08,
        viewCountScore: 0.05,
        skipScore: 0.05,
        velocityScore: 0.03,
        sequenceScore: 0.01,
        timingScore: 0.01
      };

      let probability = 0;
      (Object.keys(weights) as Array<keyof InterestSignals>).forEach(key => {
        probability += (signals[key] || 0) * weights[key];
      });

      // Calculate confidence based on data quantity
      const confidence = this.calculateConfidence(interaction);

      results.push({
        id: itemId,
        metadata: interaction.metadata,
        probability: Math.min(probability, 1),
        confidence: confidence,
        signals: signals,
        rawMetrics: {
          holds: interaction.holds,
          microHolds: interaction.microHolds,
          totalDwellTime: interaction.totalDwellTime,
          avgVisibility: interaction.avgVisibility,
          scrollBacks: interaction.scrollBacks,
          reVisits: interaction.reVisits,
          skipCount: interaction.skipCount
        }
      });
    });

    return results.sort((a, b) => b.probability - a.probability);
  }

  private calculateCenterViewScore(interaction: ItemInteraction): number {
    const centerViews = interaction.viewContext.filter(() => {
      // Check if item was in center during view
      return true; // Simplified - implement based on normalizedPosition
    }).length;
    return this.normalizeScore(centerViews, 0, interaction.totalViews);
  }

  private calculateVelocityScore(interaction: ItemInteraction): number {
    const avgEntryVelocity = interaction.entryVelocity.reduce((a, b) => a + b, 0) / 
                             Math.max(interaction.entryVelocity.length, 1);
    
    // Lower velocity on entry = more intentional viewing
    return 1 - Math.min(avgEntryVelocity / 2, 1);
  }

  private calculateSequenceScore(interaction: ItemInteraction): number {
    // Analyze interaction sequence for patterns
    const sequences = interaction.interactionSequence;
    if (sequences.length < 2) return 0;

    let engagementPatterns = 0;
    
    // Look for stop -> hold patterns
    for (let i = 0; i < sequences.length - 1; i++) {
      if (sequences[i].type === 'stop' && sequences[i + 1].type === 'hold') {
        engagementPatterns++;
      }
    }

    return this.normalizeScore(engagementPatterns, 0, 3);
  }

  private calculateTimingScore(interaction: ItemInteraction): number {
    // Early viewing might indicate higher priority
    const sessionDuration = Date.now() - this.state.sessionStart;
    const firstViewDelay = (interaction.firstViewTime || this.state.sessionStart) - this.state.sessionStart;
    
    return 1 - Math.min(firstViewDelay / sessionDuration, 1);
  }

  private calculateConfidence(interaction: ItemInteraction): number {
    // Confidence based on amount of data collected
    const factors = [
      Math.min(interaction.totalViews / 3, 1),
      Math.min(interaction.totalDwellTime / 10000, 1),
      Math.min(interaction.interactionSequence.length / 10, 1),
      interaction.holds > 0 ? 1 : 0.5
    ];

    return factors.reduce((a, b) => a + b, 0) / factors.length;
  }

  private normalizeScore(value: number, min: number, max: number): number {
    return Math.min(Math.max((value - min) / (max - min), 0), 1);
  }

  public getTopInterests(limit: number = 10, minConfidence: number = 0.3): InterestProbability[] {
    return this.calculateAdvancedInterestProbability()
      .filter(item => item.confidence >= minConfidence)
      .slice(0, limit);
  }

  public getInsights(): Insights {
    const interests = this.calculateAdvancedInterestProbability();
    const avgScrollSpeed = this.metrics.scrollSpeed.reduce((a, b) => a + b.velocity, 0) / 
                          Math.max(this.metrics.scrollSpeed.length, 1);

    return {
      topInterests: interests.slice(0, 5),
      scrollBehavior: {
        totalDistance: this.metrics.totalScrollDistance,
        avgSpeed: avgScrollSpeed,
        directionChanges: this.metrics.directionChanges,
        rapidScrolls: this.metrics.rapidScrolls,
        sessionDuration: Date.now() - this.state.sessionStart
      },
      engagementPattern: this.classifyEngagementPattern(avgScrollSpeed, interests),
      recommendations: this.generateRecommendations(interests)
    };
  }

  private classifyEngagementPattern(avgSpeed: number, interests: InterestProbability[]): string {
    const highEngagementCount = interests.filter(i => i.probability > 0.7).length;
    
    if (avgSpeed > 1.5 && highEngagementCount === 0) {
      return 'scanner'; // Quickly scanning content
    } else if (highEngagementCount >= 3) {
      return 'engaged-reader'; // Deeply interested
    } else if (this.metrics.directionChanges > 5) {
      return 'explorer'; // Browsing and comparing
    } else if (avgSpeed < 0.5) {
      return 'careful-reader'; // Slow, methodical reading
    }
    
    return 'casual-browser';
  }

  private generateRecommendations(interests: InterestProbability[]): Recommendation[] {
    const recommendations: Recommendation[] = [];
    const topItem = interests[0];

    if (topItem && topItem.probability > 0.7) {
      recommendations.push({
        type: 'high-interest',
        itemId: topItem.id,
        action: 'highlight',
        reason: 'Strong engagement signals detected'
      });
    }

    const scrollBackItems = interests.filter(i => i.signals.scrollBackScore > 0.6);
    if (scrollBackItems.length > 0) {
      recommendations.push({
        type: 'comparison-interest',
        items: scrollBackItems.map(i => i.id),
        action: 'suggest-comparison',
        reason: 'User comparing multiple items'
      });
    }

    return recommendations;
  }

  private attachVisibilityListener(): void {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.onSessionPause();
      } else {
        this.onSessionResume();
      }
    });
  }

  private onSessionPause(): void {
    this.state.activeSession = false;
    this.clearAllTimers();
  }

  private onSessionResume(): void {
    this.state.activeSession = true;
    this.state.sessionStart = Date.now();
  }

  private startSessionMonitoring(): void {
    this.timers.session = setInterval(() => {
      const sessionDuration = Date.now() - this.state.sessionStart;
      
      if (sessionDuration > this.config.sessionTimeout) {
        this.onSessionTimeout();
      }
    }, 60000); // Check every minute
  }

  private onSessionTimeout(): void {
    // Session ended - could trigger analytics send
    console.log('Session timeout - final insights:', this.getInsights());
  }

  private startPerformanceMonitoring(): void {
    this.timers.performance = setInterval(() => {
      const memUsage = {
        events: this.events.length,
        snapshots: this.viewportSnapshots.length,
        interactions: this.itemInteractions.size
      };
      
      console.log('Tracker memory usage:', memUsage);
    }, 30000);
  }

  private clearHoldTimers(): void {
    if (this.timers.hold) {
      clearTimeout(this.timers.hold);
      this.timers.hold = null;
    }
    if (this.timers.microHold) {
      clearTimeout(this.timers.microHold);
      this.timers.microHold = null;
    }
    this.state.isHolding = false;
  }

  private clearAllTimers(): void {
    Object.values(this.timers).forEach(timer => {
      if (timer) clearTimeout(timer);
    });
  }

  public destroy(): void {
    this.clearAllTimers();
    this.events = [];
    this.viewportSnapshots = [];
    this.itemInteractions.clear();
  }

  // Export data for analytics
  public exportData() {
    return {
      interests: this.calculateAdvancedInterestProbability(),
      insights: this.getInsights(),
      rawEvents: this.events,
      sessionMetrics: this.metrics,
      timestamp: Date.now()
    };
  }
}

export default AdvancedScrollBehaviorTracker;

// Usage Example (for reference - uncomment to use):
/*
const tracker = new AdvancedScrollBehaviorTracker({
  scrollThreshold: 150,
  holdThreshold: 1500,
  microHoldThreshold: 700,
  visibilityThreshold: 25,
  items: [
    { 
      id: 'product-1', 
      selector: '#product-1',
      metadata: { category: 'electronics', price: 999 }
    },
    { 
      id: 'product-2', 
      selector: '#product-2',
      metadata: { category: 'fashion', price: 149 }
    },
    { 
      id: 'article-1', 
      selector: '.article-1',
      metadata: { type: 'blog-post', topic: 'technology' }
    }
  ],
  enablePerformanceTracking: true
});

tracker.init();

// Get real-time insights
setInterval(() => {
  const topInterests = tracker.getTopInterests(5, 0.4);
  console.log('Current top interests:', topInterests);
}, 10000);

// Get comprehensive insights on demand
document.getElementById('analyze-btn')?.addEventListener('click', () => {
  const insights = tracker.getInsights();
  console.log('Full analysis:', insights);
});
*/