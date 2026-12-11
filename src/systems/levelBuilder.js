import { tileSize, tileIds, customDecor } from '../config/constants.js';

const emptyTile = -1;
const groundedDecor = new Set(['f', 'p']);

// Caracter del mapa -> entidad. Ver la leyenda en levelOne.js.
const spawnChars = {
  P: { type: 'player' },
  o: { type: 'bone' },
  c: { type: 'checkpoint' },
  e: { type: 'enemy', kind: 'skull' },
  z: { type: 'enemy', kind: 'spiky' },
  y: { type: 'flyer', axis: 'x', tiles: 4 },
  Y: { type: 'flyer', axis: 'y', tiles: 3 },
  '^': { type: 'spikes' },
  D: { type: 'dog' },
  M: { type: 'guard' },
  X: { type: 'exit' },
  H: { type: 'mover', axis: 'x', tiles: 5 },
  W: { type: 'mover', axis: 'x', tiles: 3 },
  V: { type: 'mover', axis: 'y', tiles: 5 },
  F: { type: 'faller' },
  R: { type: 'dropper' },
  q: { type: 'shooter', direction: -1, mode: 'straight' },
  Q: { type: 'shooter', direction: 1, mode: 'straight' },
  u: { type: 'shooter', direction: -1, mode: 'lob' },
  U: { type: 'shooter', direction: 1, mode: 'lob' },
  s: { type: 'trap', phase: 0 },
  S: { type: 'trap', phase: 0.5 },
  C: { type: 'crate' },
  K: { type: 'key' },
  L: { type: 'lock' },
  b: { type: 'plate', group: 'b' },
  n: { type: 'plate', group: 'n' },
  j: { type: 'plate', group: 'j' },
  G: { type: 'gate', group: 'b' },
  N: { type: 'gate', group: 'n' },
  J: { type: 'gate', group: 'j' },
};

// Plataformas de 2 tiles de ancho: el centro queda entre el tile marcado y el siguiente,
// y la superficie a ras del borde superior del tile.
const wideTypes = new Set(['mover', 'faller']);


// Parsea el mapa ASCII a datos puros (sin tocar Phaser).
// Devuelve: terrain (grilla de indices de tile), decor y spawns (posiciones en pixeles, centro del tile).
export function parseLevel(levelData) {
  const rows = levelData.map;
  const npcKeys = levelData.npcKeys || {};
  const height = rows.length;
  const width = Math.max(...rows.map((row) => row.length));
  const cellAt = (x, y) => (rows[y] && rows[y][x]) || '.';
  const isSolid = (x, y) => cellAt(x, y) === '#';

  const terrain = [];
  const decor = [];
  const spawns = [];

  for (let y = 0; y < height; y += 1) {
    const terrainRow = [];
    for (let x = 0; x < width; x += 1) {
      const cell = cellAt(x, y);
      terrainRow.push(pickTerrainTile(cell, x, y, isSolid));

      const center = { x: x * tileSize + tileSize / 2, y: y * tileSize + tileSize / 2 };
      if (spawnChars[cell]) {
        const spawn = { ...spawnChars[cell], ...center };
        if (wideTypes.has(spawn.type)) {
          spawn.x += tileSize / 2;
          spawn.y -= tileSize / 2 - 4;
        }
        spawns.push(spawn);
      } else if (npcKeys[cell]) {
        spawns.push({ type: 'npc', key: npcKeys[cell], ...center });
      } else if (customDecor[cell]) {
        decor.push({ ...center, texture: customDecor[cell] });
      } else if (tileIds.decor[cell] !== undefined) {
        const support = cellAt(x, y + 1);
        const footGap = groundedDecor.has(cell) && (support === '#' || support === '=') ? 1 : 0;
        decor.push({ ...center, frame: tileIds.decor[cell], isCloud: cell === 'k', footGap });
      }
    }
    terrain.push(terrainRow);
  }

  return {
    terrain,
    decor,
    spawns,
    tilesWide: width,
    tilesHigh: height,
    pixelWidth: width * tileSize,
    pixelHeight: height * tileSize,
  };
}

function pickTerrainTile(cell, x, y, isSolid) {
  if (cell === '=') return tileIds.oneWay;
  if (cell !== '#') return emptyTile;

  const isTop = !isSolid(x, y - 1);
  const hasLeft = isSolid(x - 1, y);
  const hasRight = isSolid(x + 1, y);

  if (isTop) {
    if (!hasLeft) return tileIds.groundTopLeft;
    if (!hasRight) return tileIds.groundTopRight;
    return tileIds.groundTop;
  }
  if (!hasLeft) return tileIds.groundLeft;
  if (!hasRight) return tileIds.groundRight;
  return tileIds.groundFill;
}

// Crea el tilemap de Phaser con colisiones. Devuelve la capa de suelo.
export function buildTilemap(scene, parsed) {
  const map = scene.make.tilemap({
    data: parsed.terrain,
    tileWidth: tileSize,
    tileHeight: tileSize,
  });
  const tileset = map.addTilesetImage('tiles', 'tiles', tileSize, tileSize, 0, 1);
  const layer = map.createLayer(0, tileset, 0, 0);

  map.setCollision([
    tileIds.groundTop,
    tileIds.groundFill,
    tileIds.groundTopLeft,
    tileIds.groundTopRight,
    tileIds.groundLeft,
    tileIds.groundRight,
  ]);

  // Plataformas de un solo sentido: solo colisionan por arriba
  layer.forEachTile((tile) => {
    if (tile.index === tileIds.oneWay) tile.setCollision(false, false, true, false);
  });

  return layer;
}

// Fondo negro bajo el suelo para que se lea como masa solida contra el cielo gris
export function buildGroundUnderlay(scene, terrain) {
  const graphics = scene.add.graphics().setDepth(-1);
  graphics.fillStyle(0x000000, 1);
  terrain.forEach((row, y) => {
    row.forEach((tile, x) => {
      const isGround = tile !== emptyTile && tile !== tileIds.oneWay;
      if (isGround) graphics.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
    });
  });
}

export function buildDecor(scene, decor) {
  decor.forEach((item) => {
    const image = item.texture
      ? scene.add.image(item.x, item.y, item.texture).setDepth(-2)
      : scene.add.image(item.x, item.y, 'tiles', item.frame).setDepth(-2);
    if (item.footGap) image.setDisplayOrigin(image.displayOriginX, image.displayOriginY - item.footGap);
    if (item.isCloud) image.setAlpha(0.35).setDepth(-3);
  });
}
