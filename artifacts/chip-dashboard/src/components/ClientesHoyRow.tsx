import { useState } from 'react';
import {
  FINAL_STATES,
  ESTADO_STYLES,
  ESTADOS_ACTUALIZABLES,
  ADMIN_PASSWORD,
  MOCK_ADVISORS,
  fmtISO,
  todayISO,
  type Registro,
} from '@/data/mockData';
import { ClipboardList, Lock, AlertTriangle, Clock, CheckCircle2, Pencil } from 'lucide-react';

interface ClientesHoyRowProps {
  registros: Registro[];
  setRegistros: React.Dispatch<React.SetStateAction<Registro[]>>;
  advisorId: string;
}

type PendingUpdate      = { id: string; newEstado: string };
type PendingObservacion = { id: string; current: string };

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('es-MX', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export function ClientesHoyRow({ registros: allRegistros, setRegistros, advisorId }: ClientesHoyRowProps) {
  const today = todayISO();

  // Apply advisor filter — date range is intentionally NOT applied here:
  // clients must be managed regardless of the current date-range selection.
  const registros = advisorId === 'all'
    ? allRegistros
    : allRegistros.filter(r => {
        const adv = MOCK_ADVISORS.find(a => a.id === advisorId);
        return adv ? r.asesor === adv.name : true;
      });

  // Estado update (past-due — password protected)
  const [pendingUpdate, setPendingUpdate] = useState<PendingUpdate | null>(null);
  const [password, setPassword]           = useState('');
  const [pwError, setPwError]             = useState(false);

  // Observaciones edit (supervisor-protected)
  const [pendingObs, setPendingObs]       = useState<PendingObservacion | null>(null);
  const [obsPassword, setObsPassword]     = useState('');
  const [obsNewText, setObsNewText]       = useState('');
  const [obsError, setObsError]           = useState(false);
  const [obsUnlocked, setObsUnlocked]     = useState(false);

  // Categorize records
  const fvcHoy     = registros.filter(r => fmtISO(r.fvc) === today && !FINAL_STATES.has(r.estado));
  const vencidos   = registros.filter(r => fmtISO(r.fvc) < today && !FINAL_STATES.has(r.estado));
  const pendientes = registros.filter(r => fmtISO(r.fvc) > today && !FINAL_STATES.has(r.estado));
  const finalizados = registros.filter(r => FINAL_STATES.has(r.estado));

  // ── Estado update helpers ────────────────────────────────────────────────────

  const applyUpdate = (id: string, newEstado: string) => {
    setRegistros(prev =>
      prev.map(r => r.id === id ? { ...r, estado: newEstado, updatedAt: new Date().toISOString() } : r)
    );
  };

  const requestProtectedUpdate = (id: string, newEstado: string) => {
    setPendingUpdate({ id, newEstado });
    setPassword('');
    setPwError(false);
  };

  const confirmProtectedUpdate = () => {
    if (password !== ADMIN_PASSWORD) { setPwError(true); return; }
    if (pendingUpdate) {
      applyUpdate(pendingUpdate.id, pendingUpdate.newEstado);
      setPendingUpdate(null);
      setPassword('');
      setPwError(false);
    }
  };

  const cancelProtectedUpdate = () => {
    setPendingUpdate(null);
    setPassword('');
    setPwError(false);
  };

  // ── Observaciones helpers ────────────────────────────────────────────────────

  const openObsModal = (id: string, current: string) => {
    setPendingObs({ id, current });
    setObsPassword('');
    setObsNewText(current);
    setObsError(false);
    setObsUnlocked(false);
  };

  const verifyObsPassword = () => {
    if (obsPassword !== ADMIN_PASSWORD) { setObsError(true); return; }
    setObsUnlocked(true);
    setObsError(false);
  };

  const saveObservaciones = () => {
    if (!pendingObs) return;
    setRegistros(prev =>
      prev.map(r => r.id === pendingObs.id ? { ...r, observaciones: obsNewText || undefined } : r)
    );
    setPendingObs(null);
    setObsPassword('');
    setObsNewText('');
    setObsUnlocked(false);
  };

  const cancelObs = () => {
    setPendingObs(null);
    setObsPassword('');
    setObsNewText('');
    setObsUnlocked(false);
    setObsError(false);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center gap-2">
        <ClipboardList className="w-4 h-4 text-blue-400" />
        <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
          Clientes por Gestionar Hoy
        </h2>
        <span className="text-[10px] text-muted-foreground/50 font-mono">{today}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">

        {/* FVC HOY */}
        <Section
          title="FVC Hoy"
          count={fvcHoy.length}
          icon={<Clock className="w-3.5 h-3.5 text-blue-400" />}
          accentColor="#3b82f6"
          emptyMsg="Sin clientes con FVC hoy."
        >
          {fvcHoy.map(r => (
            <ClientCard
              key={r.id}
              registro={r}
              canEdit
              onUpdate={newEstado => applyUpdate(r.id, newEstado)}
              onEditObs={() => openObsModal(r.id, r.observaciones ?? '')}
            />
          ))}
        </Section>

        {/* VENCIDOS */}
        <Section
          title="Vencidos"
          count={vencidos.length}
          icon={<AlertTriangle className="w-3.5 h-3.5 text-red-400" />}
          accentColor="#ef4444"
          emptyMsg="Sin clientes vencidos."
        >
          {vencidos.map(r => (
            <ClientCard
              key={r.id}
              registro={r}
              canEdit
              isProtected
              onUpdate={newEstado => requestProtectedUpdate(r.id, newEstado)}
              onEditObs={() => openObsModal(r.id, r.observaciones ?? '')}
            />
          ))}
        </Section>

        {/* PENDIENTES */}
        <Section
          title="Pendientes"
          count={pendientes.length}
          icon={<Clock className="w-3.5 h-3.5 text-amber-400" />}
          accentColor="#f59e0b"
          emptyMsg="Sin clientes pendientes."
        >
          {pendientes.map(r => (
            <ClientCard
              key={r.id}
              registro={r}
              canEdit={false}
              onEditObs={() => openObsModal(r.id, r.observaciones ?? '')}
            />
          ))}
        </Section>

        {/* FINALIZADOS */}
        <Section
          title="Finalizados"
          count={finalizados.length}
          icon={<CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
          accentColor="#22c55e"
          emptyMsg="Sin clientes finalizados."
        >
          {finalizados.map(r => (
            <ClientCard
              key={r.id}
              registro={r}
              canEdit={false}
              onEditObs={() => openObsModal(r.id, r.observaciones ?? '')}
            />
          ))}
        </Section>
      </div>

      {/* ── Modal: contraseña para actualizar estado vencido ─────────────────── */}
      {pendingUpdate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-xl p-6 shadow-2xl w-full max-w-sm mx-4 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-bold text-white">Acceso requerido</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              La FVC de este cliente ya venció. Para actualizar el estado fuera de fecha es necesaria una contraseña de autorización.
            </p>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={e => { setPassword(e.target.value); setPwError(false); }}
                onKeyDown={e => e.key === 'Enter' && confirmProtectedUpdate()}
                autoFocus
                placeholder="••••••••"
                className="w-full bg-background border border-border/60 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-amber-500/70 focus:ring-1 focus:ring-amber-500/30 placeholder:text-muted-foreground/40 transition-colors"
              />
              {pwError && <p className="text-xs text-red-400 font-medium">Contraseña incorrecta. Inténtalo de nuevo.</p>}
            </div>
            <div className="flex gap-2 mt-1">
              <button onClick={cancelProtectedUpdate} className="flex-1 border border-border/60 text-muted-foreground hover:text-white hover:border-border text-xs font-bold py-2 px-4 rounded-lg transition-colors">Cancelar</button>
              <button onClick={confirmProtectedUpdate} className="flex-1 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">Confirmar</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal: observaciones (supervisor) ───────────────────────────────── */}
      {pendingObs && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-xl p-6 shadow-2xl w-full max-w-sm mx-4 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Pencil className="w-5 h-5 text-blue-400" />
              <h3 className="text-sm font-bold text-white">Observaciones del supervisor</h3>
            </div>

            {!obsUnlocked ? (
              <>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Solo el supervisor puede editar las observaciones. Ingrese la contraseña para continuar.
                </p>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Contraseña supervisor</label>
                  <input
                    type="password"
                    value={obsPassword}
                    onChange={e => { setObsPassword(e.target.value); setObsError(false); }}
                    onKeyDown={e => e.key === 'Enter' && verifyObsPassword()}
                    autoFocus
                    placeholder="••••••••"
                    className="w-full bg-background border border-border/60 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 placeholder:text-muted-foreground/40 transition-colors"
                  />
                  {obsError && <p className="text-xs text-red-400 font-medium">Contraseña incorrecta.</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={cancelObs} className="flex-1 border border-border/60 text-muted-foreground hover:text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">Cancelar</button>
                  <button onClick={verifyObsPassword} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">Verificar</button>
                </div>
              </>
            ) : (
              <>
                <p className="text-xs text-muted-foreground">Campo libre · opcional · no afecta indicadores.</p>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Observaciones</label>
                  <textarea
                    value={obsNewText}
                    onChange={e => setObsNewText(e.target.value)}
                    autoFocus
                    rows={3}
                    placeholder="Escriba la observación aquí…"
                    className="w-full bg-background border border-border/60 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 placeholder:text-muted-foreground/40 transition-colors resize-none"
                  />
                </div>
                <div className="flex gap-2">
                  <button onClick={cancelObs} className="flex-1 border border-border/60 text-muted-foreground hover:text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">Cancelar</button>
                  <button onClick={saveObservaciones} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">Guardar</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Sub-components ─────────────────────────────────────────────────────── */

interface SectionProps {
  title: string;
  count: number;
  icon: React.ReactNode;
  accentColor: string;
  emptyMsg: string;
  children: React.ReactNode;
}

function Section({ title, count, icon, accentColor, emptyMsg, children }: SectionProps) {
  return (
    <div className="bg-card border border-border/60 rounded-xl overflow-hidden shadow-lg flex flex-col">
      <div
        className="px-4 py-3 border-b border-border/40 flex items-center justify-between"
        style={{ borderTopColor: accentColor, borderTopWidth: 3 }}
      >
        <div className="flex items-center gap-1.5">
          {icon}
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{title}</span>
        </div>
        <span
          className="text-xs font-black px-2 py-0.5 rounded-full"
          style={{ backgroundColor: `${accentColor}22`, color: accentColor, border: `1px solid ${accentColor}44` }}
        >
          {count}
        </span>
      </div>
      <div className="flex-1 overflow-y-auto max-h-[280px] p-2 flex flex-col gap-2">
        {count === 0
          ? <p className="text-xs text-muted-foreground/50 text-center py-6">{emptyMsg}</p>
          : children
        }
      </div>
    </div>
  );
}

interface ClientCardProps {
  registro: Registro;
  canEdit: boolean;
  isProtected?: boolean;
  onUpdate?: (newEstado: string) => void;
  onEditObs: () => void;
}

function ClientCard({ registro: r, canEdit, isProtected, onUpdate, onEditObs }: ClientCardProps) {
  const eStyle = ESTADO_STYLES[r.estado] ?? { bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.35)', text: '#94a3b8' };

  return (
    <div className="bg-background/50 border border-border/30 rounded-lg p-3 flex flex-col gap-2 text-xs">
      <div className="flex items-start justify-between gap-1">
        <div>
          <p className="font-bold text-white leading-tight">{r.cliente}</p>
          <p className="text-muted-foreground font-mono text-[10px]">{r.dn}</p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {isProtected && <Lock className="w-3 h-3 text-amber-400" />}
          <button
            onClick={onEditObs}
            title="Editar observaciones (supervisor)"
            className="p-0.5 rounded text-muted-foreground/50 hover:text-blue-400 transition-colors"
          >
            <Pencil className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1">
        <span className="text-[10px] text-muted-foreground">
          {r.asesor.split(' ')[0]}
        </span>
        <span className="text-muted-foreground/40">·</span>
        <span className="text-[10px] text-muted-foreground">FVC: <span className="text-white/70">{r.fvc}</span></span>
        <span className="text-muted-foreground/40">·</span>
        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold border whitespace-nowrap`}
          style={{ backgroundColor: eStyle.bg, borderColor: eStyle.border, color: eStyle.text }}>
          {r.estado}
        </span>
      </div>

      {r.observaciones && (
        <p className="text-[9px] text-blue-300/70 font-medium leading-relaxed border-l-2 border-blue-500/30 pl-2">
          {r.observaciones}
        </p>
      )}

      {r.updatedAt && (
        <p className="text-[9px] text-muted-foreground/50 font-mono">
          Actualizado: {formatDateTime(r.updatedAt)}
        </p>
      )}

      {canEdit && onUpdate && (
        <select
          defaultValue=""
          onChange={e => { if (e.target.value) { onUpdate(e.target.value); e.target.value = ''; } }}
          className="w-full bg-background border border-border/60 rounded py-1 px-2 text-[10px] text-muted-foreground focus:outline-none focus:border-blue-500/50 cursor-pointer mt-0.5"
        >
          <option value="" disabled>Actualizar estado…</option>
          {ESTADOS_ACTUALIZABLES.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      )}
    </div>
  );
}
