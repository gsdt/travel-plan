import { useState } from 'react';
import type { HourWeather } from '@/lib/weather';

// Khoảng giờ hiển thị (ban ngày + tối, bỏ đêm khuya cho gọn)
const START_HOUR = 6;
const END_HOUR = 23;

function lerp(a: number, b: number, t: number) {
  return Math.round(a + (b - a) * t);
}
function mix(c1: [number, number, number], c2: [number, number, number], t: number) {
  return `rgb(${lerp(c1[0], c2[0], t)}, ${lerp(c1[1], c2[1], t)}, ${lerp(c1[2], c2[2], t)})`;
}

const RAIN_LIGHT: [number, number, number] = [219, 234, 254]; // #dbeafe
const RAIN_DEEP: [number, number, number] = [29, 78, 216];    // #1d4ed8

// Màu mỗi giờ: vàng = nắng, xám = mây, xanh = mưa (đậm dần theo xác suất)
function hourColor(h: HourWeather): string {
  if (h.rainy || h.precipProb >= 50) {
    const t = Math.min(1, Math.max(0.25, h.precipProb / 100));
    return mix(RAIN_LIGHT, RAIN_DEEP, t);
  }
  if (h.code === 0) return '#fbbf24';            // nắng
  if (h.code === 1) return '#fcd34d';            // nắng nhẹ
  if (h.code === 2) return '#fde68a';            // có mây
  if (h.precipProb >= 25) return '#bfdbfe';      // khả năng mưa
  return '#d1d5db';                              // nhiều mây / xám
}

export default function HourlyWeather({ hours }: { hours: HourWeather[] }) {
  const [active, setActive] = useState<HourWeather | null>(null);

  const slice = hours.filter(h => h.hour >= START_HOUR && h.hour <= END_HOUR);
  if (slice.length === 0) return null;

  return (
    <div style={S.wrap}>
      <div style={S.strip} onMouseLeave={() => setActive(null)}>
        {slice.map(h => (
          <div
            key={h.hour}
            style={{ ...S.cell, background: hourColor(h) }}
            onMouseEnter={() => setActive(h)}
            title={`${String(h.hour).padStart(2, '0')}:00 · ${h.icon} ${h.label} · ${h.temp}° · 💧${h.precipProb}%`}
          />
        ))}
      </div>

      {/* Nhãn giờ */}
      <div style={S.ticks}>
        {[6, 9, 12, 15, 18, 21].map(t => (
          <span key={t} style={S.tick}>{t}h</span>
        ))}
      </div>

      {/* Chi tiết giờ đang hover */}
      <div style={S.detail}>
        {active ? (
          <span>
            <strong>{String(active.hour).padStart(2, '0')}:00</strong>
            {'  '}{active.icon} {active.label}
            {'  ·  '}{active.temp}°
            {'  ·  '}<span style={{ color: '#0369a1' }}>💧 {active.precipProb}%</span>
          </span>
        ) : (
          <span style={{ color: '#bbb' }}>Di chuột để xem từng giờ</span>
        )}
      </div>
    </div>
  );
}

const S: Record<string, React.CSSProperties> = {
  wrap: {
    marginTop: 12,
    marginBottom: 4,
  },
  strip: {
    display: 'flex',
    gap: 1,
    height: 12,
    borderRadius: 4,
    overflow: 'hidden',
  },
  cell: {
    flex: 1,
    cursor: 'pointer',
    transition: 'opacity 0.15s',
  },
  ticks: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: 3,
  },
  tick: {
    fontFamily: 'var(--font-mono)',
    fontSize: 9,
    color: '#ccc',
    letterSpacing: '0.02em',
  },
  detail: {
    marginTop: 5,
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    color: '#666',
    minHeight: 15,
    letterSpacing: '0.01em',
  },
};
