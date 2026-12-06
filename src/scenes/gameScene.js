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
} from '../data/dialogues.js';
import { InputController } from '../systems/inputController.js';
import { InteractionSystem } from '../systems/interactionSystem.js';
import { buildWorld } from '../systems/worldFactory.js';
import { Sfx } from '../systems/sfx.js';
import { runState } from '../systems/runState.js';

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

// Orquesta el nivel: crea el mundo, conecta colisiones y reparte eventos a la UI.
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
    this.sfx = new Sfx(this);
    this.inputController = new InputController(this);

    this.world = buildWorld(this, this.levelData);
    this.physics.world.setBounds(0, 0, this.world.pixelWidth, this.world.pixelHeight + 96);
    this.physics.world.setBoundsCollision(true, true, true, false);
    this.player = this.world.player;
    this.respawnPoint = { ...this.world.spawn };
    this.interaction = new InteractionSystem(this.world.npcs);

    this.setupCollisions();
    this.setupCamera();
    this.player.on('jumped', () => this.sfx.play('jump'));

    const onUiReady = () => this.pushHud();
    this.game.events.on(events.uiReady, onUiReady);
    this.events.once('shutdown', () => {
      this.game.events.off(events.uiReady, onUiReady);
      this.scene.stop('ui');
    });
    this.scene.launch('ui');
    this.time.delayedCall(500, () => this.openDialogue(levelIntros[this.levelId]));
  }

  setupCollisions() {
    const { player, world } = this;
    this.physics.add.collider(player, world.groundLayer);
    this.physics.add.collider(world.enemies, world.groundLayer);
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
    camera.startFollow(this.player, true, 0.15, 0.15);
    camera.fadeIn(400);
  }

  update(time) {
    const input = this.inputController.read();

    if (this.state.dialogOpen) {
      if (input.actionPressed || input.jumpPressed) this.game.events.emit(events.dialogAdvance);
    }

    const isFrozen = this.state.dialogOpen || this.state.finished;
    this.player.isFrozen = isFrozen;
    this.player.update(input, time);
    this.world.enemies.getChildren().forEach((enemy) => enemy.update());

    const nearestNpc = this.interaction.update(this.player, !isFrozen);
    if (nearestNpc && !isFrozen && input.actionPressed) this.talkTo(nearestNpc);

    const fellOut = this.player.y > this.world.pixelHeight + 32;
    if (fellOut) this.killPlayer('fall');
  }

  // --- Dialogos ---

  openDialogue(lines, onDone) {
    this.state.dialogOpen = true;
    const playerScreenY = (this.player.y - this.cameras.main.worldView.y) * worldZoom;
    const anchor = playerScreenY > this.scale.height / 2 ? 'top' : 'bottom';
    this.game.events.emit(
      events.dialogOpen,
      lines,
      () => {
        this.state.dialogOpen = false;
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

  // Efectos de historia al terminar de hablar con ciertos objetos
  afterTalk(npc) {
    if (npc.dialogueKey === 'alfombra') runState.rugChecked = true;
    if (npc.dialogueKey === 'puerta') this.leaveLevel();
  }

  leaveLevel() {
    const nextId = this.levelData.next;
    if (!nextId || this.state.leaving) return;
    this.state.leaving = true;
    this.cameras.main.fadeOut(500);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('game', { levelId: nextId }));
  }

  // --- Reglas de juego ---

  collectBone(bone) {
    bone.destroy();
    runState.bones += 1;
    this.sfx.play('bone');
    this.toast(pickRandom(boneLines));
    this.pushHud();
  }

  activateCheckpoint(flag) {
    if (flag.isActive) return;
    flag.isActive = true;
    flag.setFrame(tileIds.checkpointOn);
    this.respawnPoint = { x: flag.x, y: flag.y };
    this.sfx.play('checkpoint');
    this.toast(pickRandom(checkpointLines));
  }

  onEnemyTouch(enemy) {
    if (enemy.isSquashed || this.player.isDead) return;
    const isStomp = this.player.body.velocity.y > 40 && this.player.body.bottom <= enemy.body.top + 8;
    if (isStomp) {
      enemy.squash();
      this.player.bounce();
      this.sfx.play('stomp');
    } else {
      this.killPlayer('enemy');
    }
  }

  killPlayer(cause) {
    if (this.player.isDead || this.state.finished) return;
    runState.deaths += 1;
    this.player.die();
    this.sfx.play('death');
    this.cameras.main.shake(180, 0.012);
    this.toast(deathMilestones[runState.deaths] || pickRandom(deathLines[cause]));
    this.pushHud();
    this.time.delayedCall(gameplay.respawnDelayMs, () => {
      this.player.respawn(this.respawnPoint.x, this.respawnPoint.y);
    });
  }

  reachDog() {
    if (this.state.finished || this.player.isDead) return;
    this.state.finished = true;
    this.world.dog.celebrate();
    this.openDialogue(endingLines({ rugChecked: runState.rugChecked }), () => {
      this.sfx.play('win');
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
