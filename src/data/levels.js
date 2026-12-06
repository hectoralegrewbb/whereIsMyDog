import { levelHouse } from './levelHouse.js';
import { levelOne } from './levelOne.js';

// Registro de niveles por id. Cada nivel indica cual sigue en `next`.
export const levels = {
  [levelHouse.id]: levelHouse,
  [levelOne.id]: levelOne,
};

export const firstLevelId = levelHouse.id;

const countBones = (level) => level.map.join('').split('o').length - 1;
export const totalRunBones = Object.values(levels).reduce((sum, level) => sum + countBones(level), 0);
