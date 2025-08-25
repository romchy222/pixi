/**
 * Простая инициализация PixiJS приложения
 */

// Глобальная переменная для PixiJS приложения
let app;

/**
 * Инициализация игры
 */
async function initGame() {
    try {
        // Получаем canvas элемент
        const canvas = document.getElementById('game-canvas');
        if (!canvas) {
            throw new Error('Canvas element not found');
        }

        // Создаем PixiJS приложение
        app = new PIXI.Application({
            view: canvas,
            width: window.innerWidth,
            height: window.innerHeight,
            backgroundColor: 0x87CEEB, // Небесно-голубой фон
            antialias: true,
            resolution: window.devicePixelRatio || 1,
            autoDensity: true
        });

        // Делаем stage интерактивным
        app.stage.interactive = true;

        console.log('PixiJS приложение инициализировано');
        console.log('Тип рендерера:', app.renderer.type === PIXI.RENDERER_TYPE.WEBGL ? 'WebGL' : 'Canvas');

    } catch (error) {
        console.error('Ошибка инициализации:', error);
        showError('Не удалось инициализировать игру: ' + error.message);
    }
}

/**
 * Показать сообщение об ошибке
 */
function showError(message) {
    const gameContainer = document.getElementById('game-container');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <h3>Ошибка</h3>
        <p>${message}</p>
        <button onclick="location.reload()">Перезагрузить</button>
    `;
    gameContainer.appendChild(errorDiv);
}

/**
 * Обработка изменения размера окна
 */
function handleResize() {
    if (app) {
        app.renderer.resize(window.innerWidth, window.innerHeight);
    }
}

// Слушатели событий
window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', handleResize);

// Обработка ошибок
window.addEventListener('error', (event) => {
    console.error('Глобальная ошибка:', event.error);
    showError('Произошла неожиданная ошибка: ' + event.error.message);
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', initGame);

// Экспорт приложения для отладки
window.gameApp = () => app;
