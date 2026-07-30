import { MOCK_STATES, MOCK_ADVISORS } from '@/data/mockData';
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
import { Medal, Trophy } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  ArcElement
);

export function AnalyticsRow() {
  const commonOptions: ChartOptions<any> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 1000, easing: 'easeOutQuart' },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#f8fafc',
        bodyColor: '#e2e8f0',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
      }
    }
  };

  const estadosData = {
    labels: MOCK_STATES.map(s => s.label),
    datasets: [{
      data: MOCK_STATES.map(s => s.count),
      backgroundColor: MOCK_STATES.map(s => s.color),
      borderRadius: 4,
    }]
  };

  const estadosOptions: ChartOptions<'bar'> = {
    ...commonOptions,
    indexAxis: 'y',
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        border: { display: false }
      },
      y: {
        grid: { display: false },
        border: { display: false },
        ticks: { font: { size: 10 } }
      }
    }
  };

  // Mini doughnut generator
  const getMiniDoughnutData = (val: number, color: string) => ({
    labels: ['Uso', 'No Uso'],
    datasets: [{
      data: [val, 100 - val],
      backgroundColor: [color, 'rgba(255,255,255,0.05)'],
      borderWidth: 0,
      circumference: 270,
      rotation: 225,
      cutout: '80%',
    }]
  });

  const top3 = MOCK_ADVISORS.slice(0, 3);
  const medals = [
    { color: '#eab308', bg: 'rgba(234, 179, 8, 0.1)' }, // Gold
    { color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.1)' }, // Silver
    { color: '#b45309', bg: 'rgba(180, 83, 9, 0.1)' }, // Bronze
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Estados Actuales */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-lg flex flex-col">
        <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-4">
          Estados Actuales
        </h2>
        <div className="flex-1 min-h-[250px]">
          <Bar data={estadosData} options={estadosOptions} />
        </div>
      </div>

      {/* Uso por tipo de entrega */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-lg flex flex-col">
        <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-4">
          Uso por Tipo de Entrega
        </h2>
        <div className="flex-1 flex items-center justify-around">
          
          {/* CAC */}
          <div className="flex flex-col items-center">
            <div className="relative w-32 h-32">
              <Doughnut data={getMiniDoughnutData(85.4, '#06b6d4')} options={commonOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                <span className="text-xl font-bold text-white">85.4%</span>
              </div>
            </div>
            <div className="text-center mt-[-10px]">
              <p className="font-semibold text-white">CAC</p>
              <p className="text-xs text-muted-foreground">Ventas: 210</p>
            </div>
          </div>

          {/* Domicilio */}
          <div className="flex flex-col items-center">
            <div className="relative w-32 h-32">
              <Doughnut data={getMiniDoughnutData(68.1, '#9333ea')} options={commonOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                <span className="text-xl font-bold text-white">68.1%</span>
              </div>
            </div>
            <div className="text-center mt-[-10px]">
              <p className="font-semibold text-white">Domicilio</p>
              <p className="text-xs text-muted-foreground">Ventas: 275</p>
            </div>
          </div>

        </div>
      </div>

      {/* Top Asesores */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-lg flex flex-col">
        <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-4 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-primary" />
          Top Asesores (Ranking)
        </h2>
        <div className="flex-1 flex flex-col justify-center gap-4">
          {top3.map((adv, idx) => (
            <div key={adv.id} className="flex items-center gap-4 bg-background/50 border border-border/50 p-3 rounded-lg">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: medals[idx].bg, color: medals[idx].color }}
              >
                <Medal className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{adv.name}</p>
                <p className="text-xs text-muted-foreground">Posición #{idx + 1}</p>
              </div>
              <div className="text-right">
                <span className="text-lg font-black" style={{ color: medals[idx].color }}>
                  {adv.uso}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
