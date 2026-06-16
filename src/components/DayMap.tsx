import { useCallback, useRef } from 'react';
import { GoogleMap, useJsApiLoader, OverlayViewF } from '@react-google-maps/api';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_KEY ?? '';

export interface MapPin {
  coords: [number, number];
  label: string;
  index: number;
}

interface Props {
  pins: MapPin[];
}

const MAP_STYLES: google.maps.MapTypeStyle[] = [
  { featureType: 'poi',     stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
];

const centerOffset = (w: number, h: number) => ({ x: -w / 2, y: -h / 2 });

function ZoomButton({ label, onClick, border }: { label: string; onClick: () => void; border?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label === '+' ? 'Phóng to' : 'Thu nhỏ'}
      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(10,10,10,0.06)')}
      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
      style={{
        width: 30,
        height: 30,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: 'none',
        borderBottom: border ? '1px solid rgba(0,0,0,0.08)' : 'none',
        background: 'transparent',
        color: '#0a0a0a',
        fontSize: 16,
        fontWeight: 400,
        lineHeight: 1,
        cursor: 'pointer',
        padding: 0,
        transition: 'background 0.15s ease',
        fontFamily: 'monospace',
      }}
    >
      {label}
    </button>
  );
}

export default function DayMap({ pins }: Props) {
  const { isLoaded } = useJsApiLoader({ googleMapsApiKey: API_KEY });
  const mapRef = useRef<google.maps.Map | null>(null);

  const zoomBy = useCallback((delta: number) => {
    const map = mapRef.current;
    if (!map) return;
    const current = map.getZoom() ?? 14;
    map.setZoom(current + delta);
  }, []);

  const fit = useCallback((map: google.maps.Map) => {
    if (pins.length === 1) {
      map.setCenter({ lat: pins[0].coords[0], lng: pins[0].coords[1] });
      map.setZoom(14);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    pins.forEach(p => bounds.extend({ lat: p.coords[0], lng: p.coords[1] }));
    map.fitBounds(bounds, 28);
  }, [pins]);

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
    fit(map);
  }, [fit]);

  if (pins.length === 0) return null;

  const container = {
    height: 200,
    margin: '20px 0 24px',
    overflow: 'hidden' as const,
    border: '1px solid #e8e8e8',
    background: '#f8f8f8',
  };

  if (!isLoaded) {
    return (
      <div style={{ ...container, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 11, color: '#999', fontFamily: 'monospace' }}>Đang tải bản đồ…</span>
      </div>
    );
  }

  return (
    <div style={container}>
      <GoogleMap
        mapContainerStyle={{ height: '100%', width: '100%' }}
        options={{
          styles: MAP_STYLES,
          zoomControl: false,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          gestureHandling: 'greedy',
        }}
        onLoad={onLoad}
      >
        <div style={{
          position: 'absolute',
          right: 10,
          bottom: 10,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 8,
          overflow: 'hidden',
          background: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(6px)',
          boxShadow: '0 1px 4px rgba(0,0,0,0.18)',
          border: '1px solid rgba(0,0,0,0.08)',
        }}>
          <ZoomButton label="+" onClick={() => zoomBy(1)} border />
          <ZoomButton label="−" onClick={() => zoomBy(-1)} />
        </div>
        {pins.map(pin => (
          <OverlayViewF
            key={pin.index}
            position={{ lat: pin.coords[0], lng: pin.coords[1] }}
            mapPaneName="overlayMouseTarget"
            getPixelPositionOffset={centerOffset}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: 'translateY(-8px)' }}>
              <span style={{
                fontSize: 10,
                fontWeight: 700,
                color: '#0a0a0a',
                fontFamily: 'monospace',
                letterSpacing: '0.03em',
                whiteSpace: 'nowrap',
                background: 'rgba(255,255,255,0.9)',
                padding: '1px 4px',
                borderRadius: 3,
                marginBottom: 3,
              }}>
                {pin.index}. {pin.label}
              </span>
              <span style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: '#0a0a0a',
                border: '2px solid #fff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.4)',
              }} />
            </div>
          </OverlayViewF>
        ))}
      </GoogleMap>
    </div>
  );
}
