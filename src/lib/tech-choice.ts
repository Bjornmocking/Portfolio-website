/** Lets the search menu choose a dot of the sphere, also from another page or before the sphere is loaded. */
const EVENT = 'choose-tech';
let waiting: string | null = null;

export function chooseTech(id: string) {
  waiting = id;
  window.dispatchEvent(new CustomEvent(EVENT));
}

/** Hands over the choice that was made before or is made while listening. Returns the cleanup. */
export function onTechChoice(take: (id: string) => void): () => void {
  const run = () => {
    if (!waiting) return;
    const id = waiting;
    waiting = null;
    take(id);
  };
  run();
  window.addEventListener(EVENT, run);
  return () => window.removeEventListener(EVENT, run);
}
