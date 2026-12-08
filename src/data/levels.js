import { levelHouse } from './levelHouse.js';
import { levelOne } from './levelOne.js';
import { levelObra } from './levelObra.js';
import { levelCloacas } from './levelCloacas.js';
import { levelFortaleza } from './levelFortaleza.js';

import { extraLevels } from './extraLevels.js';

// Registro de niveles por id. Cada nivel indica cual sigue en `next`.
const levelList = [levelHouse, levelOne, levelObra, levelCloacas, ...extraLevels, levelFortaleza];

export const levels = Object.fromEntries(levelList.map((level) => [level.id, level]));

export const firstLevelId = levelHouse.id;

const countBones = (level) => level.map.join('').split('o').length - 1;
export const totalRunBones = levelList.reduce((sum, level) => sum + countBones(level), 0);
