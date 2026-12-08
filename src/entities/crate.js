// Caja empujable. Pesa lo suficiente para frenarse sola (drag alto) y activa placas.
export class Crate extends Phaser.Physics.Arcade.Image {
  constructor(scene, x, y) {
    super(scene, x, y, 'crate');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    // El sprite mide 16 px, igual que un hueco de placa. Dejar 2 px
    // de holgura por lado evita que la caja quede apoyada en los bordes.
    this.body.setSize(12, 16);
    this.body.setOffset(2, 0);
    this.body.setDragX(900);
    this.body.setMaxVelocity(52, 400);
    this.setCollideWorldBounds(true);
    this.setDepth(3);
    this.home = { x, y };
  }

  // Si se cae del mundo vuelve a su lugar, para que el puzzle no quede sin solucion.
  update(worldHeight) {
    if (this.y > worldHeight + 24) {
      this.body.reset(this.home.x, this.home.y);
    }
  }
}
