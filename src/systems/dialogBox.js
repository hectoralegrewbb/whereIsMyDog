import { fontFamily, gameplay } from '../config/constants.js';
import { touchState } from './touchState.js';

const boxHeight = 150;
const margin = 24;

// Caja de dialogo con maquina de escribir. Se avanza con `advance()` (teclado desde el juego)
// o tocando la caja.
export class DialogBox {
  constructor(scene, sfx) {
    this.scene = scene;
    this.sfx = sfx;
    this.isOpen = false;
    this.lines = [];
    this.lineIndex = 0;
    this.onDone = null;
    this.openedAt = 0;
    this.typer = null;

    const { width } = scene.scale;
    const boxWidth = width - margin * 2;

    this.panel = scene.add
      .rectangle(margin, 0, boxWidth, boxHeight, 0x000000, 0.93)
      .setOrigin(0)
      .setStrokeStyle(4, 0xffffff)
      .setInteractive();
    this.nameText = scene.add.text(margin + 20, 0, '', {
      fontFamily,
      fontSize: '16px',
      color: '#000000',
      backgroundColor: '#ffffff',
      padding: { x: 10, y: 6 },
    });
    this.bodyText = scene.add.text(margin + 24, 0, '', {
      fontFamily,
      fontSize: '16px',
      color: '#ffffff',
      wordWrap: { width: boxWidth - 48 },
      lineSpacing: 12,
    });
    this.cursor = scene.add.rectangle(margin + boxWidth - 36, 0, 12, 12, 0xffffff).setOrigin(0);
    scene.tweens.add({ targets: this.cursor, alpha: 0.1, duration: 350, yoyo: true, repeat: -1 });

    this.parts = [this.panel, this.nameText, this.bodyText, this.cursor];
    this.parts.forEach((part) => part.setDepth(30).setVisible(false));
    this.panel.on('pointerdown', () => this.advance());
  }

  open(lines, onDone, anchor = 'bottom') {
    this.lines = lines;
    this.lineIndex = 0;
    this.onDone = onDone;
    this.isOpen = true;
    this.openedAt = this.scene.time.now;
    touchState.locked = true;

    this.place(anchor);
    this.parts.forEach((part) => part.setVisible(true));
    this.showLine();
  }

  place(anchor) {
    const top = anchor === 'top' ? margin : this.scene.scale.height - boxHeight - margin;
    this.panel.setY(top);
    this.nameText.setY(top - 16);
    this.bodyText.setY(top + 34);
    this.cursor.setY(top + boxHeight - 30);
  }

  showLine() {
    const { who, text } = this.lines[this.lineIndex];
    this.nameText.setText(who);
    this.bodyText.setText('');
    this.cursor.setVisible(false);
    this.fullText = text;
    this.shownChars = 0;

    this.stopTyping();
    this.typer = this.scene.time.addEvent({
      delay: gameplay.typewriterMsPerChar,
      repeat: text.length - 1,
      callback: () => this.typeNextChar(),
    });
  }

  typeNextChar() {
    this.shownChars += 1;
    this.bodyText.setText(this.fullText.slice(0, this.shownChars));
    if (this.shownChars % 2 === 0) this.sfx.blip();
    if (this.shownChars >= this.fullText.length) this.finishTyping();
  }

  finishTyping() {
    this.stopTyping();
    this.bodyText.setText(this.fullText);
    this.shownChars = this.fullText.length;
    this.cursor.setVisible(true);
  }

  stopTyping() {
    if (this.typer) {
      this.typer.remove(false);
      this.typer = null;
    }
  }

  advance() {
    if (!this.isOpen) return;
    if (this.scene.time.now - this.openedAt < gameplay.dialogOpenCooldownMs) return;

    if (this.shownChars < this.fullText.length) {
      this.finishTyping();
      return;
    }
    this.lineIndex += 1;
    if (this.lineIndex >= this.lines.length) {
      this.close();
    } else {
      this.showLine();
    }
  }

  close() {
    this.stopTyping();
    this.isOpen = false;
    touchState.locked = false;
    this.parts.forEach((part) => part.setVisible(false));
    const done = this.onDone;
    this.onDone = null;
    if (done) done();
  }
}
