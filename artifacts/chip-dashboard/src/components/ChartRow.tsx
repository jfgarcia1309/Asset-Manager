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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// Global defaults for dark theme
ChartJS.defaults.color = '#94a3b8';
ChartJS.defaults.font.family = 'Inter';

export function ChartRow() {
  const commonOptions: ChartOptions<any> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1000,
      easing: 'easeOutQuart'
    },
    plugins: {
      legend: {
        labels: {
          color: '#e2e8f0',
          font: { size: 12, weight: '500' }
        }
      },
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

  // Doughnut: USO vs NO USO
  const doughnutData = {
    labels: ['Uso (80.6%)', 'No Uso (19.4%)'],
    datasets: [{
      data: [80.6, 19.4],
      backgroundColor: ['#22c55e', '#ef4444'],
      borderWidth: 0,
      hoverOffset: 4,
    }]
  };

  const doughnutOptions: ChartOptions<'doughnut'> = {
    ...commonOptions,
    cutout: '75%',
    plugins: {
      ...commonOptions.plugins,
      legend: {
        position: 'bottom',
        labels: { ...commonOptions.plugins?.legend?.labels, padding: 20 }
      }
    }
  };

  // Bar: Ventas vs Uso vs No Uso
  const verticalBarData = {
    labels: ['Ventas', 'Uso', 'No Uso'],
    datasets: [{
      data: [485, 391, 94],
      backgroundColor: ['#3b82f6', '#22c55e', '#ef4444'],
      borderRadius: 6,
      barThickness: 40,
    }]
  };

  const verticalBarOptions: ChartOptions<'bar'> = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(255,255,255,0.05)' },
        border: { display: false }
      },
      x: {
        grid: { display: false },
        border: { display: false }
      }
    }
  };

  // Horizontal Bar: % Uso Asesor
  // Determine colors based on performance
  const getColorForUso = (uso: number) => {
    if (uso >= 80) return '#22c55e'; // Green
    if (uso >= 60) return '#eab308'; // Yellow
    if (uso >= 40) return '#f97316'; // Orange
    return '#ef4444'; // Red
  };

  const horizBarData = {
    labels: MOCK_ADVISORS.map(a => a.name),
    datasets: [{
      data: MOCK_ADVISORS.map(a => a.uso),
      backgroundColor: MOCK_ADVISORS.map(a => getColorForUso(a.uso)),
      borderRadius: 4,
    }]
  };

  const horizBarOptions: ChartOptions<'bar'> = {
    ...commonOptions,
    indexAxis: 'y',
    plugins: {
      ...commonOptions.plugins,
      legend: { display: false },
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
        grid: { color: 'rgba(255,255,255,0.05)' },
        border: { display: false },
        ticks: { callback: (value) => `${value}%` }
      },
      y: {
        grid: { display: false },
        border: { display: false }
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1.5fr] gap-4">
      {/* USO vs NO USO */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-lg flex flex-col">
        <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-4">
          Uso vs No Uso
        </h2>
        <div className="relative flex-1 min-h-[250px]">
          <Doughnut data={doughnutData} options={doughnutOptions} />
          {/* Center text manually using absolute positioning */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
            <span className="text-3xl font-black text-white">80.6%</span>
            <span className="text-xs text-muted-foreground font-semibold">USO TOTAL</span>
          </div>
        </div>
      </div>

      {/* Ventas vs Uso vs No Uso */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-lg flex flex-col">
        <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-4">
          Ventas vs Uso vs No Uso
        </h2>
        <div className="flex-1 min-h-[250px]">
          <Bar data={verticalBarData} options={verticalBarOptions} />
        </div>
      </div>

      {/* % Uso Asesor Por Asesor */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-lg flex flex-col">
        <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-4">
          % Uso Asesor por Asesor
        </h2>
        <div className="flex-1 min-h-[250px]">
          <Bar data={horizBarData} options={horizBarOptions} />
        </div>
      </div>
    </div>
  );
}
