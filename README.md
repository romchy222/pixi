# Игровая Основа в Стиле Terraria

Полноценная игровая основа на базе PixiJS для создания 2D песочных игр, подобных Terraria. Этот проект предоставляет прочную основу с рендерингом, обработкой ввода, управлением камерой и компонентной архитектурой.

## 🚀 Быстрый Старт

1. **Установка**: Просто откройте `index.html` в современном веб-браузере или запустите через локальный веб-сервер
2. **Разработка**: Проект модульный - начните с расширения системы компонентов
3. **Отладка**: Отладочная информация отображается в левом верхнем углу

## 📁 Структура Проекта

```
/
├── index.html          # Главная HTML страница
├── main.js            # Точка входа приложения
├── styles.css         # Стили для игры
├── src/
│   ├── core/          # Основные системы игры
│   │   ├── Application.js  # Главный класс приложения
│   │   ├── Renderer.js     # Система рендеринга PixiJS
│   │   ├── GameLoop.js     # Игровой цикл
│   │   └── Camera.js       # Система камеры
│   ├── input/         # Система управления вводом
│   │   └── InputManager.js # Менеджер клавиатуры, мыши и тача
│   ├── components/    # Система компонентов
│   │   └── ComponentSystem.js # ECS архитектура
│   └── utils/         # Утилиты
│       └── MathUtils.js    # Математические функции
```

## 🎮 Основные Возможности

- **WebGL/Canvas Рендеринг**: Автоматическое переключение между WebGL и Canvas2D
- **Игровой Цикл**: Фиксированный временной шаг для консистентного геймплея
- **Система Камеры**: Плавное движение, масштабирование и эффекты тряски
- **Управление Вводом**: Поддержка клавиатуры, мыши и сенсорных экранов
- **ECS Архитектура**: Модульная система сущностей и компонентов
- **Математические Утилиты**: Набор полезных математических функций

## 📖 Подробная Документация API

### Класс Application (src/core/Application.js)

Главный класс приложения, который управляет всей игрой и координирует все подсистемы.

#### Конструктор
```javascript
const app = new Application();
```

#### Основные Методы

**`async initialize()`**
- Инициализирует приложение и все основные системы
- Создает рендерер, камеру, систему ввода и игровой цикл
- Возвращает: Promise

**`update(deltaTime)`**
- Основной цикл обновления, вызывается каждый кадр
- deltaTime: Время, прошедшее с последнего кадра в секундах

**`render()`**
- Основной цикл рендеринга, вызывается каждый кадр

**`handleResize()`**
- Обрабатывает изменение размера окна

**`pause()` / `resume()`**
- Приостанавливает/возобновляет игру

**`getRenderer()`, `getCamera()`, `getInputManager()`, `getComponentSystem()`, `getWorld()`**
- Геттеры для доступа к подсистемам

### Класс Renderer (src/core/Renderer.js)

Управляет рендерингом через PixiJS, обрабатывает создание canvas и оптимизации.

#### Конфигурация
```javascript
const config = {
    width: 1024,           // Ширина canvas
    height: 768,           // Высота canvas
    backgroundColor: 0x87CEEB, // Цвет фона (небесно-голубой)
    antialias: true,       // Сглаживание
    transparent: false,    // Прозрачность
    resolution: window.devicePixelRatio || 1, // Разрешение
    autoDensity: true,     // Автоматическая плотность пикселей
    powerPreference: 'high-performance' // Предпочтение производительности
};
```

#### Основные Методы

**`async initialize()`**
- Инициализирует PixiJS приложение
- Настраивает оптимизации рендерера

**`handleResize()`**
- Обрабатывает изменение размера экрана

**`createGraphics()`, `createSprite(texture)`, `createContainer()`, `createText(text, style)`**
- Фабричные методы для создания объектов PixiJS

**`setBackgroundColor(color)`**
- Изменяет цвет фона
- color: Hex значение цвета (например, 0xFF0000 для красного)

**`getStats()`**
- Возвращает статистику производительности рендерера

### Класс GameLoop (src/core/GameLoop.js)

Управляет основным игровым циклом с точным контролем времени.

#### Конфигурация
```javascript
const gameLoop = new GameLoop();
gameLoop.setTargetFPS(60); // Целевой FPS
```

#### События
```javascript
gameLoop.onUpdate = (deltaTime) => {
    // Логика обновления игры
};

gameLoop.onRender = () => {
    // Логика рендеринга
};

gameLoop.onFPSUpdate = (fps) => {
    // Обновление FPS
};
```

#### Основные Методы

**`start()` / `stop()`**
- Запуск/остановка игрового цикла

**`pause()` / `resume()`**
- Приостановка/возобновление цикла

**`setTargetFPS(fps)`**
- Устанавливает целевой FPS (1-120)

**`getCurrentFPS()`, `getTargetFPS()`**
- Получение текущего и целевого FPS

### Класс Camera (src/core/Camera.js)

Управляет видовым портом и трансформацией мира.

#### Основные Свойства
- `x, y`: Позиция камеры
- `zoom`: Уровень масштабирования (0.1 - 5.0)
- `bounds`: Границы движения камеры

#### Основные Методы

**`setPosition(x, y, immediate = false)`**
- Устанавливает позицию камеры
- immediate: Если true, перемещает мгновенно без сглаживания

**`move(deltaX, deltaY)`**
- Перемещает камеру на указанное расстояние

**`setZoom(zoom, immediate = false)`**
- Устанавливает масштаб камеры

**`zoomIn(factor = 1.2)` / `zoomOut(factor = 1.2)`**
- Увеличение/уменьшение масштаба

**`follow(target)`**
- Следование за целевым объектом с координатами x, y

**`shake(intensity, duration)`**
- Эффект тряски камеры
- intensity: Интенсивность в пикселях
- duration: Длительность в секундах

**`setBounds(left, top, right, bottom)` / `removeBounds()`**
- Установка/удаление границ для камеры

**`screenToWorld(screenX, screenY)` / `worldToScreen(worldX, worldY)`**
- Преобразование координат экран ↔ мир

**`isPointVisible(worldX, worldY, margin = 0)`**
- Проверка видимости точки на экране

### Класс InputManager (src/input/InputManager.js)

Единая система обработки ввода для клавиатуры, мыши и сенсорных экранов.

#### Обработка Событий
```javascript
inputManager.addEventListener('keydown', (event) => {
    console.log('Клавиша нажата:', event.key);
});

inputManager.addEventListener('mousedown', (event) => {
    console.log('Кнопка мыши нажата:', event.button);
});
```

#### Проверка Состояния Клавиш
**`isKeyPressed(key)`, `isKeyJustPressed(key)`, `isKeyJustReleased(key)`**
- key: Код клавиши (например, 'KeyW', 'Space', 'ArrowUp')

#### Проверка Состояния Мыши
**`isMouseButtonPressed(button)`, `isMouseButtonJustPressed(button)`, `isMouseButtonJustReleased(button)`**
- button: Номер кнопки (0=левая, 1=средняя, 2=правая)

**`getMousePosition()`, `getMouseDelta()`, `getMouseWheel()`**
- Получение позиции, движения и колеса мыши

**`isMouseOverCanvas()`**
- Проверка нахождения мыши над canvas

#### Сенсорный Ввод
**`getTouches()`**
- Возвращает Map всех активных касаний

### Класс ComponentSystem (src/components/ComponentSystem.js)

Entity-Component-System архитектура для модульного управления игровыми объектами.

#### Управление Сущностями
**`createEntity(name = null)`**
- Создает новую сущность
- Возвращает: ID сущности

**`destroyEntity(entityId)`**
- Уничтожает сущность и все её компоненты

**`getEntity(entityId)`, `getAllEntities()`**
- Получение сущности по ID или всех сущностей

#### Управление Компонентами
**`registerComponentType(typeName, componentClass)`**
- Регистрирует новый тип компонента

**`addComponent(entityId, componentType, componentData = {})`**
- Добавляет компонент к сущности

**`removeComponent(entityId, componentType)`**
- Удаляет компонент из сущности

**`getComponent(entityId, componentType)`**
- Получает компонент сущности

**`hasComponent(entityId, componentType)`**
- Проверяет наличие компонента у сущности

#### Системы и Запросы
**`registerSystem(systemName, system, priority = 100)`**
- Регистрирует систему с приоритетом обновления

**`query(componentTypes, queryName = null)`**
- Находит сущности с указанными компонентами

#### Базовые Классы
```javascript
// Базовый компонент
class Component {
    constructor(data = {}) {
        this.entityId = null;
        this.type = null;
        this.enabled = true;
    }
    init() {} // Вызывается при добавлении к сущности
    destroy() {} // Вызывается при удалении
}

// Базовая система
class System {
    constructor() {
        this.name = null;
        this.priority = 100;
        this.enabled = true;
    }
    init() {} // Вызывается при регистрации
    update(deltaTime) {} // Вызывается каждый кадр
    destroy() {} // Вызывается при удалении
}
```

### Класс MathUtils (src/utils/MathUtils.js)

Коллекция математических утилит для разработки игр.

#### Интерполяция и Ограничения
**`lerp(a, b, t)`**
- Линейная интерполяция между a и b
- t: Фактор интерполяции (0-1)

**`clamp(value, min, max)`**
- Ограничивает значение между min и max

**`map(value, fromMin, fromMax, toMin, toMax)`**
- Преобразует значение из одного диапазона в другой

**`smoothstep(edge0, edge1, x)`**
- Плавная интерполяция с S-образной кривой

#### Углы и Тригонометрия
**`degToRad(degrees)` / `radToDeg(radians)`**
- Преобразование градусы ↔ радианы

**`normalizeAngle(angle)`**
- Нормализует угол в диапазон [-π, π]

**`angleBetween(x1, y1, x2, y2)`**
- Вычисляет угол между двумя точками

**`angleDifference(angle1, angle2)`**
- Кратчайшая разность между углами

**`lerpAngle(angle1, angle2, t)`**
- Интерполяция между углами

#### Расстояния и Векторы
**`distance(x1, y1, x2, y2)`**
- Расстояние между двумя точками

**`distanceSquared(x1, y1, x2, y2)`**
- Квадрат расстояния (быстрее чем distance)

**`vectorMagnitude(x, y)`**
- Длина вектора

**`vectorNormalize(x, y)`**
- Нормализация вектора, возвращает {x, y}

**`vectorDot(x1, y1, x2, y2)` / `vectorCross(x1, y1, x2, y2)`**
- Скалярное и векторное произведение

#### Коллизии
**`pointInRect(px, py, rx, ry, rw, rh)`**
- Проверка точки в прямоугольнике

**`pointInCircle(px, py, cx, cy, radius)`**
- Проверка точки в круге

**`rectIntersect(r1x, r1y, r1w, r1h, r2x, r2y, r2w, r2h)`**
- Пересечение прямоугольников

**`circleIntersect(c1x, c1y, r1, c2x, c2y, r2)`**
- Пересечение кругов

#### Случайные Числа
**`random(min, max)`**
- Случайное число в диапазоне

**`randomInt(min, max)`**
- Случайное целое число (включительно)

**`randomChoice(array)`**
- Случайный элемент массива

#### Утилиты
**`snapToGrid(value, gridSize)`**
- Привязка к сетке

**`approximately(a, b, epsilon = 0.0001)`**
- Приблизительное сравнение с погрешностью

**`roundTo(value, decimals)`**
- Округление до указанного количества знаков

## 🔧 PixiJS Встроенные Функции

### Основные Объекты PixiJS

#### PIXI.Application
```javascript
const app = new PIXI.Application({
    width: 800,
    height: 600,
    backgroundColor: 0x1099bb
});
```

#### PIXI.Container
```javascript
const container = new PIXI.Container();
container.addChild(sprite);
container.removeChild(sprite);
container.x = 100;
container.y = 50;
container.scale.set(2.0);
container.rotation = Math.PI / 4;
```

#### PIXI.Graphics
```javascript
const graphics = new PIXI.Graphics();
graphics.beginFill(0xFF3300);
graphics.drawRect(50, 50, 100, 100);
graphics.drawCircle(200, 150, 50);
graphics.endFill();
```

#### PIXI.Sprite
```javascript
const texture = PIXI.Texture.from('image.png');
const sprite = new PIXI.Sprite(texture);
sprite.anchor.set(0.5); // Центр спрайта
sprite.tint = 0xFF0000; // Красный оттенок
```

#### PIXI.Text
```javascript
const text = new PIXI.Text('Привет, мир!', {
    fontFamily: 'Arial',
    fontSize: 24,
    fill: 0xff1010,
    align: 'center'
});
```

### События PixiJS
```javascript
sprite.interactive = true;
sprite.on('click', () => console.log('Клик по спрайту!'));
sprite.on('mouseover', () => sprite.tint = 0xFF0000);
```

## 🎯 Примеры Использования

### Создание Простого Игрока
```javascript
// Регистрируем компонент позиции
class PositionComponent extends Component {
    constructor(data = {}) {
        super(data);
        this.x = data.x || 0;
        this.y = data.y || 0;
    }
}

// Регистрируем компонент рендера
class RenderComponent extends Component {
    constructor(data = {}) {
        super(data);
        this.sprite = data.sprite || null;
        this.visible = data.visible !== false;
    }
}

// Система рендеринга
class RenderSystem extends System {
    update(deltaTime) {
        const entities = this.componentSystem.query(['PositionComponent', 'RenderComponent']);
        
        for (const entityId of entities) {
            const pos = this.componentSystem.getComponent(entityId, 'PositionComponent');
            const render = this.componentSystem.getComponent(entityId, 'RenderComponent');
            
            if (render.sprite && render.visible) {
                render.sprite.x = pos.x;
                render.sprite.y = pos.y;
            }
        }
    }
}

// Использование
const playerEntity = componentSystem.createEntity('player');
componentSystem.registerComponentType('PositionComponent', PositionComponent);
componentSystem.registerComponentType('RenderComponent', RenderComponent);

const playerSprite = renderer.createGraphics();
playerSprite.beginFill(0x00FF00);
playerSprite.drawRect(0, 0, 32, 32);
playerSprite.endFill();

componentSystem.addComponent(playerEntity, 'PositionComponent', { x: 100, y: 100 });
componentSystem.addComponent(playerEntity, 'RenderComponent', { sprite: playerSprite });

componentSystem.registerSystem('RenderSystem', new RenderSystem(), 10);
```

### Управление Игроком
```javascript
// В системе обновления игрока
class PlayerControlSystem extends System {
    update(deltaTime) {
        const input = this.componentSystem.componentSystem.getInputManager();
        const playerEntities = this.componentSystem.query(['PositionComponent', 'PlayerComponent']);
        
        for (const entityId of playerEntities) {
            const pos = this.componentSystem.getComponent(entityId, 'PositionComponent');
            const speed = 200; // пикселей в секунду
            
            if (input.isKeyPressed('KeyW') || input.isKeyPressed('ArrowUp')) {
                pos.y -= speed * deltaTime;
            }
            if (input.isKeyPressed('KeyS') || input.isKeyPressed('ArrowDown')) {
                pos.y += speed * deltaTime;
            }
            if (input.isKeyPressed('KeyA') || input.isKeyPressed('ArrowLeft')) {
                pos.x -= speed * deltaTime;
            }
            if (input.isKeyPressed('KeyD') || input.isKeyPressed('ArrowRight')) {
                pos.x += speed * deltaTime;
            }
        }
    }
}
```

### Следование Камеры за Игроком
```javascript
// В главном цикле обновления
const playerPos = componentSystem.getComponent(playerEntity, 'PositionComponent');
if (playerPos) {
    camera.follow(playerPos);
}
```

## 🚀 Расширение Проекта

### Добавление Тайлов
1. Создайте компонент тайла с текстурой и позицией
2. Создайте систему для рендеринга тайлов
3. Добавьте логику загрузки уровня из данных

### Добавление Физики
1. Зарегистрируйте компонент физики с скоростью и ускорением
2. Создайте систему физики для обновления позиций
3. Добавьте обнаружение коллизий между сущностями

### Добавление Анимации
1. Создайте компонент анимации с кадрами
2. Реализуйте систему анимации с обновлением текстур
3. Интегрируйте с системой рендеринга

## 🔍 Отладка

Используйте встроенную отладочную информацию:
- **FPS**: Частота кадров в секунду
- **Objects**: Количество объектов на сцене
- **Camera**: Позиция камеры

Для дополнительной отладки:
```javascript
// Глобальный доступ к приложению
const app = window.gameApp();
console.log('Статистика:', app.getComponentSystem().getStats());
```

## 📚 Дальнейшее Изучение

- [Документация PixiJS](https://pixijs.download/dev/docs/)
- [Паттерны игрового программирования](https://gameprogrammingpatterns.com/)
- [Entity-Component-System](https://en.wikipedia.org/wiki/Entity_component_system)

Удачи в создании вашей игры! 🎮

