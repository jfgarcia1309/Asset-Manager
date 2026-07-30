import { MOCK_STATES, MOCK_ADVISORS } from '@/data/mockData';
import { getFloorForLines, formatCOP } from '@/data/commissionConfig';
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
  { num: '1', bg: 'rgba(234,179,8,0.15)',  border: 'rgba(234,179,8,0.5)',  text: '#eab308' }, // Gold
  { num: '2', bg: 'rgba(148,163,184,0.15)', border: 'rgba(148,163,184,0.5)', text: '#94a3b8' }, // Silver
  { num: '3', bg: 'rgba(180,83,9,0.15)',   border: 'rgba(217,119,6,0.5)',  text: '#d97706' }, // Bronze
];

export function AnalyticsRow() {
  const commonOptions: ChartOptions<any> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 1000, easing: 'easeOutQuart' },
    plugins: { legend: { display: false }, tooltip: { ...tooltipDefaults } }
  };

  const estadosData = {
    labels: MOCK_STATES.map(s => s.label),
    datasets: [{
      data: MOCK_STATES.map(s => s.count),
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

  const top3 = MOCK_ADVISORS.slice(0, 3);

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
          {/* CAC */}
          <div className="flex flex-col items-center gap-1">
            <div className="relative w-28 h-28">
              <Doughnut data={getMiniDoughnutData(85.4, '#06b6d4')} options={commonOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                <span className="text-xl font-black text-white">85.4%</span>
              </div>
            </div>
            <div className="text-center mt-[-6px]">
              <p className="font-bold text-white text-sm">CAC</p>
              <p className="text-xs text-muted-foreground">Ventas: 210</p>
            </div>
          </div>

          {/* Domicilio */}
          <div className="flex flex-col items-center gap-1">
            <div className="relative w-28 h-28">
              <Doughnut data={getMiniDoughnutData(68.1, '#9333ea')} options={commonOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                <span className="text-xl font-black text-white">68.1%</span>
              </div>
            </div>
            <div className="text-center mt-[-6px]">
              <p className="font-bold text-white text-sm">Domicilio</p>
              <p className="text-xs text-muted-foreground">Ventas: 275</p>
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
        <div className="flex flex-col gap-2.5 flex-1 justify-center">
          {top3.map((adv, idx) => {
            const m = MEDAL_STYLES[idx];
            const floor = getFloorForLines(adv.lines);
            return (
              <div
                key={adv.id}
                className="flex items-center gap-3 rounded-lg p-2.5 border transition-colors hover:brightness-110"
                style={{ backgroundColor: m.bg, borderColor: m.border }}
              >
                {/* Medal number */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-base font-black border-2"
                  style={{ color: m.text, borderColor: m.border, backgroundColor: 'rgba(0,0,0,0.2)' }}
                >
                  {idx + 1}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate">{adv.name}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {adv.lines} líneas en uso · {floor.label}
                  </p>
                </div>

                {/* Stats */}
                <div className="text-right shrink-0">
                  <div className="text-base font-black" style={{ color: m.text }}>
                    {adv.uso}%
                  </div>
                  <div className="text-[10px] text-emerald-400 font-semibold">
                    +{formatCOP(adv.commission)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
