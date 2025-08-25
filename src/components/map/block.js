import * as PIXI from "https://cdn.skypack.dev/pixi.js";
import { BLOCK_SIZE} from './config.js';

export class Block {
    constructor(x, y, type, texture) {
        this.type = type;

        this.sprite = new PIXI.Sprite(texture);
        this.sprite.x = x * BLOCK_SIZE;
        this.sprite.y = y * BLOCK_SIZE;
        this.sprite.width = BLOCK_SIZE;
        this.sprite.height = BLOCK_SIZE;
    }
}


