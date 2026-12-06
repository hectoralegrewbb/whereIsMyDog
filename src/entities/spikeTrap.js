import { dangerTint, hazards, tileIds } from '../config/constants.js';

const fullHeight = 16;
const peekHeight = 3;

// Pinchos que salen del piso. Pista: los tres puntitos rojos en el suelo marcan la trampa y,
// justo antes de salir, la punta asoma y tiembla. `phase` (0..1) desfasa el ciclo.
export class SpikeTrap extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, phase = 0) {
    super(scene, x, y, 'tiles', tileIds.spikes);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setAllowGravity(false);
    this.body.setSize(12, 12);
    this.body.setOffset(2, 4);
    this.setDepth(2).setTint(dangerTint);

    this.home = { x, y };
    this.phase = phase;
    this.cycleMs = hazards.trapHiddenMs + hazards.trapWarnMs + hazards.trapUpMs;
    this.clock = phase * this.cycleMs;

    this.drawVent(scene, x, y);
    this.apply('hidden');
  }

  drawVent(scene, x, y) {
    this.vent = scene.add.graphics({ fillStyle: { color: dangerTint, alpha: 0.9 } }).setDepth(1);
    [-5, -1, 3].forEach((dx) => this.vent.fillRect(x + dx, y + 6, 2, 2));
  }

  isDeadly() {
    return this.state === 'up';
  }

  update(delta) {
    this.clock = (this.clock + delta) % this.cycleMs;
    const { trapHiddenMs, trapWarnMs } = hazards;
    if (this.clock < trapHiddenMs) this.apply('hidden');
    else if (this.clock < trapHiddenMs + trapWarnMs) this.apply('warning');
    else this.apply('up');
  }

  apply(state) {
    if (state === 'warning') this.x = this.home.x + (Math.floor(this.clock / 50) % 2 ? 0.7 : -0.7);
    else this.x = this.home.x;
    if (state === this.state) return;
    this.state = state;
    const height = { hidden: 0, warning: peekHeight, up: fullHeight }[state];
    this.setVisible(height > 0);
    this.setCrop(0, fullHeight - height, fullHeight, height);
    this.body.enable = state === 'up';
  }

  // Tras morir arranca desde el principio de su ciclo (oculto).
  resetNow() {
    this.clock = this.phase * this.cycleMs;
    this.state = null;
    this.apply('hidden');
  }
}
