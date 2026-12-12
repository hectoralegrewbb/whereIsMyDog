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
  chapter('estacion','La estación clausurada','mercado',78,[
    [2,9,'P'],[8,9,'o'],[13,9,'c'],[18,9,'e'],[24,9,'sS'],[29,9,'o'],[35,10,'H.....'],[35,11,'......'],[44,9,'c'],[50,9,'C'],[55,10,'b'],...wall(60,'G'),[65,9,'o'],[69,9,'e'],[74,9,'X']
  ]),
  chapter('mercado','El mercado de lo incautado','archivo',86,[
    [2,9,'P'],[8,9,'C'],[15,7,'K'],[14,8,'==='],[20,10,'b'],...wall(27,'G'),[32,9,'c'],[37,9,'C'],[42,9,'C'],[48,10,'n'],[55,10,'n'],...wall(62,'N'),[66,9,'o'],...wall(73,'L'),[77,9,'e'],[81,9,'X']
  ]),
  chapter('archivo','El archivo municipal','central',82,[
    [2,9,'P'],[8,9,'C'],[13,10,'b'],...wall(20,'G'),[25,9,'c'],[30,9,'C'],[35,9,'C'],[40,10,'n'],[46,10,'n'],...wall(53,'N'),[58,7,'K'],[64,9,'e'],[56,8,'===='],[63,9,'o'],...wall(70,'L'),[78,9,'X']
  ]),
  chapter('central','La central de servicios','patio',104,[
    [2,9,'P'],[8,9,'C'],[14,10,'b'],...wall(21,'G'),[26,9,'c'],[32,9,'sS'],[40,9,'C'],[45,9,'C'],[50,10,'n'],[57,10,'n'],...wall(64,'N'),[70,9,'c'],[76,9,'C'],[82,10,'j'],...wall(90,'J'),[95,9,'o'],[97,9,'e'],[100,9,'X']
  ]),
  chapter('patio','El patio del protocolo','fortaleza',104,[
    [2,9,'P'],[8,9,'M'],[13,9,'c'],[20,9,'sS'],[27,9,'o'],[33,10,'F...F...F.'],[33,11,'..........'],[46,9,'c'],[50,9,'e'],[56,9,'z'],[61,9,'sS'],[69,9,'o'],[76,9,'c'],[83,9,'q'],[90,9,'M'],[100,9,'X']
  ])
];
