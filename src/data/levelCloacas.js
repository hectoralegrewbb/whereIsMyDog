// Nivel 4: Las cloacas. Geometría adaptada del sample LDtk "Your typical 2D platformer".
// 53x21 tiles. Más vertical y denso que los niveles anteriores.
// Leyenda completa en levelLegend.md (docs). Resumen:
//   # suelo   = plataforma de un sentido   ^ pinchos   P inicio   o hueso   c checkpoint
//   e calavera (se pisa)  z pinchudo (no se pisa)  y/Y volador horizontal/vertical
//   q/Q cañon recto izq/der   u/U mortero izq/der   H/W/V plataformas moviles   F plataforma que cae
//   s/S pinchos que suben y bajan (S desfasado)   R bloque del cielo   C caja   b/n/j placas   G/N/J compuertas   K llave   L cerradura   X salida   D Chorizo   M guardia

export const levelCloacas = {
  id: 'cloacas',
  name: 'Las cloacas',
  next: 'estacion',
  npcKeys: {
    1: 'bicho',
    2: 'sapo',
  },
  map: [
    '.........###################################.########',
    '.........###################################.########',
    '.........######################..###########.########',
    '.........###########...######.....#####.......#######',
    '.........###########....####......#####.......#######',
    '.........#########...=......=.......................#',
    '.......P.#########...=......=.................ooo...#',
    '.......#########.....=......=.....oooo........###z..#',
    '.......#########.....=......=.....#####.e..c#.####...',
    '..................................#################..',
    '...................######.###########################',
    '.....................=###.###########################',
    '......................###.###########################',
    '.......#########......###.###########################',
    '.......#########.......##.###########################',
    '.......#########...........##....####################',
    '.........#######.................####################',
    '.........#######..............X..####################',
    '.........###########.################################',
    '.........###########.################################',
    '.........###########.################################',
  ],
};
