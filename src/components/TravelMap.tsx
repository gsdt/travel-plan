'use client';
import { useCallback, useRef, useState } from 'react';
import {
  GoogleMap,
  useJsApiLoader,
  OverlayViewF,
  PolylineF,
  InfoWindowF,
} from '@react-google-maps/api';
import type { Destination, Activity } from '@/types/travel';
import { formatDate } from '@/lib/utils';

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ?? '';

const DAY_COLORS = ['#94a3b8', '#60a5fa', '#fbbf24', '#34d399', '#f472b6', '#a78bfa', '#fb923c'];

const CATEGORY_COLORS: Record<string, string> = {
  sightseeing: '#f59e0b',
  culture:     '#a78bfa',
  shopping:    '#f472b6',
  adventure:   '#34d399',
  other:       '#94a3b8',
};

const CATEGORY_LABELS: Record<string, string> = {
  sightseeing: 'Tham quan',
  culture:     'Văn hoá',
  shopping:    'Mua sắm',
  adventure:   'Phiêu lưu',
};

const MAP_STYLES: google.maps.MapTypeStyle[] = [
  { elementType: 'geometry',            stylers: [{ color: '#0f172a' }] },
  { elementType: 'labels.text.stroke',  stylers: [{ color: '#0f172a' }] },
  { elementType: 'labels.text.fill',    stylers: [{ color: '#94a3b8' }] },
  { featureType: 'administrative',      elementType: 'geometry',           stylers: [{ color: '#1e293b' }] },
  { featureType: 'administrative.country', elementType: 'labels.text.fill', stylers: [{ color: '#94a3b8' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#94a3b8' }] },
  { featureType: 'poi',                 stylers: [{ visibility: 'off' }] },
  { featureType: 'road',                elementType: 'geometry',           stylers: [{ color: '#1e293b' }] },
  { featureType: 'road',                elementType: 'geometry.stroke',    stylers: [{ color: '#0f172a' }] },
  { featureType: 'road.highway',        elementType: 'geometry',           stylers: [{ color: '#293548' }] },
  { featureType: 'road',                elementType: 'labels.text.fill',   stylers: [{ color: '#475569' }] },
  { featureType: 'transit',             stylers: [{ visibility: 'off' }] },
  { featureType: 'water',               elementType: 'geometry',           stylers: [{ color: '#020617' }] },
  { featureType: 'water',               elementType: 'labels.text.fill',   stylers: [{ color: '#334155' }] },
  { featureType: 'landscape',           elementType: 'geometry',           stylers: [{ color: '#0f172a' }] },
];

interface Props {
  destinations: Destination[];
  currentDestinationId?: string;
  height?: string;
}

type PopupState =
  | { kind: 'dest'; dest: Destination }
  | { kind: 'activity'; activity: Activity & { coordinates: [number, number] }; dayNum: number; dayColor: string; idx: number };

function extractDay(desc?: string): number {
  const m = desc?.match(/^Ngày (\d+)/);
  return m ? parseInt(m[1]) : 0;
}

function getDestStatus(dest: Destination, currentId?: string): 'completed' | 'current' | 'upcoming' {
  if (dest.id === currentId) return 'current';
  if (new Date(dest.departureDate) < new Date()) return 'completed';
  return 'upcoming';
}

function buildActivityData(destinations: Destination[]) {
  type ActivityItem = {
    activity: Activity & { coordinates: [number, number] };
    dayNum: number;
    dayColor: string;
    idx: number;
  };
  type RouteItem = { path: [google.maps.LatLngLiteral, google.maps.LatLngLiteral]; color: string };

  const items: ActivityItem[] = [];
  const routes: RouteItem[] = [];

  destinations.forEach(dest => {
    const acts = dest.activities.filter(
      (a): a is Activity & { coordinates: [number, number] } => Array.isArray(a.coordinates)
    );
    const dayGroups = new Map<number, typeof acts>();
    acts.forEach(a => {
      const d = extractDay(a.description);
      if (!dayGroups.has(d)) dayGroups.set(d, []);
      dayGroups.get(d)!.push(a);
    });

    let runningIdx = 0;
    dayGroups.forEach((group, dayNum) => {
      const dayColor = DAY_COLORS[dayNum % DAY_COLORS.length];
      group.forEach(activity => {
        items.push({ activity, dayNum, dayColor, idx: runningIdx++ });
      });
      for (let i = 0; i < group.length - 1; i++) {
        routes.push({
          path: [
            { lat: group[i].coordinates[0], lng: group[i].coordinates[1] },
            { lat: group[i + 1].coordinates[0], lng: group[i + 1].coordinates[1] },
          ],
          color: dayColor,
        });
      }
    });
  });

  return { items, routes };
}

const centerOffset = (w: number, h: number) => ({ x: -w / 2, y: -h / 2 });

export default function TravelMap({ destinations, currentDestinationId, height = '500px' }: Props) {
  const { isLoaded } = useJsApiLoader({ googleMapsApiKey: API_KEY });
  const mapRef = useRef<google.maps.Map | null>(null);
  const [showActivities, setShowActivities] = useState(true);
  const [popup, setPopup] = useState<PopupState | null>(null);

  const onLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
    const bounds = new google.maps.LatLngBounds();
    destinations.forEach(d => bounds.extend({ lat: d.coordinates[0], lng: d.coordinates[1] }));
    map.fitBounds(bounds, 70);
  }, [destinations]);

  const flyToDest = (dest: Destination) => {
    const map = mapRef.current;
    if (!map) return;
    const bounds = new google.maps.LatLngBounds();
    bounds.extend({ lat: dest.coordinates[0], lng: dest.coordinates[1] });
    dest.activities
      .filter(a => a.coordinates)
      .forEach(a => bounds.extend({ lat: a.coordinates![0], lng: a.coordinates![1] }));
    map.fitBounds(bounds, 50);
  };

  const flyToOverview = () => {
    const map = mapRef.current;
    if (!map) return;
    const bounds = new google.maps.LatLngBounds();
    destinations.forEach(d => bounds.extend({ lat: d.coordinates[0], lng: d.coordinates[1] }));
    map.fitBounds(bounds, 70);
  };

  if (!isLoaded) {
    return (
      <div
        className="rounded-2xl border border-slate-800 flex items-center justify-center bg-slate-900/50"
        style={{ height }}
      >
        <span className="text-slate-500 text-sm">Đang tải bản đồ…</span>
      </div>
    );
  }

  const { items: activityItems, routes: dayRoutes } = buildActivityData(destinations);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-800" style={{ height }}>
      <GoogleMap
        mapContainerStyle={{ height: '100%', width: '100%' }}
        options={{
          styles: MAP_STYLES,
          zoomControl: true,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
        }}
        onLoad={onLoad}
        onClick={() => setPopup(null)}
      >
        {/* City-to-city routes */}
        {destinations.map((dest, i) => {
          if (i === destinations.length - 1) return null;
          const next = destinations[i + 1];
          const done = getDestStatus(dest, currentDestinationId) === 'completed';
          return (
            <PolylineF
              key={`city-route-${dest.id}`}
              path={[
                { lat: dest.coordinates[0], lng: dest.coordinates[1] },
                { lat: next.coordinates[0], lng: next.coordinates[1] },
              ]}
              options={{
                strokeColor: done ? '#475569' : '#f59e0b',
                strokeOpacity: done ? 0.5 : 0,
                strokeWeight: done ? 2 : 2.5,
                icons: done
                  ? undefined
                  : [
                      {
                        icon: { path: 'M 0,-1 0,1', strokeOpacity: 0.9, strokeColor: '#f59e0b', scale: 5 },
                        offset: '0',
                        repeat: '18px',
                      },
                    ],
              }}
            />
          );
        })}

        {/* Intra-day activity routes */}
        {showActivities && dayRoutes.map((route, i) => (
          <PolylineF
            key={`day-route-${i}`}
            path={route.path}
            options={{
              strokeColor: route.color,
              strokeOpacity: 0,
              strokeWeight: 2,
              icons: [{
                icon: { path: 'M 0,-1 0,1', strokeOpacity: 0.85, strokeColor: route.color, scale: 3 },
                offset: '0',
                repeat: '12px',
              }],
            }}
          />
        ))}

        {/* Destination markers */}
        {destinations.map((dest, index) => {
          const status = getDestStatus(dest, currentDestinationId);
          return (
            <OverlayViewF
              key={dest.id}
              position={{ lat: dest.coordinates[0], lng: dest.coordinates[1] }}
              mapPaneName="overlayMouseTarget"
              getPixelPositionOffset={centerOffset}
            >
              <div
                className={`travel-marker ${status}`}
                onClick={e => { e.stopPropagation(); setPopup({ kind: 'dest', dest }); }}
              >
                {index + 1}
              </div>
            </OverlayViewF>
          );
        })}

        {/* Activity markers */}
        {showActivities && activityItems.map(({ activity, dayNum, dayColor, idx }) => {
          const catColor = CATEGORY_COLORS[activity.category] || '#94a3b8';
          return (
            <OverlayViewF
              key={activity.id}
              position={{ lat: activity.coordinates[0], lng: activity.coordinates[1] }}
              mapPaneName="overlayMouseTarget"
              getPixelPositionOffset={centerOffset}
            >
              <div
                style={{
                  width: 24, height: 24, borderRadius: '50%',
                  background: catColor,
                  border: '2.5px solid rgba(2,6,23,0.95)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 9, fontWeight: 800, color: '#0f172a',
                  boxShadow: `0 2px 8px rgba(0,0,0,0.7),0 0 0 1.5px ${catColor}66`,
                  cursor: 'pointer',
                }}
                onClick={e => { e.stopPropagation(); setPopup({ kind: 'activity', activity, dayNum, dayColor, idx }); }}
              >
                {idx + 1}
              </div>
            </OverlayViewF>
          );
        })}

        {/* Destination popup */}
        {popup?.kind === 'dest' && (() => {
          const { dest } = popup;
          const status = getDestStatus(dest, currentDestinationId);
          const doneActs   = dest.activities.filter(a => a.done).length;
          const triedFoods = dest.foods.filter(f => f.tried).length;
          const sc = status === 'current' ? '#34d399' : status === 'completed' ? '#64748b' : '#f59e0b';
          const sb = status === 'current' ? 'rgba(16,185,129,0.15)' : status === 'completed' ? 'rgba(51,65,85,0.5)' : 'rgba(245,158,11,0.15)';
          const sd = status === 'current' ? 'rgba(52,211,153,0.3)' : status === 'completed' ? 'rgba(71,85,105,0.3)' : 'rgba(245,158,11,0.3)';
          const sl = status === 'current' ? '● Đang ở' : status === 'completed' ? '✓ Đã qua' : '⌛ Sắp tới';
          return (
            <InfoWindowF
              position={{ lat: dest.coordinates[0], lng: dest.coordinates[1] }}
              onCloseClick={() => setPopup(null)}
              options={{ pixelOffset: new google.maps.Size(0, -24) }}
            >
              <div style={{ padding: 14, minWidth: 230, fontFamily: 'DM Sans, sans-serif' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span style={{ fontSize: 22 }}>{dest.flag}</span>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#f1f5f9', fontFamily: 'Cormorant Garamond, serif' }}>{dest.name}</h3>
                    <p style={{ margin: 0, fontSize: 11, color: '#94a3b8' }}>{dest.country}</p>
                  </div>
                  <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: sb, color: sc, border: `1px solid ${sd}` }}>{sl}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 10 }}>
                  {[['Đến', dest.arrivalDate], ['Đi', dest.departureDate]].map(([label, date]) => (
                    <div key={label} style={{ background: 'rgba(30,41,59,0.8)', borderRadius: 8, padding: 8, border: '1px solid rgba(51,65,85,0.5)' }}>
                      <p style={{ margin: 0, fontSize: 9, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
                      <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: '#e2e8f0' }}>{formatDate(date)}</p>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8, fontSize: 11, color: '#94a3b8', marginBottom: 10 }}>
                  <span>🎯 {doneActs}/{dest.activities.length} hoạt động</span>
                  <span>🍜 {triedFoods}/{dest.foods.length} món ăn</span>
                </div>
                <button
                  onClick={() => { flyToDest(dest); setPopup(null); }}
                  style={{ width: '100%', padding: 6, background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 8, color: '#f59e0b', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}
                >
                  🔍 Zoom vào {dest.name}
                </button>
              </div>
            </InfoWindowF>
          );
        })()}

        {/* Activity popup */}
        {popup?.kind === 'activity' && (() => {
          const { activity, dayNum, dayColor, idx } = popup;
          const catColor = CATEGORY_COLORS[activity.category] || '#94a3b8';
          const catLabel = CATEGORY_LABELS[activity.category] ?? activity.category;
          const desc = activity.description?.replace(/^Ngày \d+ · /, '') ?? '';
          return (
            <InfoWindowF
              position={{ lat: activity.coordinates[0], lng: activity.coordinates[1] }}
              onCloseClick={() => setPopup(null)}
              options={{ pixelOffset: new google.maps.Size(0, -15) }}
            >
              <div style={{ padding: '10px 12px', minWidth: 200, fontFamily: 'DM Sans, sans-serif' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
                  {dayNum > 0 && (
                    <span style={{ fontSize: 9, color: dayColor, fontWeight: 700, letterSpacing: '0.05em' }}>NGÀY {dayNum}</span>
                  )}
                  <span style={{ marginLeft: 'auto', padding: '1px 6px', borderRadius: 10, background: `${catColor}22`, color: catColor, border: `1px solid ${catColor}44`, fontSize: 9, fontWeight: 600 }}>{catLabel}</span>
                </div>
                <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.3 }}>{activity.name}</p>
                {desc && <p style={{ margin: '0 0 7px', fontSize: 11, color: '#94a3b8', lineHeight: 1.45 }}>{desc}</p>}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10 }}>
                  {activity.time && <span style={{ color: '#64748b' }}>🕐 {activity.time}</span>}
                  {activity.done
                    ? <span style={{ color: '#34d399', fontWeight: 600 }}>✓ Đã làm</span>
                    : <span style={{ color: '#475569' }}>○ Chưa</span>}
                </div>
              </div>
            </InfoWindowF>
          );
        })()}
      </GoogleMap>

      {/* Top destination buttons */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] flex items-center gap-1.5">
        {destinations.map(dest => {
          const status = getDestStatus(dest, currentDestinationId);
          return (
            <button
              key={dest.id}
              onClick={() => flyToDest(dest)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                status === 'current'
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30'
                  : status === 'completed'
                  ? 'bg-slate-800/80 border-slate-700/60 text-slate-500 hover:border-slate-600'
                  : 'bg-slate-900/90 border-slate-700 text-slate-300 hover:border-amber-500/50 hover:text-amber-300'
              }`}
            >
              <span>{dest.flag}</span>
              <span>{dest.name}</span>
            </button>
          );
        })}
        <button
          onClick={flyToOverview}
          className="px-2.5 py-1.5 rounded-lg text-xs border bg-slate-900/90 border-slate-700/80 text-slate-500 hover:text-slate-300 hover:border-slate-600 transition-all"
          title="Xem toàn bộ hành trình"
        >
          🗺
        </button>
      </div>

      {/* Toggle activity markers */}
      <button
        onClick={() => setShowActivities(v => !v)}
        className={`absolute top-3 right-3 z-[1000] flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
          showActivities
            ? 'bg-amber-500/90 border-amber-400/50 text-slate-950 shadow-lg shadow-amber-500/20'
            : 'bg-slate-900/90 border-slate-700 text-slate-400 hover:border-slate-500'
        }`}
      >
        <span>{showActivities ? '●' : '○'}</span>
        Địa điểm
      </button>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-slate-900/90 backdrop-blur-sm border border-slate-700/80 rounded-xl p-3 flex flex-col gap-1.5">
        <p className="text-[9px] font-semibold text-slate-600 uppercase tracking-widest mb-0.5">Điểm đến</p>
        {[
          { color: '#10b981', label: 'Đang ở' },
          { color: '#f59e0b', label: 'Sắp tới' },
          { color: '#475569', label: 'Đã qua' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
            <span className="text-xs text-slate-400">{label}</span>
          </div>
        ))}
        {showActivities && (
          <>
            <div className="border-t border-slate-700/60 my-0.5" />
            <p className="text-[9px] font-semibold text-slate-600 uppercase tracking-widest mb-0.5">Hoạt động</p>
            {Object.entries(CATEGORY_LABELS).map(([cat, label]) => (
              <div key={cat} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: CATEGORY_COLORS[cat] }} />
                <span className="text-xs text-slate-500">{label}</span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
