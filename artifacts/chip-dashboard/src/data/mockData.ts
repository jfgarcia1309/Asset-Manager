// Advisors are loaded from advisors.json (updated by `node actualizar.js` via ASESORES sheet in DATOS.xlsx)
import _advisors from './advisors.json';
export type Advisor = { id: string; name: string };
export const MOCK_ADVISORS: Advisor[] = _advisors as Advisor[];

export const MOCK_STATES = [
  { label: 'PENDIENTE',                        color: '#94a3b8' },
  { label: 'YA TIENE EL CHIP',                color: '#22c55e' },
  { label: 'USO EXITOSO',                      color: '#16a34a' },
  { label: 'YA LE LLEGÓ EL CHIP A DOMICILIO', color: '#06b6d4' },
  { label: 'EN ESPERA DEL CHIP',              color: '#eab308' },
  { label: 'PASA A RECLAMAR EL CHIP',         color: '#3b82f6' },
  { label: 'NO LE LLEGÓ EL CHIP',             color: '#f97316' },
  { label: 'NO CONTACTO',                     color: '#64748b' },
  { label: 'CLIENTE NO CONTESTA',             color: '#475569' },
  { label: 'NO VA A RECLAMAR EL CHIP',        color: '#ef4444' },
  { label: 'NO LE ENTREGAN EL CHIP',          color: '#dc2626' },
  { label: 'NO USO',                           color: '#991b1b' },
  { label: 'CLIENTE CAMBIÓ DE OPINIÓN',       color: '#b91c1c' },
  { label: 'TRATO INADECUADO EN CAC',         color: '#ea580c' },
  { label: 'COBRO DEL CHIP EN CAC',           color: '#c2410c' },
  { label: 'FILA MUY LARGA EN CAC',           color: '#d97706' },
  { label: 'CAC SIN INVENTARIO',              color: '#b45309' },
  { label: 'CAC NO ENCUENTRA EL PEDIDO',      color: '#92400e' },
  { label: 'CLIENTE SOLICITA NUEVA FECHA',    color: '#ca8a04' },
  { label: 'ENTREGA A DOMICILIO FALLIDA',     color: '#9333ea' },
  { label: 'DIRECCIÓN INCORRECTA',            color: '#7c3aed' },
  { label: 'CHIP DAÑADO',                      color: '#7f1d1d' },
];

// States where uso was confirmed positive (for KPI "Uso")
export const USO_STATES = new Set([
  'YA TIENE EL CHIP',
  'YA LE LLEGÓ EL CHIP A DOMICILIO',
  'USO EXITOSO',
]);

// States where uso was confirmed negative (for KPI "No Uso")
export const NO_USO_STATES = new Set([
  'NO LE LLEGÓ EL CHIP',
  'NO CONTACTO',
  'CLIENTE NO CONTESTA',
  'NO VA A RECLAMAR EL CHIP',
  'NO LE ENTREGAN EL CHIP',
  'CLIENTE CAMBIÓ DE OPINIÓN',
  'CHIP DAÑADO',
  'NO USO',
  'TRATO INADECUADO EN CAC',
  'COBRO DEL CHIP EN CAC',
]);

// States where the chip situation is resolved — no further action needed
export const FINAL_STATES = new Set([
  'YA TIENE EL CHIP',
  'YA LE LLEGÓ EL CHIP A DOMICILIO',
  'NO VA A RECLAMAR EL CHIP',
  'NO LE ENTREGAN EL CHIP',
  'CLIENTE CAMBIÓ DE OPINIÓN',
  'CHIP DAÑADO',
  'USO EXITOSO',
  'NO USO',
  'TRATO INADECUADO EN CAC',
  'COBRO DEL CHIP EN CAC',
]);

export const ESTADO_STYLES: Record<string, { bg: string; border: string; text: string }> = {
  'PENDIENTE':                         { bg: 'rgba(148,163,184,0.12)', border: 'rgba(148,163,184,0.35)', text: '#94a3b8' },
  'YA TIENE EL CHIP':                  { bg: 'rgba(34,197,94,0.12)',   border: 'rgba(34,197,94,0.35)',   text: '#22c55e' },
  'USO EXITOSO':                        { bg: 'rgba(22,163,74,0.12)',   border: 'rgba(22,163,74,0.35)',   text: '#4ade80' },
  'EN ESPERA DEL CHIP':                { bg: 'rgba(234,179,8,0.12)',   border: 'rgba(234,179,8,0.35)',   text: '#eab308' },
  'YA LE LLEGÓ EL CHIP A DOMICILIO':   { bg: 'rgba(6,182,212,0.12)',   border: 'rgba(6,182,212,0.35)',   text: '#06b6d4' },
  'PASA A RECLAMAR EL CHIP':           { bg: 'rgba(59,130,246,0.12)',  border: 'rgba(59,130,246,0.35)',  text: '#3b82f6' },
  'NO LE LLEGÓ EL CHIP':               { bg: 'rgba(249,115,22,0.12)',  border: 'rgba(249,115,22,0.35)',  text: '#f97316' },
  'NO CONTACTO':                       { bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.35)', text: '#64748b' },
  'CLIENTE NO CONTESTA':               { bg: 'rgba(71,85,105,0.12)',   border: 'rgba(71,85,105,0.35)',   text: '#94a3b8' },
  'NO VA A RECLAMAR EL CHIP':          { bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.35)',   text: '#ef4444' },
  'NO LE ENTREGAN EL CHIP':            { bg: 'rgba(220,38,38,0.12)',   border: 'rgba(220,38,38,0.35)',   text: '#dc2626' },
  'NO USO':                             { bg: 'rgba(153,27,27,0.12)',   border: 'rgba(153,27,27,0.35)',   text: '#fca5a5' },
  'CLIENTE CAMBIÓ DE OPINIÓN':         { bg: 'rgba(185,28,28,0.12)',   border: 'rgba(185,28,28,0.35)',   text: '#fca5a5' },
  'TRATO INADECUADO EN CAC':           { bg: 'rgba(234,88,12,0.12)',   border: 'rgba(234,88,12,0.35)',   text: '#fb923c' },
  'COBRO DEL CHIP EN CAC':             { bg: 'rgba(194,65,12,0.12)',   border: 'rgba(194,65,12,0.35)',   text: '#fb923c' },
  'FILA MUY LARGA EN CAC':             { bg: 'rgba(217,119,6,0.12)',   border: 'rgba(217,119,6,0.35)',   text: '#fbbf24' },
  'CAC SIN INVENTARIO':                { bg: 'rgba(180,83,9,0.12)',    border: 'rgba(180,83,9,0.35)',    text: '#fbbf24' },
  'CAC NO ENCUENTRA EL PEDIDO':        { bg: 'rgba(146,64,14,0.12)',   border: 'rgba(146,64,14,0.35)',   text: '#fbbf24' },
  'CLIENTE SOLICITA NUEVA FECHA':      { bg: 'rgba(202,138,4,0.12)',   border: 'rgba(202,138,4,0.35)',   text: '#eab308' },
  'ENTREGA A DOMICILIO FALLIDA':       { bg: 'rgba(147,51,234,0.12)',  border: 'rgba(147,51,234,0.35)',  text: '#c084fc' },
  'DIRECCIÓN INCORRECTA':              { bg: 'rgba(124,58,237,0.12)',  border: 'rgba(124,58,237,0.35)',  text: '#c084fc' },
  'CHIP DAÑADO':                        { bg: 'rgba(127,29,29,0.12)',   border: 'rgba(127,29,29,0.35)',   text: '#fca5a5' },
};

// Available estados for manual update (PENDIENTE is system-assigned, not selectable)
export const ESTADOS_ACTUALIZABLES = [
  'YA TIENE EL CHIP',
  'YA LE LLEGÓ EL CHIP A DOMICILIO',
  'PASA A RECLAMAR EL CHIP',
  'NO VA A RECLAMAR EL CHIP',
  'NO LE LLEGÓ EL CHIP',
  'EN ESPERA DEL CHIP',
  'TRATO INADECUADO EN CAC',
  'COBRO DEL CHIP EN CAC',
  'FILA MUY LARGA EN CAC',
  'CAC SIN INVENTARIO',
  'CAC NO ENCUENTRA EL PEDIDO',
  'CLIENTE NO CONTESTA',
  'CLIENTE CAMBIÓ DE OPINIÓN',
  'CLIENTE SOLICITA NUEVA FECHA',
  'ENTREGA A DOMICILIO FALLIDA',
  'DIRECCIÓN INCORRECTA',
  'CHIP DAÑADO',
  'USO EXITOSO',
  'NO USO',
];

// Passwords are loaded from config.json (updated by `node actualizar.js` via CONFIGURACION sheet in DATOS.xlsx)
import _config from './config.json';
const _cfg = _config as { passwordSupervisor: string; passwordExportacion: string };
/** Password to edit past-due records and observaciones (supervisor) */
export const ADMIN_PASSWORD  = _cfg.passwordSupervisor;
/** Password to export the gerencial report */
export const EXPORT_PASSWORD = _cfg.passwordExportacion;

export type Registro = {
  id: string;
  fecha: string;       // DD/MM/YYYY — entry date
  asesor: string;
  dn: string;
  cliente: string;
  fvc: string;         // DD/MM/YYYY — Fecha Ventana de Cambio
  entrega: string;
  estado: string;
  observaciones?: string; // supervisor-only field, optional
  updatedAt?: string;   // ISO timestamp of last estado change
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
