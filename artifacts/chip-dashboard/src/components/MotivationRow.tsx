import { Flame, TrendingUp, TrendingDown, Award } from 'lucide-react';
import { MOCK_ADVISORS } from '@/data/mockData';
import {
  COMMISSION_FLOORS,
  getFloorForLines,
  getNextFloor,
  linesToNextFloor,
  floorProgress,
  formatCOP,
} from '@/data/commissionConfig';

// Demo advisor for "Mi Progreso" — using Carlos with 18 lines (PISO 1 demo)
const DEMO_ADVISOR = { ...MOCK_ADVISORS[0], lines: 18 };

const STREAK_DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const STREAK_ACTIVE = [true, true, false, true, true, true, true]; // 7 días con uso (sólo 1 fallo)

export function MotivationRow() {
  const currentFloor = getFloorForLines(DEMO_ADVISOR.lines);
  const nextFloor = getNextFloor(currentFloor);
  const progress = floorProgress(DEMO_ADVISOR.lines);
  const needed = linesToNextFloor(DEMO_ADVISOR.lines);

  // Sorted by closeness to next floor; on ties prefer lower-floor advisors
  const nearNextFloor = [...MOCK_ADVISORS]
    .filter(a => getNextFloor(getFloorForLines(a.lines)) !== undefined)
    .sort((a, b) => {
      const needA = linesToNextFloor(a.lines);
      const needB = linesToNextFloor(b.lines);
      if (needA !== needB) return needA - needB;
      return getFloorForLines(a.lines).floor - getFloorForLines(b.lines).floor;
    })
    .slice(0, 3);

  const growthTop = [...MOCK_ADVISORS].sort((a, b) => b.growth7d - a.growth7d);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">

      {/* MI PROGRESO */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Mi Progreso <span className="text-muted-foreground/50">(Ejemplo)</span>
          </h2>
          <span className="text-[10px] font-black px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
            {currentFloor.label}
          </span>
        </div>

        <div>
          <p className="text-sm font-bold text-white">{DEMO_ADVISOR.name}</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {DEMO_ADVISOR.lines} de {currentFloor.max} líneas en uso
          </p>
          {needed > 0 && nextFloor && (
            <p className="text-xs text-amber-400 mt-1 font-medium">
              ⚡ Te {needed === 1 ? 'falta' : 'faltan'} {needed} {needed === 1 ? 'línea' : 'líneas'} para subir a {nextFloor.label}
            </p>
          )}
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #3b82f6, #06b6d4)'
              }}
            />
          </div>
          <p className="text-[10px] text-right text-muted-foreground">{progress}%</p>
        </div>

        {/* Commissions */}
        <div className="grid grid-cols-3 gap-1.5 mt-auto">
          <div className="bg-background/60 rounded-lg p-2 text-center border border-border/40">
            <p className="text-[9px] text-muted-foreground uppercase font-semibold mb-0.5">Comisión Actual</p>
            <p className="text-xs font-black text-white">{formatCOP(currentFloor.commission)}</p>
          </div>
          {nextFloor && (
            <div className="bg-background/60 rounded-lg p-2 text-center border border-border/40">
              <p className="text-[9px] text-muted-foreground uppercase font-semibold mb-0.5">Próxima</p>
              <p className="text-xs font-black text-white">{formatCOP(nextFloor.commission)}</p>
            </div>
          )}
          {nextFloor && (
            <div className="bg-emerald-500/10 rounded-lg p-2 text-center border border-emerald-500/20">
              <p className="text-[9px] text-emerald-400 uppercase font-semibold mb-0.5">Incremento</p>
              <p className="text-xs font-black text-emerald-400">
                +{formatCOP(nextFloor.commission - currentFloor.commission)}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* PRÓXIMOS EN COMISIONAR */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col gap-3">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase flex items-center gap-2">
          <Award className="w-3.5 h-3.5 text-amber-400" />
          Próximos en Comisionar
        </h2>
        <div className="flex flex-col gap-3 flex-1 justify-center">
          {nearNextFloor.map((adv, idx) => {
            const needed = linesToNextFloor(adv.lines);
            const floor = getFloorForLines(adv.lines);
            const next = getNextFloor(floor)!;
            const pct = Math.round(((adv.lines - floor.min) / (next.min - floor.min)) * 100);
            const barColors = ['#22c55e', '#3b82f6', '#9333ea'];
            return (
              <div key={adv.id} className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm font-bold text-white">{adv.name}</span>
                    <span className="text-[10px] text-muted-foreground ml-2">
                      Le {needed === 1 ? 'falta' : 'faltan'} {needed} {needed === 1 ? 'línea' : 'líneas'}
                    </span>
                  </div>
                  <span className="text-xs font-black" style={{ color: barColors[idx] }}>{pct}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, backgroundColor: barColors[idx] }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RANKING DE CRECIMIENTO */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col gap-3">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase flex items-center gap-2">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
          Ranking de Crecimiento <span className="text-muted-foreground/50 normal-case">(7 días)</span>
        </h2>
        <div className="flex flex-col gap-2 flex-1 justify-center">
          {growthTop.map((adv, idx) => {
            const isPositive = adv.growth7d > 0;
            return (
              <div
                key={adv.id}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-background/40 border border-border/30 hover:bg-background/60 transition-colors"
              >
                <span className="text-xs font-black text-muted-foreground w-4 text-center">{idx + 1}</span>
                <span className="flex-1 text-sm font-semibold text-white truncate">{adv.name}</span>
                <div className="flex items-center gap-1">
                  {isPositive ? (
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  )}
                  <span className={`text-xs font-black ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                    {isPositive ? '+' : ''}{adv.growth7d}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RACHA ACTUAL */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col gap-3">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase flex items-center gap-2">
          <Flame className="w-3.5 h-3.5 text-orange-400" />
          Racha Actual
        </h2>

        <div className="flex flex-col items-center justify-center flex-1 gap-4">
          {/* Fire icon + days */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Flame className="w-8 h-8 text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.6)]" />
              <span className="text-4xl font-black text-white">7</span>
            </div>
            <p className="text-sm font-bold text-white">{MOCK_ADVISORS[0].name}</p>
            <p className="text-xs text-muted-foreground">días consecutivos con uso</p>
          </div>

          {/* Week dots */}
          <div className="w-full">
            <div className="grid grid-cols-7 gap-1">
              {STREAK_DAYS.map((day, i) => (
                <div key={day} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold border transition-colors ${
                      STREAK_ACTIVE[i]
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                        : 'bg-white/5 border-white/10 text-muted-foreground'
                    }`}
                  >
                    {STREAK_ACTIVE[i] ? '✓' : '×'}
                  </div>
                  <span className="text-[9px] text-muted-foreground font-medium">{day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
