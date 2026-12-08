import { colors, fontFamily } from '../config/constants.js';
import { uiText } from '../data/dialogues.js';
import { firstLevelId } from '../data/levels.js';
import { resetRun } from '../systems/runState.js';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super('title');
  }

  create() {
    this.hasStarted = false;
    const { width, height } = this.scale;
    const centerX = width / 2;
    this.cameras.main.setBackgroundColor(colors.background);

    const [lineOne, lineTwo] = splitTitle(uiText.title);
    this.addText(centerX, 110, lineOne, 40);
    this.addText(centerX, 170, lineTwo, 40);

    this.add.sprite(centerX - 90, 320, 'nachoIdle').setScale(7);
    this.add.sprite(centerX + 90, 320, 'dogIdle').setScale(7).play('dogWag');
    this.add.image(centerX + 10, 330, 'bone').setScale(4);

    const prompt = this.addText(centerX, 440, uiText.subtitle, 16);
    this.tweens.add({ targets: prompt, alpha: 0.2, duration: 500, yoyo: true, repeat: -1 });

    this.addText(centerX, 495, 'Flechas o A D: mover   Espacio o W: saltar   E o Enter: hablar', 11, colors.dim);
    this.addText(centerX, 530, 'Arte: 1-Bit Platformer Pack por Kenney (CC0)', 10, colors.dim);

    this.input.keyboard.once('keydown', () => this.startGame());
    this.input.once('pointerdown', () => this.startGame());
  }

  addText(x, y, text, size, color = colors.white) {
    return this.add
      .text(x, y, text, { fontFamily, fontSize: `${size}px`, color, align: 'center' })
      .setOrigin(0.5);
  }

  startGame() {
    if (this.hasStarted) return;
    this.hasStarted = true;
    this.enterFullscreen();
    resetRun();
    this.scene.start('game', { levelId: firstLevelId });
  }
}

// Pantalla completa + apaisado en celulares (Android). iOS Safari no lo permite: se ignora el error.
TitleScene.prototype.enterFullscreen = function enterFullscreen() {
  if (!this.sys.game.device.input.touch) return;
  try {
    const root = document.documentElement;
    if (!document.fullscreenElement && root.requestFullscreen) root.requestFullscreen().catch(() => {});
    if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
  } catch (error) {
    // Sin soporte: el juego sigue funcionando en ventana normal.
  }
};

// Parte el titulo en dos lineas para que entre en pantalla
function splitTitle(title) {
  const words = title.split(' ');
  const middle = Math.ceil(words.length / 2);
  return [words.slice(0, middle).join(' '), words.slice(middle).join(' ')];
}
