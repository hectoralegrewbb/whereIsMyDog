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
  obra: [
    v('La obra. Un lugar donde todo está a medio hacer, incluidos los obreros.'),
    v('Ojo con lo que cuelga arriba. Y con lo que está abajo. Y con lo del medio. Básicamente, ojo.'),
  ],
  cloacas: [
    v('Las cloacas. Olor a historia, a humedad y a decisiones que alguien tomó mal.'),
    v('Acá abajo los problemas se resuelven empujando. No es una metáfora. Bueno, un poco sí.'),
  ],
  estacion: [v('La estación está clausurada. El último tren salió antes que el sentido común.'), n('Hay un registro de pasajeros. Uno figura como prioritario. Chorizo, ¿sos vos?')],
  mercado: [v('El mercado de lo incautado. Hoy hay oferta de almohadones y cero explicaciones.'), n('¡Es su marca de comida!')],
  archivo: [v('El archivo municipal. Si querés perder un documento, este es el lugar.'), n('Informe del espía: ...es el rey. Falta el resto de la frase.')],
  central: [v('La central de servicios. Dos circuitos y ningún electricista a la vista.'), n('Están preparando una audiencia. Tengo que llegar.')],
  patio: [v('El patio del protocolo. Ensayan reverencias hasta para abrir una puerta.'), n('¡Ese ladrido lo conozco!')],
  fortaleza: [
    v('La fortaleza del Rey del Mundo. Torres, cañones y un buzón de sugerencias sin abrir.'),
    v('Se escucha un ladrido a lo lejos. Está contento. Eso es lo que más preocupa.'),
  ],
};

// Se abre al usar la salida de cada nivel
export const levelOutros = {
  barrio: [
    v('Nacho subió por la escalera de incendios. Cada escalón crujía. Dos de ellos, además, insultaban.'),
    n('Por acá se fueron, seguro.'),
  ],
  obra: [
    v('Nacho abrió la puerta de servicio y bajó. Todo olía raro. Y todo era raro.'),
    n('Chorizo, aguantá. Ya voy.'),
  ],
  cloacas: [
    v('La cerradura cedió con un suspiro de resignación. Del otro lado había una estación abandonada y un registro de pasajeros.'),
    n('Eso tiene pinta de otra pista.'),
    v('Y de mala decoración. Pasá.'),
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

  // --- El barrio ---
  hongo: [
    n('Buenas. ¿Vio un chorizo suelto?'),
    { who: 'Don Hongo', text: 'Chorizo no. Pero tengo hongos de todos los tamaños. Frescos, duros y medio babosos.' },
    n('No, mi perro. Se llama Chorizo.'),
    { who: 'Don Hongo', text: 'Ah, el perro. Pasó anoche con un grupo de tipos con pasamontañas. Iba contento, el muy ingenuo.' },
    { who: 'Don Hongo', text: 'No te lo vendo, pero te lo regalo: el cartel de más adelante sabe más de lo que dice.' },
  ],
  cartel: [
    { who: 'Cartel', text: 'PROHIBIDO PISAR EL CÉSPED. Y otras cosas. Preguntale a tu mamá.' },
    { who: 'Cartel', text: 'Estoy en el cruce porque a los carteles nos ponen donde la gente se pierde. Soy muy necesario y muy ignorado.' },
    { who: 'Cartel', text: 'Dato: anoche pasó una fila de tipos con pasamontañas cantando en voz baja. Me hicieron pis. No sé si fueron ellos o un perro.' },
    n('Es un perro de opiniones fuertes.'),
    v('Nacho anotó lo del pasamontañas. Después lo olvidó. Típico.'),
  ],
  calavera: [
    { who: 'Gladys', text: 'Hola, bombón. Me muero por conocerte. Bueno, ya me morí, pero igual.' },
    { who: 'Gladys', text: 'Estoy esperando el 60. Hace cuarenta años. Pasó una vez, pero iba lleno.' },
    n('Busco a mi perro.'),
    { who: 'Gladys', text: 'Yo busco algo duro hace décadas y solo me quedaron los huesos.' },
    { who: 'Gladys', text: 'Desde la parada vi un grupo de tipos raros marchando. Uno llevaba algo que ladraba, tapado con una manta.' },
  ],
  arbol: [
    { who: 'Eduardo', text: 'Tengo muchas ramas y ningún pájaro se quiere quedar a dormir.' },
    { who: 'Eduardo', text: 'Tu perro me regó sin permiso. Dijo que era un homenaje a la naturaleza.' },
    n('Perdón por Chorizo. Es muy espontáneo.'),
    { who: 'Eduardo', text: 'Desde acá arriba veo todo el barrio. Lo cruzaron en una silla, tapado con una manta. Y se fueron por la obra.' },
    n('¿Una manta?'),
    { who: 'Eduardo', text: 'Capaz lo soñé. Hace años que no duermo. Pero la escalera de incendios de allá te lleva a la obra, eso sí es real.' },
  ],
  hamburguesa: [
    { who: 'Doña Doble', text: 'Soy una doble con queso. Doble. Con queso. Ya sé, no hace falta que me mires así.' },
    { who: 'Doña Doble', text: 'Atiendo al pie de la escalera de incendios porque ahí pasa todo el mundo. Y los que no pasan, se caen.' },
    { who: 'Doña Doble', text: 'Una patrulla vino a decomisar las hamburguesas. Dicen que el Rey no tolera las hamburguesas.' },
    n('¿Qué rey?'),
    { who: 'Doña Doble', text: 'No sé. Dicen que vive en una casa. Muy ceremonioso, el muchacho. Seguí por arriba, nene.' },
  ],

  // --- La obra ---
  capataz: [
    { who: 'Marta', text: 'Casco puesto, chaleco puesto, ganas de vivir: ninguna. Soy la capataz.' },
    { who: 'Marta', text: 'Atiendo en la entrada de la obra porque nadie entra sin firmarme el libro. Ni el perro, y eso que lo intentó.' },
    n('¿Vio a un perro?'),
    { who: 'Marta', text: 'Pasó con una comitiva. Cargaban una silla y gritaban "paso, prioritario". Tuvieron que subir por el montacargas, el de atrás.' },
    { who: 'Marta', text: 'Ojo con las cargas del cielo. Se caen solas. Cosas de la gravedad, que también tiene sus días.' },
  ],
  fantasma: [
    { who: 'Raúl', text: 'Buuu. Perdón, hace años que no asusto a nadie. Ahora solo atravieso cosas.' },
    { who: 'Raúl', text: 'Me morí en esta obra. Aparezco arriba de todo porque ahí no llega ni el sindicato.' },
    { who: 'Raúl', text: 'Chorizo, ¿no? Qué nombre para un perro. Cada vez que lo dicen en voz alta alguien baja la mirada.' },
    n('Ya lo sé.'),
    { who: 'Raúl', text: 'Se lo llevaron para abajo, por las cloacas. Dijeron que era la entrada de servicio del palacio.' },
    { who: 'Raúl', text: 'Y ahora que lo pienso, todo está bastante duro por allá. Digo, vigilado.' },
  ],

  // --- Las cloacas ---
  bicho: [
    { who: 'Roberto', text: 'Soy un bichito de luz. Bueno, de rosca. Bueno, de oficina.' },
    { who: 'Roberto', text: 'Estoy en la tubería porque es lo único con trabajo estable. Un grupo de reclutas ensayó acá la reverencia. Dicen "Su Majestad" con acento raro.' },
    n('¿Y qué tiene que ver con mi perro?'),
    { who: 'Roberto', text: 'No sé. A mí no me cuentan nada, soy un bichito. Pero me dijeron que si algo pesa, se empuja.' },
  ],
  sapo: [
    { who: 'Sapo', text: 'Croac. Soy el sapo del acertijo. No, no tengo acertijo. Tengo un consejo.' },
    { who: 'Sapo', text: 'Las placas del piso se aprietan con peso. Las cajas pesan. Nacho también, pero más gracioso.' },
    { who: 'Sapo', text: 'Si trabás una caja, hay una solución clásica: morir. Es el botón de reinicio de la vida.' },
    { who: 'Sapo', text: 'Y si ves una llave arriba de todo: una caja es una escalera con ínfulas.' },
  ],

  // --- La fortaleza ---
  fila: [
    { who: 'Monstruo de la fila', text: 'Estoy esperando para ver al Rey. Llevo tres semanas. Dicen que da audiencia los martes.' },
    n('¿Qué Rey?'),
    { who: 'Monstruo de la fila', text: 'El del Mundo. Lo vio el espía en una casa, mirando todo desde un almohadón. Mucho porte.' },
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
