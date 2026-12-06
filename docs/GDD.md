# ¿Dónde está Chorizo? — GDD corto (v0.1)

Plataformas 2D en 1-bit sobre un chico que busca a su perro. Humor tonto, dobles sentidos y diálogos absurdos en español rioplatense.

## Premisa

Nacho vuelve del trabajo después de un día larguísimo, le compra comida a su perro Chorizo y al llegar a casa no lo encuentra. Un **Narrador burlón** (la voz activa del juego) le sugiere buscarlo debajo de la alfombra o afuera. Si el jugador mira debajo de la alfombra, el Narrador responde: "Por lo visto alguien no entiende el sarcasmo". Ese es el tono de todo el juego.

Afuera está la ciudad: llena de pinchos y cosas extrañas. Todos los personajes asumen que Chorizo se escapó.

**La verdad (se revela al final):** Chorizo fue secuestrado por un comando de monstruos que cree que es el Rey del Mundo. Uno de sus espías observó a Nacho demasiado tiempo y entendió mal una frase: Nacho decía que Chorizo era el rey... de la casa.

Los NPCs van soltando pistas absurdas y contradictorias (tipos con pasamontañas, una corona de cartón, reclutas ensayando reverencias, un rey que "vive en una casa") sin que nadie junte los puntos hasta el final.

El chiste de fondo: el perro se llama Chorizo y nadie puede decir "se me perdió el chorizo" sin que suene a otra cosa.

## El Narrador

- Habla en tercera persona sobre Nacho y le habla al jugador en segunda cuando lo cargosea.
- Aparece en diálogos (intro de cada nivel, alfombra, puerta, final) y en avisos cortos (muertes, huesos, checkpoints).
- Reacciona a las decisiones: mirar o no la alfombra cambia la línea de la puerta y el resumen final; hay comentarios por hitos de muertes (1, 3, 5, 10).
- Regla: nunca ayuda de verdad. Si ayuda, es una trampa o un chiste.

## Pilares

1. **El humor manda.** Cada NPC, cartel, muerte y hueso tiene una línea escrita a propósito.
2. **Plataformas simples y justas.** Salto con coyote time, buffer y salto variable. Muertes baratas (respawn inmediato en checkpoint).
3. **Mobile-first.** Controles táctiles, zoom grande, partidas cortas.
4. **1-bit puro.** Blanco sobre gris oscuro/negro, sin color. La estética sale del pack de Kenney.

## Personajes

| Personaje | Rol | Chiste base |
|---|---|---|
| Narrador | Voz del juego | Sarcástico, ayuda lo justo y se burla del resto |
| Nacho | Protagonista, spiky hair | Cansado de aclarar que habla de su perro |
| Chorizo | Perro, meta | Rey del Mundo por error; habla en "guau" con traducción irónica |
| Comandante y Espía | Comando de monstruos | El espía entendió mal; el comandante se lo cree |
| Don Hongo | NPC inicial | Hongo que "pica hace años", especialista en humedad |
| Cartel | NPC | Prohíbe "otras cosas" y se ofende por el pis del perro |
| Gladys (calavera) | NPC | "Me muero por conocerte", busca algo duro hace décadas |
| Eduardo (árbol) | NPC | Fue "regado" por Chorizo, vive un momento húmedo |
| Roberto (bicho) | NPC | Bichito de luz, de rosca, de oficina; tubería con deudas |
| Raúl (fantasma) | NPC en plataformas altas | Atraviesa paredes pero no problemas |
| Doña Doble (hamburguesa) | NPC final | Doble con queso, "mucho apetito y poca vergüenza" |

Los nombres de Nacho y Chorizo están en `src/data/dialogues.js` (`names`). Cambiarlos es una línea.

## Mecánicas (v0.2)

- Mover, saltar (variable), una acción: hablar / usar la salida.
- Pinchos y enemigos matan; respawn en el último checkpoint con un chiste de muerte (pinchos, caída, enemigo, aplastado, disparo).
- Enemigos: calavera (patrulla, se pisa), pinchudo (patrulla, NO se pisa), volador (va y viene, se pisa), cañón (dispara recto) y mortero (dispara en arco). Los disparadores solo actúan si Nacho está cerca.
- Plataformas: de un solo sentido, móviles (horizontal / ascensor) y que caen (tiemblan, caen y reaparecen a los pocos segundos; queda un contorno fantasma donde vuelven).
- Bloques del cielo: una linea punteada roja marca su trayectoria (parpadea al avisar); caen al pasar por debajo, descansan y vuelven a subir.
- Pinchos que suben y bajan: tres puntitos rojos en el piso los delatan y la punta asoma y tiembla antes de salir.
- Codigo de color: todo lo peligroso (enemigos, pinchos, proyectiles, bloques) es rojo; personajes y objetos amigables son blancos.
- Puzzles: cajas empujables, placas de presión (en pozos o en el piso), compuertas que se abren con TODAS las placas de su grupo, llave + cerradura. Si se traba una caja, morir reinicia las cajas.
- Huesos coleccionables con frase. Checkpoints con frase.
- Salida de nivel (puerta) con diálogo de cierre; el último nivel termina en Chorizo.
- Táctil: joystick flotante + botones SALTO / HABLAR con feedback y vibración.

## Estructura

Cada NPC está donde está por una razón (su puesto, su oficio o su manía), y sus pistas son ambiguas a propósito: la verdad sale recién al final.

1. **La casa** (32x12): tutorial con el Narrador, alfombra y puerta.
2. **El barrio** (92x12): Don Hongo en su puesto de hongos, el Cartel en el cruce, Gladys en la parada del 60, Eduardo en la plaza, Doña Doble al pie de la escalera de incendios (la salida).
3. **La obra** (104x12): Marta la capataz en la entrada, bloques del cielo, plataformas que caen, plataforma móvil, ascensor hacia Raúl (fantasma) y la salida.
4. **Las cloacas** (96x12): Roberto en la tubería y el Sapo con pistas. Puzzle 1 caja + placa + compuerta; puzzle 2 dos cajas y dos placas; puzzle 3 caja como escalón para la llave; cerradura y salida.
5. **La fortaleza** (116x12): el monstruo de la fila, cañones, plataformas que caen, volador, bloques del cielo, móvil, mortero, llave y cerradura. Final con Chorizo y la confusión revelada.

El mapa de cada nivel es ASCII (ver leyenda en `src/data/levelOne.js`); `docs/` no tiene el generador, los niveles se editan directo.

## Tono y reglas del humor

- Voseo rioplatense, frases cortas, remate rápido.
- Dobles sentidos de picardía, nunca explícitos. Si se entiende, está bien; si hay que explicarlo, sobra.
- Absurdo antes que chiste "armado": una hamburguesa con vergüenza propia vale más que un juego de palabras forzado.
- Los NPCs se repiten si hablás de nuevo (se puede sumar una variante corta por NPC).

## Arte y audio

- Tiles: 1-Bit Platformer Pack de Kenney (CC0), 16x16.
- Nacho, Chorizo, hueso, alfombra, plato y corona: dibujados a mano en `src/data/spriteData.js` (texto, 16x16).
- Fuente: Press Start 2P (OFL).
- Sonido: efectos sintetizados con WebAudio, sin archivos. Sin música todavía.

## Arquitectura técnica

- Phaser 3.90 vendorizado en `vendor/`, sin build ni bundler. ES modules directo en el navegador.
- Datos separados de lógica: mapa en ASCII (`levelOne.js`), textos en `dialogues.js`, constantes en `constants.js`.
- `GameScene` orquesta; `UIScene` es una capa aparte y se comunica por eventos (`game.events`).
- Input unificado teclado + táctil (`InputController`), con snapshot por frame.
- Cada entidad en su archivo (`Player`, `Npc`, `Patroller`, `Dog`); la creación pasa por `worldFactory`.

## Backlog sugerido

- Música y más SFX.
- Segunda variante de diálogo por NPC y NPCs con elecciones.
- Tiles de tuberías propios para las cloacas y un fondo por nivel.
- Más puzzles (interruptores con temporizador, cajas que se pueden tirar).
- Colecciónables con efecto (por ejemplo, ladrar para abrir caminos).
- Gamepad.
- Guardado de huesos y mejores marcas en localStorage.
- Empaquetar como PWA (instalable en el celular).
