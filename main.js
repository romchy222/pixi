// Импортируем World из map папки
import { World } from "./src/components/map/world.js";

// Инициализация PixiJS приложения
const app = new PIXI.Application({
  view: document.getElementById('game-canvas'),
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: 0x87ceeb, // голубое небо
  antialias: true,
  resolution: window.devicePixelRatio || 1,
  autoDensity: true
});

// Обработка изменения размера окна
function handleResize() {
  app.renderer.resize(window.innerWidth, window.innerHeight);
}

window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', handleResize);

// Загрузка ресурсов и инициализация мира
async function load() {
  try {
    // Создаем простые цветные текстуры
    const graphics = new PIXI.Graphics();
    graphics.beginFill(0x8B4513); // Коричневый цвет для земли
    graphics.drawRect(0, 0, 16, 16);
    graphics.endFill();
    
    const dirtTexture = app.renderer.generateTexture(graphics);
    
    const textures = {
      dirt: dirtTexture,
    };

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
