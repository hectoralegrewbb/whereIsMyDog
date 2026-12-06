import { hazards, tileSize } from '../config/constants.js';

// Plataforma que va y viene entre dos puntos. Solo colisiona por arriba (se puede subir desde abajo).
// axis 'x': arranca a la izquierda y va hacia la derecha. axis 'y': arranca abajo y sube.
export class MovingPlatform extends Phaser.Physics.Arcade.Image {
  constructor(scene, x, y, axis, tiles) {
    super(scene, x, y, 'platform');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setAllowGravity(false);
    this.body.setImmovable(true);
    this.body.checkCollision.down = false;
    this.body.checkCollision.left = false;
    this.body.checkCollision.right = false;
    this.setDepth(2);

    this.axis = axis;
    const span = tiles * tileSize;
    this.min = axis === 'x' ? x : y - span;
    this.max = axis === 'x' ? x + span : y;
    this.direction = axis === 'x' ? 1 : -1;
    this.applyVelocity();
  }

  update() {
    const position = this.axis === 'x' ? this.x : this.y;
    if (position >= this.max) this.direction = -1;
    else if (position <= this.min) this.direction = 1;
    this.applyVelocity();
  }

  applyVelocity() {
    const speed = this.direction * hazards.moverSpeed;
    if (this.axis === 'x') this.body.setVelocity(speed, 0);
    else this.body.setVelocity(0, speed);
  }
}
