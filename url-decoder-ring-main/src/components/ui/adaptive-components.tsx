import React from 'react';
import { useDeviceDetection, useReducedMotion, useLazyLoad, useOptimizedImage } from '@/utils/mobile-optimizations';

export const AdaptiveComponent = ({ 
  children, 
  mobileComponent, 
  lowEndComponent 
}: {
  children: React.ReactNode;
  mobileComponent?: React.ReactNode;
  lowEndComponent?: React.ReactNode;
}) => {
  const { isMobile, isLowEndDevice } = useDeviceDetection();

  if (isLowEndDevice && lowEndComponent) {
    return <>{lowEndComponent}</>;
  }

  if (isMobile && mobileComponent) {
    return <>{mobileComponent}</>;
  }

  return <>{children}</>;
};

export const ProgressiveImage = ({ 
  src, 
  alt, 
  className = "",
  placeholder = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PC9zdmc+"
}: {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
}) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [imageSrc, setImageSrc] = React.useState(placeholder);
  const optimizedSrc = useOptimizedImage(src);

  React.useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImageSrc(optimizedSrc);
      setImageLoaded(true);
    };
    img.src = optimizedSrc;
  }, [optimizedSrc]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={imageSrc}
        alt={alt}
        className={`transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-50'
        } w-full h-full object-cover`}
      />
      {!imageLoaded && (
        <div className="absolute inset-0 bg-muted animate-pulse flex items-center justify-center">
          <div className="text-muted-foreground text-sm">Cargando...</div>
        </div>
      )}
    </div>
  );
};

export const LazySection = ({ 
  children, 
  fallback = <div className="h-64 bg-muted animate-pulse rounded-lg" />,
  className = ""
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
}) => {
  const { elementRef, isVisible } = useLazyLoad();

  return (
    <div ref={elementRef as React.RefObject<HTMLDivElement>} className={className}>
      {isVisible ? children : fallback}
    </div>
  );
};

export const AdaptiveAnimation = ({ 
  children, 
  animation = "animate-fade-in-up",
  reducedMotionFallback = ""
}: {
  children: React.ReactNode;
  animation?: string;
  reducedMotionFallback?: string;
}) => {
  const prefersReducedMotion = useReducedMotion();
  const animationClass = prefersReducedMotion ? reducedMotionFallback : animation;

  return (
    <div className={animationClass}>
      {children}
    </div>
  );
};