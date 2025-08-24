import { useCallback, useState, useRef, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';
import { RateLimiter } from '@/utils/input-sanitization';

/**
 * Enhanced audio recording hook with security measures
 */
export const useSecureAudioRecording = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [transcription, setTranscription] = useState<string>('');
  
  const serviceRef = useRef<any>(null);
  const rateLimiter = useRef(new RateLimiter(5, 60000)); // 5 requests per minute

  // Security: Check if we're in a secure context
  const isSecureContext = window.isSecureContext;

  const initializeService = useCallback(async () => {
    if (!isSecureContext) {
      setError('Se requiere HTTPS para usar el micrófono');
      return;
    }

    try {
      // Dynamic import to avoid loading in non-secure contexts
      const { AudioRecordingService } = await import('@/services/AudioRecordingService');
      
      if (!AudioRecordingService.isSupported()) {
        throw new Error('Grabación de audio no soportada en este navegador');
      }

      const service = new AudioRecordingService();
      await service.requestPermissions();
      
      serviceRef.current = service;
      setHasPermission(true);
      setError(null);
    } catch (err: any) {
      console.error('Error initializing audio service:', err);
      setError(err.message || 'Error al inicializar grabación de audio');
      setHasPermission(false);
    }
  }, [isSecureContext]);

  const startRecording = useCallback(async () => {
    if (!serviceRef.current || !hasPermission) {
      await initializeService();
      return;
    }

    // Rate limiting check
    const clientId = 'audio-recording'; // In production, use user ID
    if (!rateLimiter.current.isAllowed(clientId)) {
      setError('Demasiadas solicitudes. Espere antes de grabar nuevamente.');
      return;
    }

    try {
      setIsRecording(true);
      setError(null);
      await serviceRef.current.startRecording();
      
      // Security: Set maximum recording time
      setTimeout(() => {
        if (isRecording) {
          stopRecording();
          toast({
            title: "Grabación detenida",
            description: "Se alcanzó el tiempo máximo de grabación (2 minutos)",
            variant: "default"
          });
        }
      }, 120000); // 2 minutes max
      
    } catch (err: any) {
      console.error('Error starting recording:', err);
      setError(err.message || 'Error al iniciar grabación');
      setIsRecording(false);
    }
  }, [hasPermission, initializeService, isRecording]);

  const stopRecording = useCallback(async () => {
    if (!serviceRef.current || !isRecording) return;

    try {
      setIsRecording(false);
      setIsAnalyzing(true);
      setError(null);

      const result = await serviceRef.current.stopRecording();
      
      if (result.text) {
        setTranscription(result.text);
        toast({
          title: "Transcripción completada",
          description: "Su respuesta ha sido procesada exitosamente",
          variant: "default"
        });
      }
    } catch (err: any) {
      console.error('Error stopping recording:', err);
      setError(err.message || 'Error al procesar grabación');
      toast({
        title: "Error en transcripción",
        description: "Intente grabar nuevamente",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  }, [isRecording]);

  const reset = useCallback(() => {
    if (serviceRef.current) {
      serviceRef.current.cleanup();
    }
    
    setIsRecording(false);
    setIsAnalyzing(false);
    setError(null);
    setTranscription('');
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (serviceRef.current) {
        serviceRef.current.cleanup();
      }
    };
  }, []);

  // Security warning for non-HTTPS contexts
  useEffect(() => {
    if (!isSecureContext) {
      toast({
        title: "Contexto inseguro detectado",
        description: "Para usar el micrófono, acceda al sitio vía HTTPS",
        variant: "destructive"
      });
    }
  }, [isSecureContext]);

  return {
    isRecording,
    isAnalyzing,
    hasPermission,
    error,
    transcription,
    initializeService,
    startRecording,
    stopRecording,
    reset,
    remainingRequests: rateLimiter.current.getRemainingRequests('audio-recording'),
    isSecureContext
  };
};