/**
 * Renderer class that manages PixiJS rendering operations
 * Handles canvas creation, WebGL/Canvas2D fallback, and rendering optimization
 */

export class Renderer {
    constructor() {
        this.app = null;
        this.canvas = null;
        this.stage = null;
        
        // Configuration
        this.config = {
            width: 1024,
            height: 768,
            backgroundColor: 0x87CEEB, // Sky blue background
            antialias: true,
            transparent: false,
            resolution: window.devicePixelRatio || 1,
            autoDensity: true,
            powerPreference: 'high-performance'
        };
    }

    /**
     * Initialize the PixiJS application and renderer
     */
    async initialize() {
        try {
            console.log('Initializing PixiJS renderer...');
            
            // Get canvas element
            this.canvas = document.getElementById('game-canvas');
            if (!this.canvas) {
                throw new Error('Canvas element not found');
            }

            // Set initial canvas size
            this.updateCanvasSize();

            // Create PixiJS application
            this.app = new PIXI.Application({
                view: this.canvas,
                width: this.config.width,
                height: this.config.height,
                backgroundColor: this.config.backgroundColor,
                antialias: this.config.antialias,
                transparent: this.config.transparent,
                resolution: this.config.resolution,
                autoDensity: this.config.autoDensity,
                powerPreference: this.config.powerPreference
            });

            // Get the stage
            this.stage = this.app.stage;

            // Enable interactive mode
            this.stage.interactive = true;

            // Setup renderer optimizations
            this.setupOptimizations();

            console.log('PixiJS renderer initialized');
            console.log('Renderer type:', this.app.renderer.type === PIXI.RENDERER_TYPE.WEBGL ? 'WebGL' : 'Canvas');

        } catch (error) {
            console.error('Failed to initialize renderer:', error);
            throw error;
        }
    }

    /**
     * Setup renderer optimizations
     */
    setupOptimizations() {
        // Set target frame rate
        this.app.ticker.maxFPS = 60;
        
        // Enable batch rendering for better performance
        this.app.renderer.plugins.batch.maxTextures = 16;
        
        // Configure renderer settings
        this.app.renderer.view.style.display = 'block';
        
        // Enable context lost handling
        this.app.renderer.gl && this.app.renderer.gl.canvas.addEventListener('webglcontextlost', this.handleContextLost.bind(this));
        this.app.renderer.gl && this.app.renderer.gl.canvas.addEventListener('webglcontextrestored', this.handleContextRestored.bind(this));
    }

    /**
     * Handle WebGL context lost
     * @param {Event} event - Context lost event
     */
    handleContextLost(event) {
        console.warn('WebGL context lost');
        event.preventDefault();
    }

    /**
     * Handle WebGL context restored
     */
    handleContextRestored() {
        console.log('WebGL context restored');
        // Reinitialize textures and resources if needed
    }

    /**
     * Update canvas size based on container
     */
    updateCanvasSize() {
        const container = this.canvas.parentElement;
        const rect = container.getBoundingClientRect();
        
        this.config.width = Math.floor(rect.width);
        this.config.height = Math.floor(rect.height);
        
        // Ensure minimum size
        this.config.width = Math.max(this.config.width, 800);
        this.config.height = Math.max(this.config.height, 600);
    }

    /**
     * Handle window resize
     */
    handleResize() {
        this.updateCanvasSize();
        
        if (this.app) {
            this.app.renderer.resize(this.config.width, this.config.height);
        }
    }

    /**
     * Get the PixiJS application instance
     * @returns {PIXI.Application} The PixiJS application
     */
    getApp() {
        return this.app;
    }

    /**
     * Get the main stage
     * @returns {PIXI.Container} The main stage container
     */
    getStage() {
        return this.stage;
    }

    /**
     * Get the canvas element
     * @returns {HTMLCanvasElement} The canvas element
     */
    getCanvas() {
        return this.canvas;
    }

    /**
     * Get renderer dimensions
     * @returns {Object} Width and height of the renderer
     */
    getDimensions() {
        return {
            width: this.config.width,
            height: this.config.height
        };
    }

    /**
     * Set background color
     * @param {number} color - Hex color value
     */
    setBackgroundColor(color) {
        if (this.app && this.app.renderer) {
            this.app.renderer.backgroundColor = color;
            this.config.backgroundColor = color;
        }
    }

    /**
     * Create a graphics object for drawing shapes
     * @returns {PIXI.Graphics} A new graphics object
     */
    createGraphics() {
        return new PIXI.Graphics();
    }

    /**
     * Create a sprite from texture
     * @param {PIXI.Texture} texture - The texture to use
     * @returns {PIXI.Sprite} A new sprite object
     */
    createSprite(texture) {
        return new PIXI.Sprite(texture);
    }

    /**
     * Create a container for grouping objects
     * @returns {PIXI.Container} A new container object
     */
    createContainer() {
        return new PIXI.Container();
    }

    /**
     * Create a text object
     * @param {string} text - The text to display
     * @param {Object} style - Text style configuration
     * @returns {PIXI.Text} A new text object
     */
    createText(text, style = {}) {
        const defaultStyle = {
            fontFamily: 'Arial',
            fontSize: 16,
            fill: 0xFFFFFF,
            align: 'left'
        };
        
        const finalStyle = { ...defaultStyle, ...style };
        return new PIXI.Text(text, finalStyle);
    }

    /**
     * Get renderer statistics
     * @returns {Object} Renderer performance statistics
     */
    getStats() {
        if (!this.app || !this.app.renderer) {
            return null;
        }

        return {
            type: this.app.renderer.type === PIXI.RENDERER_TYPE.WEBGL ? 'WebGL' : 'Canvas',
            fps: this.app.ticker.FPS,
            drawCalls: this.app.renderer.textureGC ? this.app.renderer.textureGC.count : 0,
            textureMemory: this.app.renderer.textureGC ? this.app.renderer.textureGC.checkCount : 0
        };
    }

    /**
     * Destroy the renderer and clean up resources
     */
    destroy() {
        if (this.app) {
            this.app.destroy(true, {
                children: true,
                texture: true,
                baseTexture: true
            });
            this.app = null;
        }
        
        this.stage = null;
        this.canvas = null;
    }
}
