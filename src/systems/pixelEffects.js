// Presentation only: no physics bodies or collision changes.
export class PixelEffects {
  constructor(scene) {
    this.scene = scene;
    this.reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.graphics = scene.add.graphics().setDepth(7);
    this.particles = [];
    this.grounded = false;
    this.step = 0;
    this.lastX = null;
    this.lastY = null;
    this.airTime = 0;
  }
  burst(x, y, count = 8) {
    if (this.reduced) return;
    for (let i = 0; i < count && this.particles.length < 96; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 12 + Math.random() * 46;
      this.particles.push({ x, y, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed-15, life: .25 + Math.random()*.3 });
    }
  }
  update(player, delta, emit = true) {
    if (this.reduced) return;
    const dt = Math.min(delta, 50) / 1000;
    const ground = player.body.blocked.down || player.body.touching.down;
    const dx = this.lastX === null ? 0 : Math.abs(player.x - this.lastX);
    const dy = this.lastY === null ? 0 : Math.abs(player.y - this.lastY);
    this.lastX = player.x; this.lastY = player.y;
    const valid = emit && !player.isDead && dx < 12 && dy < 12;
    if (valid && !ground) this.airTime += dt;
    if (valid && ground) {
      if (!this.grounded && this.airTime > .09) this.burst(player.x, player.y+6, 8);
      this.airTime = 0;
      if (dx > .12 && Math.abs(player.body.velocity.x) > 15) {
        this.step += dx;
        if (this.step >= 8) { this.burst(player.x, player.y+6, 2); this.step = 0; }
      } else this.step = 0;
    }
    if (!valid) { this.airTime = 0; this.step = 0; }
    this.grounded=ground;
    this.graphics.clear();
    this.particles = this.particles.filter(p => {
      p.life-=dt; if(p.life<=0)return false;
      p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=90*dt;
      this.graphics.fillStyle(0xffffff, p.life>.15?1:.5);
      this.graphics.fillRect(Math.round(p.x),Math.round(p.y),1,1);
      return true;
    });
  }
}
