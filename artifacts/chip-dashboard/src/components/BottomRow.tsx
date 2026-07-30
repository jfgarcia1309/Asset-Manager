import { useState } from 'react';
import { MOCK_ADVISORS, MOCK_STATES, MOCK_REGISTROS } from '@/data/mockData';
import { Calendar, Save, User, Hash, Truck } from 'lucide-react';

const ESTADO_STYLES: Record<string, { bg: string; border: string; text: string }> = {
  'YA TIENE EL CHIP':                  { bg: 'rgba(34,197,94,0.12)',   border: 'rgba(34,197,94,0.35)',   text: '#22c55e' },
  'EN ESPERA DEL CHIP':                { bg: 'rgba(234,179,8,0.12)',   border: 'rgba(234,179,8,0.35)',   text: '#eab308' },
  'YA LE LLEGÓ EL CHIP A DOMICILIO':   { bg: 'rgba(6,182,212,0.12)',   border: 'rgba(6,182,212,0.35)',   text: '#06b6d4' },
  'PASA A RECLAMAR EL CHIP':           { bg: 'rgba(59,130,246,0.12)',  border: 'rgba(59,130,246,0.35)',  text: '#3b82f6' },
  'NO LE LLEGÓ EL CHIP':               { bg: 'rgba(249,115,22,0.12)',  border: 'rgba(249,115,22,0.35)',  text: '#f97316' },
  'NO CONTACTO':                       { bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.35)', text: '#64748b' },
  'NO VA A RECLAMAR EL CHIP':          { bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.35)',   text: '#ef4444' },
  'NO LE ENTREGAN EL CHIP':            { bg: 'rgba(220,38,38,0.12)',   border: 'rgba(220,38,38,0.35)',   text: '#dc2626' },
};

const inputClass =
  'w-full bg-background border border-border/60 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 placeholder:text-muted-foreground/40 transition-colors';

const iconInputClass =
  'w-full bg-background border border-border/60 rounded-lg py-2 pl-9 pr-3 text-sm text-white focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 placeholder:text-muted-foreground/40 transition-colors';

export function BottomRow() {
  const [registros, setRegistros] = useState(MOCK_REGISTROS);

  const [asesor, setAsesor]   = useState(MOCK_ADVISORS[0].name);
  const [fecha, setFecha]     = useState('2026-05-02');
  const [dn, setDn]           = useState('');
  const [cliente, setCliente] = useState('');
  const [fvc, setFvc]         = useState('');
  const [entrega, setEntrega] = useState('CAC');
  const [estado, setEstado]   = useState(MOCK_STATES[0].label);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dn || !cliente || !fvc) return;

    const fmt = (d: string) => {
      const p = d.split('-');
      return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : d;
    };

    setRegistros([
      {
        id: `r${Date.now()}`,
        fecha: fmt(fecha),
        asesor,
        dn,
        cliente,
        fvc: fmt(fvc),
        entrega,
        estado,
      },
      ...registros,
    ]);
    setDn('');
    setCliente('');
    setFvc('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-3">
      {/* FORMULARIO */}
      <div className="bg-card border border-border/60 rounded-xl p-4 shadow-lg flex flex-col">
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-4">
          Registro Diario Por Asesor
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 flex-1">
          <div className="grid grid-cols-2 gap-3">
            {/* Asesor */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Asesor</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                <select value={asesor} onChange={e => setAsesor(e.target.value)} className={iconInputClass}>
                  {MOCK_ADVISORS.map(a => <option key={a.id} value={a.name}>{a.name}</option>)}
                </select>
              </div>
            </div>

            {/* Fecha */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Fecha</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} className={`${iconInputClass} [color-scheme:dark]`} />
              </div>
            </div>
          </div>

          {/* DN Cliente */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">DN Cliente</label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                placeholder="Número celular"
                value={dn}
                onChange={e => setDn(e.target.value)}
                required
                className={iconInputClass}
              />
            </div>
          </div>

          {/* Nombre Cliente */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Nombre Cliente</label>
            <input
              type="text"
              placeholder="Nombre completo"
              value={cliente}
              onChange={e => setCliente(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* FVC */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider truncate block">FVC / Ventana Cambio</label>
              <input type="date" value={fvc} onChange={e => setFvc(e.target.value)} required className={`${inputClass} [color-scheme:dark]`} />
            </div>

            {/* Tipo de Entrega */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Tipo de Entrega</label>
              <div className="relative">
                <Truck className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                <select value={entrega} onChange={e => setEntrega(e.target.value)} className={iconInputClass}>
                  <option value="CAC">CAC</option>
                  <option value="Envío a domicilio">Envío a domicilio</option>
                </select>
              </div>
            </div>
          </div>

          {/* Estado */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Estado</label>
            <select value={estado} onChange={e => setEstado(e.target.value)} className={inputClass}>
              {MOCK_STATES.map(s => <option key={s.label} value={s.label}>{s.label}</option>)}
            </select>
          </div>

          <div className="mt-auto pt-2">
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 hover:shadow-emerald-900/50 text-sm tracking-wide"
            >
              <Save className="w-4 h-4" />
              GUARDAR REGISTRO
            </button>
          </div>
        </form>
      </div>

      {/* TABLA */}
      <div className="bg-card border border-border/60 rounded-xl shadow-lg flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-border/40 shrink-0">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Ejemplo de Registro
          </h2>
        </div>

        {/* Scrollable table container with sticky header */}
        <div className="flex-1 overflow-auto max-h-[280px]">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead className="sticky top-0 z-10">
              <tr className="bg-background text-muted-foreground text-[10px] uppercase tracking-wider">
                <th className="py-2.5 pl-4 pr-3 font-semibold border-b border-border/50 whitespace-nowrap">Fecha</th>
                <th className="py-2.5 px-3 font-semibold border-b border-border/50 whitespace-nowrap">Asesor</th>
                <th className="py-2.5 px-3 font-semibold border-b border-border/50 whitespace-nowrap">DN Cliente</th>
                <th className="py-2.5 px-3 font-semibold border-b border-border/50 whitespace-nowrap">Nombre</th>
                <th className="py-2.5 px-3 font-semibold border-b border-border/50 whitespace-nowrap">FVC</th>
                <th className="py-2.5 px-3 font-semibold border-b border-border/50 whitespace-nowrap">Entrega</th>
                <th className="py-2.5 pl-3 pr-4 font-semibold border-b border-border/50 whitespace-nowrap">Estado</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              {registros.map((row, idx) => {
                const eStyle = ESTADO_STYLES[row.estado] ?? { bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.35)', text: '#94a3b8' };
                return (
                  <tr
                    key={row.id}
                    className={`border-b border-border/30 hover:bg-white/[0.03] transition-colors ${idx % 2 === 0 ? '' : 'bg-white/[0.015]'}`}
                  >
                    <td className="py-2 pl-4 pr-3 text-muted-foreground font-mono">{row.fecha}</td>
                    <td className="py-2 px-3 font-semibold text-white">{row.asesor}</td>
                    <td className="py-2 px-3 text-white font-mono">{row.dn}</td>
                    <td className="py-2 px-3 text-white">{row.cliente}</td>
                    <td className="py-2 px-3 text-muted-foreground font-mono">{row.fvc}</td>
                    <td className="py-2 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                        row.entrega === 'CAC'
                          ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25'
                          : 'bg-purple-500/10 text-purple-400 border-purple-500/25'
                      }`}>
                        {row.entrega}
                      </span>
                    </td>
                    <td className="py-2 pl-3 pr-4">
                      <span
                        className="px-2 py-0.5 rounded text-[10px] font-bold border whitespace-nowrap"
                        style={{ backgroundColor: eStyle.bg, borderColor: eStyle.border, color: eStyle.text }}
                      >
                        {row.estado}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {registros.length === 0 && (
            <div className="p-8 text-center text-muted-foreground text-sm">
              No hay registros disponibles.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
