/**
 * Main Application class that manages the entire game
 * Handles initialization, core systems, and the main game loop
 */

import { Renderer } from './Renderer.js';
import { GameLoop } from './GameLoop.js';
import { Camera } from './Camera.js';
import { InputManager } from '../input/InputManager.js';
import { ComponentSystem } from '../components/ComponentSystem.js';

export class Application {
    constructor() {
        this.renderer = null;
        this.gameLoop = null;
        this.camera = null;
        this.inputManager = null;
        this.componentSystem = null;
        this.stage = null;
        this.world = null;
        
        // Game state
        this.isInitialized = false;
        this.isPaused = false;
        
        // Performance tracking
        this.lastFrameTime = 0;
        this.frameCount = 0;
        this.fps = 0;
        
        // Debug information
        this.debugInfo = {
            fps: document.getElementById('fps'),
            objects: document.getElementById('objects'),
            cameraPos: document.getElementById('camera-pos')
        };
    }

    /**
     * Initialize the application and all core systems
     */
    async initialize() {
        try {
            console.log('Initializing application...');
            
            // Initialize renderer
            this.renderer = new Renderer();
            await this.renderer.initialize();
            
            // Get the main stage from the renderer
            this.stage = this.renderer.getStage();
            
            // Create world container for game objects
            this.world = new PIXI.Container();
            this.stage.addChild(this.world);
            
            // Initialize camera system
            this.camera = new Camera(this.renderer.getApp(), this.world);
            
            // Initialize input manager
            this.inputManager = new InputManager(this.renderer.getCanvas());
            
            // Initialize component system
            this.componentSystem = new ComponentSystem();
            
            // Initialize game loop
            this.gameLoop = new GameLoop();
            this.gameLoop.onUpdate = (deltaTime) => this.update(deltaTime);
            this.gameLoop.onRender = () => this.render();
            
            // Setup debug display
            this.setupDebugDisplay();
            
            // Start the game loop
            this.gameLoop.start();
            
            this.isInitialized = true;
            console.log('Application initialized successfully');
            
        } catch (error) {
            console.error('Failed to initialize application:', error);
            throw error;
        }
    }

    /**
     * Main update loop called every frame
     * @param {number} deltaTime - Time elapsed since last frame in seconds
     */
    update(deltaTime) {
        if (!this.isInitialized || this.isPaused) return;
        
        // Update input manager
        this.inputManager.update(deltaTime);
        
        // Update camera
        this.camera.update(deltaTime);
        
        // Update component system
        this.componentSystem.update(deltaTime);
        
        // Update performance tracking
        this.updatePerformanceTracking();
        
        // Update debug display
        this.updateDebugDisplay();
    }

    /**
     * Main render loop called every frame
     */
    render() {
        if (!this.isInitialized || this.isPaused) return;
        
        // Render is handled automatically by PixiJS
        // This method can be used for custom rendering logic
    }

    /**
     * Handle window resize
     */
    handleResize() {
        if (this.renderer) {
            this.renderer.handleResize();
        }
        if (this.camera) {
            this.camera.handleResize();
        }
    }

    /**
     * Pause the application
     */
    pause() {
        this.isPaused = true;
        if (this.gameLoop) {
            this.gameLoop.pause();
        }
    }

    /**
     * Resume the application
     */
    resume() {
        this.isPaused = false;
        if (this.gameLoop) {
            this.gameLoop.resume();
        }
    }

    /**
     * Setup debug display
     */
    setupDebugDisplay() {
        // Add sample objects for testing
        this.addSampleObjects();
    }

    /**
     * Add sample objects to test the rendering system
     */
    addSampleObjects() {
        // Create a simple colored rectangle as a test object
        const graphics = new PIXI.Graphics();
        graphics.beginFill(0x66CCFF);
        graphics.drawRect(0, 0, 64, 64);
        graphics.endFill();
        graphics.x = 100;
        graphics.y = 100;
        this.world.addChild(graphics);

        // Create another test object
        const graphics2 = new PIXI.Graphics();
        graphics2.beginFill(0xFF6666);
        graphics2.drawRect(0, 0, 32, 32);
        graphics2.endFill();
        graphics2.x = 200;
        graphics2.y = 150;
        this.world.addChild(graphics2);
    }

    /**
     * Update performance tracking
     */
    updatePerformanceTracking() {
        const now = performance.now();
        if (this.lastFrameTime) {
            const deltaTime = now - this.lastFrameTime;
            this.frameCount++;
            
            // Update FPS every second
            if (this.frameCount >= 60) {
                this.fps = Math.round(1000 / (deltaTime || 1));
                this.frameCount = 0;
            }
        }
        this.lastFrameTime = now;
    }

    /**
     * Update debug display
     */
    updateDebugDisplay() {
        if (this.debugInfo.fps) {
            this.debugInfo.fps.textContent = this.fps;
        }
        if (this.debugInfo.objects) {
            this.debugInfo.objects.textContent = this.world ? this.world.children.length : 0;
        }
        if (this.debugInfo.cameraPos && this.camera) {
            const pos = this.camera.getPosition();
            this.debugInfo.cameraPos.textContent = `${Math.round(pos.x)}, ${Math.round(pos.y)}`;
        }
    }

    /**
     * Get the renderer instance
     * @returns {Renderer} The renderer instance
     */
    getRenderer() {
        return this.renderer;
    }

    /**
     * Get the camera instance
     * @returns {Camera} The camera instance
     */
    getCamera() {
        return this.camera;
    }

    /**
     * Get the input manager instance
     * @returns {InputManager} The input manager instance
     */
    getInputManager() {
        return this.inputManager;
    }

    /**
     * Get the component system instance
     * @returns {ComponentSystem} The component system instance
     */
    getComponentSystem() {
        return this.componentSystem;
    }

    /**
     * Get the world container
     * @returns {PIXI.Container} The world container
     */
    getWorld() {
        return this.world;
    }

    /**
     * Destroy the application and clean up resources
     */
    destroy() {
        if (this.gameLoop) {
            this.gameLoop.stop();
        }
        if (this.renderer) {
            this.renderer.destroy();
        }
        if (this.inputManager) {
            this.inputManager.destroy();
        }
        
        this.isInitialized = false;
    }
}
