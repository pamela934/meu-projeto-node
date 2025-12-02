import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import SafetyWarning from '@/components/SafetyWarning';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, MapPin, Navigation, Filter, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { hospitals, getHospitalsByType, calculateDistance, getTypeColor, getTypeEmoji, Hospital } from '@/data/hospitals';

interface UserLocation {
  latitude: number;
  longitude: number;
}

export default function MapPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const serviceType = location.state?.serviceType || 'geral';
  const userLocation = location.state?.userLocation as UserLocation;
  const userAddress = location.state?.userAddress;
  
  const [filteredHospitals, setFilteredHospitals] = useState(hospitals);
  const [showLegend, setShowLegend] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Filter hospitals by selected service type
    const filtered = getHospitalsByType(serviceType);
    
    // Sort by distance if user location is available
    if (userLocation) {
      filtered.sort((a, b) => {
        const distA = calculateDistance(userLocation.latitude, userLocation.longitude, a.latitude, a.longitude);
        const distB = calculateDistance(userLocation.latitude, userLocation.longitude, b.latitude, b.longitude);
        return distA - distB;
      });
    }
    
    setFilteredHospitals(filtered);
  }, [serviceType, userLocation]);

  const handleBack = () => {
    navigate('/localizacao', { state: { serviceType } });
  };

  const handleHospitalClick = (hospitalId: string) => {
    navigate(`/hospital/${hospitalId}`, { 
      state: { 
        userLocation,
        userAddress,
        serviceType
      }
    });
  };

  const toggleFavorite = (hospitalId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    const newFavorites = new Set(favorites);
    if (newFavorites.has(hospitalId)) {
      newFavorites.delete(hospitalId);
    } else {
      newFavorites.add(hospitalId);
    }
    setFavorites(newFavorites);
  };

  const getDistanceText = (hospital: Hospital): string => {
    if (!userLocation) return '';
    const distance = calculateDistance(userLocation.latitude, userLocation.longitude, hospital.latitude, hospital.longitude);
    return `${distance.toFixed(1)} km`;
  };

  const openGoogleMaps = (hospital: Hospital) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${hospital.latitude},${hospital.longitude}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pt-4">
          <Button variant="ghost" onClick={handleBack} className="mr-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold text-gray-900 flex-1 text-center">Hospitais Próximos</h1>
          <Button variant="ghost" onClick={() => setShowLegend(!showLegend)}>
            <Filter className="h-5 w-5" />
          </Button>
        </div>

        {/* Safety Warning */}
        <SafetyWarning />

        {/* Location Info */}
        {userLocation && (
          <Card className="mb-4 shadow-sm">
            <CardContent className="p-3">
              <div className="flex items-center text-sm text-gray-600">
                <Navigation className="h-4 w-4 mr-2 text-green-600" />
                <span>Localização atual: GPS</span>
              </div>
            </CardContent>
          </Card>
        )}

        {userAddress && (
          <Card className="mb-4 shadow-sm">
            <CardContent className="p-3">
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                <span>Endereço: {userAddress}</span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Legend */}
        {showLegend && (
          <Card className="mb-4 shadow-sm">
            <CardContent className="p-3">
              <h3 className="text-sm font-semibold mb-2">Legenda:</h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                  <span>Geral 🏥</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <span>Especializado ❤️</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                  <span>SPA 💜</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span>Outro 🟩</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Hospital List */}
        <div className="space-y-3">
          {filteredHospitals.map((hospital) => (
            <Card 
              key={hospital.id} 
              className="shadow-md border-0 cursor-pointer transition-all hover:shadow-lg"
              onClick={() => handleHospitalClick(hospital.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-lg mr-2">{getTypeEmoji(hospital.type)}</span>
                      <h3 className="font-semibold text-gray-900">{hospital.name}</h3>
                    </div>
                    
                    <div className="space-y-1 text-sm text-gray-600">
                      <p className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {hospital.address}
                      </p>
                      <p>📞 {hospital.phone}</p>
                      <p>🕒 {hospital.hours}</p>
                      {hospital.description && (
                        <p className="text-xs text-gray-500">{hospital.description}</p>
                      )}
                    </div>

                    {userLocation && (
                      <div className="mt-2">
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                          📍 {getDistanceText(hospital)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-end space-y-2 ml-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => toggleFavorite(hospital.id, e)}
                      className="p-1 h-6"
                    >
                      <Star 
                        className={`h-4 w-4 ${favorites.has(hospital.id) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} 
                      />
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        openGoogleMaps(hospital);
                      }}
                      className="text-xs h-6"
                    >
                      Rota
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredHospitals.length === 0 && (
          <Card className="text-center p-6">
            <CardContent>
              <p className="text-gray-500">Nenhum hospital encontrado para esta categoria.</p>
            </CardContent>
          </Card>
        )}

        {/* Emergency Info */}
        <div className="mt-6">
          <SafetyWarning variant="emergency" />
        </div>
      </div>
    </div>
  );
}