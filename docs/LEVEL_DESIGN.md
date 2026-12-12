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
| La estación clausurada | Las trampas, la plataforma y la placa aparecían en tramos separados sin un orden claro. | Andén de práctica, cruce en plataforma móvil y casilla de control con placa. | Medir cuánto se tarda en reconocer el momento de subir al andén. |
| El mercado de lo incautado | Las cajas y placas repetían el mismo tipo de pasillo. | Dos puestos se conectan a una misma compuerta. La llave se recoge sobre el mostrador del tramo siguiente. | Observar si se entiende que las dos placas actúan juntas. |
| El archivo municipal | Repetía la cadena de placas del mercado y sumaba una llave. | La llave se busca primero en tres repisas escalonadas. Tras la cerradura, una sola placa controla el último tramo. | Observar si el primer hueso guía hacia las repisas. |
| La central de servicios | Los tres circuitos se parecían demasiado entre sí. | Circuito en plano, circuito con una caja elevada y circuito inverso que obliga a pasar por encima de la caja. | Medir los reintentos en el desnivel y el circuito inverso. |
| El patio del protocolo | Los guardias eran decorativos y la secuencia larga de plataformas aparecía sin práctica previa. | Un hueco corto presenta la caída. El siguiente requiere encadenar dos plataformas. La torreta aparece después del checkpoint. | Ajustar los tiempos de salto y las zonas de espera según pruebas en dispositivos reales. |
| La fortaleza | Mezclaba varios peligros sin separar la búsqueda de la llave del rescate. | Acceso con un bloque, galería de la llave vigilada, cerradura y última defensa antes de Chorizo. | Observar si la última defensa funciona como cierre de la campaña. |

## Pruebas de aceptación

- Completar La casa, El barrio, La obra y Las cloacas con teclado y los controles táctiles del juego. Iniciar cada recorrido en el punto de entrada del nivel. El primer tramo de La casa debe poder repetirse sin perder una vida.
- Comprobar que una calavera puede pisarse al caer sobre ella y sigue siendo peligrosa al tocarla de costado.
- Comprobar que avanzar sin detenerse bajo el primer bloque provoca un impacto, y que esperar fuera del carril permite pasarlo cuando el bloque sube.
- Comprobar que una misma torreta avisa, gira y dispara hacia cada lado. Durante el aviso debe conservar la dirección elegida.
- Verificar checkpoints, puertas y posesión de la llave de Las cloacas.
- Completar los seis niveles restantes desde sus entradas con teclado y táctil. Confirmar el cruce en la plataforma móvil, las compuertas y sus cajas, las tres llaves de este tramo y el desenlace.
- En La central, comprobar que los circuitos compartidos requieren ambas placas y que el último se resuelve empujando hacia la izquierda. En El patio, pisar por lo menos dos plataformas que caen antes de llegar a la torreta.
