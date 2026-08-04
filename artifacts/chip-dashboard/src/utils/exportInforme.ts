/**
 * exportInforme.ts
 * Genera el Informe Gerencial en Excel con 6 hojas.
 * Se ejecuta completamente en el navegador usando SheetJS (xlsx).
 */

import * as XLSX from 'xlsx';
import type { Registro } from '@/data/mockData';
import { MOCK_ADVISORS } from '@/data/mockData';
import { USO_STATES, NO_USO_STATES, FINAL_STATES, fmtISO, todayISO } from '@/data/mockData';
import { COMMISSION_FLOORS, getFloorForLines, linesToNextFloor, formatCOP } from '@/data/commissionConfig';

// ─── helpers ─────────────────────────────────────────────────────────────────

function pct(num: number, den: number) {
  if (den === 0) return '0.0%';
  return ((num / den) * 100).toFixed(1) + '%';
}

function today() {
  const n = new Date();
  return n.toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
    '  ' + n.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
}

function daysSince(fvcDMY: string): number {
  const todayDate = new Date(todayISO());
  const [d, m, y] = fvcDMY.split('/');
  const fvcDate = new Date(`${y}-${m}-${d}`);
  return Math.max(0, Math.floor((todayDate.getTime() - fvcDate.getTime()) / 86_400_000));
}

function setColWidths(ws: XLSX.WorkSheet, widths: number[]) {
  ws['!cols'] = widths.map(wch => ({ wch }));
}

// ─── Sheet 1: Resumen Ejecutivo ───────────────────────────────────────────────

function buildResumenEjecutivo(
  registros: Registro[],
  advisorId: string,
  dateFrom: string,
  dateTo: string
): XLSX.WorkSheet {
  const total      = registros.length;
  const uso        = registros.filter(r => USO_STATES.has(r.estado)).length;
  const noUso      = registros.filter(r => NO_USO_STATES.has(r.estado)).length;
  const pendientes = registros.filter(r => r.estado === 'PENDIENTE').length;
  const finalizados= registros.filter(r => FINAL_STATES.has(r.estado)).length;
  const cumplPct   = total > 0 ? +((uso / total) * 100).toFixed(1) : 0;

  const advisorLabel = advisorId === 'all'
    ? 'Todos los asesores'
    : (MOCK_ADVISORS.find(a => a.id === advisorId)?.name ?? 'Desconocido');

  const rows: (string | number)[][] = [
    ['INFORME GERENCIAL — DASHBOARD USO MOVISTAR MÉXICO'],
    [],
    ['Generado el:', today()],
    ['Período analizado:', `${dateFrom} — ${dateTo}`],
    ['Filtro de asesor:', advisorLabel],
    [],
    ['── INDICADORES CLAVE ──────────────────────────────'],
    [],
    ['Indicador', 'Valor', '%'],
    ['Ventas Totales',          total,      '—'],
    ['USO Confirmado',          uso,        pct(uso, total)],
    ['No USO',                  noUso,      pct(noUso, total)],
    ['Pendientes (sin resolver)',pendientes, pct(pendientes, total)],
    ['Finalizados',             finalizados,pct(finalizados, total)],
    [],
    ['Meta % USO (mensual)',    '85%',      ''],
    ['% Cumplimiento USO',      cumplPct + '%', cumplPct >= 85 ? '✅ EN META' : '⚠️  POR DEBAJO DE META'],
    [],
    ['── DISTRIBUCIÓN POR ESTADO ───────────────────────'],
    [],
    ['Estado', 'Cantidad', '%'],
  ];

  const estados = [
    'PENDIENTE', 'YA TIENE EL CHIP', 'USO EXITOSO', 'EN ESPERA DEL CHIP',
    'YA LE LLEGÓ EL CHIP A DOMICILIO', 'PASA A RECLAMAR EL CHIP',
    'NO LE LLEGÓ EL CHIP', 'NO CONTACTO', 'CLIENTE NO CONTESTA',
    'NO VA A RECLAMAR EL CHIP', 'NO LE ENTREGAN EL CHIP',
    'TRATO INADECUADO EN CAC', 'COBRO DEL CHIP EN CAC', 'FILA MUY LARGA EN CAC',
    'CAC SIN INVENTARIO', 'CAC NO ENCUENTRA EL PEDIDO', 'CLIENTE CAMBIÓ DE OPINIÓN',
    'CLIENTE SOLICITA NUEVA FECHA', 'ENTREGA A DOMICILIO FALLIDA',
    'DIRECCIÓN INCORRECTA', 'CHIP DAÑADO', 'NO USO',
  ];
  for (const e of estados) {
    const cnt = registros.filter(r => r.estado === e).length;
    if (cnt > 0) rows.push([e, cnt, pct(cnt, total)]);
  }

  const ws = XLSX.utils.aoa_to_sheet(rows);
  setColWidths(ws, [42, 12, 18]);
  return ws;
}

// ─── Sheet 2: Rendimiento por Asesor ─────────────────────────────────────────

function buildRendimientoAsesor(registros: Registro[]): XLSX.WorkSheet {
  const header = [
    'Asesor',
    'Ventas Totales',
    'USO Confirmado',
    'No USO',
    'Pendientes',
    '% USO',
    'Piso Actual',
    'Comisión',
    'Líneas para Sig. Piso',
  ];

  const rows: (string | number)[][] = [header];

  for (const adv of MOCK_ADVISORS) {
    const advRegs  = registros.filter(r => r.asesor === adv.name);
    const total    = advRegs.length;
    const uso      = advRegs.filter(r => USO_STATES.has(r.estado)).length;
    const noUso    = advRegs.filter(r => NO_USO_STATES.has(r.estado)).length;
    const pend     = advRegs.filter(r => r.estado === 'PENDIENTE').length;
    const usoPct   = total > 0 ? +((uso / total) * 100).toFixed(1) : 0;
    const floor    = getFloorForLines(total); // lines = count of registros
    const linFalt  = linesToNextFloor(total);

    rows.push([
      adv.name,
      total,
      uso,
      noUso,
      pend,
      usoPct + '%',
      floor.label,
      formatCOP(floor.commission),
      linFalt === 0 ? 'Piso máximo' : linFalt,
    ]);
  }

  // Totals row
  const allTotal = registros.length;
  const allUso   = registros.filter(r => USO_STATES.has(r.estado)).length;
  const allNoUso = registros.filter(r => NO_USO_STATES.has(r.estado)).length;
  const allPend  = registros.filter(r => r.estado === 'PENDIENTE').length;
  rows.push([]);
  rows.push([
    'TOTAL',
    allTotal,
    allUso,
    allNoUso,
    allPend,
    pct(allUso, allTotal),
    '', '', '',
  ]);

  const ws = XLSX.utils.aoa_to_sheet(rows);
  setColWidths(ws, [20, 14, 15, 10, 12, 8, 12, 14, 20]);
  return ws;
}

// ─── Sheet 3: Registro Completo ───────────────────────────────────────────────

function buildRegistroCompleto(registros: Registro[]): XLSX.WorkSheet {
  const header = [
    'ID', 'Fecha Registro', 'Asesor', 'DN Cliente',
    'Nombre Cliente', 'FVC', 'Tipo Entrega', 'Estado',
    'Observaciones', 'Última Actualización',
  ];

  const rows: (string | number)[][] = [header];

  for (const r of registros) {
    rows.push([
      r.id,
      r.fecha,
      r.asesor,
      r.dn,
      r.cliente,
      r.fvc,
      r.entrega,
      r.estado,
      r.observaciones ?? '—',
      r.updatedAt
        ? new Date(r.updatedAt).toLocaleString('es-MX')
        : '—',
    ]);
  }

  const ws = XLSX.utils.aoa_to_sheet(rows);
  setColWidths(ws, [6, 14, 18, 14, 22, 12, 18, 32, 28, 22]);
  return ws;
}

// ─── Sheet 4: Clientes por Gestionar ─────────────────────────────────────────

function buildClientesPorGestionar(registros: Registro[]): XLSX.WorkSheet {
  const today = todayISO();

  const fvcHoy      = registros.filter(r => fmtISO(r.fvc) === today && !FINAL_STATES.has(r.estado));
  const vencidos    = registros.filter(r => fmtISO(r.fvc) < today  && !FINAL_STATES.has(r.estado));
  const pendientes  = registros.filter(r => fmtISO(r.fvc) > today  && !FINAL_STATES.has(r.estado));
  const finalizados = registros.filter(r => FINAL_STATES.has(r.estado));

  const header = ['Categoría', 'Asesor', 'DN', 'Nombre Cliente', 'FVC', 'Estado', 'Días Vencidos', 'Observaciones'];
  const rows: (string | number)[][] = [header];

  const addGroup = (label: string, group: Registro[]) => {
    if (group.length === 0) return;
    rows.push([`── ${label} (${group.length}) ──`]);
    for (const r of group) {
      const dias = fmtISO(r.fvc) < today ? daysSince(r.fvc) : 0;
      rows.push([label, r.asesor, r.dn, r.cliente, r.fvc, r.estado, dias > 0 ? dias : '—', r.observaciones ?? '—']);
    }
    rows.push([]);
  };

  addGroup('FVC HOY', fvcHoy);
  addGroup('VENCIDOS', vencidos);
  addGroup('PENDIENTES', pendientes);
  addGroup('FINALIZADOS', finalizados);

  const ws = XLSX.utils.aoa_to_sheet(rows);
  setColWidths(ws, [14, 18, 14, 22, 12, 32, 12, 28]);
  return ws;
}

// ─── Sheet 5: Comisiones ──────────────────────────────────────────────────────

function buildComisiones(): XLSX.WorkSheet {
  const rows: (string | number)[][] = [
    ['ESQUEMA DE COMISIONES'],
    ['Fuente: datos/DATOS.xlsx → hoja COMISIONES'],
    [],
    ['Piso', 'Líneas Mínimas', 'Líneas Máximas', 'Comisión'],
  ];

  for (const f of COMMISSION_FLOORS) {
    rows.push([
      f.label,
      f.min,
      f.max === 999 ? '∞' : f.max,
      f.commission,
    ]);
  }

  rows.push([]);
  rows.push(['Nota: Para actualizar, edite la hoja COMISIONES en DATOS.xlsx y ejecute node actualizar.js']);

  const ws = XLSX.utils.aoa_to_sheet(rows);
  setColWidths(ws, [12, 16, 16, 16]);
  return ws;
}

// ─── Sheet 6: Estadísticas ────────────────────────────────────────────────────

function buildEstadisticas(registros: Registro[]): XLSX.WorkSheet {
  const total = registros.length;

  const estados = [
    'PENDIENTE', 'YA TIENE EL CHIP', 'USO EXITOSO', 'EN ESPERA DEL CHIP',
    'YA LE LLEGÓ EL CHIP A DOMICILIO', 'PASA A RECLAMAR EL CHIP',
    'NO LE LLEGÓ EL CHIP', 'NO CONTACTO', 'CLIENTE NO CONTESTA',
    'NO VA A RECLAMAR EL CHIP', 'NO LE ENTREGAN EL CHIP',
    'TRATO INADECUADO EN CAC', 'COBRO DEL CHIP EN CAC', 'FILA MUY LARGA EN CAC',
    'CAC SIN INVENTARIO', 'CAC NO ENCUENTRA EL PEDIDO', 'CLIENTE CAMBIÓ DE OPINIÓN',
    'CLIENTE SOLICITA NUEVA FECHA', 'ENTREGA A DOMICILIO FALLIDA',
    'DIRECCIÓN INCORRECTA', 'CHIP DAÑADO', 'NO USO',
  ];

  const entregas = ['CAC', 'Envío a domicilio'];

  const rows: (string | number)[][] = [
    ['ESTADÍSTICAS DETALLADAS'],
    [],
    ['── DISTRIBUCIÓN POR ESTADO ────────────────────'],
    ['Estado', 'Cantidad', '% del Total'],
  ];
  for (const e of estados) {
    const cnt = registros.filter(r => r.estado === e).length;
    if (cnt > 0) rows.push([e, cnt, pct(cnt, total)]);
  }

  rows.push([]);
  rows.push(['── DISTRIBUCIÓN POR TIPO DE ENTREGA ────────────']);
  rows.push(['Tipo de Entrega', 'Total', 'USO', '% USO']);
  for (const ent of entregas) {
    const entRegs = registros.filter(r => r.entrega === ent);
    const entUso  = entRegs.filter(r => USO_STATES.has(r.estado)).length;
    rows.push([ent, entRegs.length, entUso, pct(entUso, entRegs.length)]);
  }

  rows.push([]);
  rows.push(['── RESUMEN POR ASESOR ──────────────────────────']);
  rows.push(['Asesor', 'Ventas', 'USO', 'No USO', 'Pendientes', '% USO', 'Piso']);
  for (const adv of MOCK_ADVISORS) {
    const ar   = registros.filter(r => r.asesor === adv.name);
    const uso  = ar.filter(r => USO_STATES.has(r.estado)).length;
    const nuso = ar.filter(r => NO_USO_STATES.has(r.estado)).length;
    const pend = ar.filter(r => r.estado === 'PENDIENTE').length;
    const floor= getFloorForLines(ar.length); // lines = count of registros
    rows.push([adv.name, ar.length, uso, nuso, pend, pct(uso, ar.length), floor.label]);
  }

  const ws = XLSX.utils.aoa_to_sheet(rows);
  setColWidths(ws, [38, 10, 10, 12, 12, 10, 10]);
  return ws;
}

// ─── Función principal de exportación ────────────────────────────────────────

export function exportInformeGerencial(
  registros: Registro[],
  advisorId: string,
  dateFrom: string,
  dateTo: string
) {
  const wb = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(wb, buildResumenEjecutivo(registros, advisorId, dateFrom, dateTo), 'Resumen Ejecutivo');
  XLSX.utils.book_append_sheet(wb, buildRendimientoAsesor(registros),   'Rendimiento por Asesor');
  XLSX.utils.book_append_sheet(wb, buildRegistroCompleto(registros),    'Registro Completo');
  XLSX.utils.book_append_sheet(wb, buildClientesPorGestionar(registros),'Clientes por Gestionar');
  XLSX.utils.book_append_sheet(wb, buildComisiones(),                   'Comisiones');
  XLSX.utils.book_append_sheet(wb, buildEstadisticas(registros),        'Estadísticas');

  // Download
  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const blob  = new Blob([wbout], { type: 'application/octet-stream' });
  const url   = URL.createObjectURL(blob);
  const a     = document.createElement('a');
  const fecha = new Date().toISOString().slice(0, 10);
  a.href     = url;
  a.download = `Informe_Gerencial_Movistar_${fecha}.xlsx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
