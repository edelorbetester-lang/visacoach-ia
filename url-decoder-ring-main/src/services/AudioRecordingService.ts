import { useState, useCallback, useRef } from 'react';

export interface AudioRecordingConfig {
  maxDuration: number;
  sampleRate: number;
  audioBitsPerSecond: number;
  mimeType: string;
}

export interface TranscriptionResult {
  text: string;
  confidence: number;
  language: string;
  duration: number;
}

export class AudioRecordingError extends Error {
  code: 'PERMISSION_DENIED' | 'NOT_SUPPORTED' | 'RECORDING_ERROR' | 'TRANSCRIPTION_ERROR' | 'NETWORK_ERROR';
  details?: string;

  constructor(config: {
    code: 'PERMISSION_DENIED' | 'NOT_SUPPORTED' | 'RECORDING_ERROR' | 'TRANSCRIPTION_ERROR' | 'NETWORK_ERROR';
    message: string;
    details?: string;
  }) {
    super(config.message);
    this.name = 'AudioRecordingError';
    this.code = config.code;
    this.details = config.details;
  }
}

export class AudioRecordingService {
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private stream: MediaStream | null = null;
  // ⚠️ SECURITY WARNING: API keys should be handled via backend proxy
  // This is a temporary implementation - use Supabase Edge Functions for production
  private static readonly OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

  private static readonly DEFAULT_CONFIG: AudioRecordingConfig = {
    maxDuration: 120000, // 2 minutos
    sampleRate: 16000,
    audioBitsPerSecond: 16000,
    mimeType: 'audio/webm;codecs=opus'
  };

  // Verificar compatibilidad del navegador
  static isSupported(): boolean {
    return !!(navigator.mediaDevices && 
             navigator.mediaDevices.getUserMedia && 
             window.MediaRecorder);
  }

  // Solicitar permisos de micrófono
  async requestPermissions(): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch (error) {
      console.error('Permission denied:', error);
      return false;
    }
  }

  // Verificar estado de permisos
  async checkPermissions(): Promise<'granted' | 'denied' | 'prompt'> {
    try {
      const permissionStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
      return permissionStatus.state;
    } catch {
      // Fallback para navegadores que no soportan permissions API
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach(track => track.stop());
        return 'granted';
      } catch {
        return 'denied';
      }
    }
  }

  // Iniciar grabación
  async startRecording(config: Partial<AudioRecordingConfig> = {}): Promise<void> {
    const finalConfig = { ...AudioRecordingService.DEFAULT_CONFIG, ...config };

    if (!AudioRecordingService.isSupported()) {
      throw new AudioRecordingError({
        code: 'NOT_SUPPORTED',
        message: 'La grabación de audio no es compatible con este navegador',
        details: 'Pruebe con Chrome, Firefox o Safari actualizado'
      });
    }

    try {
      // Configuración optimizada para dispositivos móviles
      const constraints: MediaStreamConstraints = {
        audio: {
          sampleRate: finalConfig.sampleRate,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        }
      };

      this.stream = await navigator.mediaDevices.getUserMedia(constraints);
      this.audioChunks = [];

      // Configurar MediaRecorder
      const options: MediaRecorderOptions = {
        mimeType: this.getSupportedMimeType(),
        audioBitsPerSecond: finalConfig.audioBitsPerSecond
      };

      this.mediaRecorder = new MediaRecorder(this.stream, options);

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      this.mediaRecorder.onerror = (event) => {
        console.error('MediaRecorder error:', event);
        throw new AudioRecordingError({
          code: 'RECORDING_ERROR',
          message: 'Error durante la grabación',
          details: 'Intente reiniciar la grabación'
        });
      };

      this.mediaRecorder.start(100); // Recopilar datos cada 100ms

      // Auto-detener después de la duración máxima
      setTimeout(() => {
        if (this.mediaRecorder?.state === 'recording') {
          this.stopRecording();
        }
      }, finalConfig.maxDuration);

    } catch (error: any) {
      if (error.name === 'NotAllowedError') {
        throw new AudioRecordingError({
          code: 'PERMISSION_DENIED',
          message: 'Permisos de micrófono denegados',
          details: 'Active el micrófono en la configuración de su navegador'
        });
      }
      
      throw new AudioRecordingError({
        code: 'RECORDING_ERROR',
        message: 'No se pudo iniciar la grabación',
        details: error.message
      });
    }
  }

  // Detener grabación
  async stopRecording(): Promise<Blob> {
    return new Promise((resolve, reject) => {
      if (!this.mediaRecorder || this.mediaRecorder.state !== 'recording') {
        reject(new AudioRecordingError({
          code: 'RECORDING_ERROR',
          message: 'No hay grabación activa',
          details: 'Inicie una grabación antes de detenerla'
        }));
        return;
      }

      this.mediaRecorder.onstop = () => {
        const audioBlob = new Blob(this.audioChunks, { 
          type: this.getSupportedMimeType() 
        });
        
        // Limpiar recursos
        this.cleanup();
        resolve(audioBlob);
      };

      this.mediaRecorder.stop();
    });
  }

  // Transcribir audio usando OpenAI Whisper
  async transcribeAudio(audioBlob: Blob): Promise<TranscriptionResult> {
    if (!AudioRecordingService.OPENAI_API_KEY) {
      throw new AudioRecordingError({
        code: 'TRANSCRIPTION_ERROR',
        message: 'Clave API de OpenAI no configurada',
        details: 'Para seguridad, configure un proxy backend usando Supabase Edge Functions'
      });
    }

    // Validate audio file
    const audioFile = new File([audioBlob], 'recording.webm', { type: 'audio/webm' });
    const validation = validateAudioFile(audioFile);
    if (!validation.valid) {
      throw new AudioRecordingError({
        code: 'INVALID_AUDIO',
        message: 'Archivo de audio inválido',
        details: validation.error || 'Formato de audio no soportado'
      });
    }

    try {
      const formData = new FormData();
      formData.append('file', audioBlob, 'audio.webm');
      formData.append('model', 'whisper-1');
      formData.append('language', 'es'); // Español
      formData.append('prompt', 'Esta es una respuesta a una pregunta de entrevista consular para visa estadounidense. El hablante es dominicano.');

      const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${AudioRecordingService.OPENAI_API_KEY}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new AudioRecordingError({
          code: 'TRANSCRIPTION_ERROR',
          message: 'Error en la transcripción',
          details: errorData?.error?.message || `HTTP ${response.status}`
        });
      }

      const result = await response.json();
      
      return {
        text: result.text || '',
        confidence: 0.9, // OpenAI no proporciona confianza, usar valor por defecto
        language: 'es',
        duration: audioBlob.size / 1000 // Estimación aproximada
      };

    } catch (error: any) {
      if (error instanceof AudioRecordingError) {
        throw error;
      }

      throw new AudioRecordingError({
        code: 'NETWORK_ERROR',
        message: 'Error de conexión durante la transcripción',
        details: 'Verifique su conexión a internet e intente de nuevo'
      });
    }
  }

  // Obtener tipo MIME soportado
  private getSupportedMimeType(): string {
    const types = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/mp3'
    ];

    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    }

    return 'audio/webm'; // Fallback
  }

  // Limpiar recursos
  private cleanup(): void {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    
    this.mediaRecorder = null;
    this.audioChunks = [];
  }

  // Obtener estado actual
  getRecordingState(): RecordingState {
    if (!this.mediaRecorder) return 'inactive';
    return this.mediaRecorder.state as RecordingState;
  }
}

type RecordingState = 'inactive' | 'recording' | 'paused';

// Hook React para usar el servicio de grabación
export const useAudioRecording = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [transcription, setTranscription] = useState<TranscriptionResult | null>(null);
  
  const serviceRef = useRef<AudioRecordingService | null>(null);

  // Inicializar servicio
  const initializeService = useCallback(async () => {
    if (!AudioRecordingService.isSupported()) {
      setError('La grabación de audio no es compatible con este navegador');
      return false;
    }

    serviceRef.current = new AudioRecordingService();
    
    try {
      const permissionStatus = await serviceRef.current.checkPermissions();
      setHasPermission(permissionStatus === 'granted');
      
      if (permissionStatus === 'prompt') {
        const granted = await serviceRef.current.requestPermissions();
        setHasPermission(granted);
      }
      
      return true;
    } catch (err) {
      setError('Error al verificar permisos de micrófono');
      return false;
    }
  }, []);

  // Iniciar grabación
  const startRecording = useCallback(async () => {
    if (!serviceRef.current) {
      const initialized = await initializeService();
      if (!initialized) return;
    }

    try {
      setError(null);
      setIsRecording(true);
      await serviceRef.current!.startRecording();
    } catch (err: any) {
      setError(err.message || 'Error al iniciar grabación');
      setIsRecording(false);
    }
  }, [initializeService]);

  // Detener grabación y transcribir
  const stopRecording = useCallback(async () => {
    if (!serviceRef.current || !isRecording) return;

    try {
      setIsAnalyzing(true);
      const audioBlob = await serviceRef.current.stopRecording();
      const result = await serviceRef.current.transcribeAudio(audioBlob);
      
      setTranscription(result);
      setIsRecording(false);
      return result;
    } catch (err: any) {
      setError(err.message || 'Error al procesar grabación');
      return null;
    } finally {
      setIsAnalyzing(false);
      setIsRecording(false);
    }
  }, [isRecording]);

  // Limpiar estado
  const reset = useCallback(() => {
    setError(null);
    setTranscription(null);
    setIsRecording(false);
    setIsAnalyzing(false);
  }, []);

  return {
    isRecording,
    isAnalyzing,
    hasPermission,
    error,
    transcription,
    startRecording,
    stopRecording,
    reset,
    initializeService,
    isSupported: AudioRecordingService.isSupported()
  };
};