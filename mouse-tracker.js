/**
 * Advanced Working Mouse Tracker Library
 * Comprehensive tracking with analytics, gestures, performance monitoring, and export functionality
 */

class MouseTracker {
    constructor(options = {}) {
        // Configuration options
        this.options = {
            enableVisualTrails: options.enableVisualTrails !== false,
            enableHeatmap: options.enableHeatmap !== false,
            enablePerformanceMonitoring: options.enablePerformanceMonitoring !== false,
            enableGestureAnalysis: options.enableGestureAnalysis !== false,
            dataLimit: options.dataLimit || 10000,
            trailLength: options.trailLength || 50,
            idleTimeout: options.idleTimeout || 30000,
            ...options
        };

        // Core data storage
        this.data = {
            movements: [],
            clicks: [],
            scrolls: [],
            keystrokes: [],
            touches: [],
            drags: [],
            hovers: [],
            focus: [],
            forms: [],
            media: [],
            gestures: [],
            performance: [],
            session: {
                startTime: Date.now(),
                url: window.location.href,
                userAgent: navigator.userAgent,
                device: this.detectDevice(),
                viewport: {
                    width: window.innerWidth,
                    height: window.innerHeight
                },
                documentSize: {
                    width: document.documentElement.scrollWidth,
                    height: document.documentElement.scrollHeight
                }
            }
        };
        
        // Tracking state
        this.isTracking = false;
        this.isDragging = false;
        this.dragStartData = null;
        this.lastPosition = { x: 0, y: 0 };
        this.lastMovementTime = Date.now();
        this.idleTimer = null;
        this.gesturePoints = [];
        this.dwellData = new Map();
        
        // Visual elements
        this.canvas = null;
        this.ctx = null;
        this.heatmapCanvas = null;
        this.heatmapCtx = null;
        this.trailPoints = [];
        
        // Performance monitoring
        this.performanceObserver = null;
        this.memoryInterval = null;
        
        this.init();
    }
    
    detectDevice() {
        const userAgent = navigator.userAgent.toLowerCase();
        
        // Mobile detection
        if (/mobile|android|iphone|ipod|blackberry|iemobile|opera mini/.test(userAgent)) {
            return 'mobile';
        }
        
        // Tablet detection
        if (/ipad/.test(userAgent) || (/android/.test(userAgent) && !/mobile/.test(userAgent))) {
            return 'tablet';
        }
        
        // Desktop detection with OS using modern API or fallback
        let os = 'unknown';
        
        // Use modern navigator.userAgentData when available
        if (navigator.userAgentData && navigator.userAgentData.platform) {
            const platform = navigator.userAgentData.platform.toLowerCase();
            if (platform.includes('win')) os = 'windows';
            else if (platform.includes('mac')) os = 'macos';
            else if (platform.includes('linux')) os = 'linux';
        } else {
            // Fallback to user agent parsing (more reliable than deprecated platform)
            if (/windows|win32|win64|wow32|wow64/.test(userAgent)) os = 'windows';
            else if (/macintosh|mac os x|darwin/.test(userAgent)) os = 'macos';
            else if (/linux|x11|ubuntu|debian|fedora|centos/.test(userAgent)) os = 'linux';
            else if (/android/.test(userAgent)) os = 'android';
            else if (/ios|iphone|ipad|ipod/.test(userAgent)) os = 'ios';
        }
        
        return {
            type: 'desktop',
            os: os,
            touchSupport: 'ontouchstart' in window,
            pointerSupport: !!window.PointerEvent
        };
    }
    
    init() {
        this.createVisualElements();
        this.startTracking();
        this.startPerformanceMonitoring();
        this.setupIdleDetection();
        console.log('🖱️ Advanced MouseTracker initialized and tracking started');
    }
    
    createVisualElements() {
        if (!this.options.enableVisualTrails && !this.options.enableHeatmap) return;
        
        // Create trail canvas
        if (this.options.enableVisualTrails) {
            this.canvas = document.createElement('canvas');
            this.ctx = this.canvas.getContext('2d');
            this.canvas.style.cssText = `
                position: fixed; top: 0; left: 0; 
                pointer-events: none; z-index: 9999;
                width: 100vw; height: 100vh;
            `;
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
            document.body.appendChild(this.canvas);
        }
        
        // Create heatmap canvas
        if (this.options.enableHeatmap) {
            this.heatmapCanvas = document.createElement('canvas');
            this.heatmapCtx = this.heatmapCanvas.getContext('2d');
            this.heatmapCanvas.width = window.innerWidth;
            this.heatmapCanvas.height = Math.max(window.innerHeight, document.body.scrollHeight);
        }
        
        // Handle window resize
        window.addEventListener('resize', () => this.handleResize());
    }
    
    setupIdleDetection() {
        this.resetIdleTimer();
    }
    
    resetIdleTimer() {
        clearTimeout(this.idleTimer);
        this.idleTimer = setTimeout(() => {
            this.data.session.idlePeriods = this.data.session.idlePeriods || [];
            this.data.session.idlePeriods.push({
                startTime: Date.now() - this.options.idleTimeout,
                endTime: Date.now(),
                duration: this.options.idleTimeout
            });
        }, this.options.idleTimeout);
    }
    
    startTracking() {
        if (this.isTracking) return;
        this.isTracking = true;
        
        // Mouse events
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        document.addEventListener('click', (e) => this.handleClick(e));
        document.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        document.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        document.addEventListener('dblclick', (e) => this.handleDoubleClick(e));
        document.addEventListener('contextmenu', (e) => this.handleRightClick(e));
        document.addEventListener('mouseenter', (e) => this.handleHover(e, 'enter'));
        document.addEventListener('mouseleave', (e) => this.handleHover(e, 'leave'));
        
        // Scroll and wheel events
        document.addEventListener('scroll', (e) => this.handleScroll(e));
        document.addEventListener('wheel', (e) => this.handleWheel(e));
        
        // Keyboard events
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
        document.addEventListener('keyup', (e) => this.handleKeyUp(e));
        
        // Focus events
        document.addEventListener('focusin', (e) => this.handleFocusIn(e));
        document.addEventListener('focusout', (e) => this.handleFocusOut(e));
        
        // Form events
        document.addEventListener('change', (e) => this.handleFormChange(e));
        document.addEventListener('input', (e) => this.handleFormInput(e));
        document.addEventListener('submit', (e) => this.handleFormSubmit(e));
        
        // Media events
        document.addEventListener('play', (e) => this.handleMediaEvent(e, 'play'));
        document.addEventListener('pause', (e) => this.handleMediaEvent(e, 'pause'));
        
        // Page lifecycle events
        document.addEventListener('visibilitychange', () => this.handleVisibilityChange());
        window.addEventListener('beforeunload', () => this.handleBeforeUnload());
        window.addEventListener('online', () => this.handleConnectionChange('online'));
        window.addEventListener('offline', () => this.handleConnectionChange('offline'));
        
        // Touch events
        document.addEventListener('touchstart', (e) => this.handleTouchStart(e));
        document.addEventListener('touchmove', (e) => this.handleTouchMove(e));
        document.addEventListener('touchend', (e) => this.handleTouchEnd(e));
        document.addEventListener('touchcancel', (e) => this.handleTouchCancel(e));
        
        // Pointer events
        if (window.PointerEvent) {
            document.addEventListener('pointermove', (e) => this.handlePointerMove(e));
            document.addEventListener('pointerdown', (e) => this.handlePointerDown(e));
            document.addEventListener('pointerup', (e) => this.handlePointerUp(e));
        }
        
        // Device motion
        if (window.DeviceMotionEvent) {
            window.addEventListener('devicemotion', (e) => this.handleDeviceMotion(e));
        }
        
        // Orientation change
        window.addEventListener('orientationchange', () => this.handleOrientationChange());
        
        console.log('✅ All event listeners attached');
    }
    
    stopTracking() {
        this.isTracking = false;
        // Note: In a real implementation, you'd store the event listeners to remove them
        console.log('🛑 Tracking stopped');
    }
    
    // === EVENT HANDLERS ===
    
    handleMouseMove(event) {
        if (!this.isTracking) return;
        
        const coords = this.getAbsoluteCoordinates(event.clientX, event.clientY);
        const timestamp = Date.now();
        
        // Calculate velocity and acceleration
        const timeDelta = timestamp - this.lastMovementTime;
        const distance = Math.sqrt(
            Math.pow(coords.x - this.lastPosition.x, 2) + 
            Math.pow(coords.y - this.lastPosition.y, 2)
        );
        const velocity = timeDelta > 0 ? distance / timeDelta : 0;
        const acceleration = this.calculateAcceleration(velocity, timeDelta);
        
        const movementData = {
            x: event.clientX,
            y: event.clientY,
            pageX: event.pageX,
            pageY: event.pageY,
            absoluteX: coords.x,
            absoluteY: coords.y,
            timestamp: timestamp,
            velocity: velocity,
            acceleration: acceleration,
            target: this.getElementInfo(event.target),
            pressure: event.pressure || 0.5,
            tiltX: event.tiltX || 0,
            tiltY: event.tiltY || 0
        };
        
        this.data.movements.push(movementData);
        
        // Update visual trails
        this.drawTrail(coords.x, coords.y);
        this.updateHeatmap(coords.x, coords.y);
        
        // Update dwell time
        this.updateDwellTime(coords.x, coords.y, timestamp);
        
        // Detect drag events
        this.detectDragEvent(event, coords);
        
        // Add to gesture points for analysis
        if (this.options.enableGestureAnalysis) {
            this.gesturePoints.push({ x: coords.x, y: coords.y, timestamp });
            if (this.gesturePoints.length > 100) {
                this.gesturePoints.shift();
            }
        }
        
        // Reset idle timer
        this.resetIdleTimer();
        
        // Update last position and time
        this.lastPosition = coords;
        this.lastMovementTime = timestamp;
        
        // Check data limits
        this.checkDataLimit();
    }
    
    handleClick(event) {
        if (!this.isTracking) return;
        
        const coords = this.getAbsoluteCoordinates(event.clientX, event.clientY);
        const clickData = {
            x: event.clientX,
            y: event.clientY,
            pageX: event.pageX,
            pageY: event.pageY,
            absoluteX: coords.x,
            absoluteY: coords.y,
            timestamp: Date.now(),
            button: event.button,
            buttons: event.buttons,
            altKey: event.altKey,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
            shiftKey: event.shiftKey,
            target: this.getElementInfo(event.target),
            clickType: 'single'
        };
        
        this.data.clicks.push(clickData);
        this.drawClickPoint(coords.x, coords.y);
        this.resetIdleTimer();
    }
    
    handleDoubleClick(event) {
        if (!this.isTracking) return;
        
        const coords = this.getAbsoluteCoordinates(event.clientX, event.clientY);
        const clickData = {
            x: event.clientX,
            y: event.clientY,
            pageX: event.pageX,
            pageY: event.pageY,
            absoluteX: coords.x,
            absoluteY: coords.y,
            timestamp: Date.now(),
            button: event.button,
            target: this.getElementInfo(event.target),
            clickType: 'double'
        };
        
        this.data.clicks.push(clickData);
        this.resetIdleTimer();
    }
    
    handleRightClick(event) {
        if (!this.isTracking) return;
        
        const coords = this.getAbsoluteCoordinates(event.clientX, event.clientY);
        const clickData = {
            x: event.clientX,
            y: event.clientY,
            pageX: event.pageX,
            pageY: event.pageY,
            absoluteX: coords.x,
            absoluteY: coords.y,
            timestamp: Date.now(),
            button: 2,
            target: this.getElementInfo(event.target),
            clickType: 'context'
        };
        
        this.data.clicks.push(clickData);
        this.resetIdleTimer();
    }
    
    handleMouseDown(event) {
        if (!this.isTracking) return;
        
        const coords = this.getAbsoluteCoordinates(event.clientX, event.clientY);
        this.isDragging = false;
        this.dragStartData = {
            x: coords.x,
            y: coords.y,
            timestamp: Date.now(),
            button: event.button,
            target: this.getElementInfo(event.target)
        };
        this.resetIdleTimer();
    }
    
    handleMouseUp(event) {
        if (!this.isTracking) return;
        
        if (this.isDragging && this.dragStartData) {
            const coords = this.getAbsoluteCoordinates(event.clientX, event.clientY);
            this.completeDragEvent(event, coords);
        }
        
        this.isDragging = false;
        this.dragStartData = null;
        this.resetIdleTimer();
    }
    
    handleScroll(event) {
        if (!this.isTracking) return;
        
        const scrollData = {
            scrollX: window.scrollX,
            scrollY: window.scrollY,
            timestamp: Date.now(),
            deltaX: event.deltaX || 0,
            deltaY: event.deltaY || 0,
            deltaZ: event.deltaZ || 0,
            deltaMode: event.deltaMode || 0,
            target: this.getElementInfo(event.target)
        };
        
        this.data.scrolls.push(scrollData);
        this.resetIdleTimer();
    }
    
    handleWheel(event) {
        if (!this.isTracking) return;
        
        const wheelData = {
            x: event.clientX,
            y: event.clientY,
            deltaX: event.deltaX,
            deltaY: event.deltaY,
            deltaZ: event.deltaZ,
            deltaMode: event.deltaMode,
            timestamp: Date.now(),
            direction: this.getWheelDirection(event.deltaY),
            target: this.getElementInfo(event.target)
        };
        
        this.data.scrolls.push(wheelData);
        this.resetIdleTimer();
    }
    
    handleKeyDown(event) {
        if (!this.isTracking) return;
        
        const keyData = {
            key: event.key,
            code: event.code,
            keyCode: event.keyCode,
            altKey: event.altKey,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
            shiftKey: event.shiftKey,
            repeat: event.repeat,
            timestamp: Date.now(),
            type: 'keydown',
            target: this.getElementInfo(event.target)
        };
        
        this.data.keystrokes.push(keyData);
        this.resetIdleTimer();
    }
    
    handleKeyUp(event) {
        if (!this.isTracking) return;
        
        const keyData = {
            key: event.key,
            code: event.code,
            keyCode: event.keyCode,
            timestamp: Date.now(),
            type: 'keyup',
            target: this.getElementInfo(event.target)
        };
        
        this.data.keystrokes.push(keyData);
        this.resetIdleTimer();
    }
    
    handleHover(event, type) {
        if (!this.isTracking) return;
        
        const hoverData = {
            x: event.clientX,
            y: event.clientY,
            timestamp: Date.now(),
            type: type,
            target: this.getElementInfo(event.target)
        };
        
        this.data.hovers.push(hoverData);
        this.resetIdleTimer();
    }
    
    handleFocusIn(event) {
        if (!this.isTracking) return;
        
        const focusData = {
            timestamp: Date.now(),
            type: 'focusin',
            target: this.getElementInfo(event.target)
        };
        
        this.data.focus.push(focusData);
        this.resetIdleTimer();
    }
    
    handleFocusOut(event) {
        if (!this.isTracking) return;
        
        const focusData = {
            timestamp: Date.now(),
            type: 'focusout',
            target: this.getElementInfo(event.target)
        };
        
        this.data.focus.push(focusData);
        this.resetIdleTimer();
    }
    
    handleFormChange(event) {
        if (!this.isTracking) return;
        
        const formData = {
            timestamp: Date.now(),
            type: 'change',
            target: this.getElementInfo(event.target),
            value: event.target.value || '',
            checked: event.target.checked
        };
        
        this.data.forms.push(formData);
        this.resetIdleTimer();
    }
    
    handleFormInput(event) {
        if (!this.isTracking) return;
        
        const formData = {
            timestamp: Date.now(),
            type: 'input',
            target: this.getElementInfo(event.target),
            inputType: event.inputType,
            data: event.data
        };
        
        this.data.forms.push(formData);
        this.resetIdleTimer();
    }
    
    handleFormSubmit(event) {
        if (!this.isTracking) return;
        
        const formData = {
            timestamp: Date.now(),
            type: 'submit',
            target: this.getElementInfo(event.target)
        };
        
        this.data.forms.push(formData);
        this.resetIdleTimer();
    }
    
    handleMediaEvent(event, type) {
        if (!this.isTracking) return;
        
        const mediaData = {
            timestamp: Date.now(),
            type: type,
            target: this.getElementInfo(event.target),
            currentTime: event.target.currentTime || 0,
            duration: event.target.duration || 0
        };
        
        this.data.media.push(mediaData);
        this.resetIdleTimer();
    }
    
    handleVisibilityChange() {
        if (!this.isTracking) return;
        
        const visibilityData = {
            timestamp: Date.now(),
            hidden: document.hidden,
            visibilityState: document.visibilityState
        };
        
        this.data.session.visibilityChanges = this.data.session.visibilityChanges || [];
        this.data.session.visibilityChanges.push(visibilityData);
    }
    
    handleConnectionChange(status) {
        if (!this.isTracking) return;
        
        const connectionData = {
            timestamp: Date.now(),
            status: status,
            online: navigator.onLine
        };
        
        this.data.session.connectionChanges = this.data.session.connectionChanges || [];
        this.data.session.connectionChanges.push(connectionData);
    }
    
    handleBeforeUnload() {
        this.data.session.endTime = Date.now();
        this.data.session.duration = this.data.session.endTime - this.data.session.startTime;
    }
    
    // Touch Events
    handleTouchStart(event) {
        if (!this.isTracking) return;
        
        Array.from(event.changedTouches).forEach(touch => {
            const coords = this.getAbsoluteCoordinates(touch.clientX, touch.clientY);
            const touchData = {
                identifier: touch.identifier,
                x: touch.clientX,
                y: touch.clientY,
                pageX: touch.pageX,
                pageY: touch.pageY,
                absoluteX: coords.x,
                absoluteY: coords.y,
                timestamp: Date.now(),
                type: 'touchstart',
                radiusX: touch.radiusX || 0,
                radiusY: touch.radiusY || 0,
                rotationAngle: touch.rotationAngle || 0,
                force: touch.force || 0,
                target: this.getElementInfo(event.target)
            };
            
            this.data.touches.push(touchData);
        });
        
        this.resetIdleTimer();
    }
    
    handleTouchMove(event) {
        if (!this.isTracking) return;
        
        Array.from(event.changedTouches).forEach(touch => {
            const coords = this.getAbsoluteCoordinates(touch.clientX, touch.clientY);
            const touchData = {
                identifier: touch.identifier,
                x: touch.clientX,
                y: touch.clientY,
                pageX: touch.pageX,
                pageY: touch.pageY,
                absoluteX: coords.x,
                absoluteY: coords.y,
                timestamp: Date.now(),
                type: 'touchmove',
                radiusX: touch.radiusX || 0,
                radiusY: touch.radiusY || 0,
                rotationAngle: touch.rotationAngle || 0,
                force: touch.force || 0,
                target: this.getElementInfo(event.target)
            };
            
            this.data.touches.push(touchData);
            this.drawTrail(coords.x, coords.y);
        });
        
        this.resetIdleTimer();
    }
    
    handleTouchEnd(event) {
        if (!this.isTracking) return;
        
        Array.from(event.changedTouches).forEach(touch => {
            const coords = this.getAbsoluteCoordinates(touch.clientX, touch.clientY);
            const touchData = {
                identifier: touch.identifier,
                x: touch.clientX,
                y: touch.clientY,
                pageX: touch.pageX,
                pageY: touch.pageY,
                absoluteX: coords.x,
                absoluteY: coords.y,
                timestamp: Date.now(),
                type: 'touchend',
                target: this.getElementInfo(event.target)
            };
            
            this.data.touches.push(touchData);
        });
        
        this.resetIdleTimer();
    }
    
    handleTouchCancel(event) {
        if (!this.isTracking) return;
        
        Array.from(event.changedTouches).forEach(touch => {
            const touchData = {
                identifier: touch.identifier,
                timestamp: Date.now(),
                type: 'touchcancel',
                target: this.getElementInfo(event.target)
            };
            
            this.data.touches.push(touchData);
        });
        
        this.resetIdleTimer();
    }
    
    // Pointer Events
    handlePointerMove(event) {
        if (!this.isTracking) return;
        
        const coords = this.getAbsoluteCoordinates(event.clientX, event.clientY);
        const pointerData = {
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            pageX: event.pageX,
            pageY: event.pageY,
            absoluteX: coords.x,
            absoluteY: coords.y,
            timestamp: Date.now(),
            type: 'pointermove',
            pointerType: event.pointerType,
            pressure: event.pressure,
            tangentialPressure: event.tangentialPressure,
            tiltX: event.tiltX,
            tiltY: event.tiltY,
            twist: event.twist,
            width: event.width,
            height: event.height,
            isPrimary: event.isPrimary,
            target: this.getElementInfo(event.target)
        };
        
        this.data.touches.push(pointerData);
        this.drawTrail(coords.x, coords.y);
        this.resetIdleTimer();
    }
    
    handlePointerDown(event) {
        if (!this.isTracking) return;
        
        const coords = this.getAbsoluteCoordinates(event.clientX, event.clientY);
        const pointerData = {
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            absoluteX: coords.x,
            absoluteY: coords.y,
            timestamp: Date.now(),
            type: 'pointerdown',
            pointerType: event.pointerType,
            pressure: event.pressure,
            isPrimary: event.isPrimary,
            target: this.getElementInfo(event.target)
        };
        
        this.data.touches.push(pointerData);
        this.resetIdleTimer();
    }
    
    handlePointerUp(event) {
        if (!this.isTracking) return;
        
        const coords = this.getAbsoluteCoordinates(event.clientX, event.clientY);
        const pointerData = {
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            absoluteX: coords.x,
            absoluteY: coords.y,
            timestamp: Date.now(),
            type: 'pointerup',
            pointerType: event.pointerType,
            isPrimary: event.isPrimary,
            target: this.getElementInfo(event.target)
        };
        
        this.data.touches.push(pointerData);
        this.resetIdleTimer();
    }
    
    handleDeviceMotion(event) {
        if (!this.isTracking) return;
        
        const motionData = {
            timestamp: Date.now(),
            acceleration: {
                x: event.acceleration?.x || 0,
                y: event.acceleration?.y || 0,
                z: event.acceleration?.z || 0
            },
            accelerationIncludingGravity: {
                x: event.accelerationIncludingGravity?.x || 0,
                y: event.accelerationIncludingGravity?.y || 0,
                z: event.accelerationIncludingGravity?.z || 0
            },
            rotationRate: {
                alpha: event.rotationRate?.alpha || 0,
                beta: event.rotationRate?.beta || 0,
                gamma: event.rotationRate?.gamma || 0
            },
            interval: event.interval || 0
        };
        
        this.data.session.deviceMotion = this.data.session.deviceMotion || [];
        this.data.session.deviceMotion.push(motionData);
    }
    
    handleOrientationChange() {
        if (!this.isTracking) return;
        
        const orientationData = {
            timestamp: Date.now(),
            orientation: screen.orientation?.angle || window.orientation || 0,
            type: screen.orientation?.type || 'unknown'
        };
        
        this.data.session.orientationChanges = this.data.session.orientationChanges || [];
        this.data.session.orientationChanges.push(orientationData);
        
        // Update canvas size
        setTimeout(() => this.handleResize(), 100);
    }
    
    handleResize() {
        if (this.canvas) {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }
        if (this.heatmapCanvas) {
            this.heatmapCanvas.width = window.innerWidth;
            this.heatmapCanvas.height = Math.max(window.innerHeight, document.body.scrollHeight);
        }
        
        this.data.session.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
        };
    }
    
    // === UTILITY METHODS ===
    
    getAbsoluteCoordinates(clientX, clientY) {
        return {
            x: clientX + window.scrollX,
            y: clientY + window.scrollY
        };
    }
    
    getElementInfo(element) {
        if (!element) return null;
        
        return {
            tagName: element.tagName?.toLowerCase(),
            id: element.id || null,
            className: element.className || null,
            text: element.textContent?.substring(0, 100) || null,
            xpath: this.getXPath(element),
            boundingRect: element.getBoundingClientRect(),
            attributes: this.getRelevantAttributes(element)
        };
    }
    
    getRelevantAttributes(element) {
        const attributes = {};
        const relevantAttrs = ['type', 'name', 'value', 'placeholder', 'href', 'src', 'alt', 'title', 'role'];
        
        relevantAttrs.forEach(attr => {
            if (element.hasAttribute(attr)) {
                attributes[attr] = element.getAttribute(attr);
            }
        });
        
        return attributes;
    }
    
    getXPath(element) {
        if (!element || element === document.body) return '/html/body';
        
        let path = '';
        for (; element && element.nodeType === 1; element = element.parentNode) {
            let index = 1;
            for (let sibling = element.previousSibling; sibling; sibling = sibling.previousSibling) {
                if (sibling.nodeType === 1 && sibling.tagName === element.tagName) index++;
            }
            
            const tagName = element.tagName.toLowerCase();
            path = `/${tagName}[${index}]${path}`;
            
            if (element === document.body) break;
        }
        
        return path;
    }
    
    calculateAcceleration(currentVelocity, timeDelta) {
        const previousVelocity = this.lastVelocity || 0;
        this.lastVelocity = currentVelocity;
        
        return timeDelta > 0 ? (currentVelocity - previousVelocity) / timeDelta : 0;
    }
    
    updateDwellTime(x, y, timestamp) {
        const gridSize = 50;
        const gridX = Math.floor(x / gridSize);
        const gridY = Math.floor(y / gridSize);
        const key = `${gridX}-${gridY}`;
        
        if (!this.dwellData.has(key)) {
            this.dwellData.set(key, { firstVisit: timestamp, totalTime: 0, visits: 0 });
        }
        
        const dwellInfo = this.dwellData.get(key);
        dwellInfo.visits++;
        dwellInfo.lastVisit = timestamp;
    }
    
    detectDragEvent(event, coords) {
        if (!this.dragStartData) return;
        
        const distance = Math.sqrt(
            Math.pow(coords.x - this.dragStartData.x, 2) + 
            Math.pow(coords.y - this.dragStartData.y, 2)
        );
        
        // Consider it a drag if moved more than 5 pixels
        if (distance > 5 && !this.isDragging) {
            this.isDragging = true;
        }
    }
    
    completeDragEvent(event, coords) {
        if (!this.dragStartData) return;
        
        const dragData = {
            startX: this.dragStartData.x,
            startY: this.dragStartData.y,
            endX: coords.x,
            endY: coords.y,
            startTime: this.dragStartData.timestamp,
            endTime: Date.now(),
            duration: Date.now() - this.dragStartData.timestamp,
            distance: Math.sqrt(
                Math.pow(coords.x - this.dragStartData.x, 2) + 
                Math.pow(coords.y - this.dragStartData.y, 2)
            ),
            direction: this.getDragDirection(this.dragStartData, coords),
            velocity: this.calculateDragVelocity(),
            button: this.dragStartData.button,
            startTarget: this.dragStartData.target,
            endTarget: this.getElementInfo(event.target)
        };
        
        this.data.drags.push(dragData);
    }
    
    getDragDirection(start, end) {
        const deltaX = end.x - start.x;
        const deltaY = end.y - start.y;
        const angle = Math.atan2(deltaY, deltaX) * 180 / Math.PI;
        
        if (angle >= -45 && angle < 45) return 'right';
        if (angle >= 45 && angle < 135) return 'down';
        if (angle >= 135 || angle < -135) return 'left';
        return 'up';
    }
    
    calculateDragVelocity() {
        if (!this.dragStartData) return 0;
        
        const distance = Math.sqrt(
            Math.pow(this.lastPosition.x - this.dragStartData.x, 2) + 
            Math.pow(this.lastPosition.y - this.dragStartData.y, 2)
        );
        const time = Date.now() - this.dragStartData.timestamp;
        
        return time > 0 ? distance / time : 0;
    }
    
    getWheelDirection(deltaY) {
        return deltaY > 0 ? 'down' : 'up';
    }
    
    checkDataLimit() {
        const totalEvents = this.data.movements.length + this.data.clicks.length + 
                           this.data.scrolls.length + this.data.keystrokes.length;
        
        if (totalEvents > this.options.dataLimit) {
            this.compressData();
        }
    }
    
    compressData() {
        // Keep only every nth movement to reduce data size
        const compressionRatio = 2;
        this.data.movements = this.data.movements.filter((_, index) => index % compressionRatio === 0);
        console.log('📊 Data compressed to manage memory usage');
    }
    
    // === VISUAL METHODS ===
    
    drawTrail(x, y) {
        if (!this.ctx || !this.options.enableVisualTrails) return;
        
        // Add point to trail
        this.trailPoints.push({ x, y, timestamp: Date.now() });
        
        // Remove old points
        const maxAge = 2000; // 2 seconds
        const now = Date.now();
        this.trailPoints = this.trailPoints.filter(point => now - point.timestamp < maxAge);
        
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw trail
        if (this.trailPoints.length > 1) {
            this.ctx.strokeStyle = 'rgba(0, 150, 255, 0.6)';
            this.ctx.lineWidth = 2;
            this.ctx.lineCap = 'round';
            this.ctx.lineJoin = 'round';
            
            this.ctx.beginPath();
            this.ctx.moveTo(this.trailPoints[0].x - window.scrollX, this.trailPoints[0].y - window.scrollY);
            
            for (let i = 1; i < this.trailPoints.length; i++) {
                const point = this.trailPoints[i];
                const age = now - point.timestamp;
                const alpha = Math.max(0.1, 1 - age / maxAge);
                
                this.ctx.globalAlpha = alpha;
                this.ctx.lineTo(point.x - window.scrollX, point.y - window.scrollY);
            }
            
            this.ctx.stroke();
            this.ctx.globalAlpha = 1;
        }
    }
    
    updateHeatmap(x, y) {
        if (!this.heatmapCtx || !this.options.enableHeatmap) return;
        
        const radius = 20;
        const gradient = this.heatmapCtx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, 'rgba(255, 0, 0, 0.1)');
        gradient.addColorStop(1, 'rgba(255, 0, 0, 0)');
        
        this.heatmapCtx.fillStyle = gradient;
        this.heatmapCtx.beginPath();
        this.heatmapCtx.arc(x, y, radius, 0, Math.PI * 2);
        this.heatmapCtx.fill();
    }
    
    drawClickPoint(x, y) {
        if (!this.ctx || !this.options.enableVisualTrails) return;
        
        // Draw click animation
        const drawClick = (progress) => {
            this.ctx.save();
            this.ctx.globalAlpha = 1 - progress;
            
            // Outer ring
            this.ctx.strokeStyle = '#ff3333';
            this.ctx.lineWidth = 3;
            this.ctx.beginPath();
            this.ctx.arc(x - window.scrollX, y - window.scrollY, 10 + progress * 20, 0, Math.PI * 2);
            this.ctx.stroke();
            
            // Inner dot
            this.ctx.fillStyle = '#ff3333';
            this.ctx.beginPath();
            this.ctx.arc(x - window.scrollX, y - window.scrollY, 3, 0, Math.PI * 2);
            this.ctx.fill();
            
            this.ctx.restore();
        };
        
        // Animate click
        let progress = 0;
        const animate = () => {
            progress += 0.05;
            if (progress < 1) {
                drawClick(progress);
                requestAnimationFrame(animate);
            }
        };
        animate();
    }
    
    // === PERFORMANCE MONITORING ===
    
    startPerformanceMonitoring() {
        if (!this.options.enablePerformanceMonitoring) return;
        
        // Performance Observer
        if ('PerformanceObserver' in window) {
            this.performanceObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.data.performance.push({
                        name: entry.name,
                        type: entry.entryType,
                        startTime: entry.startTime,
                        duration: entry.duration,
                        timestamp: Date.now()
                    });
                });
            });
            
            this.performanceObserver.observe({ entryTypes: ['measure', 'navigation', 'resource'] });
        }
        
        // Memory monitoring
        if ('memory' in performance) {
            this.memoryInterval = setInterval(() => {
                const memory = performance.memory;
                this.data.performance.push({
                    type: 'memory',
                    usedJSHeapSize: memory.usedJSHeapSize,
                    totalJSHeapSize: memory.totalJSHeapSize,
                    jsHeapSizeLimit: memory.jsHeapSizeLimit,
                    timestamp: Date.now()
                });
            }, 5000); // Every 5 seconds
        }
    }
    
    stopPerformanceMonitoring() {
        if (this.performanceObserver) {
            this.performanceObserver.disconnect();
        }
        if (this.memoryInterval) {
            clearInterval(this.memoryInterval);
        }
    }
    
    // === GESTURE ANALYSIS ===
    
    analyzeGesture(points, duration) {
        if (!points || points.length < 3) return null;
        
        const start = points[0];
        const end = points[points.length - 1];
        const distance = Math.sqrt(
            Math.pow(end.x - start.x, 2) + Math.pow(end.y - start.y, 2)
        );
        
        // Detect swipe
        if (distance > 100 && duration < 1000) {
            return {
                type: 'swipe',
                direction: this.getSwipeDirection(start, end),
                distance: distance,
                duration: duration,
                velocity: distance / duration
            };
        }
        
        // Detect circle/loop
        const center = this.getGestureCenter(points);
        const radialDistances = points.map(p => 
            Math.sqrt(Math.pow(p.x - center.x, 2) + Math.pow(p.y - center.y, 2))
        );
        const avgRadius = radialDistances.reduce((a, b) => a + b, 0) / radialDistances.length;
        const radiusVariance = radialDistances.reduce((sum, r) => sum + Math.pow(r - avgRadius, 2), 0) / radialDistances.length;
        
        if (radiusVariance < avgRadius * 0.1 && avgRadius > 30) {
            return {
                type: 'circle',
                radius: avgRadius,
                center: center,
                duration: duration
            };
        }
        
        return {
            type: 'complex',
            distance: distance,
            duration: duration,
            points: points.length
        };
    }
    
    getSwipeDirection(start, end) {
        const deltaX = end.x - start.x;
        const deltaY = end.y - start.y;
        const angle = Math.atan2(deltaY, deltaX) * 180 / Math.PI;
        
        if (angle >= -45 && angle < 45) return 'right';
        if (angle >= 45 && angle < 135) return 'down';
        if (angle >= 135 || angle < -135) return 'left';
        return 'up';
    }
    
    getGestureCenter(points) {
        const sumX = points.reduce((sum, p) => sum + p.x, 0);
        const sumY = points.reduce((sum, p) => sum + p.y, 0);
        
        return {
            x: sumX / points.length,
            y: sumY / points.length
        };
    }
    
    // === DATA RETRIEVAL METHODS ===

    getData() {
        return {
            ...this.data,
            session: {
                ...this.data.session,
                duration: Date.now() - this.data.session.startTime,
                endTime: this.data.session.endTime || Date.now()
            }
        };
    }

    getAnalytics() {
        const data = this.getData();
        
        // Basic metrics
        const analytics = {
            mouseSpeed: this.calculateMouseSpeed(data.movements),
            coverage: this.calculateCoverage(data.movements),
            clickAccuracy: this.calculateClickAccuracy(data.clicks),
            userEngagement: this.calculateEngagement(data),
            scrollBehavior: this.getScrollBehavior(data.scrolls),
            dragBehavior: this.getDragBehavior(data.drags),
            gestureAnalysis: this.getGestureAnalysis(data.gestures),
            focusPatterns: this.getFocusPatterns(data.focus),
            typingSpeed: this.calculateTypingSpeed(data.keystrokes),
            deviceMetrics: this.getDeviceMetrics(data),
            performanceMetrics: this.getPerformanceMetrics(data.performance),
            dwellAnalysis: this.getDwellAnalysis(),
            interactionDensity: this.calculateInteractionDensity(data),
            errorRate: this.calculateErrorRate(data),
            timeDistribution: this.getTimeDistribution(data)
        };
        
        return analytics;
    }
    
    calculateMouseSpeed(movements) {
        if (movements.length < 2) return 0;
        
        let totalDistance = 0;
        let totalTime = 0;
        
        for (let i = 1; i < movements.length; i++) {
            const prev = movements[i - 1];
            const curr = movements[i];
            const distance = Math.sqrt(
                Math.pow(curr.x - prev.x, 2) + Math.pow(curr.y - prev.y, 2)
            );
            totalDistance += distance;
            totalTime += curr.timestamp - prev.timestamp;
        }
        
        return totalTime > 0 ? (totalDistance / totalTime) * 1000 : 0;
    }
    
    calculateCoverage(movements) {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const gridSize = 20;
        
        const visitedCells = new Set();
        movements.forEach(m => {
            const cellX = Math.floor(m.x / gridSize);
            const cellY = Math.floor(m.y / gridSize);
            visitedCells.add(`${cellX}-${cellY}`);
        });
        
        const totalCells = Math.ceil(screenWidth / gridSize) * Math.ceil(screenHeight / gridSize);
        return (visitedCells.size / totalCells) * 100;
    }
    
    calculateClickAccuracy(clicks) {
        if (clicks.length === 0) return 100;
        
        // Simplified accuracy based on click targets
        const accurateClicks = clicks.filter(click => 
            click.target && ['button', 'a', 'input'].includes(click.target.tagName)
        ).length;
        
        return (accurateClicks / clicks.length) * 100;
    }
    
    calculateEngagement(data) {
        const duration = data.session.duration / 1000; // Convert to seconds
        const movements = data.movements.length;
        const clicks = data.clicks.length;
        const scrolls = data.scrolls.length;
        const keystrokes = data.keystrokes.length;
        
        // Weighted engagement score
        const engagementScore = Math.min(100, 
            (movements / 10) * 0.3 +
            (clicks * 2) * 0.4 +
            (scrolls * 1.5) * 0.2 +
            (keystrokes * 0.5) * 0.1 +
            Math.min(duration / 60, 10) * 5
        );
        
        return {
            score: engagementScore,
            level: engagementScore > 75 ? 'high' : engagementScore > 40 ? 'medium' : 'low',
            activeTime: duration,
            interactionRate: (movements + clicks + scrolls + keystrokes) / Math.max(duration, 1)
        };
    }
    
    getScrollBehavior(scrolls) {
        if (scrolls.length === 0) return null;
        
        let totalScrollDistance = 0;
        let scrollDirections = { up: 0, down: 0, left: 0, right: 0 };
        
        for (let i = 1; i < scrolls.length; i++) {
            const prev = scrolls[i - 1];
            const curr = scrolls[i];
            
            const deltaY = curr.scrollY - prev.scrollY;
            const deltaX = curr.scrollX - prev.scrollX;
            
            totalScrollDistance += Math.abs(deltaY) + Math.abs(deltaX);
            
            if (deltaY > 0) scrollDirections.down++;
            else if (deltaY < 0) scrollDirections.up++;
            
            if (deltaX > 0) scrollDirections.right++;
            else if (deltaX < 0) scrollDirections.left++;
        }
        
        const dominant = Object.keys(scrollDirections).reduce((a, b) => 
            scrollDirections[a] > scrollDirections[b] ? a : b
        );
        
        return {
            totalDistance: totalScrollDistance,
            directions: scrollDirections,
            dominantDirection: dominant,
            averageSpeed: totalScrollDistance / scrolls.length,
            scrollSessions: this.getScrollSessions(scrolls)
        };
    }
    
    getScrollSessions(scrolls) {
        const sessions = [];
        let currentSession = null;
        const sessionGap = 2000; // 2 seconds
        
        scrolls.forEach(scroll => {
            if (!currentSession || scroll.timestamp - currentSession.endTime > sessionGap) {
                currentSession = {
                    startTime: scroll.timestamp,
                    endTime: scroll.timestamp,
                    scrolls: 1
                };
                sessions.push(currentSession);
            } else {
                currentSession.endTime = scroll.timestamp;
                currentSession.scrolls++;
            }
        });
        
        return sessions.map(session => ({
            ...session,
            duration: session.endTime - session.startTime
        }));
    }
    
    getDragBehavior(drags) {
        if (drags.length === 0) return null;
        
        const totalDistance = drags.reduce((sum, drag) => sum + drag.distance, 0);
        const avgDistance = totalDistance / drags.length;
        const avgDuration = drags.reduce((sum, drag) => sum + drag.duration, 0) / drags.length;
        
        const directions = drags.reduce((acc, drag) => {
            acc[drag.direction] = (acc[drag.direction] || 0) + 1;
            return acc;
        }, {});
        
        return {
            totalDrags: drags.length,
            averageDistance: avgDistance,
            averageDuration: avgDuration,
            directions: directions,
            totalDistance: totalDistance
        };
    }
    
    getGestureAnalysis(gestures) {
        if (gestures.length === 0) return null;
        
        const gestureTypes = gestures.reduce((acc, gesture) => {
            acc[gesture.type] = (acc[gesture.type] || 0) + 1;
            return acc;
        }, {});
        
        return {
            totalGestures: gestures.length,
            types: gestureTypes,
            averageDuration: gestures.reduce((sum, g) => sum + g.duration, 0) / gestures.length
        };
    }
    
    getFocusPatterns(focusEvents) {
        if (focusEvents.length === 0) return null;
        
        const focusedElements = {};
        let currentFocus = null;
        
        focusEvents.forEach(event => {
            if (event.type === 'focusin') {
                currentFocus = {
                    element: event.target?.tagName || 'unknown',
                    startTime: event.timestamp
                };
            } else if (event.type === 'focusout' && currentFocus) {
                const duration = event.timestamp - currentFocus.startTime;
                const key = currentFocus.element;
                
                if (!focusedElements[key]) {
                    focusedElements[key] = { count: 0, totalTime: 0 };
                }
                
                focusedElements[key].count++;
                focusedElements[key].totalTime += duration;
                currentFocus = null;
            }
        });
        
        return {
            elements: focusedElements,
            totalFocusChanges: focusEvents.length
        };
    }
    
    calculateTypingSpeed(keystrokes) {
        if (keystrokes.length < 2) return 0;
        
        const typingEvents = keystrokes.filter(k => 
            k.key.length === 1 || k.key === 'Backspace' || k.key === 'Delete'
        );
        
        if (typingEvents.length < 2) return 0;
        
        const timeSpan = typingEvents[typingEvents.length - 1].timestamp - typingEvents[0].timestamp;
        const minutes = timeSpan / 60000;
        
        return minutes > 0 ? Math.round((typingEvents.length / minutes) / 5) : 0; // WPM
    }
    
    getDeviceMetrics(data) {
        return {
            device: data.session.device,
            viewport: data.session.viewport,
            userAgent: data.session.userAgent,
            totalEvents: data.movements.length + data.clicks.length + data.scrolls.length + data.keystrokes.length,
            sessionDuration: data.session.duration
        };
    }
    
    getPerformanceMetrics(performanceData) {
        if (!performanceData || performanceData.length === 0) return null;
        
        const memoryMetrics = performanceData.filter(p => p.type === 'memory');
        const resourceMetrics = performanceData.filter(p => p.type === 'resource');
        
        return {
            memoryUsage: memoryMetrics.length > 0 ? {
                current: memoryMetrics[memoryMetrics.length - 1],
                peak: memoryMetrics.reduce((max, m) => 
                    m.usedJSHeapSize > max.usedJSHeapSize ? m : max, memoryMetrics[0])
            } : null,
            resourceCount: resourceMetrics.length,
            averageResourceLoadTime: resourceMetrics.length > 0 ? 
                resourceMetrics.reduce((sum, r) => sum + r.duration, 0) / resourceMetrics.length : 0
        };
    }
    
    getDwellAnalysis() {
        const dwellAreas = Array.from(this.dwellData.entries()).map(([key, data]) => {
            const [x, y] = key.split('-').map(Number);
            return {
                gridX: x,
                gridY: y,
                visits: data.visits,
                totalTime: data.totalTime,
                averageTime: data.totalTime / data.visits
            };
        });
        
        dwellAreas.sort((a, b) => b.totalTime - a.totalTime);
        
        return {
            totalAreas: dwellAreas.length,
            topAreas: dwellAreas.slice(0, 10),
            averageDwellTime: dwellAreas.reduce((sum, area) => sum + area.averageTime, 0) / dwellAreas.length
        };
    }
    
    calculateInteractionDensity(data) {
        const totalInteractions = data.movements.length + data.clicks.length + 
                                data.scrolls.length + data.keystrokes.length;
        const timeSpan = data.session.duration / 1000; // seconds
        
        return {
            interactionsPerSecond: totalInteractions / Math.max(timeSpan, 1),
            peakActivity: this.getPeakActivityPeriod(data),
            quietPeriods: this.getQuietPeriods(data)
        };
    }
    
    getPeakActivityPeriod(data) {
        // Implement peak activity detection
        return { start: 0, end: 0, intensity: 0 };
    }
    
    getQuietPeriods(data) {
        // Implement quiet period detection
        return [];
    }
    
    calculateErrorRate(data) {
        const backspaces = data.keystrokes.filter(k => k.key === 'Backspace').length;
        const totalTyping = data.keystrokes.filter(k => k.key.length === 1).length;
        
        return {
            backspaceRate: totalTyping > 0 ? (backspaces / totalTyping) * 100 : 0,
            estimatedErrors: backspaces,
            totalTyping: totalTyping
        };
    }
    
    getTimeDistribution(data) {
        const duration = data.session.duration;
        
        return {
            totalTime: duration,
            activeTime: duration - (data.session.idlePeriods?.reduce((sum, p) => sum + p.duration, 0) || 0),
            idleTime: data.session.idlePeriods?.reduce((sum, p) => sum + p.duration, 0) || 0,
            activityRatio: duration > 0 ? ((duration - (data.session.idlePeriods?.reduce((sum, p) => sum + p.duration, 0) || 0)) / duration) * 100 : 0
        };
    }
    
    // === LIFECYCLE METHODS ===
    
    start() {
        this.startTracking();
        console.log('▶️ Mouse tracking started');
    }
    
    stop() {
        this.stopTracking();
        this.stopPerformanceMonitoring();
        console.log('⏹️ Mouse tracking stopped');
    }
    
    clear() {
        // Reset all data
        this.data = {
            movements: [],
            clicks: [],
            scrolls: [],
            keystrokes: [],
            touches: [],
            drags: [],
            hovers: [],
            focus: [],
            forms: [],
            media: [],
            gestures: [],
            performance: [],
            session: {
                startTime: Date.now(),
                url: window.location.href,
                userAgent: navigator.userAgent,
                device: this.detectDevice(),
                viewport: {
                    width: window.innerWidth,
                    height: window.innerHeight
                }
            }
        };
        
        // Clear visual elements
        if (this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
        if (this.heatmapCtx) {
            this.heatmapCtx.clearRect(0, 0, this.heatmapCanvas.width, this.heatmapCanvas.height);
        }
        
        // Reset state
        this.trailPoints = [];
        this.dwellData.clear();
        this.gesturePoints = [];
        
        console.log('🧹 All tracking data cleared');
    }
    
    destroy() {
        this.stop();
        
        // Remove visual elements
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
        
        // Clear timers
        if (this.idleTimer) {
            clearTimeout(this.idleTimer);
        }
        
        console.log('💥 Mouse tracker destroyed');
    }    exportJSON() {
        const exportData = {
            timestamp: Date.now(),
            generated: new Date().toISOString(),
            data: this.getData(),
            analytics: this.getAnalytics()
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `mouse-tracking-data-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        console.log('✅ JSON data exported');
        return exportData;
    }
    
    exportHeatmap() {
        const data = this.getData();
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = window.innerWidth;
        canvas.height = Math.max(window.innerHeight, document.body.scrollHeight);
        
        // Background
        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Title
        ctx.fillStyle = '#333';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Mouse Tracking Heatmap', canvas.width / 2, 40);
        
        ctx.font = '14px Arial';
        ctx.fillText(`Generated: ${new Date().toLocaleString()}`, canvas.width / 2, 70);
        ctx.fillText(`Movements: ${data.movements.length} | Clicks: ${data.clicks.length}`, canvas.width / 2, 95);
        
        // Draw movement trails (blue)
        data.movements.forEach((movement, index) => {
            const intensity = Math.min(1, index / data.movements.length + 0.2);
            const radius = 15;
            
            const gradient = ctx.createRadialGradient(movement.x, movement.y, 0, movement.x, movement.y, radius);
            gradient.addColorStop(0, `rgba(0, 100, 255, ${intensity * 0.3})`);
            gradient.addColorStop(1, 'rgba(0, 150, 255, 0)');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(movement.x, movement.y, radius, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // Draw click points (red)
        data.clicks.forEach(click => {
            // Glow effect
            const gradient = ctx.createRadialGradient(click.x, click.y, 0, click.x, click.y, 12);
            gradient.addColorStop(0, 'rgba(255, 50, 50, 0.7)');
            gradient.addColorStop(1, 'rgba(255, 100, 100, 0)');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(click.x, click.y, 12, 0, Math.PI * 2);
            ctx.fill();
            
            // Center dot
            ctx.fillStyle = '#ff3333';
            ctx.beginPath();
            ctx.arc(click.x, click.y, 4, 0, Math.PI * 2);
            ctx.fill();
            
            // White border
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(click.x, click.y, 4, 0, Math.PI * 2);
            ctx.stroke();
        });
        
        // Legend
        const legendX = canvas.width - 200;
        const legendY = 120;
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillRect(legendX, legendY, 180, 100);
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1;
        ctx.strokeRect(legendX, legendY, 180, 100);
        
        ctx.fillStyle = '#333';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'left';
        ctx.fillText('Legend', legendX + 10, legendY + 20);
        
        // Movement legend
        ctx.fillStyle = '#0066ff';
        ctx.beginPath();
        ctx.arc(legendX + 20, legendY + 40, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#333';
        ctx.font = '11px Arial';
        ctx.fillText(`Mouse Movements (${data.movements.length})`, legendX + 35, legendY + 45);
        
        // Click legend
        ctx.fillStyle = '#ff3333';
        ctx.beginPath();
        ctx.arc(legendX + 20, legendY + 65, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(legendX + 20, legendY + 65, 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#333';
        ctx.fillText(`Click Points (${data.clicks.length})`, legendX + 35, legendY + 70);
        
        // Stats
        ctx.font = '9px Arial';
        ctx.fillStyle = '#666';
        ctx.fillText(`Session: ${Math.round(data.session.duration / 1000)}s`, legendX + 10, legendY + 90);
        
        // Export
        const timestamp = Date.now();
        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `heatmap-${timestamp}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            console.log('✅ Heatmap exported');
        }, 'image/png');
    }
    
    exportDashboard() {
        const data = this.getData();
        const analytics = this.getAnalytics();
        const timestamp = Date.now();
        
        const dashboardHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mouse Tracking Dashboard</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; }
        .header { background: #667eea; color: white; padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 20px; }
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
        .stat-card { background: white; padding: 20px; border-radius: 10px; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .stat-number { font-size: 2.5rem; font-weight: bold; color: #667eea; margin-bottom: 5px; }
        .stat-label { color: #666; font-weight: 500; }
        .chart-container { background: white; padding: 20px; border-radius: 10px; margin: 20px 0; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .data-section { background: white; padding: 20px; border-radius: 10px; margin: 20px 0; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background: #667eea; color: white; }
        .raw-data { background: #f8f9fa; padding: 15px; border-radius: 5px; overflow-x: auto; font-family: monospace; font-size: 12px; max-height: 300px; overflow-y: auto; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🖱️ Mouse Tracking Analytics Dashboard</h1>
            <p>Generated: ${new Date(timestamp).toLocaleString()}</p>
            <p>Session Duration: ${Math.round(data.session.duration / 1000)} seconds</p>
        </div>
        
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number">${data.movements.length}</div>
                <div class="stat-label">Mouse Movements</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${data.clicks.length}</div>
                <div class="stat-label">Total Clicks</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${data.scrolls.length}</div>
                <div class="stat-label">Scroll Events</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${data.keystrokes.length}</div>
                <div class="stat-label">Keystrokes</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${Math.round(analytics.mouseSpeed)}</div>
                <div class="stat-label">Avg Speed (px/s)</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${Math.round(analytics.coverage)}%</div>
                <div class="stat-label">Screen Coverage</div>
            </div>
        </div>
        
        <div class="chart-container">
            <h3>📊 Interaction Overview</h3>
            <canvas id="interactionChart" width="400" height="200"></canvas>
        </div>
        
        <div class="data-section">
            <h3>📈 Analytics Summary</h3>
            <table>
                <tr><th>Metric</th><th>Value</th><th>Description</th></tr>
                <tr><td>Mouse Speed</td><td>${Math.round(analytics.mouseSpeed)} px/s</td><td>Average movement velocity</td></tr>
                <tr><td>Screen Coverage</td><td>${Math.round(analytics.coverage)}%</td><td>Percentage of screen explored</td></tr>
                <tr><td>Click Accuracy</td><td>${Math.round(analytics.clickAccuracy)}%</td><td>Estimated click precision</td></tr>
                <tr><td>Engagement Score</td><td>${Math.round(analytics.userEngagement.engagementScore)}</td><td>Overall user engagement</td></tr>
                <tr><td>Device Type</td><td>${data.session.device}</td><td>Type of device used</td></tr>
            </table>
        </div>
        
        <div class="data-section">
            <h3>🗂️ Raw Data</h3>
            <div class="raw-data">${JSON.stringify({data, analytics}, null, 2)}</div>
        </div>
    </div>
    
    <script>
        // Create interaction chart
        const ctx = document.getElementById('interactionChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Movements', 'Clicks', 'Scrolls', 'Keystrokes'],
                datasets: [{
                    label: 'User Interactions',
                    data: [${data.movements.length}, ${data.clicks.length}, ${data.scrolls.length}, ${data.keystrokes.length}],
                    backgroundColor: ['#667eea', '#ff6b6b', '#4ecdc4', '#45b7d1'],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: { y: { beginAtZero: true } }
            }
        });
    </script>
</body>
</html>`;
        
        const blob = new Blob([dashboardHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `dashboard-${timestamp}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        console.log('✅ Dashboard exported');
    }
    
    exportAll() {
        console.log('📦 Starting complete export...');
        
        // Export JSON data
        this.exportJSON();
        
        // Export heatmap
        this.exportHeatmap();
        
        // Export dashboard
        this.exportDashboard();
        
        // Show success message
        setTimeout(() => {
            this.showExportComplete();
        }, 1000);
    }
    
    showExportComplete() {
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed; top: 20px; right: 20px; background: #28a745; color: white; 
            padding: 20px; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); 
            z-index: 10000; font-family: Arial, sans-serif; max-width: 300px;
            transition: all 0.3s ease;
        `;
        
        message.innerHTML = `
            <h4 style="margin: 0 0 10px 0;">📦 Export Complete!</h4>
            <p style="margin: 5px 0;">✅ JSON Data File</p>
            <p style="margin: 5px 0;">🔥 Heatmap Image</p>
            <p style="margin: 5px 0;">📊 Dashboard HTML</p>
        `;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.transform = 'translateX(400px)';
            message.style.opacity = '0';
            setTimeout(() => {
                if (document.body.contains(message)) {
                    document.body.removeChild(message);
                }
            }, 300);
        }, 4000);
    }
}

// Export to global scope
window.MouseTracker = MouseTracker;
