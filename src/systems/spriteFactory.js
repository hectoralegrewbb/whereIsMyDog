import { spriteData } from '../data/spriteData.js';
import { tileIds } from '../config/constants.js';

// Convierte los dibujos de spriteData en texturas de Phaser (una por frame).
export function createCharacterTextures(scene) {
  Object.entries(spriteData).forEach(([key, rows]) => {
    if (scene.textures.exists(key)) return;
    const canvasTexture = scene.textures.createCanvas(key, rows[0].length, rows.length);
    const ctx = canvasTexture.getContext();
    ctx.fillStyle = '#ffffff';
    rows.forEach((row, y) => {
      [...row].forEach((char, x) => {
        if (char === '#') ctx.fillRect(x, y, 1, 1);
      });
    });
    canvasTexture.refresh();
  });
}

export function createAnimations(scene) {
  const { anims } = scene;
  if (anims.exists('nachoWalk')) return;

  anims.create({
    key: 'nachoWalk',
    frames: [
      { key: 'nachoWalkA' },
      { key: 'nachoWalkPassing' },
      { key: 'nachoWalkB' },
      { key: 'nachoWalkPassing' },
    ],
    frameRate: 12,
    repeat: -1,
  });
  anims.create({
    key: 'dogWag',
    frames: [{ key: 'dogIdle' }, { key: 'dogWag' }],
    frameRate: 5,
    repeat: -1,
  });
  anims.create({
    key: 'spikyWalk',
    frames: tileIds.spikyFrames.map((frame) => ({ key: 'tiles', frame })),
    frameRate: 4,
    repeat: -1,
  });
  anims.create({
    key: 'flyerFly',
    frames: tileIds.flyerFrames.map((frame) => ({ key: 'tiles', frame })),
    frameRate: 6,
    repeat: -1,
  });
  anims.create({
    key: 'enemyWalk',
    frames: tileIds.enemyFrames.map((frame) => ({ key: 'tiles', frame })),
    frameRate: 4,
    repeat: -1,
  });
}
