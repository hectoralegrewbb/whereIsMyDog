import { createCharacterTextures, createAnimations } from '../systems/spriteFactory.js';

// Carga assets y genera texturas/animaciones. Despues pasa al titulo.
export class BootScene extends Phaser.Scene {
  constructor() {
    super('boot');
  }

  preload() {
    this.load.spritesheet('tiles', 'assets/tiles/tilemap.png', {
      frameWidth: 16,
      frameHeight: 16,
      spacing: 1,
    });
  }

  create() {
    createCharacterTextures(this);
    createAnimations(this);
    this.scene.start('title');
  }
}
