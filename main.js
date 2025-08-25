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
    // Можно добавить загрузку текстур если нужно
    // const dirtTexture = await PIXI.Assets.load("assets/dirt.png");
    
    const textures = {
      // dirt: dirtTexture,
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
