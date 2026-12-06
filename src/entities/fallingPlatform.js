import { hazards } from '../config/constants.js';

// Plataforma que tiembla cuando la pisas y cae. Reaparece despues de unos segundos.
export class FallingPlatform extends Phaser.Physics.Arcade.Image {
  constructor(scene, x, y) {
    super(scene, x, y, 'platform');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setAllowGravity(false);
    this.body.setImmovable(true);
    this.body.checkCollision.down = false;
    this.body.checkCollision.left = false;
    this.body.checkCollision.right = false;
    this.setDepth(2);

    this.home = { x, y };
    this.state = 'idle';
    this.epoch = 0;
  }

  trigger() {
    if (this.state !== 'idle') return;
    this.state = 'shaking';
    this.scene.tweens.add({
      targets: this,
      x: this.home.x + 1,
      duration: 45,
      yoyo: true,
      repeat: Math.floor(hazards.fallerShakeMs / 90),
      onComplete: () => this.state === 'shaking' && this.fall(),
    });
  }

  fall() {
    this.state = 'falling';
    this.x = this.home.x;
    this.body.setAllowGravity(true);
    const epoch = this.epoch;
    this.scene.time.delayedCall(hazards.fallerFallMs, () => epoch === this.epoch && this.hide());
  }

  hide() {
    this.state = 'gone';
    this.body.enable = false;
    this.setVisible(false);
    const epoch = this.epoch;
    this.scene.time.delayedCall(hazards.fallerRespawnMs, () => epoch === this.epoch && this.respawn());
  }

  respawn() {
    this.body.enable = true;
    this.body.reset(this.home.x, this.home.y);
    this.body.setAllowGravity(false);
    this.body.setVelocity(0, 0);
    this.setVisible(true);
    this.state = 'idle';
  }

  // Vuelve a su lugar ya mismo y cancela cualquier temporizador pendiente.
  resetNow() {
    this.epoch += 1;
    this.scene.tweens.killTweensOf(this);
    this.respawn();
  }
}
