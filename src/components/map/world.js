import { Block } from '../../block.js';
import { MAP_WIDTH, MAP_HEIGHT } from '../../config.js';

export class World{
  constructor(app, textures){
    this.app = app;
    this.block = [];

    this.generateWorld(textures);
  }

  generateWorld(textures){
    for(let y = 0; y < MAP_HEIGHT; y++){
      this.block[y] = [];
      let type = (y > MAP_HEIGHT / 2) ? 'dirt' : 'air';
      if(type === 'dirt'){
        const block = new Block(type, x,y, textures.dirt);
        this.app.stage.addChild(block.sprite);
        this.block[y][x] = block;
      }
      else{
        this.block[y][x] = null;
      }
    }
  }

  
}