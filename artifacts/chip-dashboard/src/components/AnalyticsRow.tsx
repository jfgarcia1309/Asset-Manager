import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  ArcElement
} from 'chart.js';
import type { ChartOptions } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Trophy, Target } from 'lucide-react';
import { MOCK_ADVISORS, MOCK_STATES, USO_STATES, type Registro } from '@/data/mockData';
import { getFloorForLines, getNextFloor, linesToNextFloor, formatCOP } from '@/data/commissionConfig';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, ArcElement);

const tooltipDefaults = {
  backgroundColor: 'rgba(10,15,40,0.95)',
  titleColor: '#f8fafc',
  bodyColor: '#cbd5e1',
  borderColor: 'rgba(255,255,255,0.12)',
  borderWidth: 1,
  padding: 12,
  cornerRadius: 10,
};

const MEDAL_STYLES = [
  { num: '1', bg: 'rgba(234,179,8,0.15)',   border: 'rgba(234,179,8,0.5)',   text: '#eab308' },
  { num: '2', bg: 'rgba(148,163,184,0.15)', border: 'rgba(148,163,184,0.5)', text: '#94a3b8' },
  { num: '3', bg: 'rgba(180,83,9,0.15)',    border: 'rgba(217,119,6,0.5)',   text: '#d97706' },
];

interface AnalyticsRowProps {
  registros: Registro[];
  advisorId: string;
}

export function AnalyticsRow({ registros, advisorId }: AnalyticsRowProps) {
  const commonOptions: ChartOptions<any> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 1000, easing: 'easeOutQuart' },
    plugins: { legend: { display: false }, tooltip: { ...tooltipDefaults } }
  };

  // Estados bar chart — count from filtered registros
  const estadoCounts = MOCK_STATES.map(s => registros.filter(r => r.estado === s.label).length);
  const estadosData = {
    labels: MOCK_STATES.map(s => s.label),
    datasets: [{
      data: estadoCounts,
      backgroundColor: MOCK_STATES.map(s => s.color),
      borderRadius: 4,
      barThickness: 12,
    }]
  };

  const estadosOptions: ChartOptions<'bar'> = {
    ...commonOptions,
    indexAxis: 'y',
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        border: { display: false },
        ticks: { color: '#64748b', font: { size: 10 } }
      },
      y: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: '#cbd5e1', font: { size: 9 } }
      }
    }
  };

  // Uso por entrega
  const cacRegs  = registros.filter(r => r.entrega === 'CAC');
  const domRegs  = registros.filter(r => r.entrega === 'Envío a domicilio');
  const cacUsoPct  = cacRegs.length  > 0 ? +((cacRegs.filter(r => USO_STATES.has(r.estado)).length  / cacRegs.length)  * 100).toFixed(1) : 0;
  const domUsoPct  = domRegs.length  > 0 ? +((domRegs.filter(r => USO_STATES.has(r.estado)).length  / domRegs.length)  * 100).toFixed(1) : 0;

  const getMiniDoughnutData = (val: number, color: string) => ({
    labels: ['Uso', 'No Uso'],
    datasets: [{
      data: [val, 100 - val],
      backgroundColor: [color, 'rgba(255,255,255,0.06)'],
      borderWidth: 0,
      circumference: 270,
      rotation: 225,
      cutout: '80%',
    }]
  });

  // ── Third panel: ranking (all) vs. comisión progress (single advisor) ───────
  const showRanking = advisorId === 'all';

  // Ranking — only used when advisorId === 'all'
  const ranked = MOCK_ADVISORS
    .map(a => {
      const advRegs = registros.filter(r => r.asesor === a.name);
      const usoCount = advRegs.filter(r => USO_STATES.has(r.estado)).length;
      const usoPct = advRegs.length > 0 ? +((usoCount / advRegs.length) * 100).toFixed(1) : 0;
      const floor = getFloorForLines(advRegs.length);
      return { ...a, usoPct, advRegsCount: advRegs.length, floor };
    })
    .filter(a => a.advRegsCount > 0)
    .sort((a, b) => b.usoPct - a.usoPct)
    .slice(0, 3);

  // Progreso hacia la Comisión — only used when a specific advisor is selected
  const lineasVendidas = registros.length;
  const lineasConUso   = registros.filter(r => USO_STATES.has(r.estado)).length;
  const pisoActual     = getFloorForLines(lineasVendidas);
  const proximoPiso    = getNextFloor(pisoActual);
  const lineasFaltan   = linesToNextFloor(lineasVendidas);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
      {/* Estados Actuales */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-3">
          Estados Actuales
        </h2>
        <div className="flex-1 min-h-[220px]">
          <Bar data={estadosData} options={estadosOptions} />
        </div>
      </div>

      {/* Uso por tipo de entrega */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-3">
          Uso por Tipo de Entrega
        </h2>
        <div className="flex-1 flex items-center justify-around">
          <div className="flex flex-col items-center gap-1">
            <div className="relative w-28 h-28">
              <Doughnut data={getMiniDoughnutData(cacUsoPct, '#06b6d4')} options={commonOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                <span className="text-xl font-black text-white">{cacUsoPct}%</span>
              </div>
            </div>
            <div className="text-center mt-[-6px]">
              <p className="font-bold text-white text-sm">CAC</p>
              <p className="text-xs text-muted-foreground">Ventas: {cacRegs.length}</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="relative w-28 h-28">
              <Doughnut data={getMiniDoughnutData(domUsoPct, '#9333ea')} options={commonOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                <span className="text-xl font-black text-white">{domUsoPct}%</span>
              </div>
            </div>
            <div className="text-center mt-[-6px]">
              <p className="font-bold text-white text-sm">Domicilio</p>
              <p className="text-xs text-muted-foreground">Ventas: {domRegs.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* TOP ASESORES RANKING — only when filter = TODOS */}
      {showRanking ? (
        <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-3 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-400" />
            Top Asesores (Ranking)
          </h2>
          {ranked.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-xs text-muted-foreground/60">Sin datos para el filtro seleccionado.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5 flex-1 justify-center">
              {ranked.map((adv, idx) => {
                const m = MEDAL_STYLES[idx] ?? MEDAL_STYLES[2];
                return (
                  <div
                    key={adv.id}
                    className="flex items-center gap-3 rounded-lg p-2.5 border transition-colors hover:brightness-110"
                    style={{ backgroundColor: m.bg, borderColor: m.border }}
                  >
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-base font-black border-2"
                      style={{ color: m.text, borderColor: m.border, backgroundColor: 'rgba(0,0,0,0.2)' }}
                    >
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">{adv.name}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {adv.advRegsCount} registros · {adv.floor.label}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-base font-black" style={{ color: m.text }}>
                        {adv.usoPct}%
                      </div>
                      <div className="text-[10px] text-emerald-400 font-semibold">
                        +{formatCOP(adv.floor.commission)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* 🎯 PROGRESO HACIA LA COMISIÓN — only when a specific advisor is selected */
        <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-emerald-400" />
            Progreso hacia la Comisión
          </h2>

          {lineasVendidas === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-xs text-muted-foreground/60">Sin registros para este asesor.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3 flex-1 justify-center">
              {/* Líneas vendidas / con USO */}
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg p-3 flex flex-col gap-0.5"
                  style={{ backgroundColor: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.25)' }}>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Líneas vendidas</p>
                  <p className="text-2xl font-black text-white">{lineasVendidas}</p>
                </div>
                <div className="rounded-lg p-3 flex flex-col gap-0.5"
                  style={{ backgroundColor: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)' }}>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Líneas con USO</p>
                  <p className="text-2xl font-black text-emerald-400">{lineasConUso}</p>
                </div>
              </div>

              {/* Piso actual */}
              <div className="rounded-lg p-3 flex items-center justify-between"
                style={{ backgroundColor: 'rgba(234,179,8,0.08)', border: '1px solid rgba(234,179,8,0.25)' }}>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Piso actual</p>
                  <p className="text-base font-black text-yellow-400">{pisoActual.label}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Comisión proyectada</p>
                  <p className="text-base font-black text-emerald-400">{formatCOP(pisoActual.commission)}</p>
                </div>
              </div>

              {/* Próximo piso / líneas que faltan */}
              {proximoPiso ? (
                <div className="rounded-lg p-3 flex items-center justify-between"
                  style={{ backgroundColor: 'rgba(147,51,234,0.08)', border: '1px solid rgba(147,51,234,0.25)' }}>
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Próximo piso</p>
                    <p className="text-base font-black text-purple-400">{proximoPiso.label}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Líneas que faltan</p>
                    <p className="text-base font-black text-white">{lineasFaltan}</p>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg p-3 text-center"
                  style={{ backgroundColor: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)' }}>
                  <p className="text-xs font-bold text-emerald-400">🏆 ¡Piso máximo alcanzado!</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
