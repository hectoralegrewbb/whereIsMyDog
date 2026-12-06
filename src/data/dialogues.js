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

const n = (text) => ({ who: names.hero, text });
const d = (text) => ({ who: names.dog, text });
const v = (text) => ({ who: names.narrator, text });

// Se abre al empezar cada nivel
export const levelIntros = {
  house: [
    v('Nacho volvió del trabajo después de un día larguísimo. Tan larguísimo que ya ni se acordaba de su nombre. Nacho. Era Nacho.'),
    v('De camino pasó por el súper y le compró comida a su perro. De la buena. De la cara. De la que ni él se compra.'),
    n('¡Chorizo! ¡Llegó la comida!'),
    v('Silencio. Ni un ladrido, ni una uña sobre el piso. Nada.'),
    n('¿Chorizo?'),
    v('Seguro está debajo de la alfombra. Los perros viven ahí, es sabido. O afuera. Vos decidí.'),
  ],
  barrio: [
    v('Afuera esperaba la ciudad: acogedora, vibrante y con más pinchos por metro cuadrado que cualquier otra.'),
    v('Un consejo gratis: los pinchos pinchan. La ciudad no te lo va a avisar.'),
  ],
};

export const npcDialogues = {
  alfombra: ({ visits }) => {
    if (visits === 0) {
      return [
        v('Nacho levantó la alfombra con muchísima esperanza.'),
        v('Debajo había polvo, una moneda de dos pesos y un cuarto de fideo. Ningún perro.'),
        n('¡Vos me dijiste que mirara ahí!'),
        v('Y vos me hiciste caso. Por lo visto alguien no entiende el sarcasmo.'),
      ];
    }
    if (visits === 1) {
      return [v('Volviste a mirar. Admiro la persistencia. La inteligencia, menos.')];
    }
    return [v('Sigue sin haber un perro. Hay ácaros, pero no son tuyos.')];
  },

  puerta: ({ rugChecked }) => [
    rugChecked
      ? v('Con el orgullo herido y un fideo pegado en la mano, Nacho salió a la calle.')
      : v('Nacho salió directo, sin mirar debajo de la alfombra. Mucha confianza. Cero criterio. Pero bueno, vamos.'),
    n('Todo sea por Chorizo.'),
  ],

  hongo: [
    n('Buenas. ¿Vio un chorizo suelto?'),
    { who: 'Don Hongo', text: 'Uno no. Pero tengo un hongo que me pica hace años. ¿Te sirve?' },
    n('No, mi perro. Se llama Chorizo.'),
    { who: 'Don Hongo', text: 'Ah, bueno, me quedo más tranquilo. Seguro se escapó, pibe. Los perros se aburren de uno.' },
    n('Chorizo no se escaparía. Me quiere.'),
    { who: 'Don Hongo', text: 'Eso decía mi señora. Seguí para la derecha. Y cuidado con los pinchos: pinchan, ese es el chiste.' },
  ],
  cartel: [
    { who: 'Cartel', text: 'PROHIBIDO PISAR EL CÉSPED. Y otras cosas. Preguntale a tu mamá.' },
    { who: 'Cartel', text: 'Soy un cartel. No tengo rumbo en la vida, pero para vos tengo uno: >> derecha.' },
    { who: 'Cartel', text: 'Dato: anoche pasó una fila de tipos con pasamontañas cantando en voz baja. Me hicieron pis. No sé si fueron ellos o un perro.' },
    n('Es un perro de opiniones fuertes.'),
    v('Nacho anotó lo del pasamontañas. Después lo olvidó. Típico.'),
  ],
  calavera: [
    { who: 'Gladys', text: 'Hola, bombón. Me muero por conocerte. Bueno, ya me morí, pero igual.' },
    n('Busco a mi perro.'),
    { who: 'Gladys', text: 'Yo busco algo duro hace décadas y solo me quedaron los huesos.' },
    { who: 'Gladys', text: 'Un grupo de tipos raros pasó marchando. Uno llevaba algo que ladraba, tapado con una manta.' },
    { who: 'Gladys', text: 'Si me lo traés de vuelta te invito a cenar. Sale carísimo, no tengo estómago.' },
  ],
  arbol: [
    { who: 'Eduardo', text: 'Tengo muchas ramas y ningún pájaro se quiere quedar a dormir.' },
    { who: 'Eduardo', text: 'Tu perro me regó sin permiso. Dijo que era un homenaje a la naturaleza.' },
    n('Perdón por Chorizo. Es muy espontáneo.'),
    { who: 'Eduardo', text: 'Ahora estoy en un momento húmedo de mi vida. Lo vi cruzando para allá. Lo llevaban en una silla, con una corona de cartón.' },
    n('¿Una corona?'),
    { who: 'Eduardo', text: 'Capaz lo soñé. Hace años que no duermo.' },
  ],
  bicho: [
    { who: 'Roberto', text: 'Soy un bichito de luz. Bueno, de rosca. Bueno, de oficina.' },
    { who: 'Roberto', text: 'En la tubería de abajo hay un grupo de reclutas ensayando una reverencia. Dicen "Su Majestad" con acento raro.' },
    n('¿Y qué tiene que ver con mi perro?'),
    { who: 'Roberto', text: 'No sé. A mí no me cuentan nada, soy un bichito. Con la tubería no se jode.' },
  ],
  fantasma: [
    { who: 'Raúl', text: 'Buuu. Perdón, hace años que no asusto a nadie. Ahora solo atravieso cosas.' },
    { who: 'Raúl', text: 'Atravieso paredes, pero a los problemas no. Esos me atraviesan a mí.' },
    { who: 'Raúl', text: 'Chorizo, ¿no? Qué nombre para un perro. Cada vez que lo dicen en voz alta alguien baja la mirada.' },
    n('Ya lo sé.'),
    { who: 'Raúl', text: 'Escuché un himno desde la fortaleza del final. Bueno, un cumpleaños. Bueno, un golpe de estado. Es difícil distinguirlos.' },
    { who: 'Raúl', text: 'Y ahora que lo pienso, todo está bastante duro por allá. Digo, vigilado.' },
  ],
  hamburguesa: [
    { who: 'Doña Doble', text: 'Soy una doble con queso. Doble. Con queso. Ya sé, no hace falta que me mires así.' },
    { who: 'Doña Doble', text: 'Una patrulla vino a decomisar todas las hamburguesas. Dicen que el Rey no tolera las hamburguesas.' },
    n('¿Qué rey?'),
    { who: 'Doña Doble', text: 'No sé. Dicen que vive en una casa. Muy ceremonioso, el muchacho.' },
    { who: 'Doña Doble', text: 'Tené cuidado ahí adelante. Tiene mucho apetito y poca vergüenza. Como yo en mis tiempos.' },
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
  n('¡Chorizo!'),
  { who: 'Comandante', text: '¡Silencio, plebeyo! Estás ante Su Majestad, el Rey del Mundo.' },
  n('Es mi perro.'),
  { who: 'Espía', text: 'Mentira. Yo lo escuché con estos oídos que no tengo: "Chorizo es el rey..."' },
  n('...de la casa. Es el rey de la casa. Lo dije por la comida y los almohadones.'),
  { who: 'Espía', text: '...Ah.' },
  { who: 'Comandante', text: '¿Escuchaste mal otra vez?' },
  { who: 'Espía', text: 'Capaz. Había mucho viento.' },
  v('Una confusión. Lo normal en esta ciudad, donde sobran monstruos y falta sentido común.'),
  d('Guau. (Traducción: el trono era cómodo, pero la comida es mejor. ¿La trajiste?)'),
  n('La traje. Estaba en la bolsa desde el principio.'),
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
