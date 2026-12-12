// Constantes globales del juego. Un solo lugar para tunear.

export const tileSize = 16;
export const worldZoom = 4;

// Resolucion de pantalla: 15x9 tiles visibles a zoom 4
export const screenWidth = 960;
export const screenHeight = 576;

export const colors = {
  background: '#1c1c1c',
  white: '#ffffff',
  dim: '#8a8a8a',
};

export const fontFamily = '"Press Start 2P", monospace';

export const dangerTint = 0xff5e4d;

export const physics = {
  gravity: 740,
  maxSpeed: 96,
  acceleration: 860,
  airAcceleration: 640,
  drag: 1050,
  airDrag: 280,
  stompBounce: -195,
  respawnGraceMs: 1200,
  jumpVelocity: -272,
  jumpCutFactor: 0.45,
  apexThreshold: 38,       // Velocidad Y cerca de 0 donde se reduce gravedad
  apexGravityFactor: 0.65, // Flotabilidad extra en la cima del salto
  coyoteMs: 115,
  jumpBufferMs: 130,
  maxFallSpeed: 340,
};

export const playerBody = { width: 8, height: 13, offsetX: 4, offsetY: 3 };

export const hazards = {
  moverSpeed: 36,
  fallerShakeMs: 450,
  fallerFallMs: 700,
  fallerRespawnMs: 2600,
  trapHiddenMs: 2200,
  trapWarnMs: 800,
  trapUpMs: 1300,
  dropperTriggerX: 46,
  dropperWarnMs: 380,
  dropperFallSpeed: 370,
  dropperRiseSpeed: 45,
  dropperRestMs: 700,
  bulletSpeed: 58,
  lobSpeedX: 62,
  lobSpeedY: -170,
  shooterIntervalMs: 1750,
  shooterWarnMs: 260,
  shooterRange: 190,
};

export const gameplay = {
  respawnDelayMs: 650,
  dialogOpenCooldownMs: 180,
  typewriterMsPerChar: 22,
  interactRadius: 22,
  endingFadeMs: 1200,
};

export const events = {
  dialogOpen: 'ui:dialogOpen',
  dialogAdvance: 'ui:dialogAdvance',
  toast: 'ui:toast',
  hud: 'ui:hud',
  levelClear: 'ui:levelClear',
  uiReady: 'ui:ready',
};

export const tileIds = {
  groundTop: 116,
  groundFill: 136,
  groundTopLeft: 115,
  groundTopRight: 118,
  groundLeft: 135,
  groundRight: 138,
  oneWay: 45,
  spikes: 183,
  hintIcon: 7,
  checkpointOff: 76,
  checkpointOn: 77,
  enemyFrames: [280, 281],
  spikyFrames: [300, 301],
  flyerFrames: [264, 265],
  dropper: 10,
  key: 96,
  shooter: 386,
  lobber: 385,
  exitDefault: 56,
  decor: {
    f: 17,
    T: 33,
    m: 53,
    g: 18,
    w: 205,
    k: 13,
    v: 12,
    p: 16,
    l: 35,
  },
};

export const npcVisuals = {
  hongo: { texture: 'tiles', frame: 54 },
  cartel: { texture: 'tiles', frame: 206 },
  calavera: { texture: 'tiles', frame: 240 },
  arbol: { texture: 'tiles', frame: 34 },
  bicho: { texture: 'tiles', frame: 260 },
  fantasma: { texture: 'tiles', frame: 320, bob: true },
  hamburguesa: { texture: 'tiles', frame: 360 },
  capataz: { texture: 'tiles', frame: 262, footGap: 1 },
  fila: { texture: 'tiles', frame: 244, footGap: 2 },
  sapo: { texture: 'tiles', frame: 366 },
  alfombra: { texture: 'rug', bob: false },
  puerta: { texture: 'tiles', frame: 56, bob: false },
};

export const customDecor = { r: 'rug', B: 'bowl' };
