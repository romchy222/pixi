import { World } from "./src/components/map/world.js";

const app = new PIXI.Application({
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: 0x87ceeb, // голубое небо
});
document.body.appendChild(app.view);

PIXI.settings.SCALE_MODE = PIXI.SCALE_MODES.NEAREST;

// Сделать canvas полностью на весь экран
app.view.style.position = "absolute";
app.view.style.top = "0";
app.view.style.left = "0";
app.view.style.width = "100%";
app.view.style.height = "100%";

// Обработчик изменения размера окна
window.addEventListener("resize", () => {
    app.renderer.resize(window.innerWidth, window.innerHeight);
});

async function load() {
    const dirtTexture = await PIXI.Assets.load("assets/dirt.png");

    const textures = {
        dirt: dirtTexture,
    };

    new World(app, textures);
}

load();
