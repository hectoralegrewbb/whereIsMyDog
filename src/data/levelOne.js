// El barrio: dos encuentros para practicar pisotones, una zanja y salida a nivel de vereda.
// Leyenda completa en levelLegend.md (docs). Resumen:
//   # suelo   = plataforma de un sentido   ^ pinchos   P inicio   o hueso   c checkpoint
//   e calavera (se pisa)  z pinchudo (no se pisa)  y/Y volador horizontal/vertical
//   q/Q cañon recto izq/der   u/U mortero izq/der   H/W/V plataformas moviles   F plataforma que cae
//   s/S pinchos que suben y bajan (S desfasado)   R bloque del cielo   C caja   b/n/j placas   G/N/J compuertas   K llave   L cerradura   X salida   D Chorizo   M guardia

export const levelOne = {
  id: 'barrio',
  name: 'El barrio',
  next: 'obra',
  npcKeys: {
    1: 'hongo',
    2: 'cartel',
    3: 'calavera',
    4: 'arbol',
    7: 'hamburguesa',
  },
  map: [
    '............................................................................',
    '...........k...................................k............................',
    '............................................................................',
    '............................................................................',
    '............................................................................',
    '............................................................................',
    '............................................................................',
    '.......................o.......................o..........o.................',
    '......................====....................====.........===..............',
    '...P..m1m...c..#..e.....#.2......c...^^..3..o.....#.c...e....#.4...7..o..X..',
    '##############################..############################################',
    '##############################..############################################',
  ],
};
