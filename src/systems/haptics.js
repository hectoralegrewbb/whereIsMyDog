// Vibracion tactil. Usa la Vibration API: funciona en Android (Chrome/Firefox),
// pero iOS Safari no la soporta, asi que todo es opcional y falla en silencio.
const storageKey = 'chorizo.haptics';

const patterns = {
  tap: 8,
  bone: 12,
  stomp: 18,
  checkpoint: [20, 40, 20],
  unlock: [25, 30, 25],
  death: [70, 40, 110],
  win: [30, 50, 30, 50, 90],
};

const readEnabled = () => {
  try {
    return localStorage.getItem(storageKey) !== 'off';
  } catch (error) {
    return true;
  }
};

const writeEnabled = (value) => {
  try {
    localStorage.setItem(storageKey, value ? 'on' : 'off');
  } catch (error) {
    // Sin almacenamiento: el ajuste dura solo esta sesion.
  }
};

export const haptics = {
  enabled: readEnabled(),

  isSupported() {
    return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
  },

  play(name) {
    if (!this.enabled || !this.isSupported() || !patterns[name]) return;
    navigator.vibrate(patterns[name]);
  },

  toggle() {
    this.enabled = !this.enabled;
    writeEnabled(this.enabled);
    this.play('tap');
    return this.enabled;
  },
};
