import { screenWidth, screenHeight, colors, physics } from './config/constants.js';
import { BootScene } from './scenes/bootScene.js';
import { TitleScene } from './scenes/titleScene.js';
import { GameScene } from './scenes/gameScene.js';
import { UIScene } from './scenes/uiScene.js';

async function startGame() {
  // Esperar la fuente pixelada antes de crear texto
  try {
    await document.fonts.load('16px "Press Start 2P"');
  } catch (error) {
    console.warn('No se pudo cargar la fuente, se usa monospace', error);
  }

  const showDebug = new URLSearchParams(window.location.search).has('debug');

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: screenWidth,
    height: screenHeight,
    backgroundColor: colors.background,
    pixelArt: true,
    roundPixels: true,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    physics: {
      default: 'arcade',
      arcade: { gravity: { y: physics.gravity }, tileBias: 10, debug: showDebug },
    },
    scene: [BootScene, TitleScene, GameScene, UIScene],
  });

  window.game = game; // util para depurar desde la consola
}

startGame();
