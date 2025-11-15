'use client';

import { useEffect, useRef } from 'react';

interface VirtualTourProps {
  tourUrl: string;
  width?: string;
  height?: string;
}

/**
 * Componente para tour virtual 3D
 * Suporta imagens panorâmicas 360° e URLs de tour virtual
 */
export default function VirtualTour({
  tourUrl,
  width = '100%',
  height = '600px',
}: VirtualTourProps) {
  const viewerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!viewerRef.current || !tourUrl) return;

    // Se for uma URL de serviço externo (Matterport, Kuula, etc.)
    if (tourUrl.includes('matterport.com') || tourUrl.includes('kuula.co')) {
      return; // Usar iframe diretamente
    }

    // Se for imagem panorâmica, usar Pannellum
    if (tourUrl.match(/\.(jpg|jpeg|png)$/i)) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js';
      script.async = true;

      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css';

      document.head.appendChild(link);
      document.body.appendChild(script);

      script.onload = () => {
        if (window.pannellum && viewerRef.current) {
          window.pannellum.viewer(viewerRef.current, {
            type: 'equirectangular',
            panorama: tourUrl,
            autoLoad: true,
            autoRotate: -2,
            showControls: true,
            mouseZoom: true,
            compass: true,
          });
        }
      };

      return () => {
        document.head.removeChild(link);
        document.body.removeChild(script);
      };
    }
  }, [tourUrl]);

  // Se for URL de serviço externo, usar iframe
  if (tourUrl.includes('matterport.com') || tourUrl.includes('kuula.co') || tourUrl.includes('my.matterport.com')) {
    return (
      <div style={{ width, height, position: 'relative' }}>
        <iframe
          src={tourUrl}
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen
          allow="xr-spatial-tracking; gyroscope; accelerometer"
          style={{ border: 'none', borderRadius: '8px' }}
        />
      </div>
    );
  }

  // Para imagens panorâmicas
  return (
    <div
      ref={viewerRef}
      style={{
        width,
        height,
        borderRadius: '8px',
        overflow: 'hidden',
      }}
    />
  );
}

// Declaração de tipo para Pannellum
declare global {
  interface Window {
    pannellum: any;
  }
}
