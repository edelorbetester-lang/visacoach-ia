import { Button } from '@/components/ui/button';
import { Mic, MicOff, Loader2, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface AudioControlsProps {
  isRecording: boolean;
  isAnalyzing: boolean;
  hasPermission: boolean | null;
  error: string | null;
  onStartRecording: () => Promise<void>;
  onStopRecording: () => Promise<void>;
  disabled?: boolean;
}

export const AudioControls = ({
  isRecording,
  isAnalyzing,
  hasPermission,
  error,
  onStartRecording,
  onStopRecording,
  disabled = false
}: AudioControlsProps) => {
  return (
    <div className="space-y-4">
      {/* Alerta de permisos */}
      {hasPermission === false && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Permisos requeridos:</strong> Active el micrófono en la configuración de su navegador.
          </AlertDescription>
        </Alert>
      )}

      {/* Alerta de errores */}
      {error && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            <strong>Error:</strong> {error}
          </AlertDescription>
        </Alert>
      )}

      {/* Controles de grabación */}
      <div className="flex justify-center">
        <Button
          size="lg"
          variant={isRecording ? "destructive" : "default"}
          onClick={isRecording ? onStopRecording : onStartRecording}
          disabled={disabled || isAnalyzing || hasPermission === false}
          className={`px-8 ${
            isRecording 
              ? "bg-red-500 hover:bg-red-600" 
              : "gradient-primary hover:opacity-90"
          }`}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Transcribiendo...
            </>
          ) : isRecording ? (
            <>
              <MicOff className="w-5 h-5 mr-2" />
              Detener Grabación
            </>
          ) : (
            <>
              <Mic className="w-5 h-5 mr-2" />
              Grabar Respuesta
            </>
          )}
        </Button>
      </div>

      {/* Indicador de grabación activa */}
      {isRecording && (
        <div className="flex items-center justify-center p-4 bg-red-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-700 font-medium">
              🎙️ Grabando... Hable claramente hacia el micrófono
            </span>
          </div>
        </div>
      )}

      {/* Indicador de análisis */}
      {isAnalyzing && (
        <div className="flex items-center justify-center p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
            <span className="text-blue-700 font-medium">
              🤖 Analizando su respuesta con IA...
            </span>
          </div>
        </div>
      )}
    </div>
  );
};