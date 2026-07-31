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

// Password required to edit past-due records (FVC already passed)
export const ADMIN_PASSWORD = 'admin2026';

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

// Today = 2026-07-31 (demo records include FVC today)
export const MOCK_REGISTROS: Registro[] = [
  // FVC Hoy (2026-07-31)
  { id: 'r1',  fecha: '02/02/2026', asesor: 'Carlos Ramírez', dn: '3123456789', cliente: 'Roberto Méndez',     fvc: '31/07/2026', entrega: 'CAC',              estado: 'PENDIENTE' },
  { id: 'r2',  fecha: '05/02/2026', asesor: 'Laura Gómez',    dn: '3201234567', cliente: 'Camila Rojas',       fvc: '31/07/2026', entrega: 'Envío a domicilio', estado: 'PENDIENTE' },
  { id: 'r3',  fecha: '10/02/2026', asesor: 'Juan Pérez',     dn: '3109876543', cliente: 'Luis Medina',        fvc: '31/07/2026', entrega: 'CAC',              estado: 'EN ESPERA DEL CHIP' },
  { id: 'r4',  fecha: '03/03/2026', asesor: 'Carlos Ramírez', dn: '3216667778', cliente: 'Jorge Hernández',    fvc: '31/07/2026', entrega: 'Envío a domicilio', estado: 'PENDIENTE' },
  // Vencidos (FVC < today, not finalized)
  { id: 'r5',  fecha: '10/03/2026', asesor: 'María López',    dn: '3216548970', cliente: 'Diana Vargas',       fvc: '15/05/2026', entrega: 'Envío a domicilio', estado: 'PENDIENTE' },
  { id: 'r6',  fecha: '15/03/2026', asesor: 'Carlos Ramírez', dn: '3151122334', cliente: 'Andrés Castrillón',  fvc: '20/06/2026', entrega: 'CAC',              estado: 'EN ESPERA DEL CHIP' },
  { id: 'r7',  fecha: '01/04/2026', asesor: 'Laura Gómez',    dn: '3182223334', cliente: 'Fernanda Muñoz',     fvc: '10/07/2026', entrega: 'CAC',              estado: 'NO CONTACTO' },
  { id: 'r8',  fecha: '05/04/2026', asesor: 'Juan Pérez',     dn: '3194445556', cliente: 'Miguel Ángel',       fvc: '05/07/2026', entrega: 'Envío a domicilio', estado: 'NO LE LLEGÓ EL CHIP' },
  { id: 'r9',  fecha: '20/04/2026', asesor: 'Andrés Díaz',    dn: '3205556667', cliente: 'Sandra Morales',     fvc: '25/06/2026', entrega: 'CAC',              estado: 'PASA A RECLAMAR EL CHIP' },
  // Finalizados
  { id: 'r10', fecha: '01/02/2026', asesor: 'Carlos Ramírez', dn: '3228889990', cliente: 'Patricia Salcedo',   fvc: '01/03/2026', entrega: 'CAC',              estado: 'YA TIENE EL CHIP',                updatedAt: '2026-03-01T10:30:00.000Z' },
  { id: 'r11', fecha: '02/02/2026', asesor: 'Laura Gómez',    dn: '3239990001', cliente: 'Tomás Rendón',       fvc: '15/03/2026', entrega: 'Envío a domicilio', estado: 'YA LE LLEGÓ EL CHIP A DOMICILIO', updatedAt: '2026-03-15T14:15:00.000Z' },
  { id: 'r12', fecha: '10/02/2026', asesor: 'Pedro Torres',   dn: '3241001112', cliente: 'Natalia Ospina',     fvc: '25/03/2026', entrega: 'CAC',              estado: 'NO VA A RECLAMAR EL CHIP',        updatedAt: '2026-03-25T09:00:00.000Z' },
  { id: 'r13', fecha: '15/02/2026', asesor: 'Juan Pérez',     dn: '3252112223', cliente: 'Raúl Duarte',        fvc: '10/04/2026', entrega: 'CAC',              estado: 'YA TIENE EL CHIP',                updatedAt: '2026-04-10T11:45:00.000Z' },
  { id: 'r14', fecha: '20/02/2026', asesor: 'María López',    dn: '3263223334', cliente: 'Carmen Quintero',    fvc: '20/04/2026', entrega: 'Envío a domicilio', estado: 'YA LE LLEGÓ EL CHIP A DOMICILIO', updatedAt: '2026-04-20T16:30:00.000Z' },
  // Pendientes futuras
  { id: 'r15', fecha: '01/06/2026', asesor: 'María López',    dn: '3274334445', cliente: 'Felipe Moreno',      fvc: '15/08/2026', entrega: 'CAC',              estado: 'PENDIENTE' },
  { id: 'r16', fecha: '10/06/2026', asesor: 'Carlos Ramírez', dn: '3285445556', cliente: 'Verónica Pinto',     fvc: '20/08/2026', entrega: 'Envío a domicilio', estado: 'PENDIENTE' },
  { id: 'r17', fecha: '15/06/2026', asesor: 'Juan Pérez',     dn: '3296556667', cliente: 'Sebastián Cruz',     fvc: '10/08/2026', entrega: 'CAC',              estado: 'PENDIENTE' },
  { id: 'r18', fecha: '20/06/2026', asesor: 'Andrés Díaz',    dn: '3207667778', cliente: 'Isabel Restrepo',    fvc: '05/09/2026', entrega: 'CAC',              estado: 'PENDIENTE' },
  { id: 'r19', fecha: '25/06/2026', asesor: 'Pedro Torres',   dn: '3218778889', cliente: 'Gustavo Lozano',     fvc: '12/09/2026', entrega: 'Envío a domicilio', estado: 'PENDIENTE' },
];

export const MOCK_ALERTS = [
  { id: 'a1', type: 'warning', icon: '⚠️', text: 'Laura Gómez lleva 4 días sin registrar uso' },
  { id: 'a2', type: 'danger',  icon: '🔴', text: 'Pedro tiene 12 ventas pero solo 3 usos' },
  { id: 'a3', type: 'fire',    icon: '🔥', text: 'Juan tiene 8 chips enviados sin confirmar' },
];
