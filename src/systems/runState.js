// Estado de la partida que sobrevive al cambio de nivel.
export const runState = {
  deaths: 0,
  bones: 0,
  rugChecked: false,
};

export function resetRun() {
  runState.deaths = 0;
  runState.bones = 0;
  runState.rugChecked = false;
}
