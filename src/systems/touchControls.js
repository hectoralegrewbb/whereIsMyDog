import { fontFamily } from '../config/constants.js';
import { touchState } from './touchState.js';
import { haptics } from './haptics.js';

// Fixed directional pads: immediate movement, independent pointer IDs and slide between directions.
export class TouchControls {
  constructor(scene) {
    this.scene = scene;
    this.activeIds = new Set();
    this.owners = new Map();
    const manager = scene.input.manager;
    if (manager.pointers.length < 5) scene.input.addPointer(5 - manager.pointers.length);
    const { width, height } = scene.scale;
    this.buttons = [
      { key: 'left', x: 92, y: height - 92, radius: 78, label: '<' },
      { key: 'right', x: 258, y: height - 92, radius: 78, label: '>' },
      { key: 'action', x: width - 264, y: height - 84, radius: 68, label: 'ACCION' },
      { key: 'jump', x: width - 94, y: height - 104, radius: 84, label: 'SALTO' },
    ].map(b => this.createButton(b));
    this.createHapticsToggle(width, height);
    this.bindPointerTracking();
  }

  bindPointerTracking() {
    const input = this.scene.input;
    const down = p => {
      const b = this.nearestButton(p);
      if (!b || (touchState.locked && (b.key === 'left' || b.key === 'right'))) return;
      this.activeIds.add(p.id);
      this.owners.set(p.id, ['left','right'].includes(b.key) ? 'move' : b.key);
      this.update();
    };
    const up = p => { this.activeIds.delete(p.id); this.owners.delete(p.id); this.update(); };
    const move = () => this.update();
    const clear = () => this.releaseAll();
    this.inputListeners = [['pointerdown',down],['pointerup',up],['pointerupoutside',up],['pointermove',move],['gameout',clear]];
    this.inputListeners.forEach(([event,fn]) => input.on(event,fn));
    this.nativeListeners = [['touchcancel',clear],['blur',clear],['pagehide',clear]];
    this.nativeListeners.forEach(([event,fn]) => window.addEventListener(event,fn,{passive:true}));
    this.visibilityHandler = () => { if (document.hidden) clear(); };
    document.addEventListener('visibilitychange',this.visibilityHandler);
    this.scene.events.once('shutdown',()=>this.destroyListeners());
  }

  destroyListeners() {
    this.releaseAll();
    this.inputListeners.forEach(([event,fn]) => this.scene.input.off(event,fn));
    this.nativeListeners.forEach(([event,fn]) => window.removeEventListener(event,fn));
    document.removeEventListener('visibilitychange',this.visibilityHandler);
  }

  releaseAll() {
    this.activeIds.clear(); this.owners.clear();
    this.buttons.forEach(b => this.updateButton(b,false));
  }

  createButton(button) {
    const circle = this.scene.add.circle(button.x,button.y,button.radius,0xffffff,.14)
      .setStrokeStyle(3,0xffffff,.85).setDepth(20);
    const label = this.scene.add.text(button.x,button.y,button.label,{
      fontFamily,fontSize: ['left','right'].includes(button.key)?'36px':'14px',color:'#ffffff'
    }).setOrigin(.5).setDepth(21);
    return {...button,circle,label,wasPressed:false};
  }

  createHapticsToggle(width,height) {
    this.hapticsText = null;
    if (!haptics.isSupported()) return;
    this.hapticsText = this.scene.add.text(width/2,height-22,'',{
      fontFamily,fontSize:'10px',color:'#ffffff'
    }).setOrigin(.5).setDepth(21).setPadding(12,8).setInteractive();
    this.refreshHapticsLabel();
    this.hapticsText.on('pointerdown',()=>{haptics.toggle();this.refreshHapticsLabel();});
  }

  refreshHapticsLabel() {
    this.hapticsText.setText(haptics.enabled?'VIBRACION: SI':'VIBRACION: NO');
  }

  nearestButton(pointer, allowed = this.buttons) {
    let best = null, min = Infinity;
    for (const b of allowed) {
      const d = Math.hypot(pointer.x-b.x,pointer.y-b.y);
      if (d <= b.radius*1.15 && d < min) {best=b;min=d;}
    }
    return best;
  }

  update() {
    const pressed = new Set();
    for (const pointer of this.scene.input.manager.pointers) {
      if (!this.activeIds.has(pointer.id)) continue;
      if (!pointer.isDown) {this.activeIds.delete(pointer.id);this.owners.delete(pointer.id);continue;}
      const owner = this.owners.get(pointer.id);
      if (owner === 'move') {
        if (touchState.locked) continue;
        const left = this.buttons[0], right = this.buttons[1];
        // Keep the direction captured while sliding within the lower-left pad.
        if (pointer.y >= this.scene.scale.height-240 && pointer.x >= -30 && pointer.x <= right.x+right.radius*1.25)
          pressed.add(pointer.x < (left.x+right.x)/2 ? 'left':'right');
      } else if (owner) {
        const b = this.buttons.find(b=>b.key===owner);
        if (b && Math.hypot(pointer.x-b.x,pointer.y-b.y)<=b.radius*1.35) pressed.add(owner);
      }
    }
    this.buttons.forEach(b=>this.updateButton(b,pressed.has(b.key)));
  }

  updateButton(button,isPressed) {
    if (isPressed&&!button.wasPressed) haptics.play('tap');
    button.wasPressed=isPressed;touchState[button.key]=isPressed;
    button.circle.setFillStyle(0xffffff,isPressed ? .45 : .14);
    button.label.setAlpha(isPressed?1:.9);
  }
}
