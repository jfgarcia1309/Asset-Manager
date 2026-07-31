import { useState, useRef, useEffect } from 'react';
import { X, Lock, FileSpreadsheet, AlertCircle, CheckCircle2 } from 'lucide-react';
import { EXPORT_PASSWORD, type Registro } from '@/data/mockData';
import { exportInformeGerencial } from '@/utils/exportInforme';

interface ExportModalProps {
  registros: Registro[];
  advisorId: string;
  dateFrom: string;
  dateTo: string;
  onClose: () => void;
}

export function ExportModal({
  registros,
  advisorId,
  dateFrom,
  dateTo,
  onClose,
}: ExportModalProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== EXPORT_PASSWORD) {
      setError('Contraseña incorrecta. Intente de nuevo.');
      setPassword('');
      inputRef.current?.focus();
      return;
    }

    setError('');
    setLoading(true);

    // Small timeout to allow the UI to show loading state before the sync export
    setTimeout(() => {
      try {
        exportInformeGerencial(registros, advisorId, dateFrom, dateTo);
        setSuccess(true);
        setTimeout(onClose, 1800);
      } catch (err) {
        setError('Error al generar el informe. Intente de nuevo.');
        setLoading(false);
      }
    }, 80);
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Card */}
      <div
        className="relative w-full max-w-sm rounded-2xl border border-border/60 shadow-2xl flex flex-col gap-5 p-6"
        style={{ backgroundColor: 'hsl(var(--card))' }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex flex-col items-center gap-2 text-center">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)' }}
          >
            <FileSpreadsheet className="w-6 h-6 text-emerald-400" />
          </div>
          <h2 className="text-base font-bold text-white tracking-tight">
            Exportar Informe Gerencial
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Ingrese la contraseña de acceso para generar el archivo Excel con 6 hojas de análisis gerencial.
          </p>
        </div>

        {/* Form */}
        {!success ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                <input
                  ref={inputRef}
                  type="password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  placeholder="••••••••"
                  className="w-full bg-background border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all"
                />
              </div>

              {error && (
                <div className="flex items-center gap-1.5 text-xs text-red-400">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {error}
                </div>
              )}
            </div>

            <div className="flex gap-2 mt-1">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded-lg border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-border/80 transition-all"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={!password || loading}
                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-bold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ backgroundColor: loading ? 'rgba(34,197,94,0.5)' : '#22c55e' }}
              >
                {loading ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Generando…
                  </>
                ) : (
                  <>
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    Exportar
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Success state */
          <div className="flex flex-col items-center gap-3 py-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
            <p className="text-sm font-semibold text-emerald-400">¡Informe generado!</p>
            <p className="text-xs text-muted-foreground text-center">
              El archivo Excel se está descargando.
            </p>
          </div>
        )}

        {/* Info footer */}
        {!success && (
          <div
            className="text-[10px] text-muted-foreground/60 text-center leading-relaxed rounded-lg p-2"
            style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            El informe incluye: Resumen Ejecutivo · Rendimiento por Asesor · Registro Completo · Clientes por Gestionar · Comisiones · Estadísticas
          </div>
        )}
      </div>
    </div>
  );
}
