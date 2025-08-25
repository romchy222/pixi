/**
 * Main entry point for the Terraria-like game
 * Initializes the PixiJS application and starts the game loop
 */

import { Application } from './src/core/Application.js';

// Global application instance
let app;

/**
 * Initialize the game application
 */
async function initGame() {
    try {
        // Show loading indicator
        showLoading();
        
        // Create and initialize the main application
        app = new Application();
        await app.initialize();
        
        // Hide loading indicator
        hideLoading();
        
        console.log('Game initialized successfully');
    } catch (error) {
        console.error('Failed to initialize game:', error);
        showError('Failed to initialize game: ' + error.message);
    }
}

/**
 * Show loading indicator
 */
function showLoading() {
    const gameContainer = document.getElementById('game-container');
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.id = 'loading';
    loadingDiv.innerHTML = `
        <h2>Loading Game...</h2>
        <p>Initializing PixiJS renderer...</p>
    `;
    gameContainer.appendChild(loadingDiv);
}

/**
 * Hide loading indicator
 */
function hideLoading() {
    const loading = document.getElementById('loading');
    if (loading) {
        loading.classList.add('hidden');
        setTimeout(() => loading.remove(), 500);
    }
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    hideLoading();
    const gameContainer = document.getElementById('game-container');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <h3>Error</h3>
        <p>${message}</p>
        <button onclick="location.reload()">Reload</button>
    `;
    gameContainer.appendChild(errorDiv);
}

/**
 * Handle window resize events
 */
function handleResize() {
    if (app && app.renderer) {
        app.handleResize();
    }
}

/**
 * Handle visibility change (tab focus/blur)
 */
function handleVisibilityChange() {
    if (app && app.gameLoop) {
        if (document.hidden) {
            app.gameLoop.pause();
        } else {
            app.gameLoop.resume();
        }
    }
}

// Event listeners
window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', handleResize);
document.addEventListener('visibilitychange', handleVisibilityChange);

// Handle errors globally
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    showError('An unexpected error occurred: ' + event.error.message);
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    showError('An unexpected error occurred: ' + event.reason);
});

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', initGame);

// Expose app globally for debugging
window.gameApp = () => app;
