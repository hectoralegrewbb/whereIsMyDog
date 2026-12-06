import { gameplay } from '../config/constants.js';

// Detecta el NPC mas cercano al jugador y muestra/oculta sus iconos de interaccion.
export class InteractionSystem {
  constructor(npcs) {
    this.npcs = npcs;
  }

  update(player, isEnabled) {
    let nearest = null;
    let nearestDistance = Infinity;

    if (isEnabled && !player.isDead) {
      this.npcs.forEach((npc) => {
        const dx = Math.abs(npc.x - player.x);
        const dy = Math.abs(npc.y - player.y);
        if (dx > gameplay.interactRadius || dy > gameplay.interactRadius) return;
        if (dx < nearestDistance) {
          nearest = npc;
          nearestDistance = dx;
        }
      });
    }

    this.npcs.forEach((npc) => npc.setHintVisible(npc === nearest));
    return nearest;
  }
}
