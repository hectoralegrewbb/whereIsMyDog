import { dangerTint } from '../config/constants.js';
const speed = 22;
const patrolRadius = 56;

const kinds = {
  skull: { anim: 'enemyWalk', frame: 280, stompable: true },
  spiky: { anim: 'spikyWalk', frame: 300, stompable: false },
};

// Enemigo que camina de un lado a otro: da la vuelta en paredes, bordes y al llegar al limite de su zona.
// 'skull' se puede pisar; 'spiky' no (hay que esquivarlo).
export class Patroller extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, groundLayer, kind = 'skull') {
    const config = kinds[kind];
    super(scene, x, y, 'tiles', config.frame);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.groundLayer = groundLayer;
    this.homeX = x;
    this.direction = -1;
    this.isSquashed = false;
    this.stompable = config.stompable;

    this.body.setSize(12, 12);
    this.body.setOffset(2, 4);
    this.setDepth(3);
    this.setTint(dangerTint);
    this.anims.play(config.anim);
  }

  update() {
    if (this.isSquashed) return;

    if (this.body.blocked.down && this.shouldTurn()) this.direction *= -1;
    this.setVelocityX(this.direction * speed);
    this.setFlipX(this.direction > 0);
  }

  shouldTurn() {
    const lookAhead = this.direction * (this.body.halfWidth + 2);
    const groundAhead = this.groundLayer.getTileAtWorldXY(this.x + lookAhead, this.body.bottom + 2);
    const hitWall =
      (this.direction < 0 && this.body.blocked.left) || (this.direction > 0 && this.body.blocked.right);
    const offset = this.x - this.homeX;
    const tooFar = Math.abs(offset) > patrolRadius && Math.sign(offset) === this.direction;
    return !groundAhead || hitWall || tooFar;
  }

  squash() {
    this.isSquashed = true;
    this.body.enable = false;
    this.anims.stop();
    this.scene.tweens.add({
      targets: this,
      scaleY: 0.15,
      y: this.y + 6,
      alpha: 0,
      duration: 260,
      onComplete: () => this.destroy(),
    });
  }
}
