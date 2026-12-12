// Hand-authored ASCII layouts using the existing public map grammar.
// Wall gates span the traversable height. Plates are recessed in the floor.
function chapter(id, name, next, width, layout) {
  const rows = Array.from({length:12}, (_, y) => Array(width).fill(y>=10?'#':'.'));
  for (const [x,y,s] of layout) {
    if (x<0 || y<0 || y>=12 || x+s.length>width) throw new Error('Invalid layout: '+id);
    [...s].forEach((c,i)=>{rows[y][x+i]=c;});
  }
  return {id,name,next,npcKeys:{},map:rows.map(r=>r.join(''))};
}
const wall = (x,g) => Array.from({length:10},(_,y)=>[x,y,y<5?'#':g]);
export const extraLevels = [
  chapter('estacion', 'La estación clausurada', 'mercado', 72, [
    // Andén, plataforma móvil y casilla de control.
    [2, 9, 'P'], [6, 9, 'o'], [8, 9, 'c'], [13, 9, 's'], [19, 9, 'e'],
    [17, 8, '===='], [19, 7, 'o'], [24, 9, 'c'],
    [26, 10, 'H.....'], [26, 11, '......'], [34, 9, 'c'],
    [38, 9, 'C'], [45, 10, 'b'], ...wall(50, 'G'),
    [57, 9, 'o'], [61, 9, 'e'], [59, 8, '===='], [61, 7, 'o'], [68, 9, 'X'],
  ]),
  chapter('mercado', 'El mercado de lo incautado', 'archivo', 87, [
    // Dos puestos alimentan la misma compuerta. La llave está sobre el mostrador.
    [2, 9, 'P'], [6, 9, 'o'], [9, 9, '#'], [13, 9, 'e'], [18, 9, '#'],
    [12, 8, '===='], [15, 7, 'o'], [21, 9, 'c'],
    [26, 9, 'C'], [31, 10, 'n'], [36, 9, 'C'], [42, 10, 'n'], ...wall(48, 'N'),
    [50, 9, 'c'], [53, 8, '===='], [57, 6, '====='], [59, 5, 'K'], [63, 9, 'o'],
    ...wall(67, 'L'), [73, 9, 'e'], [71, 8, '===='], [74, 7, 'o'], [83, 9, 'X'],
  ]),
  chapter('archivo', 'El archivo municipal', 'central', 82, [
    // Recorre tres repisas para llegar a la llave y vuelve al pasillo.
    [2, 9, 'P'], [7, 9, 'o'], [8, 9, '#'], [11, 9, 'e'], [15, 9, 'c'],
    [17, 8, '===='], [20, 7, 'o'], [22, 7, '===='], [27, 6, '===='],
    [29, 5, 'K'], [35, 9, 'o'], ...wall(43, 'L'), [47, 9, 'c'],
    [52, 9, 'C'], [59, 10, 'b'], ...wall(65, 'G'),
    [70, 8, '===='], [72, 7, 'o'], [73, 9, 'e'], [78, 9, 'X'],
  ]),
  chapter('central', 'La central de servicios', 'patio', 104, [
    // Primer circuito en plano, segundo con desnivel y tercero empujando hacia atrás.
    [2, 9, 'P'], [6, 9, 'C'], [12, 10, 'b'], ...wall(17, 'G'), [20, 9, 'c'],
    [24, 9, 's'], [27, 8, '==='], [28, 7, 'o'], [32, 9, 'S'], [36, 9, 'c'],
    [40, 9, 'C'], [45, 10, 'n'], [48, 9, '#####'], [50, 8, 'C'], [58, 10, 'n'],
    ...wall(64, 'N'), [67, 9, 'c'],
    [71, 10, 'j'], [76, 9, 'C'], [77, 7, 'o'], ...wall(83, 'J'),
    [88, 9, 'o'], [92, 9, 'e'], [91, 8, '====='], [94, 7, 'o'], [100, 9, 'X'],
  ]),
  chapter('patio', 'El patio del protocolo', 'fortaleza', 88, [
    // Una plataforma sola presenta la caída. La segunda brecha pide encadenar dos.
    [2, 9, 'P'], [7, 9, 'M'], [11, 9, 'c'], [14, 10, 'F..'], [14, 11, '...'],
    [15, 8, 'o'], [20, 9, 'c'], [22, 9, '#'], [25, 9, 'e'], [23, 8, '====='], [28, 9, '#'], [30, 9, 'c'],
    [33, 10, '.F..F...'], [33, 11, '........'], [35, 8, 'o'], [38, 8, 'o'],
    [43, 9, 'c'], [46, 8, '====='], [48, 9, 'z'], [52, 9, 's'], [55, 8, '===='], [57, 7, 'o'],
    [61, 9, 'q'], [65, 8, '===='], [67, 7, 'o'], [71, 9, 'c'], [75, 9, 'M'], [83, 9, 'X'],
  ]),
];
