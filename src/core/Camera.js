/**
 * Camera class that manages viewport and world transformation
 * Provides smooth camera movement, zoom, and world-to-screen coordinate conversion
 */

import { MathUtils } from '../utils/MathUtils.js';

export class Camera {
    constructor(app, worldContainer) {
        this.app = app;
        this.world = worldContainer;
        
        // Camera position
        this.x = 0;
        this.y = 0;
        this.targetX = 0;
        this.targetY = 0;
        
        // Camera zoom
        this.zoom = 1;
        this.targetZoom = 1;
        this.minZoom = 0.1;
        this.maxZoom = 5.0;
        
        // Camera bounds
        this.bounds = {
            left: -Infinity,
            right: Infinity,
            top: -Infinity,
            bottom: Infinity
        };
        
        // Camera movement
        this.smoothing = 0.1; // Camera smoothing factor (0 = no smoothing, 1 = instant)
        this.zoomSmoothing = 0.15;
        
        // Viewport dimensions
        this.viewportWidth = app.renderer.width;
        this.viewportHeight = app.renderer.height;
        
        // Shake effect
        this.shakeIntensity = 0;
        this.shakeDuration = 0;
        this.shakeTime = 0;
        
        this.updateTransform();
    }

    /**
     * Update camera position and zoom
     * @param {number} deltaTime - Time elapsed since last frame
     */
    update(deltaTime) {
        // Update shake effect
        this.updateShake(deltaTime);
        
        // Smooth camera movement
        const moveSpeed = this.smoothing;
        this.x = MathUtils.lerp(this.x, this.targetX, moveSpeed);
        this.y = MathUtils.lerp(this.y, this.targetY, moveSpeed);
        
        // Smooth zoom
        this.zoom = MathUtils.lerp(this.zoom, this.targetZoom, this.zoomSmoothing);
        
        // Apply camera bounds
        this.applyBounds();
        
        // Update world transform
        this.updateTransform();
    }

    /**
     * Update shake effect
     * @param {number} deltaTime - Time elapsed since last frame
     */
    updateShake(deltaTime) {
        if (this.shakeDuration > 0) {
            this.shakeTime += deltaTime;
            
            if (this.shakeTime >= this.shakeDuration) {
                // Shake finished
                this.shakeDuration = 0;
                this.shakeTime = 0;
                this.shakeIntensity = 0;
            }
        }
    }

    /**
     * Apply camera bounds constraints
     */
    applyBounds() {
        if (this.bounds.left !== -Infinity && this.bounds.right !== Infinity) {
            const halfViewWidth = (this.viewportWidth / 2) / this.zoom;
            this.x = MathUtils.clamp(this.x, 
                this.bounds.left + halfViewWidth, 
                this.bounds.right - halfViewWidth);
        }
        
        if (this.bounds.top !== -Infinity && this.bounds.bottom !== Infinity) {
            const halfViewHeight = (this.viewportHeight / 2) / this.zoom;
            this.y = MathUtils.clamp(this.y, 
                this.bounds.top + halfViewHeight, 
                this.bounds.bottom - halfViewHeight);
        }
    }

    /**
     * Update world container transform
     */
    updateTransform() {
        if (!this.world) return;
        
        // Calculate shake offset
        let shakeX = 0;
        let shakeY = 0;
        if (this.shakeDuration > 0) {
            const shakeProgress = this.shakeTime / this.shakeDuration;
            const currentShake = this.shakeIntensity * (1 - shakeProgress);
            shakeX = (Math.random() - 0.5) * currentShake * 2;
            shakeY = (Math.random() - 0.5) * currentShake * 2;
        }
        
        // Apply transform to world container
        this.world.scale.set(this.zoom);
        this.world.x = -this.x * this.zoom + this.viewportWidth / 2 + shakeX;
        this.world.y = -this.y * this.zoom + this.viewportHeight / 2 + shakeY;
    }

    /**
     * Set camera position
     * @param {number} x - X coordinate
     * @param {number} y - Y coordinate
     * @param {boolean} immediate - Whether to move immediately without smoothing
     */
    setPosition(x, y, immediate = false) {
        this.targetX = x;
        this.targetY = y;
        
        if (immediate) {
            this.x = x;
            this.y = y;
            this.updateTransform();
        }
    }

    /**
     * Move camera by offset
     * @param {number} deltaX - X offset
     * @param {number} deltaY - Y offset
     */
    move(deltaX, deltaY) {
        this.setPosition(this.targetX + deltaX, this.targetY + deltaY);
    }

    /**
     * Set camera zoom
     * @param {number} zoom - Zoom level
     * @param {boolean} immediate - Whether to zoom immediately without smoothing
     */
    setZoom(zoom, immediate = false) {
        this.targetZoom = MathUtils.clamp(zoom, this.minZoom, this.maxZoom);
        
        if (immediate) {
            this.zoom = this.targetZoom;
            this.updateTransform();
        }
    }

    /**
     * Zoom in by factor
     * @param {number} factor - Zoom factor (default: 1.2)
     */
    zoomIn(factor = 1.2) {
        this.setZoom(this.targetZoom * factor);
    }

    /**
     * Zoom out by factor
     * @param {number} factor - Zoom factor (default: 1.2)
     */
    zoomOut(factor = 1.2) {
        this.setZoom(this.targetZoom / factor);
    }

    /**
     * Set camera bounds
     * @param {number} left - Left bound
     * @param {number} top - Top bound
     * @param {number} right - Right bound
     * @param {number} bottom - Bottom bound
     */
    setBounds(left, top, right, bottom) {
        this.bounds.left = left;
        this.bounds.top = top;
        this.bounds.right = right;
        this.bounds.bottom = bottom;
    }

    /**
     * Remove camera bounds
     */
    removeBounds() {
        this.bounds.left = -Infinity;
        this.bounds.top = -Infinity;
        this.bounds.right = Infinity;
        this.bounds.bottom = Infinity;
    }

    /**
     * Follow a target object
     * @param {Object} target - Target object with x and y properties
     */
    follow(target) {
        if (target && typeof target.x === 'number' && typeof target.y === 'number') {
            this.setPosition(target.x, target.y);
        }
    }

    /**
     * Start camera shake effect
     * @param {number} intensity - Shake intensity in pixels
     * @param {number} duration - Shake duration in seconds
     */
    shake(intensity, duration) {
        this.shakeIntensity = intensity;
        this.shakeDuration = duration;
        this.shakeTime = 0;
    }

    /**
     * Convert screen coordinates to world coordinates
     * @param {number} screenX - Screen X coordinate
     * @param {number} screenY - Screen Y coordinate
     * @returns {Object} World coordinates {x, y}
     */
    screenToWorld(screenX, screenY) {
        const worldX = (screenX - this.viewportWidth / 2) / this.zoom + this.x;
        const worldY = (screenY - this.viewportHeight / 2) / this.zoom + this.y;
        return { x: worldX, y: worldY };
    }

    /**
     * Convert world coordinates to screen coordinates
     * @param {number} worldX - World X coordinate
     * @param {number} worldY - World Y coordinate
     * @returns {Object} Screen coordinates {x, y}
     */
    worldToScreen(worldX, worldY) {
        const screenX = (worldX - this.x) * this.zoom + this.viewportWidth / 2;
        const screenY = (worldY - this.y) * this.zoom + this.viewportHeight / 2;
        return { x: screenX, y: screenY };
    }

    /**
     * Check if a world point is visible on screen
     * @param {number} worldX - World X coordinate
     * @param {number} worldY - World Y coordinate
     * @param {number} margin - Additional margin in pixels
     * @returns {boolean} True if visible
     */
    isPointVisible(worldX, worldY, margin = 0) {
        const screen = this.worldToScreen(worldX, worldY);
        return screen.x >= -margin && 
               screen.x <= this.viewportWidth + margin &&
               screen.y >= -margin && 
               screen.y <= this.viewportHeight + margin;
    }

    /**
     * Handle viewport resize
     */
    handleResize() {
        if (this.app && this.app.renderer) {
            this.viewportWidth = this.app.renderer.width;
            this.viewportHeight = this.app.renderer.height;
            this.updateTransform();
        }
    }

    /**
     * Get camera position
     * @returns {Object} Camera position {x, y}
     */
    getPosition() {
        return { x: this.x, y: this.y };
    }

    /**
     * Get camera target position
     * @returns {Object} Target position {x, y}
     */
    getTargetPosition() {
        return { x: this.targetX, y: this.targetY };
    }

    /**
     * Get camera zoom
     * @returns {number} Current zoom level
     */
    getZoom() {
        return this.zoom;
    }

    /**
     * Get camera target zoom
     * @returns {number} Target zoom level
     */
    getTargetZoom() {
        return this.targetZoom;
    }

    /**
     * Get viewport dimensions
     * @returns {Object} Viewport dimensions {width, height}
     */
    getViewportDimensions() {
        return {
            width: this.viewportWidth,
            height: this.viewportHeight
        };
    }
}
