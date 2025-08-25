import { BLOCK_SIZE } from './config.js';

export class Block {
    constructor(type, x, y, texture) {
        this.type = type;
        
        // PIXI доступен глобально через CDN
        this.sprite = new PIXI.Sprite(texture);
        this.sprite.x = x * BLOCK_SIZE;
        this.sprite.y = y * BLOCK_SIZE;
        this.sprite.width = BLOCK_SIZE;
        this.sprite.height = BLOCK_SIZE;
    }
}

