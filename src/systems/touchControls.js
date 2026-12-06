import { fontFamily } from '../config/constants.js';
import { touchState } from './touchState.js';
import { haptics } from './haptics.js';

const stickZoneRatio = 0.45;
const stickRadius = 64;
const stickDeadZone = 14;

// Controles para movil: joystick flotante a la izquierda (aparece donde apoyas el pulgar),
// boton de salto grande y boton de accion a la derecha. Hace polling de los punteros,
// asi que soporta multitouch. Cada boton da feedback visual y una vibracion corta.
export class TouchControls {
  constructor(scene) {
    this.scene = scene;
    scene.input.addPointer(3);
    this.activeIds = new Set();
    this.bindPointerTracking();

    const { width, height } = scene.scale;
    this.stickHome = { x: 120, y: height - 110 };
    this.stickPointerId = null;
    this.stickOrigin = { ...this.stickHome };

    this.createStick();
    this.buttons = [
      { key: 'jump', x: width - 100, y: height - 108, radius: 70, label: 'SALTO' },
      { key: 'action', x: width - 258, y: height - 70, radius: 48, label: 'HABLAR' },
    ].map((button) => this.createButton(button));
    this.createHapticsToggle(width, height);
  }

  // Rastrea los toques por eventos (no solo por `isDown`): si el sistema cancela un toque
  // (gesto de borde, cambio de app) los controles se sueltan en vez de quedarse trabados.
  bindPointerTracking() {
    const { input } = this.scene;
    input.on('pointerdown', (pointer) => this.activeIds.add(pointer.id));
    input.on('pointerup', (pointer) => this.activeIds.delete(pointer.id));
    input.on('pointerupoutside', (pointer) => this.activeIds.delete(pointer.id));
    input.on('gameout', () => this.releaseAll());

    const releaseIfNoTouches = (event) => {
      if (!event.touches || event.touches.length === 0) this.releaseAll();
    };
    this.nativeListeners = [
      ['touchend', releaseIfNoTouches],
      ['touchcancel', () => this.releaseAll()],
      ['blur', () => this.releaseAll()],
    ];
    this.nativeListeners.forEach(([name, handler]) => window.addEventListener(name, handler, { passive: true }));
    this.scene.events.once('shutdown', () => this.destroyListeners());
  }

  destroyListeners() {
    this.nativeListeners.forEach(([name, handler]) => window.removeEventListener(name, handler));
  }

  releaseAll() {
    this.activeIds.clear();
    this.stickPointerId = null;
    touchState.left = false;
    touchState.right = false;
    touchState.jump = false;
    touchState.action = false;
  }

  createStick() {
    this.stickBase = this.scene.add
      .circle(this.stickHome.x, this.stickHome.y, stickRadius, 0xffffff, 0.06)
      .setStrokeStyle(3, 0xffffff, 0.4)
      .setDepth(20);
    this.stickKnob = this.scene.add
      .circle(this.stickHome.x, this.stickHome.y, 28, 0xffffff, 0.25)
      .setStrokeStyle(3, 0xffffff, 0.7)
      .setDepth(21);
  }

  createButton(button) {
    const circle = this.scene.add
      .circle(button.x, button.y, button.radius, 0xffffff, 0.08)
      .setStrokeStyle(3, 0xffffff, 0.6)
      .setDepth(20);
    const label = this.scene.add
      .text(button.x, button.y, button.label, { fontFamily, fontSize: '12px', color: '#ffffff' })
      .setOrigin(0.5)
      .setAlpha(0.8)
      .setDepth(21);
    return { ...button, circle, label, wasPressed: false };
  }

  createHapticsToggle(width, height) {
    this.hapticsText = null;
    if (!haptics.isSupported()) return;
    this.hapticsText = this.scene.add
      .text(width / 2, height - 22, '', { fontFamily, fontSize: '10px', color: '#ffffff' })
      .setOrigin(0.5)
      .setAlpha(0.6)
      .setDepth(21)
      .setPadding(16, 8)
      .setInteractive();
    this.refreshHapticsLabel();
    this.hapticsText.on('pointerdown', () => {
      haptics.toggle();
      this.refreshHapticsLabel();
    });
  }

  refreshHapticsLabel() {
    this.hapticsText.setText(haptics.enabled ? 'VIBRACION: SI' : 'VIBRACION: NO');
  }

  updateStick(downPointers) {
    const { width } = this.scene.scale;
    let stick = downPointers.find((pointer) => pointer.id === this.stickPointerId);

    if (!stick || touchState.locked) {
      this.stickPointerId = null;
      stick = touchState.locked
        ? null
        : downPointers.find((pointer) => pointer.downX < width * stickZoneRatio && pointer.id !== this.stickPointerId);
      if (stick) {
        this.stickPointerId = stick.id;
        this.stickOrigin = { x: stick.downX, y: stick.downY };
        haptics.play('tap');
      }
    }

    if (!stick) {
      touchState.left = false;
      touchState.right = false;
      this.stickOrigin = { ...this.stickHome };
      this.drawStick(0, 0, false);
      return;
    }

    const dx = stick.x - this.stickOrigin.x;
    const dy = stick.y - this.stickOrigin.y;
    touchState.left = dx < -stickDeadZone;
    touchState.right = dx > stickDeadZone;
    this.drawStick(dx, dy, true);
  }

  drawStick(dx, dy, isActive) {
    const distance = Math.hypot(dx, dy);
    const scale = distance > stickRadius ? stickRadius / distance : 1;
    this.stickBase.setPosition(this.stickOrigin.x, this.stickOrigin.y).setFillStyle(0xffffff, isActive ? 0.14 : 0.06);
    this.stickKnob
      .setPosition(this.stickOrigin.x + dx * scale, this.stickOrigin.y + dy * scale)
      .setFillStyle(0xffffff, isActive ? 0.5 : 0.25);
  }

  // Cada dedo cuenta para un solo boton (el mas cercano), asi no se apretan dos a la vez.
  nearestButton(pointer) {
    let best = null;
    let bestDistance = Infinity;
    this.buttons.forEach((button) => {
      const distance = Phaser.Math.Distance.Between(pointer.x, pointer.y, button.x, button.y);
      if (distance <= button.radius * 1.15 && distance < bestDistance) {
        best = button;
        bestDistance = distance;
      }
    });
    return best;
  }

  update() {
    const downPointers = this.scene.input.manager.pointers.filter(
      (pointer) => pointer.isDown && this.activeIds.has(pointer.id),
    );
    this.updateStick(downPointers);
    const freePointers = downPointers.filter((pointer) => pointer.id !== this.stickPointerId);
    const pressedKeys = new Set(freePointers.map((pointer) => this.nearestButton(pointer)?.key));
    this.buttons.forEach((button) => this.updateButton(button, pressedKeys.has(button.key)));
  }

  updateButton(button, isPressed) {
    // Los botones tambien funcionan con un dialogo abierto: sirven para avanzar el texto.
    if (isPressed && !button.wasPressed) haptics.play('tap');
    button.wasPressed = isPressed;
    touchState[button.key] = isPressed;
    button.circle.setFillStyle(0xffffff, isPressed ? 0.4 : 0.08).setScale(isPressed ? 0.92 : 1);
    button.label.setScale(isPressed ? 0.92 : 1).setAlpha(isPressed ? 1 : 0.8);
  }
}
