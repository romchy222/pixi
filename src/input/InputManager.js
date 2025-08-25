/**
 * InputManager class that handles all user input (keyboard, mouse, touch)
 * Provides a unified interface for input handling across different devices
 */

export class InputManager {
    constructor(canvas) {
        this.canvas = canvas;
        
        // Input state
        this.keys = new Map();
        this.mouse = {
            x: 0,
            y: 0,
            deltaX: 0,
            deltaY: 0,
            buttons: new Map(),
            wheel: 0,
            isOverCanvas: false
        };
        
        // Touch state
        this.touches = new Map();
        this.touchStartTime = 0;
        
        // Input events
        this.events = [];
        this.eventHandlers = new Map();
        
        // Configuration
        this.mouseSensitivity = 1.0;
        this.touchSensitivity = 1.0;
        this.keyRepeatDelay = 500; // ms
        this.keyRepeatRate = 50; // ms
        
        // Key repeat tracking
        this.keyRepeatTimers = new Map();
        
        this.setupEventListeners();
    }

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Keyboard events
        document.addEventListener('keydown', this.handleKeyDown.bind(this));
        document.addEventListener('keyup', this.handleKeyUp.bind(this));
        
        // Mouse events
        this.canvas.addEventListener('mousedown', this.handleMouseDown.bind(this));
        this.canvas.addEventListener('mouseup', this.handleMouseUp.bind(this));
        this.canvas.addEventListener('mousemove', this.handleMouseMove.bind(this));
        this.canvas.addEventListener('wheel', this.handleMouseWheel.bind(this));
        this.canvas.addEventListener('mouseenter', this.handleMouseEnter.bind(this));
        this.canvas.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
        this.canvas.addEventListener('contextmenu', this.handleContextMenu.bind(this));
        
        // Touch events
        this.canvas.addEventListener('touchstart', this.handleTouchStart.bind(this));
        this.canvas.addEventListener('touchend', this.handleTouchEnd.bind(this));
        this.canvas.addEventListener('touchmove', this.handleTouchMove.bind(this));
        this.canvas.addEventListener('touchcancel', this.handleTouchCancel.bind(this));
        
        // Focus events
        window.addEventListener('blur', this.handleWindowBlur.bind(this));
        window.addEventListener('focus', this.handleWindowFocus.bind(this));
    }

    /**
     * Update input manager (called every frame)
     * @param {number} deltaTime - Time elapsed since last frame
     */
    update(deltaTime) {
        // Reset per-frame values
        this.mouse.deltaX = 0;
        this.mouse.deltaY = 0;
        this.mouse.wheel = 0;
        
        // Process events
        this.processEvents();
        
        // Clear events for next frame
        this.events.length = 0;
    }

    /**
     * Process input events
     */
    processEvents() {
        for (const event of this.events) {
            this.dispatchEvent(event);
        }
    }

    /**
     * Dispatch event to registered handlers
     * @param {Object} event - Input event
     */
    dispatchEvent(event) {
        const handlers = this.eventHandlers.get(event.type);
        if (handlers) {
            for (const handler of handlers) {
                handler(event);
            }
        }
    }

    /**
     * Add event handler
     * @param {string} eventType - Type of event
     * @param {Function} handler - Event handler function
     */
    addEventListener(eventType, handler) {
        if (!this.eventHandlers.has(eventType)) {
            this.eventHandlers.set(eventType, []);
        }
        this.eventHandlers.get(eventType).push(handler);
    }

    /**
     * Remove event handler
     * @param {string} eventType - Type of event
     * @param {Function} handler - Event handler function
     */
    removeEventListener(eventType, handler) {
        const handlers = this.eventHandlers.get(eventType);
        if (handlers) {
            const index = handlers.indexOf(handler);
            if (index > -1) {
                handlers.splice(index, 1);
            }
        }
    }

    // Keyboard event handlers
    handleKeyDown(event) {
        const key = event.code;
        
        if (!this.keys.has(key)) {
            this.keys.set(key, { pressed: true, justPressed: true, timePressed: Date.now() });
            
            this.events.push({
                type: 'keydown',
                key: key,
                code: event.code,
                keyCode: event.keyCode,
                repeat: event.repeat,
                ctrlKey: event.ctrlKey,
                shiftKey: event.shiftKey,
                altKey: event.altKey,
                metaKey: event.metaKey
            });
            
            // Setup key repeat
            this.setupKeyRepeat(key);
        }
    }

    handleKeyUp(event) {
        const key = event.code;
        
        if (this.keys.has(key)) {
            this.keys.set(key, { pressed: false, justReleased: true });
            
            this.events.push({
                type: 'keyup',
                key: key,
                code: event.code,
                keyCode: event.keyCode,
                ctrlKey: event.ctrlKey,
                shiftKey: event.shiftKey,
                altKey: event.altKey,
                metaKey: event.metaKey
            });
            
            // Clear key repeat
            this.clearKeyRepeat(key);
        }
    }

    // Mouse event handlers
    handleMouseDown(event) {
        const button = event.button;
        this.mouse.buttons.set(button, { pressed: true, justPressed: true });
        
        this.events.push({
            type: 'mousedown',
            button: button,
            x: event.offsetX,
            y: event.offsetY,
            ctrlKey: event.ctrlKey,
            shiftKey: event.shiftKey,
            altKey: event.altKey,
            metaKey: event.metaKey
        });
        
        event.preventDefault();
    }

    handleMouseUp(event) {
        const button = event.button;
        if (this.mouse.buttons.has(button)) {
            this.mouse.buttons.set(button, { pressed: false, justReleased: true });
        }
        
        this.events.push({
            type: 'mouseup',
            button: button,
            x: event.offsetX,
            y: event.offsetY,
            ctrlKey: event.ctrlKey,
            shiftKey: event.shiftKey,
            altKey: event.altKey,
            metaKey: event.metaKey
        });
        
        event.preventDefault();
    }

    handleMouseMove(event) {
        const newX = event.offsetX;
        const newY = event.offsetY;
        
        this.mouse.deltaX = newX - this.mouse.x;
        this.mouse.deltaY = newY - this.mouse.y;
        this.mouse.x = newX;
        this.mouse.y = newY;
        
        this.events.push({
            type: 'mousemove',
            x: newX,
            y: newY,
            deltaX: this.mouse.deltaX,
            deltaY: this.mouse.deltaY,
            ctrlKey: event.ctrlKey,
            shiftKey: event.shiftKey,
            altKey: event.altKey,
            metaKey: event.metaKey
        });
    }

    handleMouseWheel(event) {
        this.mouse.wheel = event.deltaY;
        
        this.events.push({
            type: 'wheel',
            deltaY: event.deltaY,
            deltaX: event.deltaX,
            x: event.offsetX,
            y: event.offsetY,
            ctrlKey: event.ctrlKey,
            shiftKey: event.shiftKey,
            altKey: event.altKey,
            metaKey: event.metaKey
        });
        
        event.preventDefault();
    }

    handleMouseEnter(event) {
        this.mouse.isOverCanvas = true;
        this.events.push({ type: 'mouseenter' });
    }

    handleMouseLeave(event) {
        this.mouse.isOverCanvas = false;
        this.events.push({ type: 'mouseleave' });
    }

    handleContextMenu(event) {
        event.preventDefault();
    }

    // Touch event handlers
    handleTouchStart(event) {
        this.touchStartTime = Date.now();
        
        for (const touch of event.changedTouches) {
            this.touches.set(touch.identifier, {
                x: touch.clientX,
                y: touch.clientY,
                startX: touch.clientX,
                startY: touch.clientY,
                startTime: this.touchStartTime
            });
        }
        
        this.events.push({
            type: 'touchstart',
            touches: Array.from(event.touches),
            changedTouches: Array.from(event.changedTouches)
        });
        
        event.preventDefault();
    }

    handleTouchEnd(event) {
        for (const touch of event.changedTouches) {
            this.touches.delete(touch.identifier);
        }
        
        this.events.push({
            type: 'touchend',
            touches: Array.from(event.touches),
            changedTouches: Array.from(event.changedTouches)
        });
        
        event.preventDefault();
    }

    handleTouchMove(event) {
        for (const touch of event.changedTouches) {
            if (this.touches.has(touch.identifier)) {
                const stored = this.touches.get(touch.identifier);
                stored.x = touch.clientX;
                stored.y = touch.clientY;
            }
        }
        
        this.events.push({
            type: 'touchmove',
            touches: Array.from(event.touches),
            changedTouches: Array.from(event.changedTouches)
        });
        
        event.preventDefault();
    }

    handleTouchCancel(event) {
        for (const touch of event.changedTouches) {
            this.touches.delete(touch.identifier);
        }
        
        this.events.push({
            type: 'touchcancel',
            touches: Array.from(event.touches),
            changedTouches: Array.from(event.changedTouches)
        });
    }

    // Window focus handlers
    handleWindowBlur() {
        // Clear all input states when window loses focus
        this.keys.clear();
        this.mouse.buttons.clear();
        this.touches.clear();
        this.clearAllKeyRepeats();
    }

    handleWindowFocus() {
        // Reset input states when window regains focus
        this.keys.clear();
        this.mouse.buttons.clear();
        this.touches.clear();
    }

    // Key repeat functionality
    setupKeyRepeat(key) {
        this.clearKeyRepeat(key);
        
        const repeatTimer = setTimeout(() => {
            const interval = setInterval(() => {
                if (this.keys.has(key) && this.keys.get(key).pressed) {
                    this.events.push({
                        type: 'keyrepeat',
                        key: key,
                        code: key
                    });
                } else {
                    clearInterval(interval);
                }
            }, this.keyRepeatRate);
            
            this.keyRepeatTimers.set(key, interval);
        }, this.keyRepeatDelay);
        
        this.keyRepeatTimers.set(key, repeatTimer);
    }

    clearKeyRepeat(key) {
        const timer = this.keyRepeatTimers.get(key);
        if (timer) {
            clearTimeout(timer);
            clearInterval(timer);
            this.keyRepeatTimers.delete(key);
        }
    }

    clearAllKeyRepeats() {
        for (const [key, timer] of this.keyRepeatTimers) {
            clearTimeout(timer);
            clearInterval(timer);
        }
        this.keyRepeatTimers.clear();
    }

    // Public API methods
    
    /**
     * Check if a key is currently pressed
     * @param {string} key - Key code (e.g., 'KeyW', 'Space')
     * @returns {boolean} True if key is pressed
     */
    isKeyPressed(key) {
        const keyState = this.keys.get(key);
        return keyState ? keyState.pressed : false;
    }

    /**
     * Check if a key was just pressed this frame
     * @param {string} key - Key code
     * @returns {boolean} True if key was just pressed
     */
    isKeyJustPressed(key) {
        const keyState = this.keys.get(key);
        return keyState ? keyState.justPressed : false;
    }

    /**
     * Check if a key was just released this frame
     * @param {string} key - Key code
     * @returns {boolean} True if key was just released
     */
    isKeyJustReleased(key) {
        const keyState = this.keys.get(key);
        return keyState ? keyState.justReleased : false;
    }

    /**
     * Check if a mouse button is currently pressed
     * @param {number} button - Mouse button (0=left, 1=middle, 2=right)
     * @returns {boolean} True if button is pressed
     */
    isMouseButtonPressed(button) {
        const buttonState = this.mouse.buttons.get(button);
        return buttonState ? buttonState.pressed : false;
    }

    /**
     * Check if a mouse button was just pressed this frame
     * @param {number} button - Mouse button
     * @returns {boolean} True if button was just pressed
     */
    isMouseButtonJustPressed(button) {
        const buttonState = this.mouse.buttons.get(button);
        return buttonState ? buttonState.justPressed : false;
    }

    /**
     * Check if a mouse button was just released this frame
     * @param {number} button - Mouse button
     * @returns {boolean} True if button was just released
     */
    isMouseButtonJustReleased(button) {
        const buttonState = this.mouse.buttons.get(button);
        return buttonState ? buttonState.justReleased : false;
    }

    /**
     * Get mouse position
     * @returns {Object} Mouse position {x, y}
     */
    getMousePosition() {
        return { x: this.mouse.x, y: this.mouse.y };
    }

    /**
     * Get mouse delta (movement since last frame)
     * @returns {Object} Mouse delta {x, y}
     */
    getMouseDelta() {
        return { x: this.mouse.deltaX, y: this.mouse.deltaY };
    }

    /**
     * Get mouse wheel delta
     * @returns {number} Wheel delta
     */
    getMouseWheel() {
        return this.mouse.wheel;
    }

    /**
     * Check if mouse is over canvas
     * @returns {boolean} True if mouse is over canvas
     */
    isMouseOverCanvas() {
        return this.mouse.isOverCanvas;
    }

    /**
     * Get all active touches
     * @returns {Map} Map of active touches
     */
    getTouches() {
        return new Map(this.touches);
    }

    /**
     * Destroy input manager and clean up event listeners
     */
    destroy() {
        // Remove event listeners
        document.removeEventListener('keydown', this.handleKeyDown.bind(this));
        document.removeEventListener('keyup', this.handleKeyUp.bind(this));
        
        this.canvas.removeEventListener('mousedown', this.handleMouseDown.bind(this));
        this.canvas.removeEventListener('mouseup', this.handleMouseUp.bind(this));
        this.canvas.removeEventListener('mousemove', this.handleMouseMove.bind(this));
        this.canvas.removeEventListener('wheel', this.handleMouseWheel.bind(this));
        this.canvas.removeEventListener('mouseenter', this.handleMouseEnter.bind(this));
        this.canvas.removeEventListener('mouseleave', this.handleMouseLeave.bind(this));
        this.canvas.removeEventListener('contextmenu', this.handleContextMenu.bind(this));
        
        this.canvas.removeEventListener('touchstart', this.handleTouchStart.bind(this));
        this.canvas.removeEventListener('touchend', this.handleTouchEnd.bind(this));
        this.canvas.removeEventListener('touchmove', this.handleTouchMove.bind(this));
        this.canvas.removeEventListener('touchcancel', this.handleTouchCancel.bind(this));
        
        window.removeEventListener('blur', this.handleWindowBlur.bind(this));
        window.removeEventListener('focus', this.handleWindowFocus.bind(this));
        
        // Clear all states
        this.keys.clear();
        this.mouse.buttons.clear();
        this.touches.clear();
        this.clearAllKeyRepeats();
        this.eventHandlers.clear();
        this.events.length = 0;
    }
}
