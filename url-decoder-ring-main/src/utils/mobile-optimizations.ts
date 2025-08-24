import React, { useState, useEffect, useCallback, useRef } from 'react';

// 1. Hook para detección de dispositivo móvil
export const useDeviceDetection = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isLowEndDevice, setIsLowEndDevice] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent;
      const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
      
      // Detectar dispositivos de gama baja
      const isLowEnd = navigator.hardwareConcurrency <= 2 || 
                       (navigator as any).deviceMemory <= 2;
      
      setIsMobile(isMobile);
      setIsLowEndDevice(isLowEnd);
    };

    checkDevice();
  }, []);

  return { isMobile, isLowEndDevice };
};

// 2. Service Worker para caché inteligente
export const registerServiceWorker = () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registrado:', registration);
      })
      .catch((error) => {
        console.log('SW falló:', error);
      });
  }
};

// 3. Optimización de imágenes progresiva
export const OptimizedImage = ({ 
  src, 
  alt, 
  className,
  priority = false 
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    React.createElement("div", { className: `relative ${className}` }, 
      !isLoaded && !error && React.createElement("div", { className: "absolute inset-0 bg-gray-200 animate-pulse rounded" }),
      React.createElement("img", {
        src: src,
        alt: alt,
        loading: priority ? "eager" : "lazy",
        onLoad: () => setIsLoaded(true),
        onError: () => setError(true),
        className: `transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`
      }),
      error && React.createElement("div", { className: "absolute inset-0 bg-gray-100 flex items-center justify-center" },
        React.createElement("span", { className: "text-gray-400 text-sm" }, "Error al cargar")
      )
    )
  );
};

export const useOptimizedImage = (
  src: string, 
  options: {
    mobileWidth?: number;
    desktopWidth?: number;
    quality?: number;
    format?: 'webp' | 'jpeg';
  } = {}
) => {
  const { isMobile } = useDeviceDetection();
  const [optimizedSrc, setOptimizedSrc] = useState(src);

  useEffect(() => {
    const width = isMobile ? (options.mobileWidth || 400) : (options.desktopWidth || 800);
    const quality = options.quality || 80;
    const format = options.format || 'webp';

    if (src.includes('unsplash') || src.includes('cloudinary')) {
      const optimized = `${src}?w=${width}&q=${quality}&f=${format}&auto=format`;
      setOptimizedSrc(optimized);
    }
  }, [src, isMobile, options]);

  return optimizedSrc;
};

export const useLazyLoad = (options: IntersectionObserverInit = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasLoaded) {
          setIsVisible(true);
          setHasLoaded(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px',
        threshold: 0.1,
        ...options
      }
    );

    observer.observe(elementRef.current);

    return () => observer.disconnect();
  }, [hasLoaded, options]);

  return { elementRef, isVisible, hasLoaded };
};

export const useReducedMotion = () => {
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

export const useNetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [connectionType, setConnectionType] = useState('unknown');

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      setConnectionType(connection.effectiveType || 'unknown');
      
      connection.addEventListener('change', () => {
        setConnectionType(connection.effectiveType || 'unknown');
      });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return { 
    isOnline, 
    connectionType,
    isSlowConnection: ['slow-2g', '2g'].includes(connectionType)
  };
};