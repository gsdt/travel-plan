'use client';
import { useEffect, useRef } from 'react';
import type { Destination } from '@/types/travel';
import { formatDate } from '@/lib/utils';

interface Props {
  destinations: Destination[];
  currentDestinationId?: string;
  height?: string;
}

declare global {
  interface Window {
    L: typeof import('leaflet');
  }
}

export default function TravelMap({ destinations, currentDestinationId, height = '500px' }: Props) {
  const mapRef = useRef<ReturnType<typeof import('leaflet')['map']> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    let cancelled = false;

    // Dynamic import of leaflet to avoid SSR issues
    import('leaflet').then(L => {
      import('leaflet/dist/leaflet.css');

      // Cleanup ran before async resolved (React StrictMode double-invoke)
      if (cancelled || !containerRef.current || mapRef.current) return;

      // Clear any stale Leaflet _leaflet_id left on the container
      const el = containerRef.current as HTMLElement & { _leaflet_id?: number };
      if (el._leaflet_id) delete el._leaflet_id;

      // Center on midpoint of all destinations
      const lats = destinations.map(d => d.coordinates[0]);
      const lngs = destinations.map(d => d.coordinates[1]);
      const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
      const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;

      const map = L.map(containerRef.current, {
        center: [centerLat, centerLng],
        zoom: 4,
        zoomControl: true,
        attributionControl: true,
      });

      mapRef.current = map;

      // Dark tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map);

      // Draw route lines between consecutive destinations
      for (let i = 0; i < destinations.length - 1; i++) {
        const from = destinations[i].coordinates;
        const to = destinations[i + 1].coordinates;

        const fromStatus = getDestStatus(destinations[i], currentDestinationId);
        const toStatus = getDestStatus(destinations[i + 1], currentDestinationId);
        const lineCompleted = fromStatus === 'completed';

        L.polyline([from, to], {
          color: lineCompleted ? '#475569' : '#f59e0b',
          weight: lineCompleted ? 2 : 2.5,
          opacity: lineCompleted ? 0.5 : 0.9,
          dashArray: lineCompleted ? undefined : '10, 7',
          className: lineCompleted ? '' : 'route-path',
        } as L.PolylineOptions).addTo(map);
      }

      // Add numbered markers
      destinations.forEach((dest, index) => {
        const status = getDestStatus(dest, currentDestinationId);

        const icon = L.divIcon({
          className: '',
          html: `<div class="travel-marker ${status}">${index + 1}</div>`,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
          popupAnchor: [0, -24],
        });

        const doneActs = dest.activities.filter(a => a.done).length;
        const triedFoods = dest.foods.filter(f => f.tried).length;

        const popupContent = `
          <div style="padding: 14px; min-width: 220px; font-family: var(--font-body, DM Sans, sans-serif);">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
              <span style="font-size:22px;">${dest.flag}</span>
              <div>
                <h3 style="margin:0; font-size:16px; font-weight:700; color:#f1f5f9; font-family: Cormorant Garamond, serif;">${dest.name}</h3>
                <p style="margin:0; font-size:11px; color:#64748b;">${dest.country}</p>
              </div>
              <span style="margin-left:auto; font-size:10px; font-weight:600; padding:2px 8px; border-radius:20px;
                background:${status === 'current' ? 'rgba(16,185,129,0.15)' : status === 'completed' ? 'rgba(51,65,85,0.5)' : 'rgba(245,158,11,0.15)'};
                color:${status === 'current' ? '#34d399' : status === 'completed' ? '#64748b' : '#f59e0b'};
                border: 1px solid ${status === 'current' ? 'rgba(52,211,153,0.3)' : status === 'completed' ? 'rgba(71,85,105,0.3)' : 'rgba(245,158,11,0.3)'};
              ">${status === 'current' ? '● Đang ở' : status === 'completed' ? '✓ Đã qua' : '⌛ Sắp tới'}</span>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:10px;">
              <div style="background:rgba(30,41,59,0.8); border-radius:8px; padding:8px; border:1px solid rgba(51,65,85,0.5);">
                <p style="margin:0; font-size:9px; color:#64748b; text-transform:uppercase; letter-spacing:0.05em;">Đến</p>
                <p style="margin:0; font-size:12px; font-weight:600; color:#e2e8f0;">${formatDate(dest.arrivalDate)}</p>
              </div>
              <div style="background:rgba(30,41,59,0.8); border-radius:8px; padding:8px; border:1px solid rgba(51,65,85,0.5);">
                <p style="margin:0; font-size:9px; color:#64748b; text-transform:uppercase; letter-spacing:0.05em;">Đi</p>
                <p style="margin:0; font-size:12px; font-weight:600; color:#e2e8f0;">${formatDate(dest.departureDate)}</p>
              </div>
            </div>
            <div style="display:flex; gap:8px; font-size:11px; color:#94a3b8;">
              <span>🎯 ${doneActs}/${dest.activities.length} hoạt động</span>
              <span>🍜 ${triedFoods}/${dest.foods.length} món ăn</span>
            </div>
          </div>
        `;

        L.marker(dest.coordinates, { icon })
          .addTo(map)
          .bindPopup(popupContent, { maxWidth: 280 });
      });

      // Fit bounds
      if (destinations.length > 1) {
        const bounds = L.latLngBounds(destinations.map(d => d.coordinates));
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-800" style={{ height }}>
      <div ref={containerRef} style={{ height: '100%', width: '100%' }} />
      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-[1000] bg-slate-900/90 backdrop-blur-sm border border-slate-700 rounded-xl p-3 flex flex-col gap-1.5">
        {[
          { color: '#10b981', label: 'Đang ở' },
          { color: '#f59e0b', label: 'Sắp tới' },
          { color: '#475569', label: 'Đã qua' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-xs text-slate-400">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function getDestStatus(dest: Destination, currentId?: string): 'completed' | 'current' | 'upcoming' {
  const now = new Date();
  const arrival = new Date(dest.arrivalDate);
  const departure = new Date(dest.departureDate);
  if (dest.id === currentId) return 'current';
  if (departure < now) return 'completed';
  if (arrival > now) return 'upcoming';
  return 'current';
}
