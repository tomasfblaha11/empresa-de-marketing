// Browser side: the vehicle list the visitor sees. The base list comes embedded in the page;
// in this demo, the admin keeps its edited copy in localStorage and, when there is one, it wins.
import type { Vehiculo } from './types';

// One copy per site path, so two demos on the same domain (e.g. /examples/a/ and /examples/b/) stay apart.
export const KEY = `auto-demo:v1:${document.documentElement.dataset.base || '/'}`;

export function baseList(): Vehiculo[] {
  const el = document.getElementById('data-vehiculos');
  try { return el ? JSON.parse(el.textContent || '[]') : []; } catch { return []; }
}

export function localList(): Vehiculo[] | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Vehiculo[]) : null;
  } catch { return null; }
}

export function list(): Vehiculo[] {
  return localList() ?? baseList();
}

/** Saves the admin's copy. Returns false when the browser refuses (storage full or blocked). */
export function save(all: Vehiculo[]): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(all)); return true; } catch { return false; }
}

export function reset() {
  try { localStorage.removeItem(KEY); } catch { /* nothing to remove */ }
}
