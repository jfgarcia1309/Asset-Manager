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
import { useEffect } from 'react';

const queryClient = new QueryClient();

function Dashboard() {
  // Force dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground p-4 md:p-6 lg:p-8 flex flex-col gap-6 font-sans">
      <Header />
      <KpiCards />
      <ChartRow />
      <AnalyticsRow />
      <BottomRow />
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
