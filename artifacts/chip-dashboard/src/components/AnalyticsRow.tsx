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
import { Trophy } from 'lucide-react';
import { MOCK_ADVISORS, MOCK_STATES, USO_STATES, type Registro } from '@/data/mockData';
import { getFloorForLines, formatCOP } from '@/data/commissionConfig';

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

  // Top asesores — ranked by uso% computed from filtered registros
  const advisorsToShow = advisorId === 'all' ? MOCK_ADVISORS : MOCK_ADVISORS.filter(a => a.id === advisorId);
  const ranked = advisorsToShow
    .map(a => {
      const advRegs = registros.filter(r => r.asesor === a.name);
      const usoCount = advRegs.filter(r => USO_STATES.has(r.estado)).length;
      const usoPct = advRegs.length > 0 ? +((usoCount / advRegs.length) * 100).toFixed(1) : 0;
      return { ...a, usoPct, advRegs: advRegs.length };
    })
    .filter(a => a.advRegs > 0)
    .sort((a, b) => b.usoPct - a.usoPct)
    .slice(0, 3);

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

      {/* TOP ASESORES RANKING */}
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
              const floor = getFloorForLines(adv.lines);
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
                      {adv.advRegs} registros · {floor.label}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-base font-black" style={{ color: m.text }}>
                      {adv.usoPct}%
                    </div>
                    <div className="text-[10px] text-emerald-400 font-semibold">
                      +{formatCOP(adv.commission)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
