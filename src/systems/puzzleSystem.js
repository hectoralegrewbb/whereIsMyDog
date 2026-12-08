import { haptics } from './haptics.js';

// Placas de presion, compuertas y cerraduras. Una compuerta se abre cuando
// TODAS las placas de su mismo grupo estan presionadas (por Nacho o por una caja).
export class PuzzleSystem {
  constructor(scene) {
    this.scene = scene;
    this.plates = [];
    this.gates = [];
    this.locks = [];
    this.hasKey = false;
    this.openedGroups = new Set();
  }

  addPlate(sprite, group) {
    this.plates.push({ sprite, group, pressed: false });
  }

  addGate(sprite, group) {
    this.gates.push({ sprite, group, isOpen: false });
  }

  addLock(sprite) {
    this.locks.push({ sprite, isOpen: false });
  }

  update(player, crates) {
    const carriers = [player, ...crates].filter((c) => c.body && !c.isDead);
    this.plates.forEach((plate) => this.updatePlate(plate, carriers));
    this.gates.forEach((gate) => this.updateGate(gate));
    if (this.hasKey) this.locks.forEach((lock) => this.updateLock(lock, player));
  }

  updatePlate(plate, carriers) {
    const zone = plate.sprite.getBounds();
    zone.y += 8;
    zone.height = 8;
    const wasPressed = plate.pressed;
    plate.pressed = carriers.some((c) => {
      const b = c.body;
      return b.right > zone.x + 2 && b.left < zone.right - 2 && b.bottom >= zone.y && b.bottom <= zone.bottom + 2 && b.top < zone.y;
    });
    if (plate.pressed !== wasPressed) {
      plate.sprite.setTexture(plate.pressed ? 'plateDown' : 'plateUp');
      this.scene.sfx.play('checkpoint');
    }
  }

  updateGate(gate) {
    const group = this.plates.filter((p) => p.group === gate.group);
    const shouldOpen = group.length > 0 && group.every((p) => p.pressed);
    if (shouldOpen === gate.isOpen) return;
    if (!shouldOpen) {
      const area = gate.sprite.getBounds();
      const blocked = [this.scene.player, ...this.scene.world.crates.getChildren()].some(c => c.body?.enable && c.body.right > area.left && c.body.left < area.right && c.body.bottom > area.top && c.body.top < area.bottom);
      if (blocked) return;
    }
    gate.isOpen = shouldOpen;
    gate.sprite.body.enable = !shouldOpen;
    gate.sprite.setAlpha(shouldOpen ? 0.18 : 1);
  }

  // La cerradura ocupa varios tiles: si Nacho tiene la llave y toca cualquiera, se abren todos.
  updateLock(_lock, player) {
    const pending = this.locks.filter((lock) => !lock.isOpen);
    const isNear = pending.some(
      (lock) => Phaser.Math.Distance.Between(player.x, player.y, lock.sprite.x, lock.sprite.y) < 26,
    );
    if (!isNear) return;
    pending.forEach((lock) => {
      lock.isOpen = true;
      lock.sprite.body.enable = false;
      this.scene.tweens.add({ targets: lock.sprite, alpha: 0, duration: 300 });
    });
    this.scene.sfx.play('win');
    haptics.play('unlock');
    this.scene.toast('*CLIC* La llave hizo su trabajo');
  }
}
