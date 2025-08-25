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
            const randomNoise = Math.random() * 2 - 1;

            let newHeight = prevHeight + smooth + hills + randomNoise;
            newHeight = Math.round(newHeight);
            if (newHeight < 3) newHeight = 3;
            if (newHeight > MAP_HEIGHT - 1) newHeight = MAP_HEIGHT - 1;

            height[x] = newHeight;
            prevHeight = newHeight;
        }

        // Генерация блоков
        for (let y = 0; y < MAP_HEIGHT; y++) {
            this.blocks[y] = [];
            for (let x = 0; x < MAP_WIDTH; x++) {
                let blockType = null;
                let texture = null;

                if (y === height[x]) {
                    blockType = "grass";
                    texture = textures.grass; // Верхний слой - трава
                } else if (y < height[x]) {
                    blockType = "dirt";
                    texture = textures.dirt; // Подземный слой - земля
                } else if (y > height[x] + 5) {
                    blockType = "stone";
                    texture = textures.stone; // Глубже - камень
                }

                if (blockType) {
                    const block = new Block(x, y, blockType, texture);
                    this.app.stage.addChild(block.sprite);
                    this.blocks[y][x] = block;
                } else {
                    this.blocks[y][x] = null; // Пустое пространство
                }
            }
        }
    }

}
