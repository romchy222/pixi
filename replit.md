# Overview

This is a comprehensive PixiJS-based game foundation for building 2D sandbox games similar to Terraria. The project provides a modular architecture with core systems for rendering, input handling, camera management, and an entity-component system. It's designed as a starting point for developers who want to create tile-based or sandbox-style games with smooth rendering, responsive controls, and extensible gameplay mechanics.

# User Preferences

Preferred communication style: Simple, everyday language.
Language: Russian (русский язык) - все общение и документация должны быть на русском языке.

# System Architecture

## Frontend Architecture
The application follows a modular component-based architecture built on top of PixiJS for 2D rendering. The main entry point (`main.js`) initializes the core Application class, which orchestrates all game systems. The frontend uses HTML5 Canvas through PixiJS for hardware-accelerated graphics rendering with automatic WebGL/Canvas2D fallback.

## Core Systems Design
The architecture separates concerns into distinct systems:

**Application Layer**: The central `Application` class manages initialization and coordinates all subsystems. It handles the main game state and provides the primary interface between different components.

**Rendering System**: The `Renderer` class wraps PixiJS functionality, managing canvas creation, resolution handling, and rendering optimization. It automatically detects device capabilities and adjusts rendering settings accordingly.

**Game Loop**: A dedicated `GameLoop` class provides frame-rate independent updates using a fixed timestep approach. This ensures consistent gameplay across different hardware while maintaining smooth visuals.

**Camera System**: The `Camera` class handles viewport management with smooth interpolation for position and zoom changes. It includes shake effects, boundary constraints, and coordinate transformation utilities.

**Input Management**: The `InputManager` provides unified input handling across keyboard, mouse, and touch devices. It tracks input state and provides event-driven input processing with configurable sensitivity settings.

**Component System**: An entity-component-system (ECS) architecture allows for modular game object composition. The `ComponentSystem` manages entities, components, and systems with efficient querying capabilities.

## Mathematical Utilities
A dedicated `MathUtils` class provides common mathematical operations including interpolation, clamping, mapping, and trigonometric functions optimized for game development use cases.

## Debug and Development Features
The system includes built-in debug information display showing FPS, object counts, and camera position. The modular design allows for easy extension and debugging during development.

# External Dependencies

## Core Graphics Library
- **PixiJS 7.3.2**: Primary 2D rendering engine loaded via CDN. Provides WebGL-accelerated graphics with automatic Canvas2D fallback for compatibility.

## Browser APIs
- **HTML5 Canvas**: Core rendering surface for the game graphics
- **Performance API**: Used for high-precision timing in the game loop
- **Pointer Events**: Cross-platform input handling for mouse and touch devices
- **Keyboard Events**: Standard DOM keyboard input handling
- **requestAnimationFrame**: Browser-native animation loop integration

The project is designed to run entirely in the browser without requiring additional build tools or external servers, making it easy to develop and deploy.