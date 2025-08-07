# 🖱️ Advanced Mouse Tracker

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-brightgreen.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Browser Support](https://img.shields.io/badge/Browser-Chrome%20%7C%20Firefox%20%7C%20Safari%20%7C%20Edge-blue.svg)](https://caniuse.com/)

A comprehensive JavaScript library for tracking user interactions with advanced analytics, gesture recognition, performance monitoring, and export capabilities. Perfect for UX research, website optimization, and user behavior analysis.

## ✨ Features

### 🎯 **Core Tracking**
- **Mouse Movements** - Real-time cursor position tracking with velocity and acceleration
- **Click Events** - Single, double, and right-click detection with target element info
- **Scroll Behavior** - Scroll direction, distance, and pattern analysis
- **Keystroke Monitoring** - Typing speed, error rate, and key pattern tracking

### 🚀 **Advanced Features**
- **Touch & Pointer Events** - Full mobile and tablet support with pressure sensitivity
- **Drag & Drop Detection** - Comprehensive drag behavior analysis
- **Gesture Recognition** - Swipe, circle, and complex gesture analysis
- **Performance Monitoring** - Memory usage, resource loading, and CPU metrics
- **Visual Feedback** - Real-time trails, heatmap overlays, and click animations
- **Device Motion** - Accelerometer and orientation change tracking
- **Focus Patterns** - Element focus time and navigation patterns
- **Form Interactions** - Input tracking, validation, and submission monitoring
- **Media Events** - Video/audio interaction tracking
- **Idle Detection** - User inactivity periods and engagement scoring

### 📊 **Analytics & Insights**
- **Engagement Scoring** - Comprehensive user engagement metrics
- **Screen Coverage** - Percentage of screen area explored
- **Interaction Density** - Events per second analysis
- **Click Accuracy** - Target accuracy measurements
- **Error Rate Analysis** - Typing errors and correction patterns
- **Time Distribution** - Active vs idle time breakdown
- **Dwell Time Analysis** - Time spent in specific screen areas
- **Navigation Patterns** - User flow and path analysis

### 📦 **Export Capabilities**
- **JSON Data Export** - Complete dataset with analytics
- **Visual Heatmap** - PNG export with movement trails and click hotspots
- **Interactive Dashboard** - HTML report with charts and metrics
- **Batch Export** - All formats in one click

## 🎮 Live Demo

![Mouse Tracker Dashboard](https://img.shields.io/badge/Demo-Interactive%20Dashboard-brightgreen.svg)

Experience the full capabilities with our interactive dashboard featuring:
- Real-time statistics and analytics
- Live charts and visualizations
- Interactive demo elements
- Export functionality testing
- Theme customization

## 📷 Screenshots

### Dashboard Overview
```
🖱️ Advanced Mouse Tracker Dashboard
┌─────────────────────────────────────────────────────────────┐
│ 📊 Real-time Stats: 1,234 moves | 45 clicks | 12 scrolls   │
│                                                             │
│ 🎛️ Controls: ▶️ Start | ⏹️ Stop | 📦 Export All            │
│                                                             │
│ 📈 Analytics: 95% accuracy | 85% coverage | High engagement │
│                                                             │
│ 📊 Charts: Activity Timeline | Coverage Heatmap | Performance│
│                                                             │
│ 🎯 Demo Area: Interactive elements for testing             │
└─────────────────────────────────────────────────────────────┘
```

### Heatmap Visualization
```
🔥 Mouse Movement Heatmap
┌─────────────────────────────────────────────────────────────┐
│                    🌡️ Activity Legend                       │
│ 🔵 Mouse Movements (1,234) | 🔴 Click Points (45)         │
│                                                             │
│     🔵🔵🔵        🔴                    🔵🔵               │
│  🔵🔵🔵🔵🔵   🔴🔴🔴                 🔵🔵🔵🔵            │
│     🔵🔵🔵     🔴🔴🔴                    🔵🔵               │
│                  🔴                                         │
│                                                             │
│              🔵🔵🔵🔵🔵🔵🔵🔵                              │
│           🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵🔵                           │
│              🔵🔵🔵🔵🔵🔵🔵🔵                              │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 How to Install for Your Website

### Method 1: Direct File Include

1. **Download the library files:**
   ```bash
   # Download the main library
   curl -O https://raw.githubusercontent.com/yourusername/advanced-mouse-tracker/main/mouse-tracker.js
   
   # Optional: Download the dashboard (for testing)
   curl -O https://raw.githubusercontent.com/yourusername/advanced-mouse-tracker/main/dashboard.html
   ```

2. **Include in your HTML:**
   ```html
   <!DOCTYPE html>
   <html lang="en">
   <head>
       <meta charset="UTF-8">
       <meta name="viewport" content="width=device-width, initial-scale=1.0">
       <title>Your Website</title>
   </head>
   <body>
       <!-- Your website content -->
       
       <!-- Include Mouse Tracker (before closing body tag) -->
       <script src="mouse-tracker.js"></script>
       <script>
           // Initialize tracker
           const tracker = new MouseTracker({
               enableVisualTrails: true,
               enableHeatmap: true,
               enablePerformanceMonitoring: true
           });
           
           // Start tracking
           tracker.start();
           
           // Export data after 30 seconds
           setTimeout(() => {
               tracker.exportAll();
           }, 30000);
       </script>
   </body>
   </html>
   ```

### Method 2: CDN Integration (Coming Soon)

```html
<!-- Include from CDN -->
<script src="https://cdn.jsdelivr.net/npm/advanced-mouse-tracker@latest/dist/mouse-tracker.min.js"></script>
```

### Method 3: NPM Installation (Coming Soon)

```bash
npm install advanced-mouse-tracker
```

```javascript
import MouseTracker from 'advanced-mouse-tracker';

const tracker = new MouseTracker();
tracker.start();
```

### Quick Setup Examples

#### Basic Tracking
```javascript
// Minimal setup - just track basic interactions
const tracker = new MouseTracker();
tracker.start();

// Get data anytime
const data = tracker.getData();
const analytics = tracker.getAnalytics();
```

#### Advanced Configuration
```javascript
// Full configuration with all features
const tracker = new MouseTracker({
    // Visual options
    enableVisualTrails: true,
    enableHeatmap: true,
    
    // Advanced features
    enablePerformanceMonitoring: true,
    enableGestureAnalysis: true,
    
    // Data management
    dataLimit: 15000,
    idleTimeout: 30000,
    
    // Callbacks (optional)
    onTrackingStart: () => console.log('Tracking started'),
    onDataExport: (data) => console.log('Data exported', data),
    onEngagementChange: (level) => console.log('Engagement:', level)
});

tracker.start();
```

#### Export Integration
```javascript
// Set up automatic exports
const tracker = new MouseTracker();
tracker.start();

// Export every 5 minutes
setInterval(() => {
    tracker.exportJSON();
}, 300000);

// Export when user leaves
window.addEventListener('beforeunload', () => {
    tracker.exportAll();
});
```

#### Analytics Dashboard
```javascript
// Create real-time analytics display
const tracker = new MouseTracker();
tracker.start();

setInterval(() => {
    const analytics = tracker.getAnalytics();
    
    document.getElementById('mouseSpeed').textContent = 
        analytics.mouseSpeed.toFixed(2) + ' px/s';
    document.getElementById('coverage').textContent = 
        analytics.coverage.toFixed(1) + '%';
    document.getElementById('engagement').textContent = 
        analytics.userEngagement.level;
}, 1000);
```

## 📋 Complete Data Tracking Capabilities

### 🖱️ **Mouse Events**
| Data Type | Description | Metrics Collected |
|-----------|-------------|-------------------|
| **Mouse Movements** | Cursor position tracking | x, y coordinates, velocity, acceleration, pressure, tilt |
| **Click Events** | All click interactions | Single/double/right clicks, button pressed, modifiers, target element |
| **Mouse Down/Up** | Press and release events | Button states, timing, pressure, target information |
| **Hover Events** | Element enter/leave | Hover duration, target elements, hover patterns |
| **Drag Events** | Drag and drop operations | Start/end positions, duration, distance, direction, velocity |

### ⌨️ **Keyboard Events**
| Data Type | Description | Metrics Collected |
|-----------|-------------|-------------------|
| **Keystroke Tracking** | Individual key presses | Key codes, characters, timing, modifiers |
| **Typing Speed** | Words per minute calculation | WPM, character rate, typing patterns |
| **Error Rate** | Backspace and correction analysis | Error frequency, correction patterns, accuracy |
| **Key Patterns** | Sequence and timing analysis | Key combinations, typing rhythm, pauses |

### 📱 **Touch & Mobile Events**
| Data Type | Description | Metrics Collected |
|-----------|-------------|-------------------|
| **Touch Events** | Finger interactions | Touch points, pressure, radius, rotation angle, force |
| **Pointer Events** | Unified input handling | Pointer type, pressure, tilt, twist, contact geometry |
| **Gesture Recognition** | Touch gestures | Swipes, pinches, taps, rotations, complex gestures |
| **Multi-touch** | Multiple finger tracking | Simultaneous touches, gesture coordination |

### 📜 **Scroll & Navigation**
| Data Type | Description | Metrics Collected |
|-----------|-------------|-------------------|
| **Scroll Events** | Page scrolling behavior | Scroll position, direction, speed, acceleration |
| **Wheel Events** | Mouse wheel interactions | Delta values, direction, speed, target elements |
| **Scroll Patterns** | Scrolling behavior analysis | Sessions, dominant direction, scroll depth |
| **Page Navigation** | URL changes and page views | Page transitions, time on page, navigation paths |

### 👁️ **Focus & Attention**
| Data Type | Description | Metrics Collected |
|-----------|-------------|-------------------|
| **Element Focus** | Focus tracking on elements | Focus duration, element types, focus patterns |
| **Dwell Time** | Time spent in screen areas | Grid-based dwell analysis, hotspots, attention maps |
| **Visibility Changes** | Tab/window focus changes | Visibility state, duration, interruption patterns |
| **Idle Detection** | User inactivity periods | Idle duration, activity resumption, engagement gaps |

### 📝 **Form Interactions**
| Data Type | Description | Metrics Collected |
|-----------|-------------|-------------------|
| **Form Input** | Text input tracking | Input events, data entry patterns, field completion |
| **Form Changes** | Field value changes | Change events, validation states, form progression |
| **Form Submission** | Form completion events | Submission success, validation errors, completion time |
| **Field Focus** | Form field interactions | Focus time per field, tab order, field abandonment |

### 🎵 **Media Interactions**
| Data Type | Description | Metrics Collected |
|-----------|-------------|-------------------|
| **Video Events** | Video player interactions | Play, pause, seek, volume, duration, completion rate |
| **Audio Events** | Audio player interactions | Play, pause, seek, volume, duration, completion rate |
| **Media Engagement** | Media consumption patterns | Watch time, interaction frequency, engagement depth |

### 📱 **Device & Environment**
| Data Type | Description | Metrics Collected |
|-----------|-------------|-------------------|
| **Device Information** | Hardware and software details | Device type, OS, browser, screen resolution, capabilities |
| **Device Motion** | Accelerometer data | Acceleration, gravity, rotation rate, orientation |
| **Orientation Changes** | Device rotation events | Orientation angle, orientation type, rotation timing |
| **Connection Status** | Network connectivity | Online/offline status, connection changes |

### 🚀 **Performance Metrics**
| Data Type | Description | Metrics Collected |
|-----------|-------------|-------------------|
| **Memory Usage** | JavaScript heap monitoring | Used/total heap size, memory trends, garbage collection |
| **Resource Loading** | Page resource performance | Load times, resource counts, performance entries |
| **CPU Metrics** | Processing performance | Event processing time, frame rates, performance marks |
| **Network Performance** | Network-related metrics | Load times, resource sizes, network timing |

### 📊 **Analytics & Insights**
| Data Type | Description | Metrics Collected |
|-----------|-------------|-------------------|
| **Engagement Scoring** | User engagement metrics | Engagement level, activity ratio, interaction density |
| **Screen Coverage** | Screen exploration analysis | Coverage percentage, area distribution, exploration patterns |
| **Click Accuracy** | Target accuracy measurements | Accuracy rate, miss distance, targeting efficiency |
| **User Behavior** | Behavioral pattern analysis | Usage patterns, preference indicators, behavior clustering |

## 🔧 Complete Function Reference

### 🏗️ **Constructor & Initialization**

#### `new MouseTracker(options)`
Creates a new mouse tracker instance.

```javascript
const tracker = new MouseTracker({
    enableVisualTrails: true,        // Show visual mouse trails
    enableHeatmap: true,             // Generate heatmap data
    enablePerformanceMonitoring: true, // Monitor performance metrics
    enableGestureAnalysis: true,     // Analyze gestures
    dataLimit: 10000,               // Maximum events to store
    trailLength: 50,                // Visual trail length
    idleTimeout: 30000              // Idle detection timeout (ms)
});
```

**Parameters:**
- `options` (Object): Configuration options

**Returns:** MouseTracker instance

---

### ⚡ **Core Control Methods**

#### `start()`
Starts mouse tracking.

```javascript
tracker.start();
```

**Returns:** void

#### `stop()`
Stops mouse tracking.

```javascript
tracker.stop();
```

**Returns:** void

#### `clear()`
Clears all collected data while keeping the tracker active.

```javascript
tracker.clear();
```

**Returns:** void

#### `destroy()`
Completely destroys the tracker instance and removes all event listeners.

```javascript
tracker.destroy();
```

**Returns:** void

---

### 📊 **Data Retrieval Methods**

#### `getData()`
Returns the complete dataset with session information.

```javascript
const data = tracker.getData();
console.log(data.movements.length); // Number of mouse movements
```

**Returns:** Object containing:
- `movements` (Array): Mouse movement events
- `clicks` (Array): Click events
- `scrolls` (Array): Scroll events
- `keystrokes` (Array): Keystroke events
- `touches` (Array): Touch/pointer events
- `drags` (Array): Drag events
- `hovers` (Array): Hover events
- `focus` (Array): Focus events
- `forms` (Array): Form interaction events
- `media` (Array): Media events
- `gestures` (Array): Detected gestures
- `performance` (Array): Performance metrics
- `session` (Object): Session metadata

#### `getAnalytics()`
Returns comprehensive analytics and insights.

```javascript
const analytics = tracker.getAnalytics();
console.log(analytics.mouseSpeed);      // Mouse speed in px/s
console.log(analytics.coverage);        // Screen coverage percentage
console.log(analytics.userEngagement);  // Engagement metrics
```

**Returns:** Object containing:
- `mouseSpeed` (Number): Average mouse speed in pixels/second
- `coverage` (Number): Screen coverage percentage
- `clickAccuracy` (Number): Click accuracy percentage
- `userEngagement` (Object): Engagement scoring and level
- `scrollBehavior` (Object): Scroll pattern analysis
- `dragBehavior` (Object): Drag behavior metrics
- `gestureAnalysis` (Object): Gesture recognition results
- `focusPatterns` (Object): Focus and attention patterns
- `typingSpeed` (Number): Words per minute
- `deviceMetrics` (Object): Device and session information
- `performanceMetrics` (Object): Performance monitoring data
- `dwellAnalysis` (Object): Dwell time and hotspot analysis
- `interactionDensity` (Object): Interaction frequency metrics
- `errorRate` (Object): Error rate and accuracy metrics
- `timeDistribution` (Object): Time allocation analysis

---

### 📤 **Export Methods**

#### `exportJSON()`
Exports complete data as JSON file.

```javascript
tracker.exportJSON();
// Downloads: mouse-tracking-data-[timestamp].json
```

**Returns:** Object (exported data)

#### `exportHeatmap()`
Exports visual heatmap as PNG image.

```javascript
tracker.exportHeatmap();
// Downloads: heatmap-[timestamp].png
```

**Returns:** void

#### `exportDashboard()`
Exports interactive HTML dashboard.

```javascript
tracker.exportDashboard();
// Downloads: dashboard-[timestamp].html
```

**Returns:** void

#### `exportAll()`
Exports all formats (JSON + Heatmap + Dashboard).

```javascript
tracker.exportAll();
// Downloads all three files
```

**Returns:** void

---

### 🎯 **Analytics Calculation Methods**

#### `calculateMouseSpeed(movements)`
Calculates average mouse movement speed.

```javascript
const speed = tracker.calculateMouseSpeed(tracker.data.movements);
console.log(`${speed.toFixed(2)} px/s`);
```

**Parameters:**
- `movements` (Array): Array of movement events

**Returns:** Number (pixels per second)

#### `calculateCoverage(movements)`
Calculates screen coverage percentage.

```javascript
const coverage = tracker.calculateCoverage(tracker.data.movements);
console.log(`${coverage.toFixed(1)}% coverage`);
```

**Parameters:**
- `movements` (Array): Array of movement events

**Returns:** Number (percentage 0-100)

#### `calculateClickAccuracy(clicks)`
Calculates click accuracy based on target elements.

```javascript
const accuracy = tracker.calculateClickAccuracy(tracker.data.clicks);
console.log(`${accuracy.toFixed(1)}% accuracy`);
```

**Parameters:**
- `clicks` (Array): Array of click events

**Returns:** Number (percentage 0-100)

#### `calculateEngagement(data)`
Calculates comprehensive engagement metrics.

```javascript
const engagement = tracker.calculateEngagement(tracker.getData());
console.log(engagement.level); // 'low', 'medium', 'high'
```

**Parameters:**
- `data` (Object): Complete dataset

**Returns:** Object with engagement metrics

#### `calculateTypingSpeed(keystrokes)`
Calculates typing speed in words per minute.

```javascript
const wpm = tracker.calculateTypingSpeed(tracker.data.keystrokes);
console.log(`${wpm} WPM`);
```

**Parameters:**
- `keystrokes` (Array): Array of keystroke events

**Returns:** Number (words per minute)

---

### 🔍 **Behavior Analysis Methods**

#### `getScrollBehavior(scrolls)`
Analyzes scroll patterns and behavior.

```javascript
const scrollBehavior = tracker.getScrollBehavior(tracker.data.scrolls);
console.log(scrollBehavior.dominantDirection); // 'up', 'down', 'left', 'right'
```

**Parameters:**
- `scrolls` (Array): Array of scroll events

**Returns:** Object with scroll analysis

#### `getDragBehavior(drags)`
Analyzes drag and drop behavior.

```javascript
const dragBehavior = tracker.getDragBehavior(tracker.data.drags);
console.log(dragBehavior.averageDistance);
```

**Parameters:**
- `drags` (Array): Array of drag events

**Returns:** Object with drag analysis

#### `getFocusPatterns(focusEvents)`
Analyzes focus and attention patterns.

```javascript
const focusPatterns = tracker.getFocusPatterns(tracker.data.focus);
console.log(focusPatterns.totalFocusChanges);
```

**Parameters:**
- `focusEvents` (Array): Array of focus events

**Returns:** Object with focus analysis

#### `getDwellAnalysis()`
Analyzes dwell time and hotspot areas.

```javascript
const dwellAnalysis = tracker.getDwellAnalysis();
console.log(dwellAnalysis.topAreas); // Most dwelled areas
```

**Returns:** Object with dwell time analysis

---

### 🎨 **Visual Methods**

#### `drawTrail(x, y)`
Draws visual trail at specified coordinates.

```javascript
tracker.drawTrail(100, 200);
```

**Parameters:**
- `x` (Number): X coordinate
- `y` (Number): Y coordinate

**Returns:** void

#### `updateHeatmap(x, y)`
Updates heatmap with activity at coordinates.

```javascript
tracker.updateHeatmap(100, 200);
```

**Parameters:**
- `x` (Number): X coordinate
- `y` (Number): Y coordinate

**Returns:** void

#### `drawClickPoint(x, y)`
Draws animated click indicator at coordinates.

```javascript
tracker.drawClickPoint(100, 200);
```

**Parameters:**
- `x` (Number): X coordinate
- `y` (Number): Y coordinate

**Returns:** void

---

### 🎭 **Gesture Recognition Methods**

#### `analyzeGesture(points, duration)`
Analyzes a sequence of points for gesture recognition.

```javascript
const gesture = tracker.analyzeGesture([
    {x: 100, y: 100, timestamp: Date.now()},
    {x: 200, y: 100, timestamp: Date.now() + 100}
], 500);
console.log(gesture.type); // 'swipe', 'circle', 'complex'
```

**Parameters:**
- `points` (Array): Array of coordinate points with timestamps
- `duration` (Number): Gesture duration in milliseconds

**Returns:** Object with gesture analysis

#### `getSwipeDirection(start, end)`
Determines swipe direction between two points.

```javascript
const direction = tracker.getSwipeDirection(
    {x: 100, y: 100},
    {x: 200, y: 100}
);
console.log(direction); // 'right'
```

**Parameters:**
- `start` (Object): Starting point {x, y}
- `end` (Object): Ending point {x, y}

**Returns:** String ('up', 'down', 'left', 'right')

---

### 🛠️ **Utility Methods**

#### `detectDevice()`
Detects device type and capabilities.

```javascript
const device = tracker.detectDevice();
console.log(device.type); // 'desktop', 'mobile', 'tablet'
```

**Returns:** Object with device information

#### `getAbsoluteCoordinates(clientX, clientY)`
Converts client coordinates to absolute page coordinates.

```javascript
const coords = tracker.getAbsoluteCoordinates(100, 200);
console.log(coords.x, coords.y); // Absolute coordinates
```

**Parameters:**
- `clientX` (Number): Client X coordinate
- `clientY` (Number): Client Y coordinate

**Returns:** Object {x, y} with absolute coordinates

#### `getElementInfo(element)`
Gets comprehensive information about a DOM element.

```javascript
const info = tracker.getElementInfo(document.getElementById('myButton'));
console.log(info.tagName, info.id, info.className);
```

**Parameters:**
- `element` (HTMLElement): DOM element

**Returns:** Object with element information

#### `getXPath(element)`
Generates XPath for a DOM element.

```javascript
const xpath = tracker.getXPath(document.getElementById('myButton'));
console.log(xpath); // "/html/body/div[1]/button[2]"
```

**Parameters:**
- `element` (HTMLElement): DOM element

**Returns:** String (XPath)

#### `resetIdleTimer()`
Resets the idle detection timer.

```javascript
tracker.resetIdleTimer();
```

**Returns:** void

#### `checkDataLimit()`
Checks if data limit is reached and compresses if needed.

```javascript
tracker.checkDataLimit();
```

**Returns:** void

#### `compressData()`
Compresses stored data to manage memory usage.

```javascript
tracker.compressData();
```

**Returns:** void

---

### 🚀 **Performance Monitoring Methods**

#### `startPerformanceMonitoring()`
Starts performance monitoring.

```javascript
tracker.startPerformanceMonitoring();
```

**Returns:** void

#### `stopPerformanceMonitoring()`
Stops performance monitoring.

```javascript
tracker.stopPerformanceMonitoring();
```

**Returns:** void

#### `getPerformanceMetrics()`
Gets current performance metrics.

```javascript
const metrics = tracker.getPerformanceMetrics();
console.log(metrics.memoryUsage);
```

**Returns:** Object with performance data

---

### 📋 **Event Handler Methods**

#### Mouse Event Handlers
- `handleMouseMove(event)` - Processes mouse movement events
- `handleClick(event)` - Processes click events
- `handleMouseDown(event)` - Processes mouse down events
- `handleMouseUp(event)` - Processes mouse up events
- `handleDoubleClick(event)` - Processes double click events
- `handleRightClick(event)` - Processes right click events
- `handleHover(event, type)` - Processes hover events

#### Keyboard Event Handlers
- `handleKeyDown(event)` - Processes key down events
- `handleKeyUp(event)` - Processes key up events

#### Touch Event Handlers
- `handleTouchStart(event)` - Processes touch start events
- `handleTouchMove(event)` - Processes touch move events
- `handleTouchEnd(event)` - Processes touch end events
- `handleTouchCancel(event)` - Processes touch cancel events

#### Scroll Event Handlers
- `handleScroll(event)` - Processes scroll events
- `handleWheel(event)` - Processes wheel events

#### Focus Event Handlers
- `handleFocusIn(event)` - Processes focus in events
- `handleFocusOut(event)` - Processes focus out events

#### Form Event Handlers
- `handleFormChange(event)` - Processes form change events
- `handleFormInput(event)` - Processes form input events
- `handleFormSubmit(event)` - Processes form submit events

#### Media Event Handlers
- `handleMediaEvent(event, type)` - Processes media events

#### System Event Handlers
- `handleVisibilityChange()` - Processes visibility change events
- `handleConnectionChange(status)` - Processes connection change events
- `handleBeforeUnload()` - Processes page unload events
- `handleResize()` - Processes window resize events
- `handleOrientationChange()` - Processes orientation change events
- `handleDeviceMotion(event)` - Processes device motion events

---

## 📈 Usage Examples

### Basic Implementation
```javascript
// Initialize tracker
const tracker = new MouseTracker();
tracker.start();

// Get real-time data
setInterval(() => {
    const data = tracker.getData();
    console.log(`Movements: ${data.movements.length}`);
}, 5000);
```

### Advanced Analytics
```javascript
// Get comprehensive analytics
const analytics = tracker.getAnalytics();

console.log(`Mouse Speed: ${analytics.mouseSpeed.toFixed(2)} px/s`);
console.log(`Coverage: ${analytics.coverage.toFixed(1)}%`);
console.log(`Engagement: ${analytics.userEngagement.level}`);
console.log(`Typing Speed: ${analytics.typingSpeed} WPM`);
```

### Export Integration
```javascript
// Set up automatic exports
const tracker = new MouseTracker();
tracker.start();

// Export data every 10 minutes
setInterval(() => {
    tracker.exportJSON();
}, 600000);

// Export everything when user leaves
window.addEventListener('beforeunload', () => {
    tracker.exportAll();
});
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Chart.js for beautiful data visualizations
- Modern browser APIs for comprehensive tracking capabilities
- Open source community for inspiration and best practices

---

**Made with ❤️ for the web development community**
