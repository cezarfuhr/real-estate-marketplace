'use client';

import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Property } from '@/types';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

interface PropertyMapProps {
  properties?: Property[];
  center?: [number, number]; // [lng, lat]
  zoom?: number;
  onPropertyClick?: (property: Property) => void;
}

export default function PropertyMap({
  properties = [],
  center = [-46.6333, -23.5505], // São Paulo
  zoom = 12,
  onPropertyClick,
}: PropertyMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Inicializar mapa
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center,
      zoom,
    });

    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
    map.current.addControl(new mapboxgl.FullscreenControl(), 'top-right');

    map.current.on('load', () => {
      setMapLoaded(true);
    });

    return () => {
      map.current?.remove();
    };
  }, []);

  useEffect(() => {
    if (!map.current || !mapLoaded || !properties.length) return;

    // Remover marcadores existentes
    const existingMarkers = document.getElementsByClassName('mapboxgl-marker');
    while (existingMarkers[0]) {
      existingMarkers[0].remove();
    }

    // Adicionar marcadores para cada propriedade
    const bounds = new mapboxgl.LngLatBounds();

    properties.forEach((property) => {
      if (!property.longitude || !property.latitude) return;

      const el = document.createElement('div');
      el.className = 'custom-marker';
      el.style.width = '40px';
      el.style.height = '40px';
      el.style.cursor = 'pointer';
      el.innerHTML = `
        <div style="
          background: #0ea5e9;
          color: white;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 14px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        ">
          ${property.price >= 1000000 ? '💎' : '🏠'}
        </div>
      `;

      const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <div style="padding: 10px;">
          <h3 style="margin: 0 0 8px; font-size: 16px; font-weight: bold;">${property.title}</h3>
          <p style="margin: 0 0 4px; color: #0ea5e9; font-weight: bold;">
            ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(property.price)}
          </p>
          <p style="margin: 0; font-size: 14px; color: #666;">
            ${property.bedrooms ? `${property.bedrooms} quartos` : ''}
            ${property.area ? `• ${property.area} m²` : ''}
          </p>
          <p style="margin: 4px 0 0; font-size: 12px; color: #888;">
            ${property.address}
          </p>
        </div>
      `);

      const marker = new mapboxgl.Marker(el)
        .setLngLat([property.longitude, property.latitude])
        .setPopup(popup)
        .addTo(map.current!);

      if (onPropertyClick) {
        el.addEventListener('click', () => {
          onPropertyClick(property);
        });
      }

      bounds.extend([property.longitude, property.latitude]);
    });

    // Ajustar zoom para mostrar todos os marcadores
    if (properties.length > 1) {
      map.current.fitBounds(bounds, { padding: 50 });
    }
  }, [properties, mapLoaded, onPropertyClick]);

  return (
    <div
      ref={mapContainer}
      style={{ width: '100%', height: '100%', minHeight: '400px' }}
    />
  );
}
