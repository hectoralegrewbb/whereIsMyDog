// Estado compartido de los botones tactiles. Lo escribe TouchControls (escena UI)
// y lo lee InputController (escena de juego). `locked` lo usa el dialogo para
// evitar que un toque avance dos veces.
export const touchState = {
  left: false,
  right: false,
  jump: false,
  action: false,
  locked: false,
};
