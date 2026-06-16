import type { Trip, Destination } from '@/types/travel';
import { getTripDates, getDestinationForDate } from '@/lib/utils';

export interface HourWeather {
  hour: number;        // 0-23
  code: number;        // WMO weather code
  icon: string;        // emoji
  label: string;       // mô tả ngắn (tiếng Việt)
  rainy: boolean;      // có mưa hay không
  temp: number;        // °C
  precipProb: number;  // % xác suất mưa
}

export interface DayWeather {
  date: string;        // yyyy-MM-dd
  code: number;        // WMO weather code
  icon: string;        // emoji
  label: string;       // mô tả ngắn (tiếng Việt)
  rainy: boolean;      // có mưa hay không
  tMax: number;        // °C
  tMin: number;        // °C
  precipProb: number;  // % xác suất mưa
  hours: HourWeather[];// dự báo theo giờ
}

// WMO weather code → icon + nhãn tiếng Việt
// https://open-meteo.com/en/docs (mục Weather variable documentation)
function describeCode(code: number): { icon: string; label: string; rainy: boolean } {
  if (code === 0) return { icon: '☀️', label: 'Nắng', rainy: false };
  if (code === 1) return { icon: '🌤️', label: 'Nắng nhẹ', rainy: false };
  if (code === 2) return { icon: '⛅', label: 'Có mây', rainy: false };
  if (code === 3) return { icon: '☁️', label: 'Nhiều mây', rainy: false };
  if (code === 45 || code === 48) return { icon: '🌫️', label: 'Sương mù', rainy: false };
  if (code >= 51 && code <= 57) return { icon: '🌦️', label: 'Mưa phùn', rainy: true };
  if (code >= 61 && code <= 67) return { icon: '🌧️', label: 'Mưa', rainy: true };
  if (code >= 71 && code <= 77) return { icon: '🌨️', label: 'Tuyết', rainy: false };
  if (code >= 80 && code <= 82) return { icon: '🌧️', label: 'Mưa rào', rainy: true };
  if (code === 85 || code === 86) return { icon: '🌨️', label: 'Tuyết rào', rainy: false };
  if (code >= 95) return { icon: '⛈️', label: 'Dông', rainy: true };
  return { icon: '🌡️', label: '—', rainy: false };
}

async function fetchLocation(
  lat: number,
  lon: number,
  startDate: string,
  endDate: string,
): Promise<DayWeather[]> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    hourly: 'weather_code,temperature_2m,precipitation_probability',
    timezone: 'auto',
    start_date: startDate,
    end_date: endDate,
  });
  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  const data = await res.json();
  const d = data.daily;
  if (!d?.time) return [];

  // Gom dữ liệu theo giờ vào từng ngày
  const hoursByDate = new Map<string, HourWeather[]>();
  const h = data.hourly;
  if (h?.time) {
    h.time.forEach((ts: string, i: number) => {
      const date = ts.slice(0, 10);
      const hour = parseInt(ts.slice(11, 13));
      const code = h.weather_code[i] ?? 0;
      const { icon, label, rainy } = describeCode(code);
      const list = hoursByDate.get(date) ?? [];
      list.push({
        hour,
        code,
        icon,
        label,
        rainy,
        temp: Math.round(h.temperature_2m[i]),
        precipProb: h.precipitation_probability?.[i] ?? 0,
      });
      hoursByDate.set(date, list);
    });
  }

  return d.time.map((date: string, i: number) => {
    const code = d.weather_code[i] ?? 0;
    const { icon, label, rainy } = describeCode(code);
    return {
      date,
      code,
      icon,
      label,
      rainy,
      tMax: Math.round(d.temperature_2m_max[i]),
      tMin: Math.round(d.temperature_2m_min[i]),
      precipProb: d.precipitation_probability_max?.[i] ?? 0,
      hours: (hoursByDate.get(date) ?? []).sort((a, b) => a.hour - b.hour),
    } as DayWeather;
  });
}

/**
 * Lấy dự báo thời tiết cho từng ngày của chuyến đi.
 * Mỗi ngày được gán cho địa điểm tương ứng (theo lịch trình), rồi gọi
 * Open-Meteo một lần cho mỗi địa điểm theo khoảng ngày của nó.
 * Trả về map dateStr → DayWeather. Ngày nào lỗi/không có dữ liệu sẽ bị bỏ qua.
 */
export async function fetchTripWeather(trip: Trip): Promise<Record<string, DayWeather>> {
  const dates = getTripDates(trip);

  // Gom ngày theo địa điểm
  const byDest = new Map<string, { dest: Destination; dates: string[] }>();
  for (const date of dates) {
    const dest = getDestinationForDate(trip, date);
    if (!dest) continue;
    const entry = byDest.get(dest.id) ?? { dest, dates: [] };
    entry.dates.push(date);
    byDest.set(dest.id, entry);
  }

  const result: Record<string, DayWeather> = {};

  await Promise.all(
    [...byDest.values()].map(async ({ dest, dates }) => {
      const sorted = [...dates].sort();
      const [lat, lon] = dest.coordinates;
      try {
        const days = await fetchLocation(lat, lon, sorted[0], sorted[sorted.length - 1]);
        for (const day of days) {
          if (dates.includes(day.date)) result[day.date] = day;
        }
      } catch (err) {
        console.warn(`Không lấy được thời tiết cho ${dest.name}:`, err);
      }
    }),
  );

  return result;
}
