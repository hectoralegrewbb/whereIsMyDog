import { screenWidth, screenHeight, colors, physics } from './config/constants.js';
import { BootScene } from './scenes/bootScene.js';
import { TitleScene } from './scenes/titleScene.js';
import { GameScene } from './scenes/gameScene.js';
import { UIScene } from './scenes/uiScene.js';

const minWidth = screenWidth; // nunca mas angosto que 5:3
const maxWidth = 1400; // tope para pantallas muy alargadas

// El alto logico es fijo; el ancho se adapta a la proporcion de la pantalla del dispositivo
// para llenarla (celulares apaisados son ~2:1) en vez de dejar barras negras.
function computeWidth() {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const width = Math.round((screenHeight * aspect) / 2) * 2;
  return Math.min(maxWidth, Math.max(minWidth, width));
}

async function startGame() {
  // Esperar la fuente pixelada antes de crear texto
  try {
    await document.fonts.load('16px "Press Start 2P"');
  } catch (error) {
    console.warn('No se pudo cargar la fuente, se usa monospace', error);
  }

  const gameWidth = computeWidth();
  const showDebug = new URLSearchParams(window.location.search).has('debug');

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    width: gameWidth,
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

  // Al rotar el telefono cambia la proporcion: se recarga para rearmar la interfaz.
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (Math.abs(computeWidth() - gameWidth) > 120) window.location.reload();
    }, 400);
  });
}

startGame();
