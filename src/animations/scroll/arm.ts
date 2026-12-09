const INPUT_EVENTS = ["wheel", "touchmove", "keydown", "scroll"] as const;

export function armOnFirstInput(arm: () => void): () => void {
  const remove = () => {
    for (const type of INPUT_EVENTS) window.removeEventListener(type, onInput);
  };
  function onInput() {
    remove();
    arm();
  }
  for (const type of INPUT_EVENTS) window.addEventListener(type, onInput, { passive: true });
  return remove;
}
