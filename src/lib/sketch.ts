// Skissen besøkende lager i «Din nettside, live» på forsiden: bedriftsnavnet og bransjen.
// Lagres bare i nettleseren (sessionStorage), til fanen lukkes. Sendes aldri noe sted, og brukes
// bare til å vise navnet igjen lenger ned på siden og fylle ut kontaktskjemaet (se personvernsiden).

export type Sketch = { name: string; industry: string; lang: string };

const KEY = "frontdor:skisse";
const EVENT = "frontdor:skisse";

export function saveSketch(sketch: Sketch) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...sketch, name: sketch.name.trim().slice(0, 40) }));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // Privat modus eller blokkert lagring: siden virker som før, bare uten navnet.
  }
}

export function readSketch(): Sketch | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<Sketch>;
    return typeof data.name === "string" ? { name: data.name, industry: String(data.industry ?? ""), lang: String(data.lang ?? "") } : null;
  } catch {
    return null;
  }
}

/** Kaller `listener` når skissen lagres (også fra en annen del av siden). Returnerer oppryddingen. */
export function onSketch(listener: () => void) {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
