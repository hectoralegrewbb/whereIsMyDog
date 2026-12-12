// La obra: un bloque aislado, refugios entre impactos y salida por una pasarela.
// Leyenda completa en levelLegend.md (docs). Resumen:
//   # suelo   = plataforma de un sentido   ^ pinchos   P inicio   o hueso   c checkpoint
//   e calavera (se pisa)  z pinchudo (no se pisa)  y/Y volador horizontal/vertical
//   q/Q cañon recto izq/der   u/U mortero izq/der   H/W/V plataformas moviles   F plataforma que cae
//   s/S pinchos que suben y bajan (S desfasado)   R bloque del cielo   C caja   b/n/j placas   G/N/J compuertas   K llave   L cerradura   X salida   D Chorizo   M guardia

export const levelObra = {
  id: 'obra',
  name: 'La obra',
  next: 'cloacas',
  npcKeys: {
    1: 'capataz',
    2: 'fantasma',
  },
  map: [
    '.....................................................................................',
    '.....................................................................................',
    '.....................................................................................',
    '.....................................................................................',
    '.....................................................................................',
    '...............R................R.......R.....................................2...X..',
    '..........................................................................o..########',
    '.................................................o....................o..############',
    '...........................===..................====.............o..####.....########',
    '...P...1..c........o...c.............o.......c........q...o..c..###..........########',
    '#####################################################################################',
    '#####################################################################################',
  ],
};
