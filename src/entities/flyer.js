import { dangerTint } from '../config/constants.js';
const speed = 28;

// Enemigo volador que va y viene en linea recta. Se puede pisar.
export class Flyer extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, axis, tiles) {
    super(scene, x, y, 'tiles', 264);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setAllowGravity(false);
    this.body.setSize(12, 12);
    this.body.setOffset(2, 2);
    this.setDepth(3);
    this.setTint(dangerTint);
    this.anims.play('flyerFly');

    this.stompable = true;
    this.isSquashed = false;
    this.axis = axis;
    const half = (tiles * 16) / 2;
    const origin = axis === 'x' ? x : y;
    this.min = origin - half;
    this.max = origin + half;
    this.direction = 1;
  }

  update() {
    if (this.isSquashed) return;
    const position = this.axis === 'x' ? this.x : this.y;
    if (position >= this.max) this.direction = -1;
    else if (position <= this.min) this.direction = 1;

    const velocity = this.direction * speed;
    if (this.axis === 'x') {
      this.body.setVelocity(velocity, 0);
      this.setFlipX(this.direction > 0);
    } else {
      this.body.setVelocity(0, velocity);
    }
  }

  squash() {
    this.isSquashed = true;
    this.body.enable = false;
    this.anims.stop();
    this.scene.tweens.add({
      targets: this,
      scaleY: 0.15,
      alpha: 0,
      duration: 260,
      onComplete: () => this.destroy(),
    });
  }
}
