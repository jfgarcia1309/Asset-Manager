import { AlertTriangle } from 'lucide-react';
import { MOCK_REGISTROS } from '@/data/mockData';
import { COMMISSION_FLOORS, formatCOP } from '@/data/commissionConfig';

type Registro = typeof MOCK_REGISTROS[number];

interface AlertsRowProps {
  registros: Registro[];
}

// States that are considered "resolved" — no alert needed
const RESOLVED_STATES = new Set([
  'YA TIENE EL CHIP',
  'YA LE LLEGÓ EL CHIP A DOMICILIO',
]);

function parseDMY(date: string): Date {
  const [d, m, y] = date.split('/').map(Number);
  return new Date(y, m - 1, d);
}

function daysSince(date: Date): number {
  const now = new Date();
  return Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
}

function urgencyMessage(days: number): string {
  if (days >= 7) return 'Debe realizar gestión inmediatamente.';
  if (days >= 5) return 'No existe seguimiento.';
  return 'Estado sigue sin actualizar.';
}

function alertType(days: number): 'warning' | 'fire' | 'danger' {
  if (days >= 7) return 'danger';
  if (days >= 5) return 'fire';
  return 'warning';
}

const ALERT_STYLES = {
  warning: { bg: 'rgba(234,179,8,0.08)',  border: 'rgba(234,179,8,0.25)',  icon: '⚠️',  label: 'rgba(234,179,8,1)'  },
  fire:    { bg: 'rgba(249,115,22,0.08)', border: 'rgba(249,115,22,0.25)', icon: '🔥', label: 'rgba(249,115,22,1)' },
  danger:  { bg: 'rgba(239,68,68,0.08)',  border: 'rgba(239,68,68,0.25)',  icon: '🔴', label: 'rgba(239,68,68,1)'  },
};

export function AlertsRow({ registros }: AlertsRowProps) {
  // Build alerts from real records: overdue FVC + unresolved state
  const alerts = registros
    .filter(r => {
      if (RESOLVED_STATES.has(r.estado)) return false;
      const fvcDate = parseDMY(r.fvc);
      return daysSince(fvcDate) > 0;
    })
    .map(r => ({
      id: r.id,
      asesor: r.asesor,
      cliente: r.cliente,
      days: daysSince(parseDMY(r.fvc)),
    }))
    .sort((a, b) => b.days - a.days) // most overdue first
    .slice(0, 4);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-3">

      {/* ALERTAS DEL SISTEMA */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col gap-3">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          Alertas del Sistema
        </h2>

        {alerts.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-xs text-muted-foreground/60 text-center">
              Sin alertas pendientes.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2 flex-1 justify-center">
            {alerts.map(alert => {
              const type = alertType(alert.days);
              const s = ALERT_STYLES[type];
              return (
                <div
                  key={alert.id}
                  className="flex flex-col gap-0.5 p-2.5 rounded-lg border text-xs"
                  style={{ backgroundColor: s.bg, borderColor: s.border }}
                >
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <span>{s.icon}</span>
                    <span>{alert.asesor}</span>
                  </div>
                  <p className="text-muted-foreground pl-5">
                    Cliente: <span className="text-white/80">{alert.cliente}</span>
                  </p>
                  <p className="text-muted-foreground pl-5">
                    Han pasado <span className="font-bold" style={{ color: s.label }}>{alert.days} {alert.days === 1 ? 'día' : 'días'}</span> desde la FVC.
                  </p>
                  <p className="pl-5 font-medium" style={{ color: s.label }}>
                    {urgencyMessage(alert.days)}
                  </p>
                </div>
              );
            })}
          </div>
        )}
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

      {/* OBJETIVO — panel vacío */}
      <div className="bg-card border border-border/60 rounded-xl shadow-lg" />

    </div>
  );
}
