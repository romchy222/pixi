/**
 * Простой класс Application только для рендеринга
 */

import { Renderer } from './Renderer.js';

export class Application {
    constructor() {
        this.renderer = null;
        this.stage = null;
        this.isInitialized = false;
    }

    /**
     * Инициализация приложения с базовым рендерингом
     */
    async initialize() {
        try {
            console.log('Инициализация приложения...');
            
            // Инициализируем рендерер
            this.renderer = new Renderer();
            await this.renderer.initialize();
            
            // Получаем главную сцену
            this.stage = this.renderer.getStage();
            
            this.isInitialized = true;
            console.log('Приложение инициализировано успешно');
            
        } catch (error) {
            console.error('Ошибка инициализации приложения:', error);
            throw error;
        }
    }

    /**
     * Обработка изменения размера окна
     */
    handleResize() {
        if (this.renderer) {
            this.renderer.handleResize();
        }
    }

    /**
     * Получить рендерер
     * @returns {Renderer} Экземпляр рендерера
     */
    getRenderer() {
        return this.renderer;
    }

    /**
     * Получить главную сцену
     * @returns {PIXI.Container} Главная сцена
     */
    getStage() {
        return this.stage;
    }

    /**
     * Уничтожение приложения и очистка ресурсов
     */
    destroy() {
        if (this.renderer) {
            this.renderer.destroy();
        }
        this.isInitialized = false;
    }
}
