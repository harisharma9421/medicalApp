import React, { useMemo, useState } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import type { Hospital } from './HospitalCard';

export interface LatLng {
  lat: number;
  lng: number;
}

interface MapComponentProps {
  center: LatLng;
  hospitals: Hospital[];
}

const containerStyle: React.CSSProperties = {
  width: '100%',
  height: '360px',
  borderRadius: '0.75rem',
};

const MapComponent: React.FC<MapComponentProps> = ({ center, hospitals }) => {
  const [activePlaceId, setActivePlaceId] = useState<string | null>(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_PUBLIC_KEY;

  const mapCenter = useMemo(
    () => ({ lat: center.lat, lng: center.lng }),
    [center.lat, center.lng]
  );

  if (!apiKey) {
    return (
      <div className="flex h-40 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-xs text-amber-800">
        Google Maps public key is not configured. Please set VITE_GOOGLE_MAPS_PUBLIC_KEY.
      </div>
    );
  }

  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={mapCenter}
        zoom={13}
        options={{
          disableDefaultUI: true,
          zoomControl: true,
        }}
      >
        <Marker
          position={mapCenter}
          icon={{
            path: google.maps.SymbolPath.CIRCLE,
            scale: 6,
            fillColor: '#2563eb',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 2,
          }}
        />
        {hospitals.map((hospital) => {
          const { placeId, name, location } = hospital;
          if (!location.lat || !location.lng) {
            return null;
          }
          return (
            <Marker
              key={placeId}
              position={{ lat: location.lat, lng: location.lng }}
              onClick={() => setActivePlaceId(placeId)}
            >
              {activePlaceId === placeId && (
                <InfoWindow onCloseClick={() => setActivePlaceId(null)}>
                  <div className="text-xs">
                    <p className="font-semibold text-slate-900">{name}</p>
                  </div>
                </InfoWindow>
              )}
            </Marker>
          );
        })}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapComponent;

