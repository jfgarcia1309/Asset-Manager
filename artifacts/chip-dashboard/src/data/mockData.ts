export const MOCK_ADVISORS = [
  { id: '1', name: 'Carlos Ramírez', uso: 92.3, lines: 23, growth7d: 18, commission: 456_000, streak: 7 },
  { id: '2', name: 'Laura Gómez',    uso: 80.1, lines: 20, growth7d: 12, commission: 352_000, streak: 5 },
  { id: '3', name: 'Juan Pérez',     uso: 65.4, lines: 19, growth7d:  8, commission: 228_000, streak: 3 },
  { id: '4', name: 'María López',    uso: 58.7, lines: 18, growth7d:  5, commission: 161_500, streak: 2 },
  { id: '5', name: 'Pedro Torres',   uso: 45.2, lines: 12, growth7d: -3, commission:       0, streak: 0 },
  { id: '6', name: 'Andrés Díaz',    uso: 32.8, lines:  8, growth7d: -7, commission:       0, streak: 1 },
];

export const MOCK_STATES = [
  { label: 'YA TIENE EL CHIP',                  count: 305, color: '#22c55e' },
  { label: 'EN ESPERA DEL CHIP',                count:  45, color: '#eab308' },
  { label: 'YA LE LLEGÓ EL CHIP A DOMICILIO',   count:  32, color: '#06b6d4' },
  { label: 'PASA A RECLAMAR EL CHIP',           count:  18, color: '#3b82f6' },
  { label: 'NO LE LLEGÓ EL CHIP',               count:  12, color: '#f97316' },
  { label: 'NO CONTACTO',                       count:   8, color: '#64748b' },
  { label: 'NO VA A RECLAMAR EL CHIP',          count:   4, color: '#ef4444' },
  { label: 'NO LE ENTREGAN EL CHIP',            count:   3, color: '#dc2626' },
];

export const MOCK_REGISTROS = [
  { id: 'r1', fecha: '02/05/2026', asesor: 'Carlos Ramírez', dn: '3123456789', cliente: 'Roberto Méndez',    fvc: '02/05/2026', entrega: 'CAC',              estado: 'YA TIENE EL CHIP' },
  { id: 'r2', fecha: '02/05/2026', asesor: 'Laura Gómez',    dn: '3201234567', cliente: 'Camila Rojas',      fvc: '02/05/2026', entrega: 'Envío a domicilio', estado: 'EN ESPERA DEL CHIP' },
  { id: 'r3', fecha: '02/05/2026', asesor: 'Juan Pérez',     dn: '3109876543', cliente: 'Luis Medina',       fvc: '02/05/2026', entrega: 'CAC',              estado: 'YA TIENE EL CHIP' },
  { id: 'r4', fecha: '02/05/2026', asesor: 'María López',    dn: '3216548970', cliente: 'Diana Vargas',      fvc: '02/05/2026', entrega: 'Envío a domicilio', estado: 'YA LE LLEGÓ EL CHIP A DOMICILIO' },
  { id: 'r5', fecha: '01/05/2026', asesor: 'Carlos Ramírez', dn: '3151122334', cliente: 'Andrés Castrillón', fvc: '02/05/2026', entrega: 'CAC',              estado: 'PASA A RECLAMAR EL CHIP' },
];

// Alerts shown in the bottom panel
export const MOCK_ALERTS = [
  { id: 'a1', type: 'warning', icon: '⚠️', text: 'Laura Gómez lleva 4 días sin registrar uso' },
  { id: 'a2', type: 'danger',  icon: '🔴', text: 'Pedro tiene 12 ventas pero solo 3 usos' },
  { id: 'a3', type: 'fire',    icon: '🔥', text: 'Juan tiene 8 chips enviados sin confirmar' },
];
