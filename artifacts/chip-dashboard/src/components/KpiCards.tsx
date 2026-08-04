import { ShoppingCart, CheckCircle2, XCircle, Clock, TrendingUp, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { USO_STATES, NO_USO_STATES, type Registro } from '@/data/mockData';

interface KpiCardsProps {
  registros: Registro[];
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 320, damping: 26 } }
};

const META = 85;

/** Returns color tokens for the % USO compliance card based on the actual percentage */
function getUsoPctStyle(pct: number): { color: string; glow: string; bgAccent: string } {
  if (pct >= 70) return { color: '#16a34a', glow: 'rgba(22,163,74,0.28)',    bgAccent: 'rgba(22,163,74,0.13)'   }; // Verde intenso
  if (pct >= 60) return { color: '#22c55e', glow: 'rgba(34,197,94,0.28)',    bgAccent: 'rgba(34,197,94,0.13)'   }; // Verde
  if (pct >= 55) return { color: '#86efac', glow: 'rgba(134,239,172,0.28)',  bgAccent: 'rgba(134,239,172,0.13)' }; // Verde claro
  if (pct >= 50) return { color: '#f97316', glow: 'rgba(249,115,22,0.28)',   bgAccent: 'rgba(249,115,22,0.13)'  }; // Naranja
  return               { color: '#ef4444', glow: 'rgba(239,68,68,0.28)',    bgAccent: 'rgba(239,68,68,0.13)'   }; // Rojo
}

export function KpiCards({ registros }: KpiCardsProps) {
  const ventas     = registros.length;
  const uso        = registros.filter(r => USO_STATES.has(r.estado)).length;
  const noUso      = registros.filter(r => NO_USO_STATES.has(r.estado)).length;
  const pendientes = registros.filter(r => !USO_STATES.has(r.estado) && !NO_USO_STATES.has(r.estado)).length;
  const pctNum     = ventas > 0 ? (uso / ventas) * 100 : 0;
  const pct        = pctNum.toFixed(1);

  const usoStyle = getUsoPctStyle(pctNum);

  const KPIS = [
    {
      title: 'Ventas Totales',
      value: String(ventas),
      subtitle: 'Total ventas',
      icon: ShoppingCart,
      color: '#3b82f6',
      glow: 'rgba(59,130,246,0.25)',
      bgAccent: 'rgba(59, 130, 246, 0.12)',
    },
    {
      title: 'Uso (Ya tiene chip)',
      value: String(uso),
      subtitle: `${ventas > 0 ? ((uso / ventas) * 100).toFixed(1) : '0.0'}% del total`,
      icon: CheckCircle2,
      color: '#22c55e',
      glow: 'rgba(34,197,94,0.25)',
      bgAccent: 'rgba(34, 197, 94, 0.12)',
    },
    {
      title: 'No Uso',
      value: String(noUso),
      subtitle: `${ventas > 0 ? ((noUso / ventas) * 100).toFixed(1) : '0.0'}% del total`,
      icon: XCircle,
      color: '#ef4444',
      glow: 'rgba(239,68,68,0.25)',
      bgAccent: 'rgba(239, 68, 68, 0.12)',
    },
    {
      title: 'Pendientes',
      value: String(pendientes),
      subtitle: 'Por confirmar',
      icon: Clock,
      color: '#f97316',
      glow: 'rgba(249,115,22,0.25)',
      bgAccent: 'rgba(249, 115, 22, 0.12)',
    },
    {
      title: '% Cumplimiento (USO)',
      value: `${pct}%`,
      subtitle: 'Cumplimiento',
      icon: TrendingUp,
      color: usoStyle.color,
      glow: usoStyle.glow,
      bgAccent: usoStyle.bgAccent,
    },
    {
      title: 'Meta % USO',
      value: `${META}%`,
      subtitle: 'Meta mensual',
      icon: Target,
      color: '#9333ea',
      glow: 'rgba(147,51,234,0.25)',
      bgAccent: 'rgba(147, 51, 234, 0.12)',
    },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3"
    >
      {KPIS.map((kpi, i) => {
        const Icon = kpi.icon;
        return (
          <motion.div
            key={i}
            variants={item}
            className="group relative bg-card border border-border/60 rounded-xl p-4 shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-default"
            style={{ boxShadow: `0 4px 24px -4px ${kpi.glow}` }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-[3px] rounded-t-xl"
              style={{ backgroundColor: kpi.color }}
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: `radial-gradient(ellipse at top right, ${kpi.bgAccent}, transparent 70%)` }}
            />
            <div className="relative flex flex-col gap-2 pt-1">
              <div className="flex items-start justify-between gap-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground leading-tight line-clamp-2 pr-1">
                  {kpi.title}
                </p>
                <div
                  className="p-2 rounded-lg shrink-0 shadow-sm"
                  style={{ backgroundColor: kpi.bgAccent, color: kpi.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="flex flex-col gap-0.5 mt-1">
                <span className="text-2xl font-black tracking-tight text-white drop-shadow">
                  {kpi.value}
                </span>
                <span className="text-[10px] text-muted-foreground font-medium">{kpi.subtitle}</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
