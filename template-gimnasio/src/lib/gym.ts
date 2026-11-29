// The gym's data in one place, typed. Shared by the build and the browser scripts (no Node-only code).
import gimnasio from '../data/gimnasio.json';
import actividadesRaw from '../data/actividades.json';
import horarioRaw from '../data/horario.json';

export type Actividad = {
  id: string; nombre: string; tono: string; foto: string; duracion: number; intensidad: 1 | 2 | 3;
  lugar: string; cupo: number; descripcion: string; traer: string;
};
export type Clase = { dia: number; hora: string; act: string; profe: string };

export const gym = gimnasio;
export const actividades = actividadesRaw as Actividad[];
export const horario = horarioRaw as Clase[];
/** Opening hours per day (0 = Sunday): [opens, closes], or null when closed. */
export const apertura = gimnasio.apertura as unknown as Record<string, [string, string] | null>;
export const actividad = (id: string) => actividades.find((a) => a.id === id)!;

/** 0 = Sunday, as in Date.getDay(). */
export const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
export const DIAS_CORTOS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
/** Days that have classes, Monday first. */
export const diasConClases = [1, 2, 3, 4, 5, 6, 0].filter((d) => horario.some((c) => c.dia === d));
/** Hours shown in the calendar, e.g. 7 to 21. */
export const grilla = gimnasio.grilla as { desde: number; hasta: number };

export const INTENSIDAD = ['', 'Suave', 'Media', 'Alta'];

/** "7:00" + 50 min → "7:50" */
export const fin = (h: string, dur: number) => { const m = aMin(h) + dur; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };

/** "07:00" → "7 h", "08:30" → "8:30 h" */
export const hora = (h: string) => { const [hh, mm] = h.split(':'); return `${Number(hh)}${mm === '00' ? '' : `:${mm}`} h`; };

export const precio = (n: number) => `$ ${new Intl.NumberFormat('es-AR').format(n)}`;

export function waLink(texto: string) {
  return `https://wa.me/${gym.whatsapp}?text=${encodeURIComponent(texto)}`;
}

/** Current day and minutes in Argentina, whatever the visitor's own time zone is. */
export function ahoraEnArgentina(d = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { dia, min: Number(get('hour')) * 60 + Number(get('minute')) };
}
export const aMin = (h: string) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
