import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Header } from '@/components/Header';
import { KpiCards } from '@/components/KpiCards';
import { ChartRow } from '@/components/ChartRow';
import { AnalyticsRow } from '@/components/AnalyticsRow';
import { BottomRow } from '@/components/BottomRow';
import { AlertsRow } from '@/components/AlertsRow';
import { ClientesHoyRow } from '@/components/ClientesHoyRow';
import { ExportModal } from '@/components/ExportModal';
import { useEffect, useState, useMemo } from 'react';
import { MOCK_REGISTROS, MOCK_ADVISORS, fmtISO, type Registro } from '@/data/mockData';


const queryClient = new QueryClient();

function Dashboard() {
  const [registros, setRegistros] = useState<Registro[]>(MOCK_REGISTROS);
  const [advisorId, setAdvisorId] = useState('all');
  const [dateFrom, setDateFrom] = useState('2026-02-01');
  const [dateTo, setDateTo] = useState('2026-12-31');
  const [showExportModal, setShowExportModal] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const filteredRegistros = useMemo(() => {
    return registros.filter(r => {
      if (advisorId !== 'all') {
        const adv = MOCK_ADVISORS.find(a => a.id === advisorId);
        if (!adv || r.asesor !== adv.name) return false;
      }
      const fechaISO = fmtISO(r.fecha);
      return fechaISO >= dateFrom && fechaISO <= dateTo;
    });
  }, [registros, advisorId, dateFrom, dateTo]);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-background text-foreground px-4 py-4 lg:px-6 lg:py-5 flex flex-col gap-3 font-sans">
      <Header
        advisorId={advisorId}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onAdvisorChange={setAdvisorId}
        onDateFromChange={setDateFrom}
        onDateToChange={setDateTo}
        onExportClick={() => setShowExportModal(true)}
      />
      <KpiCards registros={filteredRegistros} />
      <ChartRow registros={filteredRegistros} advisorId={advisorId} />
      <AnalyticsRow registros={filteredRegistros} advisorId={advisorId} />
      {/* ClientesHoyRow receives ALL registros — it applies only the advisor filter
           internally so that clients outside the date range are still managed */}
      <ClientesHoyRow registros={registros} setRegistros={setRegistros} advisorId={advisorId} />
      <BottomRow registros={filteredRegistros} setRegistros={setRegistros} />
      <AlertsRow registros={filteredRegistros} />

      {showExportModal && (
        <ExportModal
          registros={filteredRegistros}
          advisorId={advisorId}
          dateFrom={dateFrom}
          dateTo={dateTo}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
