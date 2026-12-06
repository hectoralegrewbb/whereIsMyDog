import { tileIds } from '../config/constants.js';
import { parseLevel, buildTilemap, buildDecor, buildGroundUnderlay } from './levelBuilder.js';
import { Player } from '../entities/player.js';
import { Npc } from '../entities/npc.js';
import { Patroller } from '../entities/patroller.js';
import { Dog } from '../entities/dog.js';

// Arma todo el mundo del nivel a partir del mapa ASCII y devuelve las entidades agrupadas.
export function buildWorld(scene, levelData) {
  const parsed = parseLevel(levelData);
  const groundLayer = buildTilemap(scene, parsed);
  buildGroundUnderlay(scene, parsed.terrain);
  buildDecor(scene, parsed.decor);

  const world = {
    groundLayer,
    pixelWidth: parsed.pixelWidth,
    pixelHeight: parsed.pixelHeight,
    spawn: null,
    player: null,
    dog: null,
    npcs: [],
    bones: scene.physics.add.group({ allowGravity: false, immovable: true }),
    enemies: scene.physics.add.group({ runChildUpdate: false }),
    spikes: scene.physics.add.staticGroup(),
    checkpoints: scene.physics.add.staticGroup(),
  };

  parsed.spawns.forEach((spawn) => spawnEntity(scene, world, spawn));
  return world;
}

const spawners = {
  player(scene, world, { x, y }) {
    world.spawn = { x, y };
    world.player = new Player(scene, x, y);
  },

  npc(scene, world, { x, y, key }) {
    world.npcs.push(new Npc(scene, x, y, key));
  },

  bone(scene, world, { x, y }) {
    const bone = world.bones.create(x, y, 'bone').setDepth(3);
    bone.body.setSize(10, 10);
    scene.tweens.add({
      targets: bone,
      y: y - 3,
      duration: 600 + Math.random() * 300,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  },

  enemy(scene, world, { x, y }) {
    const enemy = new Patroller(scene, x, y, world.groundLayer);
    world.enemies.add(enemy);
  },

  spikes(scene, world, { x, y }) {
    const spike = world.spikes.create(x, y, 'tiles', tileIds.spikes).setDepth(2);
    spike.body.setSize(12, 6);
    spike.body.setOffset(2, 10);
  },

  checkpoint(scene, world, { x, y }) {
    const flag = world.checkpoints.create(x, y, 'tiles', tileIds.checkpointOff).setDepth(2);
    flag.isActive = false;
  },

  guard(scene, world, { x, y }) {
    const guard = scene.add.sprite(x, y, 'tiles', 241).setDepth(3);
    guard.setFlipX(x < world.pixelWidth - 40);
    scene.tweens.add({ targets: guard, y: y + 1, duration: 500, yoyo: true, repeat: -1 });
  },

  dog(scene, world, { x, y }) {
    world.dog = new Dog(scene, x, y);
  },
};

function spawnEntity(scene, world, spawn) {
  const spawner = spawners[spawn.type];
  if (spawner) spawner(scene, world, spawn);
}
