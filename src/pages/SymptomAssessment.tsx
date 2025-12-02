import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import SafetyWarning from '@/components/SafetyWarning';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Clock, MapPin, Star } from 'lucide-react';
import { useState } from 'react';

const symptoms = [
  { id: 'chest-pain', name: 'Dor no Peito', emoji: '🔵', urgency: 'alta' },
  { id: 'headache', name: 'Dor de Cabeça', emoji: '🔵', urgency: 'media' },
  { id: 'abdominal-pain', name: 'Dor Abdominal', emoji: '🔵', urgency: 'media' },
  { id: 'trauma', name: 'Trauma / Queda', emoji: '🔵', urgency: 'alta' },
  { id: 'fever', name: 'Febre / Mal-estar', emoji: '🔵', urgency: 'media' },
  { id: 'bleeding', name: 'Corte / Sangramento', emoji: '🔵', urgency: 'alta' },
  { id: 'child-symptoms', name: 'Sintomas em Criança', emoji: '🔵', urgency: 'alta' },
  { id: 'other', name: 'Outros', emoji: '🔵', urgency: 'baixa' }
];

const intensityOptions = [
  { id: 'leve', name: 'Leve' },
  { id: 'moderado', name: 'Moderado' },
  { id: 'forte', name: 'Forte' }
];

const urgencyOptions = [
  { id: 'baixa', name: 'Baixa' },
  { id: 'media', name: 'Média' },
  { id: 'alta', name: 'Alta' }
];

const preferenceOptions = [
  { id: 'proximo', name: 'Mais próximo', icon: MapPin },
  { id: 'fila', name: 'Menor fila', icon: Clock },
  { id: 'avaliacao', name: 'Melhor avaliação', icon: Star }
];

export default function SymptomAssessment() {
  const navigate = useNavigate();
  const [selectedSymptom, setSelectedSymptom] = useState('');
  const [intensity, setIntensity] = useState('');
  const [urgency, setUrgency] = useState('');
  const [preference, setPreference] = useState('');

  const handleBack = () => {
    navigate('/');
  };

  const handleFindHospitals = () => {
    if (!selectedSymptom) return;

    // Determine the best service type based on symptom
    let serviceType = 'geral';
    const symptom = symptoms.find(s => s.id === selectedSymptom);
    
    if (symptom) {
      switch (symptom.id) {
        case 'chest-pain':
        case 'trauma':
        case 'bleeding':
        case 'child-symptoms':
          serviceType = 'especializado';
          break;
        case 'fever':
        case 'headache':
        case 'abdominal-pain':
          serviceType = 'spa';
          break;
        default:
          serviceType = 'geral';
      }
    }

    navigate('/localizacao', { 
      state: { 
        serviceType,
        symptomData: {
          symptom: selectedSymptom,
          intensity,
          urgency,
          preference
        }
      }
    });
  };

  const isFormComplete = selectedSymptom && intensity && urgency && preference;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6 pt-4">
          <Button variant="ghost" onClick={handleBack} className="mr-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">Avaliação de Sintomas</h1>
        </div>

        {/* Safety Warning */}
        <SafetyWarning />

        {/* Symptom Selection */}
        <Card className="mb-6 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-gray-800">
              Qual opção descreve melhor seu problema?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {symptoms.map((symptom) => (
              <Button
                key={symptom.id}
                variant={selectedSymptom === symptom.id ? "default" : "outline"}
                className={`w-full h-14 justify-start text-base ${
                  selectedSymptom === symptom.id 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700'
                }`}
                onClick={() => setSelectedSymptom(symptom.id)}
              >
                <span className="text-lg mr-3">{symptom.emoji}</span>
                {symptom.name}
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Intensity */}
        <Card className="mb-6 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-gray-800 flex items-center">
              <Heart className="h-5 w-5 mr-2 text-red-500" />
              Intensidade:
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={intensity} onValueChange={setIntensity} className="grid grid-cols-3 gap-2">
              {intensityOptions.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.id} id={`intensity-${option.id}`} />
                  <Label htmlFor={`intensity-${option.id}`} className="text-sm cursor-pointer">
                    {option.name}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Urgency */}
        <Card className="mb-6 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-gray-800 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-amber-500" />
              Urgência:
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={urgency} onValueChange={setUrgency} className="grid grid-cols-3 gap-2">
              {urgencyOptions.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.id} id={`urgency-${option.id}`} />
                  <Label htmlFor={`urgency-${option.id}`} className="text-sm cursor-pointer">
                    {option.name}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Preference */}
        <Card className="mb-6 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-gray-800">
              🎯 Preferência de atendimento:
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {preferenceOptions.map((option) => {
              const IconComponent = option.icon;
              return (
                <Button
                  key={option.id}
                  variant={preference === option.id ? "default" : "outline"}
                  className={`w-full h-14 justify-start text-base ${
                    preference === option.id 
                      ? 'bg-green-600 text-white' 
                      : 'bg-white text-gray-700'
                  }`}
                  onClick={() => setPreference(option.id)}
                >
                  <IconComponent className="h-5 w-5 mr-3" />
                  {option.name}
                </Button>
              );
            })}
          </CardContent>
        </Card>

        {/* Find Hospitals Button */}
        <Button
          onClick={handleFindHospitals}
          disabled={!isFormComplete}
          className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold"
          size="lg"
        >
          Buscar hospitais
        </Button>

        {/* Emergency Info */}
        <div className="mt-6">
          <SafetyWarning variant="emergency" />
        </div>
      </div>
    </div>
  );
}