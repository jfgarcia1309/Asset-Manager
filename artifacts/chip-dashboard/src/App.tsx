import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Header } from '@/components/Header';
import { KpiCards } from '@/components/KpiCards';
import { ChartRow } from '@/components/ChartRow';
import { AnalyticsRow } from '@/components/AnalyticsRow';
import { MotivationRow } from '@/components/MotivationRow';
import { BottomRow } from '@/components/BottomRow';
import { AlertsRow } from '@/components/AlertsRow';
import { useEffect, useState } from 'react';
import { MOCK_REGISTROS } from '@/data/mockData';

const queryClient = new QueryClient();

type Registro = typeof MOCK_REGISTROS[number];

function Dashboard() {
  const [registros, setRegistros] = useState<Registro[]>(MOCK_REGISTROS);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-background text-foreground px-4 py-4 lg:px-6 lg:py-5 flex flex-col gap-3 font-sans">
      <Header />
      <KpiCards />
      <ChartRow />
      <AnalyticsRow />
      <MotivationRow />
      <BottomRow registros={registros} setRegistros={setRegistros} />
      <AlertsRow registros={registros} />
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
