'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from 'react-leaflet';

export interface MapPin {
  coords: [number, number];
  label: string;
  index: number;
}

function AutoFit({ pins }: { pins: MapPin[] }) {
  const map = useMap();

  useEffect(() => {
    if (pins.length === 0) return;
    if (pins.length === 1) {
      map.setView(pins[0].coords, 14);
      return;
    }
    import('leaflet').then(L => {
      const bounds = L.latLngBounds(pins.map(p => p.coords));
      map.fitBounds(bounds, { padding: [28, 28] });
    });
  }, [map, pins]);

  return null;
}

interface Props {
  pins: MapPin[];
}

export default function DayMap({ pins }: Props) {
  if (pins.length === 0) return null;

  return (
    <div style={{
      height: 200,
      margin: '20px 0 24px',
      overflow: 'hidden',
      border: '1px solid #e8e8e8',
      background: '#f8f8f8',
    }}>
      <MapContainer
        center={pins[0].coords}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        attributionControl={false}
        scrollWheelZoom={false}
        dragging={false}
        doubleClickZoom={false}
        touchZoom={false}
        keyboard={false}
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
        {pins.map((pin) => (
          <CircleMarker
            key={pin.index}
            center={pin.coords}
            radius={7}
            pathOptions={{
              color: '#fff',
              fillColor: '#0a0a0a',
              fillOpacity: 1,
              weight: 2,
            }}
          >
            <Tooltip
              permanent
              direction="top"
              offset={[0, -10]}
            >
              <span style={{
                fontSize: 10,
                fontWeight: 700,
                color: '#0a0a0a',
                fontFamily: 'monospace',
                letterSpacing: '0.03em',
                whiteSpace: 'nowrap',
              }}>
                {pin.index}. {pin.label}
              </span>
            </Tooltip>
          </CircleMarker>
        ))}
        <AutoFit pins={pins} />
      </MapContainer>
    </div>
  );
}
