import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import ErrorBoundary from "@/components/error-boundary";
import LoadingSpinner from "@/components/ui/loading-spinner";

// Lazy loading para optimización de rendimiento
const Index = lazy(() => import("./pages/Index"));
const InterviewAI = lazy(() => import("./pages/InterviewAI"));
const DS160Guide = lazy(() => import("./pages/DS160Guide"));
const FinancialAssistant = lazy(() => import("./pages/FinancialAssistant"));
const PersonalizedRoadmap = lazy(() => import("./pages/PersonalizedRoadmap"));
const UserProfile = lazy(() => import("./pages/UserProfile"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      staleTime: 5 * 60 * 1000, // 5 minutos
      gcTime: 10 * 60 * 1000, // 10 minutos
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ErrorBoundary>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              {/* Página principal */}
              <Route path="/" element={<Index />} />
              
              {/* Simulador de entrevista */}
              <Route path="/interview-ai" element={<InterviewAI />} />
              
              {/* Herramientas principales */}
              <Route path="/ds160" element={<DS160Guide />} />
              <Route path="/financiero" element={<FinancialAssistant />} />
              <Route path="/roadmap" element={<PersonalizedRoadmap />} />
              
              {/* Panel de usuario */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/perfil" element={<UserProfile />} />
              
              {/* Rutas adicionales */}
              <Route path="/pricing" element={<Index />} />
              <Route path="/testimonios" element={<Index />} />
              
              {/* 404 catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ErrorBoundary>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
