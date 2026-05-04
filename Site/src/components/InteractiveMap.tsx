'use client';

import React, { useEffect, useRef } from 'react';

// Types pour les marqueurs
interface MapMarker {
  id: number;
  nom: string;
  adresse: string;
  lat: number;
  lng: number;
}

interface InteractiveMapProps {
  markers: MapMarker[];
  onMarkerClick?: (marker: MapMarker) => void;
  height?: string;
  className?: string;
}

// Étendre l'interface Window pour zoomToMarker
declare global {
  interface Window {
    zoomToMarker?: (markerId: number) => void;
  }
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ 
  markers, 
  onMarkerClick,
  height = '300px',
  className = '' 
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersLayerRef = useRef<any>(null);
  const mapId = useRef(`map-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    const initMap = async () => {
      if (typeof window !== 'undefined' && mapRef.current) {
        // Import dynamique de Leaflet pour éviter les erreurs SSR
        const leafletModule = await import('leaflet');
        const L = leafletModule.default || leafletModule;
        
        // Détruire la carte existante si elle existe
        if (mapInstanceRef.current) {
          try {
            mapInstanceRef.current.remove();
            mapInstanceRef.current = null;
          } catch (e) {
            console.warn('Erreur lors de la suppression de la carte:', e);
          }
        }

        // S'assurer que le conteneur est vide
        if (mapRef.current) {
          mapRef.current.innerHTML = '';
        }

        // Créer la carte centrée sur Abbeville
        const map = L.map(mapRef.current).setView([50.1056, 1.8345], 13);

        // Ajouter la couche OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        // Créer un groupe de marqueurs
        const markersGroup = L.layerGroup().addTo(map);

        // Ajouter les marqueurs
        markers.forEach((marker, index) => {
          const markerIcon = L.divIcon({
            html: `<div class="custom-marker">
                     <div class="marker-pin"></div>
                     <div class="marker-number">${index + 1}</div>
                   </div>`,
            className: 'custom-marker-container',
            iconSize: [30, 40],
            iconAnchor: [15, 40]
          });

          const leafletMarker = L.marker([marker.lat, marker.lng], { icon: markerIcon })
            .bindPopup(`
              <div class="marker-popup">
                <h3>${marker.nom}</h3>
                <p><strong>📍 Adresse :</strong><br>${marker.adresse}</p>
              </div>
            `, {
              maxWidth: 300,
              className: 'custom-popup'
            })
            .addTo(markersGroup);

          // Ajouter un événement de clic
          leafletMarker.on('click', () => {
            if (onMarkerClick) {
              onMarkerClick(marker);
            }
          });
        });

        // Ajuster la vue pour montrer tous les marqueurs
        if (markers.length > 0) {
          const group = L.featureGroup(markersGroup.getLayers());
          map.fitBounds(group.getBounds().pad(0.1));
        }

        mapInstanceRef.current = map;
        markersLayerRef.current = markersGroup;
      }
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
          mapInstanceRef.current = null;
        } catch (e) {
          console.warn('Erreur lors du nettoyage de la carte:', e);
        }
      }
      if (markersLayerRef.current) {
        markersLayerRef.current = null;
      }
    };
  }, [markers, onMarkerClick]);

  // Fonction pour zoomer sur un marqueur spécifique
  useEffect(() => {
    window.zoomToMarker = (markerId: number) => {
      const marker = markers.find(m => m.id === markerId);
      if (marker && mapInstanceRef.current && markersLayerRef.current) {
        mapInstanceRef.current.setView([marker.lat, marker.lng], 16);
        // Ouvrir le popup du marqueur
        markersLayerRef.current.eachLayer((layer: any) => {
          if (layer.getLatLng().lat === marker.lat && layer.getLatLng().lng === marker.lng) {
            layer.openPopup();
          }
        });
      }
    };

    return () => {
      if (window.zoomToMarker) {
        delete window.zoomToMarker;
      }
    };
  }, [markers]);

  return (
    <>
      <div 
        ref={mapRef} 
        id={mapId.current}
        style={{ height, width: '100%' }}
        className={`interactive-map ${className}`}
      />
      <style jsx global>{`
        .leaflet-container {
          border-radius: 12px;
        }
        
        .custom-marker-container {
          background: transparent !important;
          border: none !important;
        }
        
        .custom-marker {
          position: relative;
          width: 30px;
          height: 40px;
          cursor: pointer;
          transition: transform 0.2s ease;
        }
        
        .custom-marker:hover {
          transform: scale(1.1);
        }
        
        .marker-pin {
          width: 30px;
          height: 30px;
          background: linear-gradient(135deg, #ff8533 0%, #ff6b1a 100%);
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          position: absolute;
          top: 0;
          left: 0;
          border: 3px solid white;
          box-shadow: 0 3px 10px rgba(255, 133, 51, 0.4);
          transition: all 0.2s ease;
        }
        
        .custom-marker:hover .marker-pin {
          background: linear-gradient(135deg, #ff6b1a 0%, #e55a00 100%);
          box-shadow: 0 4px 15px rgba(255, 133, 51, 0.6);
        }
        
        .marker-number {
          position: absolute;
          top: 3px;
          left: 3px;
          width: 24px;
          height: 24px;
          background: linear-gradient(135deg, #ff8533 0%, #ff6b1a 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 12px;
          transform: rotate(45deg);
          z-index: 1000;
          text-shadow: 0 1px 2px rgba(0,0,0,0.3);
          transition: all 0.2s ease;
        }
        
        .custom-marker:hover .marker-number {
          background: linear-gradient(135deg, #ff6b1a 0%, #e55a00 100%);
          transform: rotate(45deg) scale(1.05);
        }
        
        .marker-popup h3 {
          margin: 0 0 0.5rem 0;
          color: #2c5234;
          font-size: 1rem;
          font-weight: 700;
        }
        
        .marker-popup p {
          margin: 0;
          color: #444;
          font-size: 0.9rem;
          line-height: 1.4;
        }
        
        .leaflet-popup-content-wrapper {
          background: #ffffff !important;
          border-radius: 12px !important;
          box-shadow: 0 6px 25px rgba(0,0,0,0.25) !important;
          border: 2px solid #ff8533 !important;
          padding: 0 !important;
        }
        
        .leaflet-popup-content {
          background: #ffffff !important;
          padding: 1rem !important;
          margin: 0 !important;
          border-radius: 10px !important;
          min-width: 200px !important;
        }
        
        .leaflet-popup-tip {
          background: #ffffff !important;
          border: 2px solid #ff8533 !important;
          border-top: none !important;
          border-left: none !important;
        }
        
        .leaflet-popup-close-button {
          background: #ff8533 !important;
          color: white !important;
          font-weight: bold !important;
          font-size: 18px !important;
          width: 24px !important;
          height: 24px !important;
          border-radius: 50% !important;
          right: 8px !important;
          top: 8px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          text-decoration: none !important;
          line-height: 1 !important;
        }
        
        .leaflet-popup-close-button:hover {
          background: #e55a00 !important;
          transform: scale(1.1) !important;
        }
        
        .custom-popup .leaflet-popup-content-wrapper {
          background: #ffffff !important;
          opacity: 1 !important;
        }
        
        .custom-popup .leaflet-popup-content {
          background: #ffffff !important;
          opacity: 1 !important;
        }
        
        .marker-popup {
          background: #ffffff !important;
          opacity: 1 !important;
        }
        
        .marker-popup strong {
          color: #ff8533;
          font-weight: 600;
        }
      `}</style>
    </>
  );
};

export default InteractiveMap;
