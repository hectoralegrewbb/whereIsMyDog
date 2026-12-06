import { hazards } from '../config/constants.js';

// Plataforma que tiembla cuando la pisas y cae. Reaparece despues de `fallerRespawnMs`.
// Usa un reloj propio (update) en vez de timers sueltos, asi el ciclo siempre se completa.
export class FallingPlatform extends Phaser.Physics.Arcade.Image {
  constructor(scene, x, y) {
    super(scene, x, y, 'platform');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setAllowGravity(false);
    this.body.setImmovable(true);
    this.body.checkCollision.down = false;
    this.body.checkCollision.left = false;
    this.body.checkCollision.right = false;
    this.setDepth(2);

    this.home = { x, y };
    this.state = 'idle';
    this.clock = 0;

    // Contorno fantasma: marca donde va a volver cuando la plataforma cae.
    this.ghost = scene.add
      .rectangle(x, y, 32, 8)
      .setStrokeStyle(1, 0xffffff, 0.45)
      .setFillStyle(0xffffff, 0.06)
      .setDepth(1)
      .setVisible(false);
  }

  trigger() {
    if (this.state !== 'idle') return;
    this.state = 'shaking';
    this.clock = 0;
  }

  update(delta) {
    if (this.state === 'idle') return;
    this.clock += delta;

    if (this.state === 'shaking') {
      this.x = this.home.x + (Math.floor(this.clock / 45) % 2 ? 1 : -1);
      if (this.clock >= hazards.fallerShakeMs) this.fall();
    } else if (this.state === 'falling') {
      if (this.clock >= hazards.fallerFallMs) this.hide();
    } else if (this.state === 'gone') {
      this.ghost.setAlpha(0.6 + 0.4 * Math.sin(this.clock / 120));
      if (this.clock >= hazards.fallerRespawnMs) this.respawn();
    }
  }

  fall() {
    this.state = 'falling';
    this.clock = 0;
    this.x = this.home.x;
    this.body.setAllowGravity(true);
  }

  hide() {
    this.state = 'gone';
    this.clock = 0;
    this.body.enable = false;
    this.setVisible(false);
    this.ghost.setVisible(true);
  }

  respawn() {
    this.body.enable = true;
    this.body.reset(this.home.x, this.home.y);
    this.body.setAllowGravity(false);
    this.body.setVelocity(0, 0);
    this.setVisible(true);
    this.ghost.setVisible(false);
    this.state = 'idle';
    this.clock = 0;
    // Parpadeo corto para que se note que volvio.
    this.scene.tweens.add({ targets: this, alpha: { from: 0.2, to: 1 }, duration: 100, repeat: 3 });
  }

  // Vuelve a su lugar ya mismo (por ejemplo, cuando Nacho reaparece).
  resetNow() {
    this.scene.tweens.killTweensOf(this);
    this.setAlpha(1);
    this.respawn();
  }
}
