import { dangerTint, hazards, tileIds } from '../config/constants.js';

// Bloque colgado del techo. Cae cuando pasas por debajo, descansa y vuelve a subir.
export class Dropper extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, groundLayer) {
    super(scene, x, y, 'tiles', tileIds.dropper);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setAllowGravity(false);
    this.body.setSize(14, 14);
    this.body.setOffset(1, 1);
    this.setDepth(3);
    this.setTint(dangerTint);

    this.home = { x, y };
    this.homeY = y;
    this.landY = this.findLandingY(groundLayer, x, y);
    this.guide = scene.add.graphics().setDepth(1);
    this.drawGuide();
    this.state = 'idle';
    this.epoch = 0;
  }

  // Busca el primer tile solido debajo del bloque: ahi termina la trayectoria.
  findLandingY(groundLayer, x, y) {
    for (let cy = y + 8; cy < y + 240; cy += 16) {
      if (groundLayer.getTileAtWorldXY(x, cy)) return Math.floor(cy / 16) * 16;
    }
    return y + 160;
  }

  // Linea punteada desde el bloque hasta el piso: avisa por donde va a caer.
  drawGuide() {
    this.guide.clear().fillStyle(dangerTint, 1);
    for (let gy = this.home.y + 12; gy < this.landY - 2; gy += 7) this.guide.fillRect(this.home.x - 1, gy, 2, 3);
    this.guide.fillRect(this.home.x - 5, this.landY - 3, 10, 2);
  }

  // La guia es tenue en reposo, parpadea al avisar y se marca fuerte mientras cae.
  updateGuide(now) {
    const alpha = { idle: 0.28, warning: Math.floor(now / 70) % 2 ? 1 : 0.15, falling: 0.9, resting: 0.9, rising: 0.5 }[this.state];
    this.guide.setAlpha(alpha ?? 0.28);
  }

  isDeadly() {
    return this.state === 'falling' || this.state === 'resting' || this.state === 'rising';
  }

  update(player) {
    this.updateGuide(this.scene.time.now);
    if (this.state === 'idle') this.watch(player);
    else if (this.state === 'falling' && this.body.blocked.down) this.land();
    else if (this.state === 'rising' && this.y <= this.homeY) this.reset();
  }

  watch(player) {
    const inRange = Math.abs(player.x - this.home.x) <= hazards.dropperTriggerX;
    if (inRange && player.y > this.homeY && player.y <= this.landY && !player.isDead) this.warn();
  }

  warn() {
    this.state = 'warning';
    this.scene.tweens.add({
      targets: this,
      x: this.x + 1,
      duration: hazards.dropperWarnMs / 8,
      yoyo: true,
      repeat: 3,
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
    if (!this.scene.fx?.reduced) this.scene.cameras.main.shake(90, 0.004);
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
