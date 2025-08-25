import { Block } from "./block.js";
import { MAP_WIDTH, MAP_HEIGHT } from "./config.js";

export class World {
    constructor(app, textures) {
        this.app = app;
        this.blocks = [];

        this.generateWorld(textures);
    }

    generateWorld(textures) {
        const baseHeight = MAP_HEIGHT / 2;
        const height = [];

        let prevHeight = baseHeight;

        for (let x = 0; x < MAP_WIDTH; x++) {
            const smooth = Math.sin(x / 10) * 3;
            const hills = Math.sin(x / 2) * 5;
            const randomNoise = Math.random() * 1 - 1;

            let newHeight = prevHeight + smooth + hills + randomNoise;

            newHeight = Math.round(newHeight);
            if (newHeight < 3) newHeight = 3;
            if (newHeight > MAP_HEIGHT - 1) newHeight = MAP_HEIGHT - 1;

            height[x] = newHeight;
            prevHeight = newHeight;
        }

        // генерируем блоки
        for (let y = 0; y < MAP_HEIGHT; y++) {
            this.blocks[y] = [];
            for (let x = 0; x < MAP_WIDTH; x++) {
                if (y >= height[x]) {
                    const block = new Block("dirt", x, y, textures.dirt);
                    this.app.stage.addChild(block.sprite);
                    this.blocks[y][x] = block;
                } else {
                    this.blocks[y][x] = null;
                }
            }
        }
    }
}
