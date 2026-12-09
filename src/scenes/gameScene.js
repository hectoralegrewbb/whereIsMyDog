import { colors, events, gameplay, tileIds, worldZoom } from '../config/constants.js';
import { levels, firstLevelId, totalRunBones } from '../data/levels.js';
import {
  levelIntros,
  npcDialogues,
  boneLines,
  checkpointLines,
  deathLines,
  deathMilestones,
  endingLines,
  levelOutros,
} from '../data/dialogues.js';
import { InputController } from '../systems/inputController.js';
import { InteractionSystem } from '../systems/interactionSystem.js';
import { buildWorld } from '../systems/worldFactory.js';
import { Sfx } from '../systems/sfx.js';
import { runState } from '../systems/runState.js';
import { PixelEffects } from '../systems/pixelEffects.js';
import { haptics } from '../systems/haptics.js';
import { touchState } from '../systems/touchState.js';

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

export class GameScene extends Phaser.Scene {
  constructor() {
    super('game');
  }

  init(data) {
    this.levelId = (data && data.levelId) || firstLevelId;
    this.levelData = levels[this.levelId];
  }

  create() {
    this.state = { dialogOpen: false, finished: false, leaving: false };
    this.resetTouchLocks();
    this.sfx = new Sfx(this);
    this.inputController = new InputController(this);

    this.world = buildWorld(this, this.levelData);
    this.physics.world.setBounds(0, 0, this.world.pixelWidth, this.world.pixelHeight + 96);
    this.physics.world.setBoundsCollision(true, true, true, false);
    this.player = this.world.player;
    this.respawnPoint = { ...this.world.spawn };
    this.interaction = new InteractionSystem(this.world.npcs);

    this.fx = new PixelEffects(this);
    this.setupCollisions();
    this.setupCamera();
    this.createParallax();

    this.player.on('jumped', () => {
      this.sfx.play('jump');
      this.fx.burstDir(this.player.x, this.player.y + 7, 7, Math.PI / 2 + 0.3, 1.3);
    });

    this.player.on('landed', () => {
      this.sfx.play('land');
      this.fx.burstDir(this.player.x, this.player.y + 7, 5, -Math.PI / 2, 0.9);
    });

    const onUiReady = () => this.pushHud();
    this.game.events.on(events.uiReady, onUiReady);
    this.events.once('shutdown', () => {
      this.resetTouchLocks();
      this.game.events.off(events.uiReady, onUiReady);
      this.scene.stop('ui');
    });
    this.scene.launch('ui');
    this.time.delayedCall(500, () => this.openDialogue(levelIntros[this.levelId]));
  }

  resetTouchLocks() {
    touchState.locked = false;
    touchState.left = false;
    touchState.right = false;
    touchState.jump = false;
    touchState.action = false;
  }

  createParallax() {
    const cam = this.cameras.main;
    // Compensamos worldZoom para que el TileSprite cubra exactamente el viewport real
    const viewW = Math.ceil(cam.width / worldZoom) + 32;
    const viewH = Math.ceil(cam.height / worldZoom) + 32;
    const offsetX = (cam.width - viewW) / 2;
    const offsetY = (cam.height - viewH) / 2;

    this.bgFar = this.add
      .tileSprite(offsetX, offsetY + 8, viewW, viewH, 'tiles', tileIds.decor.k)
      .setOrigin(0)
      .setScrollFactor(0)
      .setAlpha(0.22)
      .setDepth(-12)
      .setTint(0xaaaaaa);

    this.bgMid = this.add
      .tileSprite(offsetX, offsetY + 24, viewW, viewH, 'tiles', tileIds.decor.T)
      .setOrigin(0)
      .setScrollFactor(0)
      .setAlpha(0.38)
      .setDepth(-10)
      .setTint(0x888888);

    this.bgNear = this.add
      .tileSprite(offsetX, offsetY + 42, viewW, viewH, 'tiles', tileIds.decor.g)
      .setOrigin(0)
      .setScrollFactor(0)
      .setAlpha(0.55)
      .setDepth(-8)
      .setTint(0x666666);
  }

  updateParallax() {
    if (!this.bgFar) return;
    const scrollX = this.cameras.main.scrollX;
    this.bgFar.tilePositionX = scrollX * 0.12;
    this.bgMid.tilePositionX = scrollX * 0.32;
    this.bgNear.tilePositionX = scrollX * 0.58;
  }

  setupCollisions() {
    const { player, world } = this;
    this.physics.add.collider(player, world.groundLayer);
    this.physics.add.collider(world.enemies, world.groundLayer);
    this.physics.add.collider(world.enemies, world.gates);
    this.physics.add.collider(world.crates, world.groundLayer);
    this.physics.add.collider(world.crates, world.gates);
    this.physics.add.collider(world.crates, world.crates);
    this.physics.add.collider(world.crates, world.movers);
    this.physics.add.collider(world.crates, world.fallers);
    this.physics.add.collider(world.droppers, world.groundLayer);
    this.physics.add.collider(world.projectiles, world.groundLayer, (bullet) => bullet.destroy());
    this.physics.add.collider(world.projectiles, world.gates, (bullet) => bullet.destroy());
    this.physics.add.collider(world.projectiles, world.crates, (bullet) => bullet.destroy());

    this.physics.add.collider(player, world.crates, (hero, crate) => {
      const a = hero.body;
      const b = crate.body;
      const lateral = (a.touching.right && b.touching.left) || (a.touching.left && b.touching.right);
      if (!lateral || hero.isDead) return;
      const direction = a.center.x < b.center.x ? 1 : -1;
      if (hero.moveIntent !== direction) return;
      hero.pushing = true;
      const speed = Math.min(52, Math.abs(a.velocity.x) + 18);
      if (!(direction > 0 ? b.blocked.right : b.blocked.left)) b.setVelocityX(direction * speed);
      a.setVelocityX(direction * Math.min(speed, Math.abs(a.velocity.x)));
    });

    this.physics.add.collider(player, world.gates);
    this.physics.add.collider(player, world.movers, (_p, platform) => this.carryPlayer(platform));
    this.physics.add.collider(player, world.fallers, (_p, platform) => {
      if (player.body.touching.down) platform.trigger();
    });
    this.physics.add.overlap(player, world.droppers, (_p, block) => {
      if (block.isDeadly()) this.killPlayer('crush');
    });
    this.physics.add.overlap(player, world.traps, (_p, trap) => {
      if (trap.isDeadly()) this.killPlayer('spikes');
    });
    this.physics.add.overlap(player, world.projectiles, (_p, bullet) => {
      bullet.destroy();
      this.killPlayer('shot');
    });
    this.physics.add.overlap(player, world.keys, (_p, key) => this.collectKey(key));
    this.physics.add.overlap(player, world.spikes, () => this.killPlayer('spikes'));
    this.physics.add.overlap(player, world.enemies, (_player, enemy) => this.onEnemyTouch(enemy));
    this.physics.add.overlap(player, world.bones, (_player, bone) => this.collectBone(bone));
    this.physics.add.overlap(player, world.checkpoints, (_player, flag) => this.activateCheckpoint(flag));
    if (world.dog) this.physics.add.overlap(player, world.dog, () => this.reachDog());
  }

  setupCamera() {
    const camera = this.cameras.main;
    camera.setBackgroundColor(colors.background);
    camera.setZoom(worldZoom);
    camera.setBounds(0, 0, this.world.pixelWidth, this.world.pixelHeight);
    camera.startFollow(this.player, true, 0.14, 0.14);
    camera.fadeIn(400);
  }

  update(time, delta) {
    const input = this.inputController.read();
    this.updateParallax();

    if (this.state.dialogOpen) {
      this.fx.update(this.player, delta, false);
      if (input.actionPressed || input.jumpPressed) this.game.events.emit(events.dialogAdvance);
      return;
    }
    if (this.state.finished || this.state.leaving) {
      this.fx.update(this.player, delta, false);
      return;
    }
    this.fx.update(this.player, delta);

    const isFrozen = this.state.dialogOpen || this.state.finished;
    this.player.isFrozen = isFrozen;
    this.player.update(input, time);
    this.world.enemies.getChildren().forEach((enemy) => enemy.update());
    this.world.movers.getChildren().forEach((mover) => mover.update());
    this.world.fallers.getChildren().forEach((platform) => platform.update(delta));
    this.world.traps.getChildren().forEach((trap) => trap.update(delta));
    this.world.droppers.getChildren().forEach((block) => block.update(this.player));
    this.world.shooters.forEach((shooter) => shooter.update(this.player, delta));

    const crates = this.world.crates.getChildren();
    crates.forEach((crate) => crate.update(this.world.pixelHeight));
    this.world.puzzle.update(this.player, crates);
    this.checkExit(input, isFrozen);
    if (this.state.dialogOpen || this.state.leaving) return;

    const nearestNpc = this.interaction.update(this.player, !isFrozen);
    if (nearestNpc && !isFrozen && input.actionPressed) this.talkTo(nearestNpc);

    if (this.player.y > this.world.pixelHeight + 32) this.killPlayer('fall');
  }

  // --- Dialogos ---

  openDialogue(lines, onDone) {
    if (!lines || this.state.dialogOpen) return;
    this.state.dialogOpen = true;
    this.physics.world.pause();
    const playerScreenY = (this.player.y - this.cameras.main.worldView.y) * worldZoom;
    const anchor = playerScreenY > this.scale.height / 2 ? 'top' : 'bottom';
    this.game.events.emit(
      events.dialogOpen,
      lines,
      () => {
        this.state.dialogOpen = false;
        if (!this.state.finished) this.physics.world.resume();
        if (onDone) onDone();
      },
      anchor,
    );
  }

  talkTo(npc) {
    npc.faceTowards(this.player.x);
    const entry = npcDialogues[npc.dialogueKey];
    const context = { visits: npc.visits, rugChecked: runState.rugChecked };
    const lines = typeof entry === 'function' ? entry(context) : entry;
    npc.visits += 1;
    this.openDialogue(lines, () => this.afterTalk(npc));
  }

  afterTalk(npc) {
    if (npc.dialogueKey === 'alfombra') runState.rugChecked = true;
    if (npc.dialogueKey === 'puerta') this.leaveLevel();
  }

  leaveLevel() {
    const nextId = this.levelData.next;
    if (!nextId || this.state.leaving) return;
    this.state.leaving = true;
    this.physics.world.pause();
    this.cameras.main.fadeOut(500);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('game', { levelId: nextId }));
  }

  // --- Reglas de juego ---

  carryPlayer(platform) {
    if (this.player.body.touching.down && platform.body.touching.up) {
      this.player.body.position.x += platform.body.deltaX();
      if (platform.body.deltaY() > 0) {
        this.player.body.position.y += platform.body.deltaY();
      }
    }
  }

  collectKey(key) {
    if (!key.active) return;
    this.fx.burst(key.x, key.y, 16, 0xffffaa);
    key.destroy();
    this.world.puzzle.hasKey = true;
    this.sfx.play('bone');
    haptics.play('unlock');
    this.toast('Conseguiste una llave. No preguntes de que.');
    this.pushHud();
  }

  checkExit(input, isFrozen) {
    if (isFrozen || this.state.leaving) return;
    const exit = this.world.exits.getChildren()[0];
    if (!exit || !input.actionPressed) return;
    if (Phaser.Math.Distance.Between(this.player.x, this.player.y, exit.x, exit.y) > 18) return;
    const lines = levelOutros[this.levelId];
    if (lines) this.openDialogue(lines, () => this.leaveLevel());
    else this.leaveLevel();
  }

  collectBone(bone) {
    if (!bone.active) return;
    this.fx.burst(bone.x, bone.y, 14, 0xffffff);
    bone.destroy();
    runState.bones += 1;
    this.sfx.play('bone');
    haptics.play('bone');
    this.toast(pickRandom(boneLines));
    this.pushHud();
  }

  activateCheckpoint(flag) {
    if (flag.isActive) return;
    flag.isActive = true;
    this.fx.burst(flag.x, flag.y, 18);
    flag.setFrame(tileIds.checkpointOn);
    this.respawnPoint = { x: flag.x, y: flag.y };
    this.sfx.play('checkpoint');
    haptics.play('checkpoint');
    this.toast(pickRandom(checkpointLines));
  }

  isStomping(enemy) {
    const a = this.player.body;
    const b = enemy.body;
    const previousGap = a.prev.y + a.height - b.prev.y;
    const currentGap = a.bottom - b.top;
    const relativeFall = a.position.y - a.prev.y - (b.position.y - b.prev.y);
    const horizontalOverlap = Math.min(a.right, b.right) - Math.max(a.left, b.left);
    return (
      horizontalOverlap > 0 &&
      previousGap <= 5 &&
      currentGap >= -1 &&
      (relativeFall > 0.01 || a.velocity.y - b.velocity.y > 6) &&
      a.velocity.y >= 0
    );
  }

  onEnemyTouch(enemy) {
    if (enemy.isSquashed || this.player.isDead) return;
    if (enemy.stompable !== false && this.isStomping(enemy)) {
      this.fx.burst(enemy.x, enemy.y, 14, 0xff5e4d);
      enemy.squash();
      // Ajustamos Y sin llamar a body.reset() para conservar la velocidad horizontal del salto
      const overlapY = Math.max(0, this.player.body.bottom - enemy.body.top);
      this.player.y -= overlapY + 1;
      this.player.bounce();
      this.player.invulnerableUntil = Math.max(this.player.invulnerableUntil, this.time.now + 140);
      this.sfx.play('stomp');
      haptics.play('stomp');
      if (!this.fx.reduced) this.cameras.main.shake(90, 0.0045);
    } else {
      this.killPlayer('enemy');
    }
  }

  killPlayer(cause) {
    if (this.player.isDead || this.state.finished || this.state.dialogOpen || this.state.leaving) return;
    if (cause !== 'fall' && this.player.isInvulnerable(this.time.now)) return;
    runState.deaths += 1;
    this.fx.burst(this.player.x, this.player.y, 24, 0xff5e4d);
    this.player.die();
    this.sfx.play('death');
    haptics.play('death');
    if (!this.fx.reduced) this.cameras.main.shake(180, 0.008);
    this.toast(deathMilestones[runState.deaths] || pickRandom(deathLines[cause] || deathLines.enemy));
    this.pushHud();
    this.time.delayedCall(gameplay.respawnDelayMs, () => {
      this.player.respawn(this.respawnPoint.x, this.respawnPoint.y);
      this.resetHazards();
    });
  }

  resetHazards() {
    const { crates, projectiles, droppers, fallers, shooters, puzzle } = this.world;
    crates.getChildren().forEach((crate) => crate.body.reset(crate.home.x, crate.home.y));
    projectiles.clear(true, true);
    droppers.getChildren().forEach((block) => block.resetNow());
    this.world.traps.getChildren().forEach((trap) => trap.resetNow());
    fallers.getChildren().forEach((platform) => platform.resetNow());
    shooters.forEach((shooter) => shooter.resetCooldown());
    puzzle.update(this.player, crates.getChildren());
  }

  reachDog() {
    if (this.state.finished || this.player.isDead) return;
    this.state.finished = true;
    this.world.dog.celebrate();
    this.fx.burst(this.world.dog.x, this.world.dog.y, 28);
    this.openDialogue(endingLines({ rugChecked: runState.rugChecked }), () => {
      this.sfx.play('win');
      haptics.play('win');
      this.game.events.emit(events.levelClear, this.summary());
    });
  }

  // --- Comunicacion con la UI ---

  toast(text) {
    this.game.events.emit(events.toast, text);
  }

  summary() {
    return { bones: runState.bones, totalBones: totalRunBones, deaths: runState.deaths };
  }

  pushHud() {
    this.game.events.emit(events.hud, this.summary());
  }
}
