// Импортируем World из map папки
import { World } from "./src/components/map/world.js";

// Инициализация PixiJS приложения
const app = new PIXI.Application({
  view: document.getElementById('game-canvas'),
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: 0x87ceeb, // голубое небо
  antialias: false, // Отключаем сглаживание для пиксельной графики
  resolution: window.devicePixelRatio || 1,
  autoDensity: true
});

// Устанавливаем режим масштабирования для пиксельной графики (новый способ для PixiJS v7+)
PIXI.BaseTexture.defaultOptions.scaleMode = PIXI.SCALE_MODES.NEAREST;

// Обработка изменения размера окна
function handleResize() {
  app.renderer.resize(window.innerWidth, window.innerHeight);
}

window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', handleResize);

// Загрузка ресурсов и инициализация мира
async function load() {
  try {
    const textures = {};

    // Создаем мир
    new World(app, textures);
    
    console.log('Игра инициализирована успешно');
  } catch (error) {
    console.error('Ошибка загрузки:', error);
  }
}

// Запускаем игру
load();

// Экспорт для отладки
window.gameApp = () => app;
