import { dangerTint, hazards, tileIds } from '../config/constants.js';

// La torreta apunta antes de disparar. mode 'straight' = recto, 'lob' = en arco.
// Solo dispara si el jugador esta cerca, para no gastar recursos fuera de pantalla.
export class Shooter extends Phaser.GameObjects.Sprite {
  constructor(scene, x, y, direction, mode, projectiles) {
    super(scene, x, y, 'tiles', mode === 'lob' ? tileIds.lobber : tileIds.shooter);
    scene.add.existing(this);
    this.setDepth(3);
    this.setTint(dangerTint);
    this.setFlipX(direction > 0);

    this.direction = direction;
    this.mode = mode;
    this.projectiles = projectiles;
    this.cooldown = Phaser.Math.Between(400, 1400);
    this.warning = false;
  }

  update(player, delta) {
    this.cooldown = Math.max(0, this.cooldown - delta);
    if (this.cooldown > 0 || player.isDead) return;

    if (this.warning) {
      this.warning = false;
      this.setTint(dangerTint);
      this.cooldown = hazards.shooterIntervalMs;
      this.fire();
      return;
    }

    const dx = player.x - this.x;
    const verticalRange = this.mode === 'lob' ? 64 : 24;
    if (Math.abs(dx) > hazards.shooterRange || Math.abs(player.y - this.y) > verticalRange) return;

    if (dx !== 0) this.direction = Math.sign(dx);
    this.setFlipX(this.direction > 0);
    this.setTint(0xffe6a6);
    this.warning = true;
    this.cooldown = hazards.shooterWarnMs;
  }

  fire() {
    const bullet = this.projectiles.create(this.x + this.direction * 8, this.y, 'bullet');
    bullet.setDepth(4).setTint(dangerTint);
    bullet.body.setSize(4, 4);
    if (this.mode === 'lob') {
      bullet.body.setAllowGravity(true);
      bullet.body.setGravityY(-420);
      bullet.body.setVelocity(this.direction * hazards.lobSpeedX, hazards.lobSpeedY);
    } else {
      bullet.body.setVelocityX(this.direction * hazards.bulletSpeed);
    }
    this.scene.time.delayedCall(4500, () => bullet.active && bullet.destroy());
    this.scene.tweens.add({ targets: this, scaleX: 1.15, duration: 70, yoyo: true });
  }

  // Tras la muerte de Nacho no dispara de inmediato.
  resetCooldown() {
    this.warning = false;
    this.setTint(dangerTint);
    this.cooldown = hazards.shooterIntervalMs;
  }
}
