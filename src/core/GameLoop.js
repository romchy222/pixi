/**
 * GameLoop class that manages the main game update and render cycles
 * Provides precise timing control and performance monitoring
 */

export class GameLoop {
    constructor() {
        this.isRunning = false;
        this.isPaused = false;
        this.lastTime = 0;
        this.accumulator = 0;
        this.targetFPS = 60;
        this.fixedTimeStep = 1 / this.targetFPS;
        this.maxFrameTime = 1 / 30; // Cap at 30 FPS minimum
        
        // Callbacks
        this.onUpdate = null;
        this.onRender = null;
        this.onFPSUpdate = null;
        
        // Performance tracking
        this.frameCount = 0;
        this.fpsTime = 0;
        this.currentFPS = 0;
        
        // Animation frame ID
        this.animationFrameId = null;
        
        // Bind the loop method to maintain context
        this.loop = this.loop.bind(this);
    }

    /**
     * Start the game loop
     */
    start() {
        if (this.isRunning) {
            console.warn('Game loop is already running');
            return;
        }
        
        console.log('Starting game loop...');
        this.isRunning = true;
        this.isPaused = false;
        this.lastTime = performance.now() / 1000;
        this.accumulator = 0;
        this.frameCount = 0;
        this.fpsTime = 0;
        
        // Start the main loop
        this.animationFrameId = requestAnimationFrame(this.loop);
    }

    /**
     * Stop the game loop
     */
    stop() {
        if (!this.isRunning) {
            return;
        }
        
        console.log('Stopping game loop...');
        this.isRunning = false;
        this.isPaused = false;
        
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    /**
     * Pause the game loop
     */
    pause() {
        if (!this.isRunning || this.isPaused) {
            return;
        }
        
        console.log('Pausing game loop...');
        this.isPaused = true;
    }

    /**
     * Resume the game loop
     */
    resume() {
        if (!this.isRunning || !this.isPaused) {
            return;
        }
        
        console.log('Resuming game loop...');
        this.isPaused = false;
        this.lastTime = performance.now() / 1000;
        this.accumulator = 0;
    }

    /**
     * Main game loop method
     * @param {number} timestamp - High-resolution timestamp
     */
    loop(timestamp) {
        if (!this.isRunning) {
            return;
        }

        // Schedule next frame
        this.animationFrameId = requestAnimationFrame(this.loop);

        if (this.isPaused) {
            return;
        }

        const currentTime = timestamp / 1000; // Convert to seconds
        let deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;

        // Cap the delta time to prevent spiral of death
        if (deltaTime > this.maxFrameTime) {
            deltaTime = this.maxFrameTime;
        }

        // Update FPS tracking
        this.updateFPSTracking(deltaTime);

        // Fixed timestep update loop
        this.accumulator += deltaTime;
        
        while (this.accumulator >= this.fixedTimeStep) {
            // Call update callback with fixed timestep
            if (this.onUpdate && typeof this.onUpdate === 'function') {
                this.onUpdate(this.fixedTimeStep);
            }
            
            this.accumulator -= this.fixedTimeStep;
        }

        // Call render callback
        if (this.onRender && typeof this.onRender === 'function') {
            this.onRender();
        }
    }

    /**
     * Update FPS tracking
     * @param {number} deltaTime - Time elapsed since last frame
     */
    updateFPSTracking(deltaTime) {
        this.frameCount++;
        this.fpsTime += deltaTime;
        
        // Update FPS every second
        if (this.fpsTime >= 1.0) {
            this.currentFPS = this.frameCount / this.fpsTime;
            this.frameCount = 0;
            this.fpsTime = 0;
            
            // Call FPS update callback
            if (this.onFPSUpdate && typeof this.onFPSUpdate === 'function') {
                this.onFPSUpdate(this.currentFPS);
            }
        }
    }

    /**
     * Set the target FPS
     * @param {number} fps - Target frames per second
     */
    setTargetFPS(fps) {
        this.targetFPS = Math.max(1, Math.min(fps, 120));
        this.fixedTimeStep = 1 / this.targetFPS;
    }

    /**
     * Get the current FPS
     * @returns {number} Current frames per second
     */
    getCurrentFPS() {
        return this.currentFPS;
    }

    /**
     * Get the target FPS
     * @returns {number} Target frames per second
     */
    getTargetFPS() {
        return this.targetFPS;
    }

    /**
     * Check if the game loop is running
     * @returns {boolean} True if running
     */
    isGameLoopRunning() {
        return this.isRunning;
    }

    /**
     * Check if the game loop is paused
     * @returns {boolean} True if paused
     */
    isGameLoopPaused() {
        return this.isPaused;
    }

    /**
     * Get loop statistics
     * @returns {Object} Performance statistics
     */
    getStats() {
        return {
            isRunning: this.isRunning,
            isPaused: this.isPaused,
            currentFPS: this.currentFPS,
            targetFPS: this.targetFPS,
            fixedTimeStep: this.fixedTimeStep,
            accumulator: this.accumulator
        };
    }
}
