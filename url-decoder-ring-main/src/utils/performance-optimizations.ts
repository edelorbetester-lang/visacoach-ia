import { useState, useEffect } from 'react';

export interface DeviceCapabilities {
  isLowEndDevice: boolean;
  hasSlowConnection: boolean;
  supportedAudioFormats: string[];
  maxRecommendedQuality: 'low' | 'medium' | 'high';
}

export interface AudioOptimizationSettings {
  audioBitsPerSecond: number;
  sampleRate: number;
  recordingInterval: number;
  mimeType: string;
}

// Hook para detectar capacidades del dispositivo
export const useDeviceCapabilities = (): DeviceCapabilities => {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>({
    isLowEndDevice: false,
    hasSlowConnection: false,
    supportedAudioFormats: [],
    maxRecommendedQuality: 'high'
  });

  useEffect(() => {
    const detectCapabilities = async () => {
      // Detectar dispositivo de gama baja
      const isLowEndDevice = 
        navigator.hardwareConcurrency <= 2 || 
        (navigator as any).deviceMemory <= 2 ||
        /android.*version\/[1-4]\./.test(navigator.userAgent.toLowerCase());

      // Detectar calidad de conexión
      const hasSlowConnection = await detectNetworkQuality() === 'slow';

      // Detectar formatos de audio soportados
      const supportedAudioFormats = getSupportedAudioFormats();

      // Determinar calidad máxima recomendada
      let maxRecommendedQuality: 'low' | 'medium' | 'high' = 'high';
      if (isLowEndDevice || hasSlowConnection) {
        maxRecommendedQuality = 'low';
      } else if (isLowEndDevice || hasSlowConnection) {
        maxRecommendedQuality = 'medium';
      }

      setCapabilities({
        isLowEndDevice,
        hasSlowConnection,
        supportedAudioFormats,
        maxRecommendedQuality
      });
    };

    detectCapabilities();
  }, []);

  return capabilities;
};

// Optimizar configuración de audio según el dispositivo
export const optimizeAudioSettings = (capabilities: DeviceCapabilities): AudioOptimizationSettings => {
  const baseSettings = {
    high: {
      audioBitsPerSecond: 32000,
      sampleRate: 44100,
      recordingInterval: 100,
      mimeType: 'audio/webm;codecs=opus'
    },
    medium: {
      audioBitsPerSecond: 16000,
      sampleRate: 22050,
      recordingInterval: 150,
      mimeType: 'audio/webm;codecs=opus'
    },
    low: {
      audioBitsPerSecond: 12000,
      sampleRate: 16000,
      recordingInterval: 200,
      mimeType: 'audio/webm'
    }
  };

  const settings = baseSettings[capabilities.maxRecommendedQuality];
  
  // Ajustar MIME type según compatibilidad
  if (!capabilities.supportedAudioFormats.includes(settings.mimeType)) {
    settings.mimeType = capabilities.supportedAudioFormats[0] || 'audio/webm';
  }

  return settings;
};

// Detectar calidad de red
export const detectNetworkQuality = async (): Promise<'slow' | 'medium' | 'fast'> => {
  const startTime = Date.now();
  
  try {
    // Usar connection API si está disponible
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      const effectiveType = connection.effectiveType;
      
      if (['slow-2g', '2g'].includes(effectiveType)) return 'slow';
      if (['3g'].includes(effectiveType)) return 'medium';
      return 'fast';
    }

    // Fallback: test de velocidad simple
    await fetch('/favicon.ico', { 
      cache: 'no-cache',
      mode: 'no-cors'
    });
    
    const loadTime = Date.now() - startTime;
    
    if (loadTime > 1000) return 'slow';
    if (loadTime > 500) return 'medium';
    return 'fast';
  } catch {
    return 'slow';
  }
};

// Obtener formatos de audio soportados
export const getSupportedAudioFormats = (): string[] => {
  if (!window.MediaRecorder) return [];

  const formats = [
    'audio/webm;codecs=opus',
    'audio/webm;codecs=vp8,opus',
    'audio/webm',
    'audio/mp4;codecs=mp4a.40.2',
    'audio/mp4',
    'audio/mpeg',
    'audio/ogg;codecs=vorbis',
    'audio/wav'
  ];

  return formats.filter(format => MediaRecorder.isTypeSupported(format));
};

// Monitoreo de performance en tiempo real
export const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    memoryUsage: 0,
    cpuUsage: 0,
    isThrottled: false
  });

  useEffect(() => {
    const monitor = () => {
      // Monitorear memoria si está disponible
      if ((performance as any).memory) {
        const memory = (performance as any).memory;
        const memoryUsage = (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100;
        
        setMetrics(prev => ({
          ...prev,
          memoryUsage,
          isThrottled: memoryUsage > 80
        }));
      }
    };

    const interval = setInterval(monitor, 5000); // Check every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return metrics;
};

// Limpiar recursos automáticamente
export const useResourceCleanup = () => {
  useEffect(() => {
    const cleanup = () => {
      // Limpiar Service Workers antiguos
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(registrations => {
          registrations.forEach(registration => {
            if (registration.scope.includes('old-version')) {
              registration.unregister();
            }
          });
        });
      }

      // Limpiar caché excesivo
      if ('caches' in window) {
        caches.keys().then(cacheNames => {
          cacheNames.forEach(cacheName => {
            if (cacheName.includes('temp') || cacheName.includes('old')) {
              caches.delete(cacheName);
            }
          });
        });
      }
    };

    // Limpiar cuando la página se enfoca (usuario regresa)
    window.addEventListener('focus', cleanup);
    
    return () => {
      window.removeEventListener('focus', cleanup);
    };
  }, []);
};

// Optimización de imágenes dinámicas
export const getOptimizedImageUrl = (
  baseUrl: string, 
  capabilities: DeviceCapabilities,
  targetWidth: number = 400
): string => {
  if (!baseUrl) return '';

  // Reducir calidad para dispositivos de gama baja
  const quality = capabilities.isLowEndDevice ? 60 : 80;
  const width = capabilities.isLowEndDevice ? 
    Math.min(targetWidth, 300) : targetWidth;

  // Si la URL soporta parámetros de optimización
  if (baseUrl.includes('unsplash.com') || baseUrl.includes('cloudinary.com')) {
    const separator = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${separator}w=${width}&q=${quality}&f=auto`;
  }

  return baseUrl;
};

// Configuración de lazy loading adaptivo
export const getLazyLoadingConfig = (capabilities: DeviceCapabilities) => {
  return {
    rootMargin: capabilities.isLowEndDevice ? '200px' : '50px',
    threshold: capabilities.isLowEndDevice ? 0.01 : 0.1,
    loadingStrategy: capabilities.hasSlowConnection ? 'eager' : 'lazy'
  };
};

// Detectar si el usuario prefiere movimiento reducido
export const usePrefersReducedMotion = (): boolean => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersReducedMotion;
};

// Throttling inteligente de funciones
export const createIntelligentThrottle = <T extends (...args: any[]) => any>(
  func: T,
  baseWait: number,
  capabilities: DeviceCapabilities
): T => {
  // Aumentar el throttling para dispositivos lentos
  const wait = capabilities.isLowEndDevice ? baseWait * 2 : baseWait;
  
  let timeoutId: NodeJS.Timeout | null = null;
  let lastCallTime = 0;

  return ((...args: Parameters<T>) => {
    const now = Date.now();
    
    if (now - lastCallTime >= wait) {
      lastCallTime = now;
      return func(...args);
    } else {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        lastCallTime = Date.now();
        func(...args);
      }, wait - (now - lastCallTime));
    }
  }) as T;
};

// Configuración de caché inteligente
export const cacheConfig = {
  // Estrategias por tipo de contenido
  strategies: {
    audio: 'network-first', // Siempre intentar red primero para transcripciones
    static: 'cache-first',  // Assets estáticos desde caché
    api: 'network-first',   // APIs con fallback a caché
    images: 'cache-first'   // Imágenes desde caché
  },
  
  // TTL por tipo
  ttl: {
    audio: 0,              // No cachear audio
    static: 7 * 24 * 60 * 60 * 1000, // 7 días
    api: 5 * 60 * 1000,    // 5 minutos
    images: 24 * 60 * 60 * 1000 // 24 horas
  }
};