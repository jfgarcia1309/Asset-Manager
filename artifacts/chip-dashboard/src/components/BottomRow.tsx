import { useState } from 'react';
import { MOCK_ADVISORS, MOCK_STATES, MOCK_REGISTROS } from '@/data/mockData';
import { Calendar, Save, User, Hash, AlertCircle } from 'lucide-react';

export function BottomRow() {
  const [registros, setRegistros] = useState(MOCK_REGISTROS);
  
  // Form State
  const [asesor, setAsesor] = useState(MOCK_ADVISORS[0].name);
  const [fecha, setFecha] = useState('2026-05-02');
  const [dn, setDn] = useState('');
  const [cliente, setCliente] = useState('');
  const [fvc, setFvc] = useState('');
  const [entrega, setEntrega] = useState('CAC');
  const [estado, setEstado] = useState(MOCK_STATES[0].label);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dn || !cliente || !fvc) return;

    // Convert YYYY-MM-DD to DD/MM/YYYY for display if needed
    const parts = fecha.split('-');
    const displayFecha = parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : fecha;
    
    const fvcParts = fvc.split('-');
    const displayFvc = fvcParts.length === 3 ? `${fvcParts[2]}/${fvcParts[1]}/${fvcParts[0]}` : fvc;

    const newRow = {
      id: `r${Date.now()}`,
      fecha: displayFecha,
      asesor,
      dn,
      cliente,
      fvc: displayFvc,
      entrega,
      estado
    };

    setRegistros([newRow, ...registros]);
    setDn('');
    setCliente('');
    setFvc('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-4">
      {/* Formulario */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-lg flex flex-col">
        <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-5">
          Registro Diario Por Asesor
        </h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase">Asesor</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <select 
                  value={asesor}
                  onChange={e => setAsesor(e.target.value)}
                  className="w-full bg-background border border-border rounded-md py-2 pl-9 pr-3 text-sm text-white focus:outline-none focus:border-primary"
                >
                  {MOCK_ADVISORS.map(a => <option key={a.id} value={a.name}>{a.name}</option>)}
                </select>
              </div>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase">Fecha</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input 
                  type="date" 
                  value={fecha}
                  onChange={e => setFecha(e.target.value)}
                  className="w-full bg-background border border-border rounded-md py-2 pl-9 pr-3 text-sm text-white focus:outline-none focus:border-primary [color-scheme:dark]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground uppercase">DN Cliente</label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Número celular"
                value={dn}
                onChange={e => setDn(e.target.value)}
                required
                className="w-full bg-background border border-border rounded-md py-2 pl-9 pr-3 text-sm text-white focus:outline-none focus:border-primary placeholder:text-muted-foreground/50"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground uppercase">Nombre Cliente</label>
            <input 
              type="text" 
              placeholder="Nombre completo"
              value={cliente}
              onChange={e => setCliente(e.target.value)}
              required
              className="w-full bg-background border border-border rounded-md py-2 px-3 text-sm text-white focus:outline-none focus:border-primary placeholder:text-muted-foreground/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase truncate">FVC / Ventana Cambio</label>
              <input 
                type="date" 
                value={fvc}
                onChange={e => setFvc(e.target.value)}
                required
                className="w-full bg-background border border-border rounded-md py-2 px-3 text-sm text-white focus:outline-none focus:border-primary [color-scheme:dark]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase">Tipo de Entrega</label>
              <select 
                value={entrega}
                onChange={e => setEntrega(e.target.value)}
                className="w-full bg-background border border-border rounded-md py-2 px-3 text-sm text-white focus:outline-none focus:border-primary"
              >
                <option value="CAC">CAC</option>
                <option value="Envío a domicilio">Envío a domicilio</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground uppercase">Estado</label>
            <select 
              value={estado}
              onChange={e => setEstado(e.target.value)}
              className="w-full bg-background border border-border rounded-md py-2 px-3 text-sm text-white focus:outline-none focus:border-primary"
            >
              {MOCK_STATES.map(s => <option key={s.label} value={s.label}>{s.label}</option>)}
            </select>
          </div>

          <div className="mt-auto pt-4 flex flex-col gap-3">
            <div className="flex items-start gap-2 bg-blue-500/10 text-blue-400 p-3 rounded-md border border-blue-500/20">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed">
                * Solo puedes seleccionar una opción en <strong>TIPO DE ENTREGA</strong> y estado.
              </p>
            </div>
            
            <button 
              type="submit"
              className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-white font-semibold py-2.5 px-4 rounded-md transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-500/20"
            >
              <Save className="w-4 h-4" />
              GUARDAR REGISTRO
            </button>
          </div>

        </form>
      </div>

      {/* Tabla Ejemplo */}
      <div className="bg-card border border-border rounded-xl shadow-lg flex flex-col overflow-hidden">
        <div className="p-5 border-b border-border/50">
          <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase">
            Ejemplo de Registro
          </h2>
        </div>
        
        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-background/80 text-muted-foreground text-xs uppercase tracking-wider">
                <th className="p-3 font-semibold border-b border-border/50 pl-5">Fecha</th>
                <th className="p-3 font-semibold border-b border-border/50">Asesor</th>
                <th className="p-3 font-semibold border-b border-border/50">DN Cliente</th>
                <th className="p-3 font-semibold border-b border-border/50">Nombre Cliente</th>
                <th className="p-3 font-semibold border-b border-border/50">FVC</th>
                <th className="p-3 font-semibold border-b border-border/50">Entrega</th>
                <th className="p-3 font-semibold border-b border-border/50 pr-5">Estado</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {registros.map((row, idx) => (
                <tr 
                  key={row.id} 
                  className={`border-b border-border/50 hover:bg-background/50 transition-colors ${
                    idx % 2 === 0 ? 'bg-transparent' : 'bg-background/20'
                  }`}
                >
                  <td className="p-3 pl-5 text-muted-foreground font-mono text-xs">{row.fecha}</td>
                  <td className="p-3 font-medium text-white">{row.asesor}</td>
                  <td className="p-3 text-white font-mono text-xs">{row.dn}</td>
                  <td className="p-3 text-white">{row.cliente}</td>
                  <td className="p-3 text-muted-foreground font-mono text-xs">{row.fvc}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      row.entrega === 'CAC' 
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                        : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                    }`}>
                      {row.entrega}
                    </span>
                  </td>
                  <td className="p-3 pr-5">
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-background border border-border">
                      {row.estado}
                    </span>
                  </td>
                </tr>
              ))}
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
