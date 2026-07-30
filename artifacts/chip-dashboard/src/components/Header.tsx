import { MOCK_ADVISORS } from '@/data/mockData';
import { Calendar, ChevronDown } from 'lucide-react';

export function Header() {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/50">
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            DASHBOARD USO DE CHIP
          </h1>
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Día tras día
          </span>
        </div>
        <p className="text-xs text-muted-foreground/80 font-mono">
          Inicio de operación: 01/02/2026
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Date Range Pseudo-Picker */}
        <div className="flex items-center gap-2 bg-card border border-border px-3 py-2 rounded-md shadow-sm">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">01/02/2026 – 31/05/2026</span>
        </div>

        {/* Advisor Selector */}
        <div className="relative group cursor-pointer">
          <select className="appearance-none bg-card border border-border px-3 py-2 pr-8 rounded-md shadow-sm text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option value="all">Todos los asesores</option>
            {MOCK_ADVISORS.map(adv => (
              <option key={adv.id} value={adv.id}>{adv.name}</option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-muted-foreground absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none group-hover:text-foreground transition-colors" />
        </div>
      </div>
    </header>
  );
}
