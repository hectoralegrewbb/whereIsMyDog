# Recorridos y dificultad de la campaña

## Criterios

- Presentar cada obstáculo con espacio para verlo y recuperarse. Repetirlo con una variación antes de combinarlo con otro.
- Aprovechar las diferencias de altura para orientar la vista y ofrecer rutas cortas. Las transiciones deben dejar visible el próximo lugar seguro.
- Usar los 16 px de la grilla del juego. Con el movimiento actual, tomar 32 px como ancho inicial de un hueco obligatorio en los primeros niveles y comprobarlo con entrada real.
- Ubicar puntos de control antes de una mecánica nueva o después de una secuencia que ya se resolvió.
- Mantener las pistas y el orden de la campaña. Los peligros y enemigos pueden ocupar más espacio sin aumentar la velocidad de Nacho.

Los tres proyectos LDtk se revisaron como referencias de composición. El primer mapa usa una capa IntGrid de 8 px. El segundo combina colisiones de 16 px, entidades, puertas y cámaras conectadas. El tercero usa IntGrid de 8 px con más de un tipo de superficie. Para Las cloacas se tomó de ellos la organización en cámaras con alturas distintas y una entrada o salida legible. El juego conserva sus mapas ASCII y su grilla de 16 px.

Referencias: [How to design breathtaking 2D platformer levels](https://www.tadeasjun.com/blog/2d-level-design/), [Essential Lessons for 2D Platformer Level Design](https://errorandexp.substack.com/p/essential-lessons-for-2d-platformer), [Specter of Torment Level Design Deep Dive](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-1-5/) y [Checkpoint Design](https://old.yachtclubgames.com/2014/06/checkpoint-design/).

## Revisión de los diez niveles

| Nivel | Diagnóstico | Cambio de esta etapa | Trabajo de diseño posterior |
| --- | --- | --- | --- |
| La casa | La salida se alcanzaba tras un tramo plano dominado por decoración. | Inicio tranquilo, alfombra opcional, dos cambios bajos de altura y puerta al final del pasillo. | Observar si las personas exploran la alfombra antes de salir. |
| El barrio | La vereda era larga y había una sola calavera en el suelo. | Dos zonas de pisotón, una zanja de dos tiles, pinchos separados y descansos con NPC y checkpoints. | Ajustar el ritmo con partidas de personas que desconozcan los saltos. |
| La obra | Los bloques avisaban cuando Nacho ya estaba debajo. La prueba de la mecánica competía con varios obstáculos distintos. | Un bloque aislado, dos caídas separadas por suelo seguro, una torreta y salida por una pasarela escalonada. | Ajustar el tiempo de aviso con pruebas de primeras partidas. |
| Las cloacas | Había un descenso largo y poca actividad entre la entrada y la llave. | Cámaras a tres alturas, una calavera, un tramo de pinchos y acceso escalonado al estante de la llave. | Ajustar el tamaño de las cámaras según lectura y visibilidad en móvil. |
| La estación clausurada | Las trampas, la plataforma y la placa aparecen en tramos separados. | Añadir calaveras antes de las trampas y en el tramo posterior a la compuerta. | Convertir la plataforma y la placa en dos salas con rutas y límites reconocibles. |
| El mercado de lo incautado | Las cajas y placas repiten el mismo tipo de pasillo. | Añadir un encuentro después de la última cerradura. | Darle a la primera placa un espacio de práctica y reservar las dos placas para la combinación. |
| El archivo municipal | Repite la cadena de placas del mercado y suma una llave. | Añadir un encuentro junto al tramo de la llave. | Hacer que la repisa de la llave y las placas formen una sola secuencia legible. |
| La central de servicios | Los tres circuitos se parecen demasiado entre sí. | Añadir un encuentro tras el tercer circuito. | Dar alturas distintas a los tres circuitos y acortar el espacio entre ellos. |
| El patio del protocolo | Las zonas de guardias son decorativas y el tramo final depende de una torreta. | Intercalar una calavera con los pinchudos y habilitar disparos hacia ambos lados. | Separar el salto de plataformas que caen de la prueba final con la torreta. |
| La fortaleza | Reúne muchos peligros al final, con poca variedad de enemigos en suelo. | Añadir calaveras en tres tramos y aplicar el nuevo comportamiento de bloques y torretas. | Revisar el orden de la llave, los bloques y el rescate mediante una partida corrida. |

## Pruebas de aceptación

- Completar La casa, El barrio, La obra y Las cloacas con teclado y los controles táctiles del juego. Iniciar cada recorrido en el punto de entrada del nivel. El primer tramo de La casa debe poder repetirse sin perder una vida.
- Comprobar que una calavera puede pisarse al caer sobre ella y sigue siendo peligrosa al tocarla de costado.
- Comprobar que avanzar sin detenerse bajo el primer bloque provoca un impacto, y que esperar fuera del carril permite pasarlo cuando el bloque sube.
- Comprobar que una misma torreta avisa, gira y dispara hacia cada lado. Durante el aviso debe conservar la dirección elegida.
- Verificar checkpoints, puertas y posesión de la llave de Las cloacas. Cargar los seis niveles restantes y comprobar sus entradas, salidas y mecanismos conservados.
