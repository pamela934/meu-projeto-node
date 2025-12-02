import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SafetyWarning from '@/components/SafetyWarning';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, Heart, Stethoscope, Plus } from 'lucide-react';

const serviceTypes = [
  {
    id: 'geral',
    name: 'Hospital Geral',
    description: 'Atendimento geral e emergências',
    icon: Building2,
    color: 'bg-blue-500'
  },
  {
    id: 'especializado',
    name: 'Especializado',
    description: 'Cardiologia, pediatria, etc.',
    icon: Heart,
    color: 'bg-red-500'
  },
  {
    id: 'spa',
    name: 'SPA',
    description: 'Serviço de Pronto Atendimento',
    icon: Stethoscope,
    color: 'bg-purple-500'
  },
  {
    id: 'outro',
    name: 'Outros',
    description: 'Clínicas e outros serviços',
    icon: Plus,
    color: 'bg-green-500'
  }
];

export default function ServiceSelection() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/');
  };

  const handleServiceSelect = (serviceType: string) => {
    navigate('/localizacao', { state: { serviceType } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6 pt-4">
          <Button variant="ghost" onClick={handleBack} className="mr-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">Tipo de Serviço</h1>
        </div>

        {/* Safety Warning */}
        <SafetyWarning />

        {/* Question */}
        <Card className="mb-6 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-center text-gray-800">
              Que tipo de serviço você precisa?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 text-center">
              Escolha a categoria que melhor atende sua necessidade
            </p>
          </CardContent>
        </Card>

        {/* Service Options */}
        <div className="space-y-4">
          {serviceTypes.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.id}
                className="shadow-md border-0 cursor-pointer transition-all hover:shadow-lg hover:scale-105"
                onClick={() => handleServiceSelect(service.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className={`${service.color} p-3 rounded-full text-white mr-4`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg">{service.name}</h3>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Emergency Info */}
        <div className="mt-6">
          <SafetyWarning variant="emergency" />
        </div>
      </div>
    </div>
  );
}