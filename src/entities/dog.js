// Chorizo, con corona de carton. Meta del nivel: meneando la cola, esperando.
export class Dog extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'dogIdle');
    scene.add.existing(this);
    scene.physics.add.existing(this, true); // cuerpo estatico
    this.setDepth(4);
    this.anims.play('dogWag');
    this.crown = scene.add.image(x + 6, y - 4, 'crown').setDepth(5);
  }

  celebrate() {
    this.scene.tweens.add({
      targets: this.crown,
      y: this.crown.y - 8,
      duration: 160,
      yoyo: true,
      repeat: 5,
      ease: 'Quad.easeOut',
    });
  }
}
