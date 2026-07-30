import { ShoppingCart, CheckCircle2, XCircle, Clock, TrendingUp, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const KPIS = [
  {
    title: 'Ventas Totales',
    value: '485',
    icon: ShoppingCart,
    color: '#3b82f6', // blue
    bgAccent: 'rgba(59, 130, 246, 0.1)',
  },
  {
    title: 'Uso (Ya tiene chip)',
    value: '391',
    icon: CheckCircle2,
    color: '#22c55e', // green
    bgAccent: 'rgba(34, 197, 94, 0.1)',
  },
  {
    title: 'No Uso',
    value: '94',
    icon: XCircle,
    color: '#ef4444', // red
    bgAccent: 'rgba(239, 68, 68, 0.1)',
  },
  {
    title: 'Pendientes',
    value: '116',
    icon: Clock,
    color: '#f97316', // orange
    bgAccent: 'rgba(249, 115, 22, 0.1)',
  },
  {
    title: '% Cumplimiento (USO)',
    value: '80.6%',
    icon: TrendingUp,
    color: '#06b6d4', // cyan
    bgAccent: 'rgba(6, 182, 212, 0.1)',
  },
  {
    title: 'Meta % USO',
    value: '85%',
    icon: Target,
    color: '#9333ea', // purple
    bgAccent: 'rgba(147, 51, 234, 0.1)',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function KpiCards() {
  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4"
    >
      {KPIS.map((kpi, i) => {
        const Icon = kpi.icon;
        return (
          <motion.div
            key={i}
            variants={item}
            className="group relative bg-card border border-border rounded-xl p-4 shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            {/* Top accent bar */}
            <div 
              className="absolute top-0 left-0 right-0 h-1 w-full opacity-80"
              style={{ backgroundColor: kpi.color }}
            />
            
            {/* Background glow on hover */}
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `radial-gradient(circle at top right, ${kpi.bgAccent}, transparent 70%)` }}
            />

            <div className="relative flex flex-col gap-2">
              <div className="flex justify-between items-start">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground line-clamp-2 pr-2">
                  {kpi.title}
                </p>
                <div 
                  className="p-1.5 rounded-lg shrink-0" 
                  style={{ backgroundColor: kpi.bgAccent, color: kpi.color }}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-1">
                <span className="text-3xl font-bold tracking-tight text-white drop-shadow-sm">
                  {kpi.value}
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
