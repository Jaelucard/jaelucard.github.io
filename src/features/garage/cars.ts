export const cars = [
  { id: 'f2004', model: 'F2004', year: 2004 },
  { id: 'sf26-monza', model: 'SF-26 Monza', year: 2026 },
  { id: 'sf24', model: 'SF-24', year: 2024 },
  { id: '375-f1', model: '375 F1', year: 1951 },
  { id: '246-dino', model: 'Dino 246 F1', year: 1958 },
  { id: 'f2007', model: 'F2007', year: 2007 },
  { id: '312-t2', model: '312 T2', year: 1976 },
] as const;

export type Car = typeof cars[number];

export function carImage(car: Car, width: number) {
  return `/assets/cars/${car.id}-${width}.webp`;
}

const key = 'astra.ferrari.v1';
let active: Car | undefined;

// Keep one selection for the lifetime of the document, even when React
// remounts the hero or the intro renders a second copy during its handoff.
export function currentCar(): Car {
  if (active) return active;
  let previous: string | null;
  try { previous = sessionStorage.getItem(key) ?? history.state?.[key]; }
  catch { previous = history.state?.[key]; }
  return selectCar(cars.findIndex(car => car.id === previous) + 1);
}

export function selectCar(index: number): Car {
  active = cars[(index + cars.length) % cars.length];
  try { sessionStorage.setItem(key, active.id); }
  catch {
    // A reload can retain the entry's state even if storage is unavailable.
    try { history.replaceState({ ...history.state, [key]: active.id }, ''); }
    catch { /* The in-page controls still work without persistence. */ }
  }
  return active;
}

// Seven four-point stars on the Monza nose, in the cutout's own coordinates.
// SVG and the downloadable Canvas print use exactly the same paint geometry.
export const monzaStars = [[470, 441], [424, 456], [477, 456], [432, 471],
  [386, 486], [439, 486], [394, 501]]
  .map(([x, y]) => `M${x} ${y}m-9 0 8-1 7-6 -4 6 7 1 -9 1 -7 6 4-6Z`).join(' ');
