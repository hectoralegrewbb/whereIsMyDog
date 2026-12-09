import { physics, playerBody } from '../config/constants.js';

const neutralInput = { moveX: 0, jumpHeld: false, jumpPressed: false, jumpReleased: false };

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
    this.wasGrounded = false;
    this.isDead = false;
    this.isFrozen = false;
    this.moveIntent = 0;
    this.pushing = false;
    this.invulnerableUntil = 0;
  }

  isGrounded() {
    return this.body.blocked.down || this.body.touching.down;
  }

  update(input, time) {
    if (this.isDead) return;
    const { moveX, jumpHeld, jumpPressed, jumpReleased } = this.isFrozen ? neutralInput : input;
    const grounded = this.isGrounded();

    if (grounded && !this.wasGrounded && this.body.velocity.y >= 0) {
      this.onLand();
    }

    this.moveIntent = moveX;
    this.applyHorizontal(moveX, grounded);
    this.applyJump(time, grounded, jumpHeld, jumpPressed, jumpReleased);
    this.applyVisuals(moveX, grounded);

    this.wasGrounded = grounded;
    this.pushing = false;
  }

  applyHorizontal(moveX, grounded) {
    const accel = grounded ? physics.acceleration : physics.airAcceleration;
    const drag = grounded ? physics.drag : physics.airDrag;

    // Giro rapido en el suelo: si cambia de direccion, reduce la inercia previa
    if (grounded && moveX !== 0 && Math.sign(this.body.velocity.x) === -moveX) {
      this.setVelocityX(this.body.velocity.x * 0.6);
    }

    this.setDragX(drag);
    this.setAccelerationX(moveX * accel);
    if (moveX !== 0) this.setFlipX(moveX < 0);
  }

  applyJump(time, grounded, jumpHeld, jumpPressed, jumpReleased) {
    if (grounded) this.lastGroundedAt = time;
    if (jumpPressed) this.jumpBufferedAt = time;

    const canCoyote = time - this.lastGroundedAt <= physics.coyoteMs;
    const wantsJump = time - this.jumpBufferedAt <= physics.jumpBufferMs;

    if (wantsJump && canCoyote) {
      this.setVelocityY(physics.jumpVelocity);
      this.lastGroundedAt = -Infinity;
      this.jumpBufferedAt = -Infinity;
      this.wasGrounded = false;
      this.squash(0.82, 1.2);
      this.emit('jumped');
    }

    // Salto variable: soltar el boton corta la subida
    if (jumpReleased && this.body.velocity.y < 0) {
      this.setVelocityY(this.body.velocity.y * physics.jumpCutFactor);
    }

    // Apex hang: menor gravedad en el punto mas alto del salto mientras se mantiene el boton
    if (!grounded && jumpHeld && Math.abs(this.body.velocity.y) < physics.apexThreshold) {
      this.body.setGravityY(physics.gravity * (physics.apexGravityFactor - 1));
    } else {
      this.body.setGravityY(0);
    }
  }

  onLand() {
    this.squash(1.22, 0.8);
    this.emit('landed');
  }

  squash(scaleX, scaleY) {
    this.scene.tweens.killTweensOf(this);
    this.setScale(scaleX, scaleY);
    this.scene.tweens.add({
      targets: this,
      scaleX: 1,
      scaleY: 1,
      duration: 130,
      ease: 'Quad.easeOut',
    });
  }

  applyVisuals(moveX, grounded) {
    if (!grounded) {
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

  bounce() {
    this.setVelocityY(physics.stompBounce);
    this.lastGroundedAt = -Infinity;
    this.squash(0.85, 1.18);
  }

  isInvulnerable(time) {
    return time < this.invulnerableUntil;
  }

  die() {
    this.isDead = true;
    this.moveIntent = 0;
    this.pushing = false;
    this.body.enable = false;
    this.body.setGravityY(0);
    this.setVelocity(0, 0);
    this.setAcceleration(0, 0);
    this.setVisible(false);
  }

  respawn(x, y) {
    this.body.enable = true;
    this.body.reset(x, y);
    this.body.setGravityY(0);
    this.setScale(1, 1);
    this.setVisible(true);
    this.setTexture('nachoIdle');
    this.isDead = false;
    this.wasGrounded = false;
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
