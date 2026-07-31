/**
 * Commission Configuration
 * ========================
 * Commission floors are now stored in comisiones.json and driven by the
 * COMISIONES sheet in datos/DATOS.xlsx.
 *
 * To update: edit datos/DATOS.xlsx → run `node actualizar.js`
 * Vite will hot-reload the dashboard automatically.
 */

import _comisionesJSON from './comisiones.json';

export interface CommissionFloor {
  floor: number;
  label: string;
  min: number;   // minimum lines to be in this floor
  max: number;   // maximum lines in this floor (999 = top floor / unlimited)
  commission: number; // pesos
}

export const COMMISSION_FLOORS: CommissionFloor[] = _comisionesJSON as CommissionFloor[];

export const MONTHLY_META_PCT = 85; // Meta mensual % Uso

/** Returns the floor object for a given number of lines */
export function getFloorForLines(lines: number): CommissionFloor {
  return (
    COMMISSION_FLOORS.find(f => lines >= f.min && lines <= f.max) ??
    COMMISSION_FLOORS[0]
  );
}

/** Returns the next floor (undefined if already at top) */
export function getNextFloor(currentFloor: CommissionFloor): CommissionFloor | undefined {
  return COMMISSION_FLOORS.find(f => f.floor === currentFloor.floor + 1);
}

/** How many lines are needed to reach the next floor */
export function linesToNextFloor(lines: number): number {
  const current = getFloorForLines(lines);
  const next = getNextFloor(current);
  if (!next) return 0;
  return next.min - lines;
}

/** Progress pct within the current floor (0–100) */
export function floorProgress(lines: number): number {
  const current = getFloorForLines(lines);
  const floorSize = current.max === 999 ? current.min + 10 : current.max - current.min + 1;
  const posInFloor = lines - current.min;
  return Math.min(100, Math.round((posInFloor / floorSize) * 100));
}

/** Format number as peso string */
export function formatCOP(amount: number): string {
  return `$${amount.toLocaleString('es-CO')}`;
}
