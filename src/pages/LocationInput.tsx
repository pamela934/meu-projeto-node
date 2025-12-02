import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import SafetyWarning from '@/components/SafetyWarning';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react';
import { useState } from 'react';

export default function LocationInput() {
  const navigate = useNavigate();
  const location = useLocation();
  const serviceType = location.state?.serviceType || 'geral';
  
  const [address, setAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleBack = () => {
    navigate('/servicos');
  };

  const handleUseGPS = () => {
    setIsLoading(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          navigate('/mapa', { 
            state: { 
              serviceType,
              userLocation: { latitude, longitude },
              locationMethod: 'gps'
            }
          });
        },
        (error) => {
          console.error('Erro ao obter localização:', error);
          setIsLoading(false);
          // Fallback to manual input or show error
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    } else {
      setIsLoading(false);
      // GPS not supported
    }
  };

  const handleManualLocation = () => {
    if (address.trim()) {
      navigate('/mapa', { 
        state: { 
          serviceType,
          userAddress: address.trim(),
          locationMethod: 'manual'
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6 pt-4">
          <Button variant="ghost" onClick={handleBack} className="mr-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">Localização</h1>
        </div>

        {/* Safety Warning */}
        <SafetyWarning />

        {/* Question */}
        <Card className="mb-6 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-center text-gray-800">
              Informe sua localização
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 text-center mb-4">
              Sua localização será usada apenas para calcular distância até hospitais
            </p>
          </CardContent>
        </Card>

        {/* GPS Option */}
        <Card className="mb-6 shadow-md border-0">
          <CardContent className="p-6">
            <Button
              onClick={handleUseGPS}
              disabled={isLoading}
              className="w-full h-16 bg-green-600 hover:bg-green-700 text-white"
              size="lg"
            >
              <div className="flex items-center justify-center w-full">
                <Navigation className="h-6 w-6 mr-3" />
                <div className="text-left">
                  <div className="text-lg font-semibold">Usar GPS</div>
                  <div className="text-sm opacity-90">Localização automática do celular</div>
                </div>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* Divider */}
        <div className="flex items-center mb-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <div className="mx-4 text-gray-500 text-sm">ou</div>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Manual Input */}
        <Card className="shadow-md border-0">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="address" className="text-sm font-medium text-gray-700">
                  Digitar CEP ou endereço
                </Label>
                <Input
                  id="address"
                  type="text"
                  placeholder="Ex: 01234-567 ou Av. Paulista, 1000"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 h-12 text-base"
                />
              </div>
              
              <Button
                onClick={handleManualLocation}
                disabled={!address.trim()}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white"
              >
                <MapPin className="h-5 w-5 mr-2" />
                Confirmar Localização
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Note */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 text-center">
            🔒 Sua privacidade é importante. Não armazenamos sua localização e usamos apenas para mostrar hospitais próximos.
          </p>
        </div>

        {/* Emergency Info */}
        <div className="mt-6">
          <SafetyWarning variant="emergency" />
        </div>
      </div>
    </div>
  );
}