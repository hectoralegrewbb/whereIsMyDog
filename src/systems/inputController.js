import { touchState } from './touchState.js';

// Unifica teclado y botones tactiles en un snapshot por frame.
// Llamar a read() una sola vez por frame (calcula los flancos de pulsacion).
export class InputController {
  constructor(scene) {
    this.keys = scene.input.keyboard.addKeys({
      left: 'LEFT',
      leftAlt: 'A',
      right: 'RIGHT',
      rightAlt: 'D',
      up: 'UP',
      upAlt: 'W',
      space: 'SPACE',
      jumpAlt: 'Z',
      action: 'E',
      actionAlt: 'ENTER',
    });
    this.previous = { jump: false, action: false };
  }

  read() {
    const { keys } = this;
    const left = keys.left.isDown || keys.leftAlt.isDown || touchState.left;
    const right = keys.right.isDown || keys.rightAlt.isDown || touchState.right;
    const jump =
      keys.up.isDown || keys.upAlt.isDown || keys.space.isDown || keys.jumpAlt.isDown || touchState.jump;
    const action = keys.action.isDown || keys.actionAlt.isDown || touchState.action;

    const snapshot = {
      moveX: (right ? 1 : 0) - (left ? 1 : 0),
      jumpHeld: jump,
      jumpPressed: jump && !this.previous.jump,
      jumpReleased: !jump && this.previous.jump,
      actionPressed: action && !this.previous.action,
    };
    this.previous = { jump, action };
    return snapshot;
  }
}
