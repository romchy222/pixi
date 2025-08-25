// Импортируем PIXI и World
import * as PIXI from "https://cdn.skypack.dev/pixi.js";
import { World } from "./src/components/map/world.js";

// Инициализация PixiJS приложения
const app = new PIXI.Application({
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: 0x87ceeb, // голубое небо
  antialias: false, // Отключаем сглаживание для пиксельной графики
  resolution: window.devicePixelRatio || 1,
  autoDensity: true
});

// Добавляем canvas в body
document.body.appendChild(app.view);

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
    console.log('Initializing application...');
    console.log('Initializing PixiJS renderer...');
    console.log('PixiJS renderer initialized');
    console.log('Renderer type:', app.renderer.type === PIXI.RENDERER_TYPE.WEBGL ? 'WebGL' : 'Canvas');
    console.log('Starting game loop...');
    console.log('Application initialized successfully');

    // Загружаем текстуры
    const textures = {};
    
    // Создаем простые цветные текстуры для блоков
    const grassTexture = PIXI.Texture.from(createColoredPixelTexture(0x7CFC00)); // светло-зеленый
    const dirtTexture = PIXI.Texture.from(createColoredPixelTexture(0x8B4513)); // коричневый
    const stoneTexture = PIXI.Texture.from(createColoredPixelTexture(0x808080)); // серый
    
    textures.grass = grassTexture;
    textures.dirt = dirtTexture;
    textures.stone = stoneTexture;

    // Создаем мир
    new World(app, textures);
    
    console.log('Game initialized successfully');
  } catch (error) {
    console.error('Ошибка загрузки:', error);
  }
}

// Функция для создания цветной текстуры
function createColoredPixelTexture(color) {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  
  // Конвертируем hex в rgb
  const r = (color >> 16) & 255;
  const g = (color >> 8) & 255;
  const b = color & 255;
  
  ctx.fillStyle = `rgb(${r},${g},${b})`;
  ctx.fillRect(0, 0, 16, 16);
  
  return canvas;
}

// Запускаем игру
load();

// Экспорт для отладки
window.gameApp = () => app;
