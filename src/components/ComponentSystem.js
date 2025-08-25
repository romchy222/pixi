/**
 * ComponentSystem class that provides a foundation for entity-component architecture
 * Allows for modular and extensible game object management
 */

export class ComponentSystem {
    constructor() {
        // Entity management
        this.entities = new Map();
        this.nextEntityId = 1;
        
        // Component types registry
        this.componentTypes = new Map();
        this.nextComponentTypeId = 1;
        
        // Systems registry
        this.systems = new Map();
        this.systemsUpdateOrder = [];
        
        // Component storage (indexed by entity ID)
        this.components = new Map();
        
        // Queries for efficient system access
        this.queries = new Map();
        
        // Event system
        this.eventHandlers = new Map();
    }

    /**
     * Create a new entity
     * @param {string} name - Optional entity name for debugging
     * @returns {number} Entity ID
     */
    createEntity(name = null) {
        const entityId = this.nextEntityId++;
        this.entities.set(entityId, {
            id: entityId,
            name: name || `Entity_${entityId}`,
            active: true,
            components: new Set()
        });
        this.components.set(entityId, new Map());
        
        this.emitEvent('entity_created', { entityId, name });
        return entityId;
    }

    /**
     * Destroy an entity and all its components
     * @param {number} entityId - Entity ID to destroy
     */
    destroyEntity(entityId) {
        if (!this.entities.has(entityId)) {
            console.warn(`Entity ${entityId} does not exist`);
            return;
        }

        // Remove all components
        const entityComponents = this.components.get(entityId);
        if (entityComponents) {
            for (const [componentType, component] of entityComponents) {
                this.removeComponent(entityId, componentType);
            }
        }

        // Remove entity
        this.entities.delete(entityId);
        this.components.delete(entityId);
        
        // Update queries
        this.updateQueries();
        
        this.emitEvent('entity_destroyed', { entityId });
    }

    /**
     * Register a component type
     * @param {string} typeName - Component type name
     * @param {Function} componentClass - Component class constructor
     */
    registerComponentType(typeName, componentClass) {
        if (this.componentTypes.has(typeName)) {
            console.warn(`Component type ${typeName} already registered`);
            return;
        }

        const typeId = this.nextComponentTypeId++;
        this.componentTypes.set(typeName, {
            id: typeId,
            name: typeName,
            class: componentClass
        });

        console.log(`Registered component type: ${typeName}`);
    }

    /**
     * Add a component to an entity
     * @param {number} entityId - Entity ID
     * @param {string} componentType - Component type name
     * @param {Object} componentData - Component initialization data
     * @returns {Object} Created component instance
     */
    addComponent(entityId, componentType, componentData = {}) {
        if (!this.entities.has(entityId)) {
            throw new Error(`Entity ${entityId} does not exist`);
        }

        const typeInfo = this.componentTypes.get(componentType);
        if (!typeInfo) {
            throw new Error(`Component type ${componentType} not registered`);
        }

        // Create component instance
        const component = new typeInfo.class(componentData);
        component.entityId = entityId;
        component.type = componentType;

        // Add to entity
        const entity = this.entities.get(entityId);
        const entityComponents = this.components.get(entityId);
        
        entity.components.add(componentType);
        entityComponents.set(componentType, component);

        // Update queries
        this.updateQueries();

        this.emitEvent('component_added', { entityId, componentType, component });
        return component;
    }

    /**
     * Remove a component from an entity
     * @param {number} entityId - Entity ID
     * @param {string} componentType - Component type name
     */
    removeComponent(entityId, componentType) {
        if (!this.entities.has(entityId)) {
            console.warn(`Entity ${entityId} does not exist`);
            return;
        }

        const entity = this.entities.get(entityId);
        const entityComponents = this.components.get(entityId);

        if (entityComponents.has(componentType)) {
            const component = entityComponents.get(componentType);
            
            // Call component destroy method if it exists
            if (component.destroy && typeof component.destroy === 'function') {
                component.destroy();
            }

            entity.components.delete(componentType);
            entityComponents.delete(componentType);

            // Update queries
            this.updateQueries();

            this.emitEvent('component_removed', { entityId, componentType, component });
        }
    }

    /**
     * Get a component from an entity
     * @param {number} entityId - Entity ID
     * @param {string} componentType - Component type name
     * @returns {Object|null} Component instance or null
     */
    getComponent(entityId, componentType) {
        const entityComponents = this.components.get(entityId);
        return entityComponents ? entityComponents.get(componentType) || null : null;
    }

    /**
     * Check if an entity has a component
     * @param {number} entityId - Entity ID
     * @param {string} componentType - Component type name
     * @returns {boolean} True if entity has component
     */
    hasComponent(entityId, componentType) {
        const entity = this.entities.get(entityId);
        return entity ? entity.components.has(componentType) : false;
    }

    /**
     * Get all components of an entity
     * @param {number} entityId - Entity ID
     * @returns {Map} Map of component type to component instance
     */
    getComponents(entityId) {
        return this.components.get(entityId) || new Map();
    }

    /**
     * Register a system
     * @param {string} systemName - System name
     * @param {Object} system - System instance
     * @param {number} priority - Update priority (lower = earlier)
     */
    registerSystem(systemName, system, priority = 100) {
        if (this.systems.has(systemName)) {
            console.warn(`System ${systemName} already registered`);
            return;
        }

        system.name = systemName;
        system.priority = priority;
        system.componentSystem = this;

        this.systems.set(systemName, system);
        
        // Insert system in priority order
        let insertIndex = this.systemsUpdateOrder.length;
        for (let i = 0; i < this.systemsUpdateOrder.length; i++) {
            if (this.systemsUpdateOrder[i].priority > priority) {
                insertIndex = i;
                break;
            }
        }
        this.systemsUpdateOrder.splice(insertIndex, 0, system);

        // Initialize system if it has an init method
        if (system.init && typeof system.init === 'function') {
            system.init();
        }

        console.log(`Registered system: ${systemName} with priority ${priority}`);
    }

    /**
     * Unregister a system
     * @param {string} systemName - System name
     */
    unregisterSystem(systemName) {
        const system = this.systems.get(systemName);
        if (!system) {
            console.warn(`System ${systemName} not found`);
            return;
        }

        // Call system destroy method if it exists
        if (system.destroy && typeof system.destroy === 'function') {
            system.destroy();
        }

        this.systems.delete(systemName);
        
        const index = this.systemsUpdateOrder.indexOf(system);
        if (index > -1) {
            this.systemsUpdateOrder.splice(index, 1);
        }
    }

    /**
     * Create a query for entities with specific components
     * @param {Array} componentTypes - Array of component type names
     * @param {string} queryName - Optional query name for caching
     * @returns {Array} Array of entity IDs matching the query
     */
    query(componentTypes, queryName = null) {
        // Use cached query if available
        if (queryName && this.queries.has(queryName)) {
            return this.queries.get(queryName);
        }

        const result = [];
        for (const [entityId, entity] of this.entities) {
            if (!entity.active) continue;

            let hasAllComponents = true;
            for (const componentType of componentTypes) {
                if (!entity.components.has(componentType)) {
                    hasAllComponents = false;
                    break;
                }
            }

            if (hasAllComponents) {
                result.push(entityId);
            }
        }

        // Cache query if name provided
        if (queryName) {
            this.queries.set(queryName, result);
        }

        return result;
    }

    /**
     * Update all queries (called when entities/components change)
     */
    updateQueries() {
        this.queries.clear();
    }

    /**
     * Update all systems
     * @param {number} deltaTime - Time elapsed since last frame
     */
    update(deltaTime) {
        for (const system of this.systemsUpdateOrder) {
            if (system.update && typeof system.update === 'function') {
                system.update(deltaTime);
            }
        }
    }

    /**
     * Get an entity by ID
     * @param {number} entityId - Entity ID
     * @returns {Object|null} Entity object or null
     */
    getEntity(entityId) {
        return this.entities.get(entityId) || null;
    }

    /**
     * Get all entities
     * @returns {Map} Map of entity ID to entity object
     */
    getAllEntities() {
        return this.entities;
    }

    /**
     * Set entity active state
     * @param {number} entityId - Entity ID
     * @param {boolean} active - Active state
     */
    setEntityActive(entityId, active) {
        const entity = this.entities.get(entityId);
        if (entity) {
            entity.active = active;
            this.updateQueries();
        }
    }

    /**
     * Add event listener
     * @param {string} eventType - Event type
     * @param {Function} handler - Event handler
     */
    addEventListener(eventType, handler) {
        if (!this.eventHandlers.has(eventType)) {
            this.eventHandlers.set(eventType, []);
        }
        this.eventHandlers.get(eventType).push(handler);
    }

    /**
     * Remove event listener
     * @param {string} eventType - Event type
     * @param {Function} handler - Event handler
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

    /**
     * Emit an event
     * @param {string} eventType - Event type
     * @param {Object} data - Event data
     */
    emitEvent(eventType, data) {
        const handlers = this.eventHandlers.get(eventType);
        if (handlers) {
            for (const handler of handlers) {
                handler(data);
            }
        }
    }

    /**
     * Get system statistics
     * @returns {Object} System statistics
     */
    getStats() {
        return {
            entitiesCount: this.entities.size,
            componentTypesCount: this.componentTypes.size,
            systemsCount: this.systems.size,
            queriesCount: this.queries.size
        };
    }

    /**
     * Destroy the component system and clean up
     */
    destroy() {
        // Destroy all systems
        for (const [systemName] of this.systems) {
            this.unregisterSystem(systemName);
        }

        // Destroy all entities
        for (const [entityId] of this.entities) {
            this.destroyEntity(entityId);
        }

        // Clear all data structures
        this.entities.clear();
        this.componentTypes.clear();
        this.systems.clear();
        this.systemsUpdateOrder.length = 0;
        this.components.clear();
        this.queries.clear();
        this.eventHandlers.clear();
    }
}

/**
 * Base Component class
 */
export class Component {
    constructor(data = {}) {
        this.entityId = null;
        this.type = null;
        this.enabled = true;
        
        // Apply initialization data
        Object.assign(this, data);
    }

    /**
     * Called when component is added to entity
     */
    init() {
        // Override in subclasses
    }

    /**
     * Called when component is removed from entity
     */
    destroy() {
        // Override in subclasses
    }
}

/**
 * Base System class
 */
export class System {
    constructor() {
        this.name = null;
        this.priority = 100;
        this.componentSystem = null;
        this.enabled = true;
    }

    /**
     * Called when system is registered
     */
    init() {
        // Override in subclasses
    }

    /**
     * Called every frame
     * @param {number} deltaTime - Time elapsed since last frame
     */
    update(deltaTime) {
        // Override in subclasses
    }

    /**
     * Called when system is unregistered
     */
    destroy() {
        // Override in subclasses
    }
}
