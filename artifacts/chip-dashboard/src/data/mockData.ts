export const MOCK_ADVISORS = [
  { id: '1', name: 'Carlos Ramírez', uso: 92.3, lines: 23, growth7d: 18, commission: 456_000, streak: 7 },
  { id: '2', name: 'Laura Gómez',    uso: 80.1, lines: 20, growth7d: 12, commission: 352_000, streak: 5 },
  { id: '3', name: 'Juan Pérez',     uso: 65.4, lines: 19, growth7d:  8, commission: 228_000, streak: 3 },
  { id: '4', name: 'María López',    uso: 58.7, lines: 18, growth7d:  5, commission: 161_500, streak: 2 },
  { id: '5', name: 'Pedro Torres',   uso: 45.2, lines: 12, growth7d: -3, commission:       0, streak: 0 },
  { id: '6', name: 'Andrés Díaz',    uso: 32.8, lines:  8, growth7d: -7, commission:       0, streak: 1 },
];

export const MOCK_STATES = [
  { label: 'PENDIENTE',                        count:  60, color: '#94a3b8' },
  { label: 'YA TIENE EL CHIP',                count: 305, color: '#22c55e' },
  { label: 'EN ESPERA DEL CHIP',              count:  45, color: '#eab308' },
  { label: 'YA LE LLEGÓ EL CHIP A DOMICILIO', count:  32, color: '#06b6d4' },
  { label: 'PASA A RECLAMAR EL CHIP',         count:  18, color: '#3b82f6' },
  { label: 'NO LE LLEGÓ EL CHIP',             count:  12, color: '#f97316' },
  { label: 'NO CONTACTO',                     count:   8, color: '#64748b' },
  { label: 'NO VA A RECLAMAR EL CHIP',        count:   4, color: '#ef4444' },
  { label: 'NO LE ENTREGAN EL CHIP',          count:   3, color: '#dc2626' },
];

// States where the chip situation is resolved (positive or negative)
export const FINAL_STATES = new Set([
  'YA TIENE EL CHIP',
  'YA LE LLEGÓ EL CHIP A DOMICILIO',
  'NO VA A RECLAMAR EL CHIP',
  'NO LE ENTREGAN EL CHIP',
]);

// States where uso was confirmed positive (for KPI "Uso")
export const USO_STATES = new Set([
  'YA TIENE EL CHIP',
  'YA LE LLEGÓ EL CHIP A DOMICILIO',
]);

// States where uso was confirmed negative (for KPI "No Uso")
export const NO_USO_STATES = new Set([
  'NO LE LLEGÓ EL CHIP',
  'NO CONTACTO',
  'NO VA A RECLAMAR EL CHIP',
  'NO LE ENTREGAN EL CHIP',
]);

export const ESTADO_STYLES: Record<string, { bg: string; border: string; text: string }> = {
  'PENDIENTE':                         { bg: 'rgba(148,163,184,0.12)', border: 'rgba(148,163,184,0.35)', text: '#94a3b8' },
  'YA TIENE EL CHIP':                  { bg: 'rgba(34,197,94,0.12)',   border: 'rgba(34,197,94,0.35)',   text: '#22c55e' },
  'EN ESPERA DEL CHIP':                { bg: 'rgba(234,179,8,0.12)',   border: 'rgba(234,179,8,0.35)',   text: '#eab308' },
  'YA LE LLEGÓ EL CHIP A DOMICILIO':   { bg: 'rgba(6,182,212,0.12)',   border: 'rgba(6,182,212,0.35)',   text: '#06b6d4' },
  'PASA A RECLAMAR EL CHIP':           { bg: 'rgba(59,130,246,0.12)',  border: 'rgba(59,130,246,0.35)',  text: '#3b82f6' },
  'NO LE LLEGÓ EL CHIP':               { bg: 'rgba(249,115,22,0.12)',  border: 'rgba(249,115,22,0.35)',  text: '#f97316' },
  'NO CONTACTO':                       { bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.35)', text: '#64748b' },
  'NO VA A RECLAMAR EL CHIP':          { bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.35)',   text: '#ef4444' },
  'NO LE ENTREGAN EL CHIP':            { bg: 'rgba(220,38,38,0.12)',   border: 'rgba(220,38,38,0.35)',   text: '#dc2626' },
};

// Passwords are loaded from config.json (updated by `node actualizar.js` via CONFIGURACION sheet in DATOS.xlsx)
import _config from './config.json';
const _cfg = _config as { passwordSupervisor: string; passwordExportacion: string };
/** Password to edit past-due records (FVC already passed) */
export const ADMIN_PASSWORD  = _cfg.passwordSupervisor;
/** Password to export the gerencial report */
export const EXPORT_PASSWORD = _cfg.passwordExportacion;

// Available estados for manual update (not PENDIENTE — that's system-assigned)
export const ESTADOS_ACTUALIZABLES = [
  'NO CONTACTO',
  'PASA A RECLAMAR EL CHIP',
  'NO VA A RECLAMAR EL CHIP',
  'YA LE LLEGÓ EL CHIP A DOMICILIO',
  'NO LE LLEGÓ EL CHIP',
  'EN ESPERA DEL CHIP',
  'YA TIENE EL CHIP',
  'NO LE ENTREGAN EL CHIP',
];

export type Registro = {
  id: string;
  fecha: string;     // DD/MM/YYYY — entry date
  asesor: string;
  dn: string;
  cliente: string;
  fvc: string;       // DD/MM/YYYY — Fecha Ventana de Cambio
  entrega: string;
  estado: string;
  updatedAt?: string; // ISO timestamp of last estado change
};

// Converts "DD/MM/YYYY" → "YYYY-MM-DD"
export function fmtISO(dmy: string): string {
  const [d, m, y] = dmy.split('/');
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

// Returns today as "YYYY-MM-DD"
export function todayISO(): string {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, '0');
  const d = String(n.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Converts ISO "YYYY-MM-DD" → "DD/MM/YYYY"
export function isoDMY(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

// Registros are stored in registros.json so that `node actualizar.js` can
// update them from DATOS.xlsx and Vite's HMR will hot-reload the dashboard.
import _registrosJSON from './registros.json';
export const MOCK_REGISTROS: Registro[] = _registrosJSON as Registro[];

export const MOCK_ALERTS = [
  { id: 'a1', type: 'warning', icon: '⚠️', text: 'Laura Gómez lleva 4 días sin registrar uso' },
  { id: 'a2', type: 'danger',  icon: '🔴', text: 'Pedro tiene 12 ventas pero solo 3 usos' },
  { id: 'a3', type: 'fire',    icon: '🔥', text: 'Juan tiene 8 chips enviados sin confirmar' },
];
