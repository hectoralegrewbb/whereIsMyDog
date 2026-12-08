import { physics, playerBody } from '../config/constants.js';

const neutralInput = { moveX: 0, jumpHeld: false, jumpPressed: false, jumpReleased: false };

// Nacho. Emite 'jumped' al saltar para que otros sistemas (sonido) reaccionen sin acoplarse.
export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'nachoIdle');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setSize(playerBody.width, playerBody.height);
    this.body.setOffset(playerBody.offsetX, playerBody.offsetY);
    this.setMaxVelocity(physics.maxSpeed, physics.maxFallSpeed);
    this.setDragX(physics.drag);
    this.setCollideWorldBounds(true);
    this.setDepth(5);

    this.lastGroundedAt = -Infinity;
    this.jumpBufferedAt = -Infinity;
    this.isDead = false;
    this.isFrozen = false;
    this.moveIntent = 0;
    this.pushing = false;
    this.invulnerableUntil = 0;
  }

  update(input, time) {
    if (this.isDead) return;
    const { moveX, jumpPressed, jumpReleased } = this.isFrozen ? neutralInput : input;

    this.moveIntent = moveX;
    this.applyHorizontal(moveX);
    this.applyJump(time, jumpPressed, jumpReleased);
    this.applyVisuals(moveX);
    this.pushing = false;
  }

  applyHorizontal(moveX) {
    this.setAccelerationX(moveX * physics.acceleration);
    if (moveX !== 0) this.setFlipX(moveX < 0);
  }

  applyJump(time, jumpPressed, jumpReleased) {
    if (this.body.blocked.down || this.body.touching.down) this.lastGroundedAt = time;
    if (jumpPressed) this.jumpBufferedAt = time;

    const canCoyote = time - this.lastGroundedAt <= physics.coyoteMs;
    const wantsJump = time - this.jumpBufferedAt <= physics.jumpBufferMs;

    if (wantsJump && canCoyote) {
      this.setVelocityY(physics.jumpVelocity);
      this.lastGroundedAt = -Infinity;
      this.jumpBufferedAt = -Infinity;
      this.emit('jumped');
    }

    // Salto variable: soltar el boton corta la subida
    if (jumpReleased && this.body.velocity.y < 0) {
      this.setVelocityY(this.body.velocity.y * physics.jumpCutFactor);
    }
  }

  applyVisuals(moveX) {
    if (!(this.body.blocked.down || this.body.touching.down)) {
      this.anims.stop();
      this.setTexture('nachoJump');
    } else if (this.pushing && moveX !== 0) {
      this.anims.stop();
      this.setTexture('nachoPush');
    } else if (moveX !== 0 && Math.abs(this.body.velocity.x) > 10) {
      this.anims.play('nachoWalk', true);
    } else {
      this.anims.stop();
      const blink = this.scene.time.now % 3400 > 3280;
      this.setTexture(blink ? 'nachoBlink' : 'nachoIdle');
    }
  }

  // Rebote corto al pisar un enemigo: lo justo para sentir el impacto.
  bounce() {
    this.setVelocityY(physics.stompBounce);
    this.lastGroundedAt = -Infinity;
  }

  isInvulnerable(time) {
    return time < this.invulnerableUntil;
  }

  die() {
    this.isDead = true;
    this.moveIntent = 0;
    this.pushing = false;
    this.body.enable = false;
    this.setVelocity(0, 0);
    this.setAcceleration(0, 0);
    this.setVisible(false);
  }

  respawn(x, y) {
    this.body.enable = true;
    this.body.reset(x, y);
    this.setVisible(true);
    this.setTexture('nachoIdle');
    this.isDead = false;
    this.moveIntent = 0;
    this.pushing = false;
    this.lastGroundedAt = -Infinity;
    this.jumpBufferedAt = -Infinity;
    this.invulnerableUntil = this.scene.time.now + physics.respawnGraceMs;
    this.scene.tweens.add({
      targets: this,
      alpha: { from: 0.2, to: 1 },
      duration: 120,
      repeat: Math.floor(physics.respawnGraceMs / 120) - 1,
    });
  }
}
