import { hazards, tileIds } from '../config/constants.js';

// Bloque colgado del techo. Cae cuando pasas por debajo, descansa y vuelve a subir.
export class Dropper extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'tiles', tileIds.dropper);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setAllowGravity(false);
    this.body.setSize(14, 14);
    this.body.setOffset(1, 1);
    this.setDepth(3);

    this.home = { x, y };
    this.homeY = y;
    this.state = 'idle';
    this.epoch = 0;
  }

  isDeadly() {
    return this.state !== 'idle';
  }

  update(player) {
    if (this.state === 'idle') this.watch(player);
    else if (this.state === 'falling' && this.body.blocked.down) this.land();
    else if (this.state === 'rising' && this.y <= this.homeY) this.reset();
  }

  watch(player) {
    const isUnder = Math.abs(player.x - this.x) <= hazards.dropperTriggerX && player.y > this.y;
    if (isUnder && !player.isDead) this.warn();
  }

  warn() {
    this.state = 'warning';
    this.scene.tweens.add({
      targets: this,
      x: this.x + 1,
      duration: 40,
      yoyo: true,
      repeat: Math.floor(hazards.dropperWarnMs / 80),
      onComplete: () => this.state === 'warning' && this.drop(),
    });
  }

  drop() {
    this.state = 'falling';
    this.body.setVelocityY(hazards.dropperFallSpeed);
  }

  land() {
    this.state = 'resting';
    this.body.setVelocityY(0);
    this.scene.cameras.main.shake(90, 0.004);
    const epoch = this.epoch;
    this.scene.time.delayedCall(hazards.dropperRestMs, () => {
      if (epoch !== this.epoch) return;
      this.state = 'rising';
      this.body.setVelocityY(-hazards.dropperRiseSpeed);
    });
  }

  reset() {
    this.state = 'idle';
    this.body.setVelocityY(0);
    this.y = this.homeY;
  }

  // Vuelve a su lugar ya mismo y cancela cualquier temporizador pendiente.
  resetNow() {
    this.epoch += 1;
    this.scene.tweens.killTweensOf(this);
    this.body.reset(this.home.x, this.home.y);
    this.state = 'idle';
  }
}
