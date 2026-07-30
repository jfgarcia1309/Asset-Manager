export const MOCK_ADVISORS = [
  { id: '1', name: 'Carlos Ramírez', uso: 92.3 },
  { id: '2', name: 'Laura Gómez', uso: 80.1 },
  { id: '3', name: 'Juan Pérez', uso: 65.4 },
  { id: '4', name: 'María López', uso: 58.7 },
  { id: '5', name: 'Pedro Torres', uso: 45.2 },
  { id: '6', name: 'Andrés Díaz', uso: 32.8 },
];

export const MOCK_STATES = [
  { label: 'YA TIENE EL CHIP', count: 391, color: '#22c55e' },
  { label: 'EN ESPERA DEL CHIP', count: 56, color: '#eab308' },
  { label: 'YA LE LLEGÓ EL CHIP A DOMICILIO', count: 42, color: '#06b6d4' },
  { label: 'PASA A RECLAMAR EL CHIP', count: 28, color: '#3b82f6' },
  { label: 'NO LE LLEGÓ EL CHIP', count: 24, color: '#f97316' },
  { label: 'NO CONTACTO', count: 20, color: '#64748b' },
  { label: 'NO VA A RECLAMAR EL CHIP', count: 16, color: '#ef4444' },
  { label: 'NO LE ENTREGAN EL CHIP', count: 12, color: '#dc2626' },
];

export const MOCK_REGISTROS = [
  { id: 'r1', fecha: '01/05/2026', asesor: 'Carlos Ramírez', dn: '3001234567', cliente: 'Roberto Méndez', fvc: '05/05/2026', entrega: 'CAC', estado: 'YA TIENE EL CHIP' },
  { id: 'r2', fecha: '01/05/2026', asesor: 'Laura Gómez', dn: '3019876543', cliente: 'Camila Rojas', fvc: '06/05/2026', entrega: 'Envío a domicilio', estado: 'EN ESPERA DEL CHIP' },
  { id: 'r3', fecha: '02/05/2026', asesor: 'Juan Pérez', dn: '3104567890', cliente: 'Luis Medina', fvc: '07/05/2026', entrega: 'CAC', estado: 'YA TIENE EL CHIP' },
  { id: 'r4', fecha: '02/05/2026', asesor: 'María López', dn: '3207654321', cliente: 'Diana Vargas', fvc: '08/05/2026', entrega: 'Envío a domicilio', estado: 'YA LE LLEGÓ EL CHIP A DOMICILIO' },
  { id: 'r5', fecha: '02/05/2026', asesor: 'Carlos Ramírez', dn: '3151122334', cliente: 'Andrés Castrillón', fvc: '09/05/2026', entrega: 'CAC', estado: 'PASA A RECLAMAR EL CHIP' },
];
