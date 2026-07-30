import { AlertTriangle, Target } from 'lucide-react';
import { MOCK_ALERTS } from '@/data/mockData';
import { COMMISSION_FLOORS, formatCOP } from '@/data/commissionConfig';

export function AlertsRow() {
  const alertStyles: Record<string, { bg: string; border: string; text: string }> = {
    warning: { bg: 'rgba(234,179,8,0.08)',  border: 'rgba(234,179,8,0.25)',  text: '#eab308' },
    danger:  { bg: 'rgba(239,68,68,0.08)',  border: 'rgba(239,68,68,0.25)',  text: '#ef4444' },
    fire:    { bg: 'rgba(249,115,22,0.08)', border: 'rgba(249,115,22,0.25)', text: '#f97316' },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-3">

      {/* ALERTS */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col gap-3">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          Alertas del Sistema
        </h2>
        <div className="flex flex-col gap-2 flex-1 justify-center">
          {MOCK_ALERTS.map(alert => {
            const s = alertStyles[alert.type];
            return (
              <div
                key={alert.id}
                className="flex items-start gap-2.5 p-2.5 rounded-lg border text-xs font-medium"
                style={{ backgroundColor: s.bg, borderColor: s.border, color: s.text }}
              >
                <span className="text-base shrink-0 mt-[-2px]">{alert.icon}</span>
                <span className="leading-snug">{alert.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ESQUEMA DE COMISIONES CONFIGURABLE */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Esquema de Comisiones Configurable
          </h2>
          <span className="text-[9px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full shrink-0 font-semibold">
            commissionConfig.ts
          </span>
        </div>

        <p className="text-[10px] text-muted-foreground leading-relaxed">
          Administrador puede ajustar pisos, líneas min/máx y comisiones sin tocar código.
        </p>

        <div className="flex-1 overflow-hidden">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="text-muted-foreground border-b border-border/40">
                <th className="text-left py-1.5 pr-3 font-semibold">Piso</th>
                <th className="text-center py-1.5 px-3 font-semibold">Líneas Mín</th>
                <th className="text-center py-1.5 px-3 font-semibold">Líneas Máx</th>
                <th className="text-right py-1.5 pl-3 font-semibold">Comisión</th>
              </tr>
            </thead>
            <tbody>
              {COMMISSION_FLOORS.map((f, i) => (
                <tr
                  key={f.floor}
                  className="border-b border-border/20 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-2 pr-3">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: ['#3b82f6','#22c55e','#eab308','#9333ea'][i] }}
                      />
                      <span className="font-bold text-white">{f.label}</span>
                    </span>
                  </td>
                  <td className="py-2 px-3 text-center text-muted-foreground">{f.min}</td>
                  <td className="py-2 px-3 text-center text-muted-foreground">
                    {f.max === 999 ? '∞' : f.max}
                  </td>
                  <td className="py-2 pl-3 text-right font-bold text-emerald-400">
                    {f.commission === 0 ? '—' : formatCOP(f.commission)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* OBJETIVO */}
      <div
        className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col items-center justify-center gap-3 text-center"
        style={{ boxShadow: '0 4px 24px -4px rgba(234,179,8,0.15)' }}
      >
        <div className="w-14 h-14 rounded-full flex items-center justify-center bg-amber-500/10 border-2 border-amber-500/30">
          <Target className="w-7 h-7 text-amber-400" />
        </div>
        <div>
          <p className="text-xs font-bold tracking-widest text-amber-400 uppercase mb-2">Objetivo</p>
          <p className="text-sm font-bold text-white leading-snug">
            Que cada asesor vea su progreso, se motive y gane más.
          </p>
        </div>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
        <p className="text-[10px] text-muted-foreground leading-relaxed">
          Dashboard diseñado para visibilidad total del uso de chip y rendimiento por asesor.
        </p>
      </div>
    </div>
  );
}
