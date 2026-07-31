import { MOCK_ADVISORS } from '@/data/mockData';
import { Calendar, ChevronDown, FileSpreadsheet } from 'lucide-react';

interface HeaderProps {
  advisorId: string;
  dateFrom: string;
  dateTo: string;
  onAdvisorChange: (id: string) => void;
  onDateFromChange: (date: string) => void;
  onDateToChange: (date: string) => void;
  onExportClick: () => void;
}

export function Header({
  advisorId,
  dateFrom,
  dateTo,
  onAdvisorChange,
  onDateFromChange,
  onDateToChange,
  onExportClick,
}: HeaderProps) {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/50">
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            DASHBOARD USO MOVISTAR MÉXICO
          </h1>
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Día tras día
          </span>
        </div>
        <p className="text-xs text-muted-foreground/80 font-mono">
          Inicio de operación: 01/02/2026
        </p>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        {/* Date Range */}
        <div className="flex items-center gap-2 bg-card border border-border px-3 py-2 rounded-md shadow-sm">
          <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
          <input
            type="date"
            value={dateFrom}
            onChange={e => onDateFromChange(e.target.value)}
            className="bg-transparent text-sm font-medium text-foreground focus:outline-none [color-scheme:dark] w-[130px]"
          />
          <span className="text-muted-foreground text-sm">–</span>
          <input
            type="date"
            value={dateTo}
            onChange={e => onDateToChange(e.target.value)}
            className="bg-transparent text-sm font-medium text-foreground focus:outline-none [color-scheme:dark] w-[130px]"
          />
        </div>

        {/* Advisor Selector */}
        <div className="relative group cursor-pointer">
          <select
            value={advisorId}
            onChange={e => onAdvisorChange(e.target.value)}
            className="appearance-none bg-card border border-border px-3 py-2 pr-8 rounded-md shadow-sm text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">Todos los asesores</option>
            {MOCK_ADVISORS.map(adv => (
              <option key={adv.id} value={adv.id}>{adv.name}</option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-muted-foreground absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none group-hover:text-foreground transition-colors" />
        </div>

        {/* Export Button */}
        <button
          onClick={onExportClick}
          className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold text-white shadow-sm transition-all hover:brightness-110 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
            border: '1px solid rgba(34,197,94,0.4)',
          }}
        >
          <FileSpreadsheet className="w-4 h-4" />
          EXPORTAR INFORME
        </button>
      </div>
    </header>
  );
}
