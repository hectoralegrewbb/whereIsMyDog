# ¿Dónde está Chorizo? (whereIsMyDog)

Plataformas 2D en 1-bit sobre un chico que busca a su perro, con un narrador burlón, chistes tontos, dobles sentidos y diálogos absurdos. Hecho con Phaser 3, sin build ni servidor propio: es 100% estático, así que corre online desde GitHub.

## Cómo correrlo

Necesita un servidor estático (los ES modules no corren desde `file://`). Cualquiera sirve:

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

En Visual Studio Code también sirve la extensión Live Server. Agregá `?debug` a la URL para ver las cajas de colisión.

## Publicarlo online (GitHub Pages)

Todo son archivos estáticos con rutas relativas, así que funciona en `https://<usuario>.github.io/whereIsMyDog/`.

1. Subir el repo a la rama `main`.
2. En GitHub: Settings > Pages > Source: **GitHub Actions**. El workflow `.github/workflows/pages.yml` publica en cada push.
   (Alternativa sin Actions: Source = "Deploy from a branch", rama `main`, carpeta `/ (root)`. El archivo `.nojekyll` ya está.)

## Controles

| Acción | Teclado | Táctil |
|---|---|---|
| Mover | Flechas o A / D | Joystick flotante (apoyá el pulgar en la mitad izquierda) |
| Saltar | Espacio, W, Flecha arriba o Z | SALTO |
| Hablar / usar salida / avanzar diálogo | E o Enter | HABLAR o tocar la caja de diálogo |

En Android el celu vibra al apretar botones, juntar huesos, morir, etc. (se apaga con el botón VIBRACION del pie de pantalla; iOS Safari no soporta vibración web).

## Estructura

```
index.html
vendor/phaser.min.js          Phaser 3.90 (MIT)
assets/tiles/tilemap.png      Kenney 1-Bit Platformer Pack (CC0)
assets/fonts/                 Press Start 2P (OFL)
src/
  main.js                     configuración de Phaser
  config/constants.js         física, tiles, eventos, tamaños
  data/
    levels.js                 registro de niveles
    levelHouse.js             nivel 1: la casa (tutorial con narrador)
    levelOne.js               nivel 2: el barrio
    dialogues.js              todo el texto del juego
    spriteData.js             sprites dibujados a mano (Nacho, Chorizo, hueso)
  entities/                   player, npc, patroller, dog
  systems/                    input, nivel, diálogo, controles táctiles, sonido, estado de la partida
  scenes/                     boot, title, game, ui
docs/GDD.md                   diseño del juego
```

## Cómo tocar el contenido

- **Chistes / NPCs:** `src/data/dialogues.js`. Cada NPC es una lista de `{ who, text }`.
- **Agregar un NPC:** sumarlo en `npcKeys` de `levelOne.js` (dígito), en `tileIds.npc` de `constants.js` (frame del tile) y escribir su diálogo en `dialogues.js`. Después, poner el dígito en el mapa.
- **Narrador:** sus líneas están en `dialogues.js` con el helper `v(...)`. Una entrada de `npcDialogues` puede ser una función que cambia según `visits` o `rugChecked`.
- **Editar el nivel:** `src/data/levelHouse.js` y `levelOne.js`. La leyenda está arriba del archivo. Salto máximo: 2 tiles de alto, 3 de ancho.
- **Física y sensación de salto:** `physics` en `constants.js`.

## Créditos y licencias

- Tiles: [1-Bit Platformer Pack](https://kenney.nl/assets/1-bit-platformer-pack) de Kenney, CC0.
- Fuente: Press Start 2P, SIL Open Font License 1.1.
- Motor: [Phaser](https://phaser.io) 3.90, MIT.
