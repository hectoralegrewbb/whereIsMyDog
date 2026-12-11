import { npcVisuals, tileIds } from '../config/constants.js';

// NPC u objeto interactivo estatico. Muestra un "!" cuando el jugador esta cerca.
export class Npc extends Phaser.GameObjects.Sprite {
  constructor(scene, x, y, dialogueKey) {
    const visual = npcVisuals[dialogueKey];
    super(scene, x, y, visual.texture, visual.frame);
    scene.add.existing(this);
    this.dialogueKey = dialogueKey;
    this.visits = 0;
    this.setDepth(2);
    if (visual.footGap) this.setDisplayOrigin(this.displayOriginX, this.displayOriginY - visual.footGap);

    this.hint = scene.add.image(x, y - 16, 'tiles', tileIds.hintIcon).setVisible(false).setDepth(6);

    const reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (visual.bob && !reducedMotion) {
      scene.tweens.add({
        targets: this,
        y: y - 1,
        duration: 700,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }
    if (!reducedMotion) {
      scene.tweens.add({
        targets: this.hint,
        y: y - 19,
        duration: 450,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }
  }

  setHintVisible(isVisible) {
    this.hint.setVisible(isVisible);
  }

  faceTowards(targetX) {
    if (npcVisuals[this.dialogueKey].bob !== false) this.setFlipX(targetX < this.x);
  }
}
