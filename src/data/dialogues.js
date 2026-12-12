// Todo el texto del juego vive aca. Cambiar nombres o chistes no toca la logica.
// Caracteres soportados por la fuente: latin basico + acentos + n con tilde + signos de apertura.
// Evitar: "…", comillas tipograficas, flechas.
//
// Una entrada de npcDialogues puede ser una lista de lineas o una funcion
// ({ visits, rugChecked }) => lista, para variar segun la historia.

export const names = {
  hero: 'Nacho',
  dog: 'Chorizo',
  narrator: 'Narrador',
};

const d = (text) => ({ who: names.dog, text });
const v = (text) => ({ who: names.narrator, text });

// Se abre al empezar cada nivel
export const levelIntros = {
  house: null,
  barrio: [
    v('Las huellas llegan hasta el puesto de hongos. El puesto está abierto. Milagro de la humedad.'),
  ],
  obra: [
    v('La obra. Un lugar donde todo está a medio hacer, incluidos los obreros.'),
    v('Cuando la línea roja se enciende, el bloque está por caer. Esperá el golpe al costado y cruzá cuando el bloque haya subido.'),
  ],
  cloacas: [
    v('Las cloacas. Olor a historia, a humedad y a decisiones que alguien tomó mal.'),
    v('La tubería baja hacia la estación. Nacho siguió por ahí.'),
  ],
  estacion: [
    v('La estación está clausurada. El último tren salió antes que el sentido común.'),
    v('Un pasajero figuraba como prioritario. Para seguir su rastro, cruzá el andén, dejá la caja sobre la placa y saltá por encima.'),
  ],
  mercado: [
    v('El mercado de lo incautado. Hoy hay oferta de almohadones y cero explicaciones.'),
    v('La comida de Chorizo estaba entre los decomisos. Dos cajas sobre dos placas abrían el paso al mostrador.'),
  ],
  archivo: [v('El archivo municipal. Si querés perder un documento, este es el lugar.'), v('El informe del espía decía "es el rey". El resto de la frase había desaparecido.')],
  central: [
    v('La central de servicios. Tres circuitos y ningún electricista a la vista.'),
    v('La última caja quedó del otro lado de su placa. Para empujarla hacia atrás, Nacho tendría que pasar por encima.'),
  ],
  patio: [
    v('El patio del protocolo. Ensayan reverencias hasta para abrir una puerta.'),
    v('Cuando una plataforma tiemble, seguí saltando. El ladrido que reconoció Nacho venía del otro lado.'),
  ],
  fortaleza: [
    v('La fortaleza del Rey del Mundo. Torres, cañones y un buzón de sugerencias sin abrir.'),
    v('Se escucha un ladrido a lo lejos. Está contento. Eso es lo que más preocupa.'),
  ],
};

// Se abre al usar la salida de cada nivel
export const levelOutros = {
  barrio: [
    v('La puerta de la vereda daba a la obra. Alguien había barrido las huellas. Qué manía de trabajar.'),
  ],
  obra: [
    v('Nacho abrió la puerta de servicio y bajó. Todo olía raro. Y todo era raro.'),
  ],
  cloacas: [
    v('La cerradura cedió con un suspiro de resignación. Del otro lado había una estación abandonada y un registro de pasajeros.'),
    v('Y de mala decoración. Pasá.'),
  ],
};

export const npcDialogues = {
  alfombra: ({ visits }) => {
    if (visits === 0) {
      return [
        v('Nacho levantó la alfombra con muchísima esperanza.'),
        v('Debajo había polvo, una moneda de dos pesos y un cuarto de fideo. Ningún perro.'),
      ];
    }
    if (visits === 1) {
      return [v('Volviste a mirar. Admiro la persistencia. La inteligencia, menos.')];
    }
    return [v('Sigue sin haber un perro. Hay ácaros, pero no son tuyos.')];
  },

  puerta: ({ rugChecked }) => [
    rugChecked
      ? v('Nacho abrió la puerta con un cuarto de fideo pegado en la mano.')
      : v('Nacho se asomó con la comida de Chorizo. El plato iba a tener que esperar.'),
    v('Un rastro de huellas iba hacia el puesto de hongos. Nacho salió a seguirlo.'),
  ],

  // --- El barrio ---
  hongo: [
    { who: 'Don Hongo', text: 'Tengo hongos frescos, duros y medio babosos. ¿Buscás al perro? Pasó anoche con unos tipos de pasamontañas. Iba contento, el muy ingenuo.' },
    { who: 'Don Hongo', text: 'No te lo vendo, pero te lo regalo: el cartel de más adelante sabe más de lo que dice.' },
  ],
  cartel: [
    { who: 'Cartel', text: 'PROHIBIDO PISAR EL CÉSPED. Y otras cosas. Preguntale a tu mamá.' },
    { who: 'Cartel', text: 'Estoy en el cruce porque a los carteles nos ponen donde la gente se pierde. Soy muy necesario y muy ignorado.' },
    { who: 'Cartel', text: 'Dato: anoche pasó una fila de tipos con pasamontañas cantando en voz baja. Me hicieron pis. No sé si fueron ellos o un perro.' },
    v('Nacho anotó lo del pasamontañas. Después lo olvidó. Típico.'),
  ],
  calavera: [
    { who: 'Gladys', text: 'Hola, bombón. Me muero por conocerte. Bueno, ya me morí, pero igual.' },
    { who: 'Gladys', text: 'Estoy esperando el 60. Hace cuarenta años. Pasó una vez, pero iba lleno.' },
    { who: 'Gladys', text: 'Con esa cara, seguro andás buscando al perro. Yo busco algo duro hace décadas y solo me quedaron los huesos.' },
    { who: 'Gladys', text: 'Desde la parada vi un grupo de tipos raros marchando. Uno llevaba algo que ladraba, tapado con una manta.' },
  ],
  arbol: [
    { who: 'Eduardo', text: 'Tengo muchas ramas y ningún pájaro se quiere quedar a dormir.' },
    { who: 'Eduardo', text: 'Tu perro me regó sin permiso. Dijo que era un homenaje a la naturaleza.' },
    { who: 'Eduardo', text: 'Desde acá arriba veo todo el barrio. Lo cruzaron en una silla, tapado con una manta. Y se fueron por la obra.' },
    { who: 'Eduardo', text: 'Capaz lo soñé. Hace años que no duermo. Pero la puerta al final de la vereda da a la obra, eso sí es real.' },
  ],
  hamburguesa: [
    { who: 'Doña Doble', text: 'Soy una doble con queso. Doble. Con queso. Ya sé, no hace falta que me mires así.' },
    { who: 'Doña Doble', text: 'Atiendo al lado de la puerta de la obra. Con el polvo de ese lugar, nadie nota cuando se me quema algo.' },
    { who: 'Doña Doble', text: 'Una patrulla vino a decomisar las hamburguesas. Dicen que el Rey no tolera las hamburguesas.' },
    { who: 'Doña Doble', text: 'Dicen que ese rey vive en una casa. Muy ceremonioso, el muchacho. Seguí por la puerta, nene.' },
  ],

  // --- La obra ---
  capataz: [
    { who: 'Marta', text: 'Casco puesto, chaleco puesto, ganas de vivir: ninguna. Soy la capataz.' },
    { who: 'Marta', text: 'Atiendo en la entrada de la obra porque nadie entra sin firmarme el libro. Ni el perro, y eso que lo intentó.' },
    { who: 'Marta', text: 'Pasó con una comitiva. Cargaban una silla y gritaban "paso, prioritario". Subieron por la pasarela del fondo.' },
    { who: 'Marta', text: 'Los bloques avisan antes de caer. Si la marca roja se enciende, esperá fuera de la línea.' },
  ],
  fantasma: [
    { who: 'Raúl', text: 'Buuu. Perdón, hace años que no asusto a nadie. Ahora solo atravieso cosas.' },
    { who: 'Raúl', text: 'Me morí en esta obra. Aparezco arriba de todo porque ahí no llega ni el sindicato.' },
    { who: 'Raúl', text: 'Chorizo, ¿no? Qué nombre para un perro. Cada vez que lo dicen en voz alta alguien baja la mirada.' },
    { who: 'Raúl', text: 'Se lo llevaron para abajo, por las cloacas. Dijeron que era la entrada de servicio del palacio.' },
    { who: 'Raúl', text: 'Y ahora que lo pienso, todo está bastante duro por allá. Digo, vigilado.' },
  ],

  // --- Las cloacas ---
  bicho: [
    { who: 'Roberto', text: 'Soy un bichito de luz. Bueno, de rosca. Bueno, de oficina.' },
    { who: 'Roberto', text: 'Estoy en la tubería porque es lo único con trabajo estable. Un grupo de reclutas ensayó acá la reverencia. Dicen "Su Majestad" con acento raro.' },
    { who: 'Roberto', text: 'Del perro no me contaron nada. A mí me dijeron que si algo pesa, se empuja.' },
  ],
  sapo: [
    { who: 'Sapo', text: 'La llave de la reja está en la repisa. Yo llego de un salto, pero tengo formación en sapo.' },
  ],

  // --- La fortaleza ---
  fila: [
    { who: 'Monstruo de la fila', text: 'Estoy esperando para ver al Rey. Llevo tres semanas. Dicen que da audiencia los martes.' },
    { who: 'Monstruo de la fila', text: 'El Rey del Mundo, claro. Lo vio el espía en una casa, mirando todo desde un almohadón. Mucho porte.' },
    { who: 'Monstruo de la fila', text: 'Si querés pasar, tenés que cruzar la fortaleza. Hay cañones, bloques, trampas y una cerradura. Lo normal en una fortaleza.' },
  ],
};

export const boneLines = [
  '¡Un hueso! Duro y a la primera.',
  'Hueso encontrado. No hagas preguntas.',
  'Otro hueso. Hoy es tu día de suerte, aparentemente.',
  '¡Hueso! Que nadie lo malinterprete.',
  'Lo guardás para después. Nunca se sabe cuándo se pone dura la cosa.',
  'Un hueso más. Qué buena colección. Qué raro todo.',
  'Hueso nuevo. Se está poniendo difícil hablar de esto en serio.',
];

export const checkpointLines = [
  'Punto de control. Guardaste todo menos la compostura.',
  'Checkpoint. Acá se descansa un ratito. No es lo que pensás.',
  'Progreso guardado. El de la vida, no tanto.',
];

export const deathLines = {
  spikes: [
    'Te pinchaste. Fue muy cantado.',
    'Pincho: 1. Nacho: 0. Dolió más el orgullo.',
    'Te clavaste. Las cosas puntiagudas no perdonan, y vos tampoco miraste.',
  ],
  fall: [
    'Caíste al vacío. El vacío te extrañaba.',
    'Te fuiste para abajo. Como las acciones.',
    'Caída libre. Ninguna ganancia, mucha vergüenza.',
  ],
  crush: [
    'Te cayó un bloque encima. Las cargas pesadas también tienen sentimientos.',
    'Aplastado. Quedaste más finito, eso sí.',
    'Bloque: 1. Nacho: plano. El Narrador sugiere mirar hacia arriba la próxima.',
  ],
  shot: [
    'Te acertó un proyectil. Fue un tiro lindo, si no eras vos.',
    'Pum. Directo al orgullo. Y un poquito al resto.',
    'Te dieron. A veces lo mejor es agacharse. Si se pudiera.',
  ],
  enemy: [
    'Una calavera te chocó. Qué falta de distancia personal.',
    'Te agarró el enemigo. Con tantas ganas que ni te saludó.',
    'Te abrazaron fuerte. Demasiado fuerte.',
  ],
};

// Comentarios especiales segun la cantidad de muertes de la partida
export const deathMilestones = {
  1: 'Primera muerte. Ya era hora, me estaba aburriendo.',
  3: 'Tres muertes. Voy a empezar a cobrar la lápida.',
  5: 'Cinco. A este ritmo el perro se rescata solo.',
  10: 'Diez muertes. Te felicito: sos constante.',
};

export const endingLines = ({ rugChecked }) => [
  v('Y ahí estaba. Sentado en un trono de cajas de pizza, con corona de cartón, rodeado de monstruos en posición de firmes.'),
  { who: 'Comandante', text: '¡Silencio, plebeyo! Estás ante Su Majestad, el Rey del Mundo.' },
  { who: 'Espía', text: '¡Lo escuché con estos oídos que no tengo! Decían que Chorizo era el rey...' },
  v('...de la casa. Tenía almohadón propio y le servían la comida. Al espía se le escapó esa parte.'),
  { who: 'Espía', text: '...Ah.' },
  { who: 'Comandante', text: '¿Escuchaste mal otra vez?' },
  { who: 'Espía', text: 'Capaz. Había mucho viento.' },
  v('Una confusión. Lo normal en esta ciudad, donde sobran monstruos y falta sentido común.'),
  d('Guau. (Traducción: el trono era cómodo, pero la comida es mejor. ¿La trajiste?)'),
  v('Nacho abrió la bolsa. La comida había estado ahí desde el principio.'),
  v(
    rugChecked
      ? 'Resumen del día: un perro secuestrado, un golpe de estado fallido y un fideo pegado en la mano.'
      : 'Resumen del día: un perro secuestrado, un golpe de estado fallido y cero pistas debajo de la alfombra. Qué decepción.',
  ),
  d('Guau. (Traducción: yo ya sabía lo de la alfombra.)'),
];

export const uiText = {
  title: '¿DÓNDE ESTÁ CHORIZO?',
  subtitle: 'Tocá o presioná una tecla para empezar',
  levelClear: 'FIN DE LA HISTORIA',
  bonesLabel: 'Huesos',
  deathsLabel: 'Muertes',
  restartHint: 'Tocá o presioná una tecla para jugar de nuevo',
};
