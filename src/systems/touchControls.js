import { fontFamily } from '../config/constants.js';
import { touchState } from './touchState.js';

const buttonRadius = 56;

// Botones en pantalla para movil. Hace polling de los punteros activos, asi que
// soporta multitouch y deslizar el dedo de un boton a otro.
export class TouchControls {
  constructor(scene) {
    this.scene = scene;
    scene.input.addPointer(3);

    const { width, height } = scene.scale;
    const baseY = height - 84;
    this.buttons = [
      { key: 'left', x: 86, y: baseY, label: '<' },
      { key: 'right', x: 224, y: baseY, label: '>' },
      { key: 'action', x: width - 234, y: baseY, label: 'HABLAR' },
      { key: 'jump', x: width - 86, y: baseY, label: 'SALTO' },
    ].map((button) => this.createButton(button));
  }

  createButton(button) {
    const circle = this.scene.add
      .circle(button.x, button.y, buttonRadius, 0xffffff, 0.08)
      .setStrokeStyle(3, 0xffffff, 0.6)
      .setDepth(20);
    const isArrow = button.label.length === 1;
    this.scene.add
      .text(button.x, button.y, button.label, {
        fontFamily,
        fontSize: isArrow ? '32px' : '12px',
        color: '#ffffff',
      })
      .setOrigin(0.5)
      .setAlpha(0.8)
      .setDepth(21);
    return { ...button, circle };
  }

  update() {
    const pointers = this.scene.input.manager.pointers;

    this.buttons.forEach((button) => {
      const isPressed =
        !touchState.locked &&
        pointers.some(
          (pointer) =>
            pointer.isDown &&
            Phaser.Math.Distance.Between(pointer.x, pointer.y, button.x, button.y) <= buttonRadius * 1.2,
        );
      touchState[button.key] = isPressed;
      button.circle.setFillStyle(0xffffff, isPressed ? 0.35 : 0.08);
    });
  }
}
