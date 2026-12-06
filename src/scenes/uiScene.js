import { colors, events, fontFamily, gameplay } from '../config/constants.js';
import { uiText } from '../data/dialogues.js';
import { DialogBox } from '../systems/dialogBox.js';
import { TouchControls } from '../systems/touchControls.js';
import { Sfx } from '../systems/sfx.js';
import { touchState } from '../systems/touchState.js';

// Capa de interfaz: HUD, dialogos, avisos y controles tactiles.
// Se comunica con GameScene solo por eventos (game.events).
export class UIScene extends Phaser.Scene {
  constructor() {
    super('ui');
  }

  create() {
    const { width, height } = this.scale;
    Object.assign(touchState, { left: false, right: false, jump: false, action: false, locked: false });
    this.sfx = new Sfx(this);
    this.dialog = new DialogBox(this, this.sfx);

    this.boneIcon = this.add.image(40, 38, 'bone').setScale(2.5).setDepth(10);
    this.boneText = this.addHudText(72, 38, '0/0', 0);
    this.deathText = this.addHudText(width - 24, 38, '', 1);

    this.toastText = this.add
      .text(width / 2, 96, '', {
        fontFamily,
        fontSize: '14px',
        color: '#000000',
        backgroundColor: '#ffffff',
        padding: { x: 12, y: 8 },
        align: 'center',
        wordWrap: { width: width - 120 },
      })
      .setOrigin(0.5)
      .setDepth(15)
      .setAlpha(0);

    this.touchControls = this.sys.game.device.input.touch ? new TouchControls(this) : null;
    this.levelClearLayer = this.createLevelClearLayer(width, height);

    this.registerEvents();
    this.game.events.emit(events.uiReady);
  }

  addHudText(x, y, text, originX) {
    return this.add
      .text(x, y, text, { fontFamily, fontSize: '16px', color: colors.white })
      .setOrigin(originX, 0.5)
      .setDepth(10);
  }

  registerEvents() {
    const bus = this.game.events;
    const handlers = {
      [events.dialogOpen]: (lines, onDone, anchor) => this.dialog.open(lines, onDone, anchor),
      [events.dialogAdvance]: () => this.dialog.advance(),
      [events.toast]: (text) => this.showToast(text),
      [events.hud]: (hud) => this.updateHud(hud),
      [events.levelClear]: (summary) => this.showLevelClear(summary),
    };
    Object.entries(handlers).forEach(([name, handler]) => bus.on(name, handler));

    this.events.once('shutdown', () => {
      Object.entries(handlers).forEach(([name, handler]) => bus.off(name, handler));
      touchState.locked = false;
    });
  }

  update() {
    if (this.touchControls) this.touchControls.update();
  }

  updateHud({ bones, totalBones, deaths }) {
    this.boneText.setText(`${bones}/${totalBones}`);
    this.deathText.setText(`${uiText.deathsLabel}: ${deaths}`);
  }

  showToast(text) {
    this.toastText.setText(text);
    this.tweens.killTweensOf(this.toastText);
    this.toastText.setAlpha(1);
    this.tweens.add({ targets: this.toastText, alpha: 0, delay: 1800, duration: 400 });
  }

  createLevelClearLayer(width, height) {
    const shade = this.add.rectangle(0, 0, width, height, 0x000000, 0.85).setOrigin(0);
    const title = this.add
      .text(width / 2, 190, uiText.levelClear, { fontFamily, fontSize: '36px', color: colors.white })
      .setOrigin(0.5);
    const stats = this.add
      .text(width / 2, 300, '', { fontFamily, fontSize: '20px', color: colors.white, align: 'center', lineSpacing: 18 })
      .setOrigin(0.5);
    const hint = this.add
      .text(width / 2, 430, uiText.restartHint, { fontFamily, fontSize: '14px', color: colors.dim })
      .setOrigin(0.5);

    const layer = this.add.container(0, 0, [shade, title, stats, hint]).setDepth(40).setVisible(false);
    layer.stats = stats;
    return layer;
  }

  showLevelClear({ bones, totalBones, deaths }) {
    this.levelClearLayer.stats.setText(
      `${uiText.bonesLabel}: ${bones}/${totalBones}\n${uiText.deathsLabel}: ${deaths}`,
    );
    this.levelClearLayer.setVisible(true);

    this.time.delayedCall(gameplay.endingFadeMs, () => {
      const restart = () => {
        this.scene.stop('game');
        this.scene.start('title');
      };
      this.input.keyboard.once('keydown', restart);
      this.input.once('pointerdown', restart);
    });
  }
}
