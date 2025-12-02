import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, Phone } from 'lucide-react';

interface SafetyWarningProps {
  variant?: 'default' | 'emergency';
}

export default function SafetyWarning({ variant = 'default' }: SafetyWarningProps) {
  if (variant === 'emergency') {
    return (
      <Alert className="bg-red-50 border-red-200 mb-4">
        <AlertTriangle className="h-4 w-4 text-red-600" />
        <AlertDescription className="text-red-800">
          <strong>EMERGÊNCIA:</strong> Em caso de emergência grave, ligue para o SAMU (192) ou vá ao hospital mais próximo imediatamente.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert className="bg-amber-50 border-amber-200 mb-4">
      <AlertTriangle className="h-4 w-4 text-amber-600" />
      <AlertDescription className="text-amber-800">
        <strong>AVISO IMPORTANTE:</strong> Este app não faz diagnóstico médico e não substitui avaliação médica. 
        Ele apenas sugere hospitais próximos com base na sua localização e tipo de serviço escolhido.
      </AlertDescription>
    </Alert>
  );
}