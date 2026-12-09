// Efectos de sonido sinteticos (WebAudio). Sin archivos de audio.

const presets = {
  jump: [{ from: 320, to: 640, duration: 0.12 }],
  land: [{ type: 'triangle', from: 140, to: 70, duration: 0.05, volume: 0.45 }],
  bone: [
    { from: 880, duration: 0.07 },
    { from: 1320, duration: 0.1, delay: 0.07 },
  ],
  stomp: [{ from: 220, to: 80, duration: 0.12 }],
  death: [{ type: 'sawtooth', from: 420, to: 50, duration: 0.45 }],
  checkpoint: [
    { from: 523, duration: 0.09 },
    { from: 659, duration: 0.09, delay: 0.09 },
    { from: 784, duration: 0.14, delay: 0.18 },
  ],
  win: [
    { from: 523, duration: 0.12 },
    { from: 659, duration: 0.12, delay: 0.12 },
    { from: 784, duration: 0.12, delay: 0.24 },
    { from: 1047, duration: 0.3, delay: 0.36 },
  ],
};

export class Sfx {
  constructor(scene) {
    const context = scene.sound && scene.sound.context;
    this.context = context || null;
    this.volume = 0.1;
    this.lastBlipAt = 0;
  }

  tone({ type = 'square', from, to = from, duration = 0.1, delay = 0, volume = 1 }) {
    const { context } = this;
    if (!context) return;
    if (context.state === 'suspended') context.resume().catch(() => {});

    const start = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, start);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(to, 1), start + duration);
    gain.gain.setValueAtTime(this.volume * volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }

  play(name) {
    const preset = presets[name];
    if (preset) preset.forEach((note) => this.tone(note));
  }

  blip() {
    const now = performance.now();
    if (now - this.lastBlipAt < 45) return;
    this.lastBlipAt = now;
    this.tone({ from: 260 + Math.random() * 140, duration: 0.032, volume: 0.55 });
  }
}
