import { tileSize, tileIds, customDecor } from '../config/constants.js';

const emptyTile = -1;

const spawnChars = {
  P: 'player',
  o: 'bone',
  c: 'checkpoint',
  e: 'enemy',
  D: 'dog',
  M: 'guard',
  '^': 'spikes',
};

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
        spawns.push({ type: spawnChars[cell], ...center });
      } else if (npcKeys[cell]) {
        spawns.push({ type: 'npc', key: npcKeys[cell], ...center });
      } else if (customDecor[cell]) {
        decor.push({ ...center, texture: customDecor[cell] });
      } else if (tileIds.decor[cell] !== undefined) {
        decor.push({ ...center, frame: tileIds.decor[cell], isCloud: cell === 'k' });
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
    if (item.isCloud) image.setAlpha(0.35).setDepth(-3);
  });
}
