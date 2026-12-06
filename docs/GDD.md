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

## Mecánicas (v0.1)

- Mover, saltar (variable), una acción: hablar.
- Pinchos y enemigos matan; respawn en el último checkpoint con un chiste de muerte.
- Enemigos patrulleros: se pueden pisar (stomp) o esquivar.
- Huesos coleccionables (17 en total) con frase al recogerlos. Son opcionales; algunos están en plataformas altas.
- Checkpoints con frase.
- Plataformas de un solo sentido.
- Meta: llegar a Chorizo, diálogo final con la revelación, pantalla de resumen (huesos y muertes).

## Estructura

### Nivel 1: "La casa" (32 x 12 tiles)

Tutorial con el Narrador. Alfombra interactiva (3 variantes según cuántas veces la mirés), un hueso en un estante, bolsa de comida y la puerta. Se puede salir directo sin mirar la alfombra.

### Nivel 2: "El barrio" (119 x 12 tiles)

1. **Las calles**: tutorial de salto sobre pinchos y un pozo. Don Hongo y el Cartel.
2. **La subida**: Gladys, primer enemigo, checkpoint.
3. **Plaza del árbol**: Eduardo, pinchos más largos.
4. **Las tuberías**: Roberto abajo; arriba, escalera de plataformas hacia Raúl y varios huesos.
5. **La fortaleza**: Doña Doble, pozo con piedra, último enemigo, escalón y Chorizo coronado con sus guardias. Final con la confusión revelada.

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
- Nivel 2 (cloacas) con tiles de tuberías del pack, plataformas móviles y nuevos enemigos.
- Colecciónables con efecto (por ejemplo, ladrar para abrir caminos).
- Gamepad.
- Guardado de huesos y mejores marcas en localStorage.
- Empaquetar como PWA (instalable en el celular).
