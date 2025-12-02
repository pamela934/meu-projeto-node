import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SafetyWarning from '@/components/SafetyWarning';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Clock, Globe, Navigation, Star } from 'lucide-react';
import { useState } from 'react';
import { hospitals, getTypeEmoji } from '@/data/hospitals';

export default function HospitalDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  
  const hospital = hospitals.find(h => h.id === id);

  const handleBack = () => {
    navigate('/mapa', { state: location.state });
  };

  const toggleFavorite = () => {
    if (!hospital) return;
    const newFavorites = new Set(favorites);
    if (newFavorites.has(hospital.id)) {
      newFavorites.delete(hospital.id);
    } else {
      newFavorites.add(hospital.id);
    }
    setFavorites(newFavorites);
  };

  const openGoogleMaps = () => {
    if (!hospital) return;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${hospital.latitude},${hospital.longitude}`;
    window.open(url, '_blank');
  };

  const makePhoneCall = () => {
    if (!hospital) return;
    window.open(`tel:${hospital.phone}`, '_self');
  };

  const openWebsite = () => {
    if (hospital?.website) {
      window.open(hospital.website, '_blank');
    }
  };

  if (!hospital) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-md mx-auto">
          <Button variant="ghost" onClick={handleBack} className="mb-4">
            <ArrowLeft className="h-5 w-5 mr-2" />
            Voltar
          </Button>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-gray-500">Hospital não encontrado.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pt-4">
          <Button variant="ghost" onClick={handleBack} className="mr-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold text-gray-900 flex-1 text-center">Detalhes</h1>
          <Button variant="ghost" onClick={toggleFavorite} className="p-2">
            <Star 
              className={`h-5 w-5 ${favorites.has(hospital.id) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} 
            />
          </Button>
        </div>

        {/* Safety Warning */}
        <SafetyWarning />

        {/* Hospital Info Card */}
        <Card className="shadow-lg border-0 mb-4">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl text-gray-900 flex items-center">
                <span className="text-2xl mr-3">{getTypeEmoji(hospital.type)}</span>
                {hospital.name}
              </CardTitle>
            </div>
            {hospital.description && (
              <p className="text-sm text-gray-600 mt-1">{hospital.description}</p>
            )}
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Address */}
            <div className="flex items-start">
              <MapPin className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">Endereço</p>
                <p className="text-gray-600">{hospital.address}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start">
              <Phone className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">Telefone</p>
                <p className="text-gray-600">{hospital.phone}</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start">
              <Clock className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">Horário de Funcionamento</p>
                <p className="text-gray-600">{hospital.hours}</p>
              </div>
            </div>

            {/* Website (if available) */}
            {hospital.website && (
              <div className="flex items-start">
                <Globe className="h-5 w-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Website</p>
                  <p className="text-gray-600 truncate">{hospital.website}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Button 
            onClick={openGoogleMaps}
            className="h-12 bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Navigation className="h-4 w-4 mr-2" />
            Traçar Rota
          </Button>
          
          <Button 
            onClick={makePhoneCall}
            className="h-12 bg-green-600 hover:bg-green-700 text-white"
          >
            <Phone className="h-4 w-4 mr-2" />
            Ligar
          </Button>
        </div>

        {hospital.website && (
          <Button 
            onClick={openWebsite}
            variant="outline"
            className="w-full h-12 mb-4"
          >
            <Globe className="h-4 w-4 mr-2" />
            Visitar Site
          </Button>
        )}

        {/* Additional Info */}
        <Card className="shadow-sm border-0">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Informações Adicionais</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Este hospital está na categoria: <strong>{hospital.type}</strong></p>
              <p>• Verifique o horário de funcionamento antes de visitar</p>
              <p>• Em caso de emergência, ligue para o SAMU (192)</p>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Info */}
        <div className="mt-6">
          <SafetyWarning variant="emergency" />
        </div>
      </div>
    </div>
  );
}