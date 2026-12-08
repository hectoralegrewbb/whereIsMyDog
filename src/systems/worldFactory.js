import { dangerTint, tileIds } from '../config/constants.js';
import { parseLevel, buildTilemap, buildDecor, buildGroundUnderlay } from './levelBuilder.js';
import { Player } from '../entities/player.js';
import { Npc } from '../entities/npc.js';
import { Patroller } from '../entities/patroller.js';
import { Dog } from '../entities/dog.js';
import { MovingPlatform } from '../entities/movingPlatform.js';
import { FallingPlatform } from '../entities/fallingPlatform.js';
import { Dropper } from '../entities/dropper.js';
import { Flyer } from '../entities/flyer.js';
import { Shooter } from '../entities/shooter.js';
import { SpikeTrap } from '../entities/spikeTrap.js';
import { Crate } from '../entities/crate.js';
import { PuzzleSystem } from './puzzleSystem.js';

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
    movers: scene.physics.add.group({ allowGravity: false, immovable: true }),
    fallers: scene.physics.add.group({ allowGravity: false, immovable: true }),
    droppers: scene.physics.add.group({ allowGravity: false }),
    traps: scene.physics.add.group({ allowGravity: false }),
    projectiles: scene.physics.add.group({ allowGravity: false }),
    shooters: [],
    crates: scene.physics.add.group({ dragX: 900, maxVelocityX: 52, maxVelocityY: 400, collideWorldBounds: true }),
    gates: scene.physics.add.staticGroup(),
    exits: scene.physics.add.staticGroup(),
    keys: scene.physics.add.staticGroup(),
    puzzle: new PuzzleSystem(scene),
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

  enemy(scene, world, { x, y, kind }) {
    const enemy = new Patroller(scene, x, y, world.groundLayer, kind);
    world.enemies.add(enemy);
  },

  flyer(scene, world, { x, y, axis, tiles }) {
    const flyer = new Flyer(scene, x, y, axis, tiles);
    world.enemies.add(flyer);
    flyer.body.setAllowGravity(false);
  },

  mover(scene, world, { x, y, axis, tiles }) {
    world.movers.add(new MovingPlatform(scene, x, y, axis, tiles));
  },

  faller(scene, world, { x, y }) {
    world.fallers.add(new FallingPlatform(scene, x, y));
  },

  dropper(scene, world, { x, y }) {
    world.droppers.add(new Dropper(scene, x, y, world.groundLayer));
  },

  shooter(scene, world, { x, y, direction, mode }) {
    world.shooters.push(new Shooter(scene, x, y, direction, mode, world.projectiles));
  },

  trap(scene, world, { x, y, phase }) {
    world.traps.add(new SpikeTrap(scene, x, y, phase));
  },

  crate(scene, world, { x, y }) {
    world.crates.add(new Crate(scene, x, y));
  },

  plate(scene, world, { x, y, group }) {
    const plate = scene.add.image(x, y, 'plateUp').setDepth(2);
    world.puzzle.addPlate(plate, group);
  },

  gate(scene, world, { x, y, group }) {
    const gate = world.gates.create(x, y, 'gate').setDepth(3);
    world.puzzle.addGate(gate, group);
  },

  lock(scene, world, { x, y }) {
    const lock = world.gates.create(x, y, 'lock').setDepth(3);
    world.puzzle.addLock(lock);
  },

  key(scene, world, { x, y }) {
    const key = world.keys.create(x, y, 'tiles', tileIds.key).setDepth(3);
    scene.tweens.add({ targets: key, y: y - 3, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  },

  exit(scene, world, { x, y }) {
    world.exits.create(x, y, 'tiles', tileIds.exitDefault).setDepth(1);
  },

  spikes(scene, world, { x, y }) {
    const spike = world.spikes.create(x, y, 'tiles', tileIds.spikes).setDepth(2).setTint(dangerTint);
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
