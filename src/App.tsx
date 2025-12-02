import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import NotFound from './pages/NotFound';
import HomePage from './pages/HomePage';
import ServiceSelection from './pages/ServiceSelection';
import LocationInput from './pages/LocationInput';
import MapPage from './pages/MapPage';
import HospitalDetails from './pages/HospitalDetails';
import SymptomAssessment from './pages/SymptomAssessment';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/servicos" element={<ServiceSelection />} />
          <Route path="/localizacao" element={<LocationInput />} />
          <Route path="/mapa" element={<MapPage />} />
          <Route path="/hospital/:id" element={<HospitalDetails />} />
          <Route path="/sintomas" element={<SymptomAssessment />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;