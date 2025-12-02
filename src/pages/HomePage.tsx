import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SafetyWarning from '@/components/SafetyWarning';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, Heart } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const handleServiceSelection = () => {
    navigate('/servicos');
  };

  const handleSymptomAssessment = () => {
    navigate('/sintomas');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Hospitais Próximos</h1>
          <p className="text-lg text-gray-600">Encontre o hospital ideal para sua necessidade</p>
        </div>

        {/* Safety Warning */}
        <SafetyWarning />

        {/* Main Options */}
        <div className="space-y-4 mb-8">
          <Card className="shadow-lg border-0 cursor-pointer transition-all hover:shadow-xl hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-blue-500 p-3 rounded-full text-white mr-4">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">Escolher por Tipo de Serviço</h3>
                  <p className="text-sm text-gray-600">Selecione hospital geral, especializado, SPA ou outros</p>
                </div>
              </div>
              <Button 
                onClick={handleServiceSelection}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Escolher Serviço
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 cursor-pointer transition-all hover:shadow-xl hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-green-500 p-3 rounded-full text-white mr-4">
                  <Heart className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">Avaliação de Sintomas</h3>
                  <p className="text-sm text-gray-600">Descreva seus sintomas para encontrar o hospital mais adequado</p>
                </div>
              </div>
              <Button 
                onClick={handleSymptomAssessment}
                className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white"
              >
                Avaliar Sintomas
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Emergency Info */}
        <div className="mt-6">
          <SafetyWarning variant="emergency" />
        </div>
      </div>
    </div>
  );
}