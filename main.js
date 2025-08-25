// Пустой файл main.js
import { World } from "./components/map/world.js";

import * as PIXI from "pixi.js";
import { World } from "./world.js";

const app = new PIXI.Application({
    width: 800,
    height: 600,
    backgroundColor: 0x87ceeb // голубое небо
});
document.body.appendChild(app.view);

async function load() {
    const dirtTexture = await PIXI.Assets.load("assets/dirt.png");

    const textures = {
        dirt: dirtTexture
    };

    new World(app, textures);
}

load();
