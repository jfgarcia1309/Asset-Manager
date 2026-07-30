/**
 * Commission Configuration
 * ========================
 * Edit this file to adjust floors, min/max lines, and commission amounts.
 * All dashboard panels will recalculate automatically.
 */

export interface CommissionFloor {
  floor: number;
  label: string;
  min: number;   // minimum lines to be in this floor
  max: number;   // maximum lines in this floor (use 999 for top floor)
  commission: number; // Colombian pesos
}

export const COMMISSION_FLOORS: CommissionFloor[] = [
  { floor: 1, label: 'PISO 1', min: 1,  max: 20,  commission: 161_500 },
  { floor: 2, label: 'PISO 2', min: 21, max: 25,  commission: 320_000 },
  { floor: 3, label: 'PISO 3', min: 26, max: 30,  commission: 520_000 },
  { floor: 4, label: 'PISO 4', min: 31, max: 999, commission: 750_000 },
];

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

/** Progress pct within the current floor (0-100) */
export function floorProgress(lines: number): number {
  const current = getFloorForLines(lines);
  const floorSize = current.max - current.min + 1;
  const posInFloor = lines - current.min;
  return Math.min(100, Math.round((posInFloor / floorSize) * 100));
}

/** Format number as Colombian peso string */
export function formatCOP(amount: number): string {
  return `$${amount.toLocaleString('es-CO')}`;
}
