// Nivel 1: "La casa". 32x12 tiles. Tutorial con narrador.
// Leyenda: ver levelOne.js. Extra: 8 alfombra (interactiva), 9 puerta (interactiva),
//   B plato de Chorizo, r extremos de la alfombra, v ventana, l lampara, p planta.

export const levelHouse = {
  id: 'house',
  name: 'La casa',
  next: 'barrio',
  npcKeys: {
    8: 'alfombra',
    9: 'puerta',
  },
  map: [
    '#..............................#',
    '#..............................#',
    '#..............................#',
    '#..............................#',
    '#..............................#',
    '#..............................#',
    '#........v...........v.........#',
    '#....................o.........#',
    '#..................====........#',
    '#..P.B....lr8r..........p...9..#',
    '################################',
    '################################',
  ],
};
