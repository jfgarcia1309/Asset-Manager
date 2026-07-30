import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import type { ChartOptions } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { MOCK_ADVISORS } from '@/data/mockData';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);
ChartJS.defaults.color = '#94a3b8';
ChartJS.defaults.font.family = 'Inter';

const tooltipDefaults = {
  backgroundColor: 'rgba(10, 15, 40, 0.95)',
  titleColor: '#f8fafc',
  bodyColor: '#cbd5e1',
  borderColor: 'rgba(255,255,255,0.12)',
  borderWidth: 1,
  padding: 12,
  cornerRadius: 10,
  displayColors: true,
};

export function ChartRow() {
  const doughnutData = {
    labels: ['Uso (80.6%)', 'No Uso (19.4%)'],
    datasets: [{
      data: [80.6, 19.4],
      backgroundColor: ['#22c55e', '#ef4444'],
      borderWidth: 0,
      hoverOffset: 6,
    }]
  };

  const doughnutOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '76%',
    animation: { duration: 1200, easing: 'easeOutQuart' },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#cbd5e1',
          font: { size: 12, weight: '500' },
          padding: 20,
          usePointStyle: true,
          pointStyleWidth: 10,
        }
      },
      tooltip: { ...tooltipDefaults }
    }
  };

  const verticalBarData = {
    labels: ['Ventas', 'Uso', 'No Uso'],
    datasets: [{
      data: [485, 391, 94],
      backgroundColor: ['#3b82f6', '#22c55e', '#ef4444'],
      borderRadius: 8,
      borderSkipped: false,
      barThickness: 48,
    }]
  };

  const verticalBarOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 1200, easing: 'easeOutQuart' },
    plugins: {
      legend: { display: false },
      tooltip: {
        ...tooltipDefaults,
        callbacks: {
          label: (ctx) => ` ${ctx.parsed.y.toLocaleString('es-CO')} registros`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(255,255,255,0.04)' },
        border: { display: false },
        ticks: { color: '#64748b', font: { size: 11 } }
      },
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: '#cbd5e1', font: { size: 12, weight: '600' } }
      }
    }
  };

  const getBarColor = (uso: number) => {
    if (uso >= 80) return '#22c55e';
    if (uso >= 60) return '#eab308';
    if (uso >= 40) return '#f97316';
    return '#ef4444';
  };

  const horizBarData = {
    labels: MOCK_ADVISORS.map(a => a.name),
    datasets: [{
      data: MOCK_ADVISORS.map(a => a.uso),
      backgroundColor: MOCK_ADVISORS.map(a => getBarColor(a.uso)),
      borderRadius: 4,
      barThickness: 14,
    }]
  };

  const horizBarOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    animation: { duration: 1200, easing: 'easeOutQuart' },
    plugins: {
      legend: { display: false },
      tooltip: {
        ...tooltipDefaults,
        callbacks: { label: (ctx) => ` ${ctx.parsed.x}%` }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
        grid: { color: 'rgba(255,255,255,0.04)' },
        border: { display: false },
        ticks: { callback: (v) => `${v}%`, color: '#64748b', font: { size: 10 } }
      },
      y: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: '#cbd5e1', font: { size: 11 } }
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1.5fr] gap-3">
      {/* USO vs NO USO */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-3">
          Uso vs No Uso
        </h2>
        <div className="relative flex-1 min-h-[220px]">
          <Doughnut data={doughnutData} options={doughnutOptions} />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-10">
            <span className="text-3xl font-black text-white">80.6%</span>
            <span className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">USO TOTAL</span>
          </div>
        </div>
      </div>

      {/* Ventas vs Uso vs No Uso */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-3">
          Ventas vs Uso vs No Uso
        </h2>
        <div className="flex-1 min-h-[220px]">
          <Bar data={verticalBarData} options={verticalBarOptions} />
        </div>
      </div>

      {/* % Uso Asesor Por Asesor */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-3">
          % Uso Asesor por Asesor
        </h2>
        <div className="flex-1 min-h-[220px]">
          <Bar data={horizBarData} options={horizBarOptions} />
        </div>
      </div>
    </div>
  );
}
