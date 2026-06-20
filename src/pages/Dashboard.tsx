import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { format, parseISO, isBefore, isSameDay } from 'date-fns';
import { vi } from 'date-fns/locale';
import DayMap from '@/components/DayMap';
import HourlyWeather from '@/components/HourlyWeather';
import ImageCarousel from '@/components/ImageCarousel';
import { loadTrips } from '@/lib/storage';
import { getTripDates, getTripDayCount, getCurrentDay, formatTime } from '@/lib/utils';
import { fetchTripWeather, type DayWeather } from '@/lib/weather';
import type { Trip, Ticket, EatSpot, MealType } from '@/types/travel';
import type { MapPin } from '@/components/DayMap';

type EventKind = 'flight-dep' | 'flight-arr' | 'hotel-in' | 'hotel-out' | 'activity';

interface TimelineEvent {
  time: string;
  kind: EventKind;
  primary: string;
  secondary?: string;
  openingHours?: string;
  images?: string[];
  ticket?: Ticket;
  eats?: EatSpot[];
}

const mealLabel: Record<MealType, string> = {
  breakfast: 'Sáng', lunch: 'Trưa', dinner: 'Tối', snack: 'Vặt',
};
const mealColor: Record<MealType, string> = {
  breakfast: '#b45309', lunch: '#0369a1', dinner: '#6d28d9', snack: '#be123c',
};

function buildTimeline(trip: Trip, dateStr: string): TimelineEvent[] {
  const target = parseISO(dateStr);
  const events: TimelineEvent[] = [];

  trip.flights.forEach(f => {
    if (isSameDay(parseISO(f.departureTime), target)) {
      events.push({
        time: formatTime(f.departureTime),
        kind: 'flight-dep',
        primary: `${f.flightNumber}  ${f.fromCode} → ${f.toCode}`,
        secondary: `${f.airline}${f.confirmationCode ? `  ·  ${f.confirmationCode}` : ''}`,
      });
    }
    if (isSameDay(parseISO(f.arrivalTime), target)) {
      events.push({
        time: formatTime(f.arrivalTime),
        kind: 'flight-arr',
        primary: `Đến ${f.toCity}`,
        secondary: f.flightNumber,
      });
    }
  });

  trip.accommodations.forEach(acc => {
    if (isSameDay(parseISO(acc.checkIn), target)) {
      events.push({
        time: formatTime(acc.checkIn),
        kind: 'hotel-in',
        primary: acc.name,
        secondary: `check-in  ·  ${acc.city}`,
      });
    }
    if (isSameDay(parseISO(acc.checkOut), target)) {
      events.push({
        time: formatTime(acc.checkOut),
        kind: 'hotel-out',
        primary: acc.name,
        secondary: `check-out  ·  ${acc.city}`,
      });
    }
  });

  trip.destinations.forEach(dest => {
    const arrivalDate = parseISO(dest.arrivalDate);
    dest.activities
      .filter(a => a.time)
      .forEach(activity => {
        const m = activity.description?.match(/^Ngày (\d+)/);
        if (!m) return;
        const dayNum = parseInt(m[1]);
        const actDate = new Date(arrivalDate);
        actDate.setDate(actDate.getDate() + dayNum - 1);
        if (!isSameDay(actDate, target)) return;
        events.push({
          time: activity.time!,
          kind: 'activity',
          primary: activity.name,
          secondary: activity.description?.replace(/^Ngày \d+ · /, ''),
          openingHours: activity.openingHours,
          images: activity.images,
          ticket: activity.ticket,
          eats: activity.eats,
        });
      });
  });

  return events.sort((a, b) => a.time.localeCompare(b.time));
}

function getUntimed(trip: Trip, dateStr: string): string[] {
  const target = parseISO(dateStr);
  const out: string[] = [];
  trip.destinations.forEach(dest => {
    const arrivalDate = parseISO(dest.arrivalDate);
    dest.activities
      .filter(a => !a.time)
      .forEach(activity => {
        const m = activity.description?.match(/^Ngày (\d+)/);
        if (!m) return;
        const dayNum = parseInt(m[1]);
        const actDate = new Date(arrivalDate);
        actDate.setDate(actDate.getDate() + dayNum - 1);
        if (isSameDay(actDate, target)) out.push(activity.name);
      });
  });
  return out;
}

function getDayPins(trip: Trip, dateStr: string): MapPin[] {
  const target = parseISO(dateStr);
  const pins: MapPin[] = [];
  let idx = 1;

  // Accommodation check-ins
  trip.accommodations.forEach(acc => {
    if (!acc.coordinates) return;
    if (isSameDay(parseISO(acc.checkIn), target)) {
      pins.push({ coords: acc.coordinates, label: acc.name, index: idx++ });
    }
  });

  // Activities (timed first, then untimed) that map to this date
  const allActivities: { coords: [number, number]; label: string; time?: string }[] = [];
  trip.destinations.forEach(dest => {
    const arrivalDate = parseISO(dest.arrivalDate);
    dest.activities.forEach(activity => {
      if (!activity.coordinates) return;
      const m = activity.description?.match(/^Ngày (\d+)/);
      if (!m) return;
      const dayNum = parseInt(m[1]);
      const actDate = new Date(arrivalDate);
      actDate.setDate(actDate.getDate() + dayNum - 1);
      if (!isSameDay(actDate, target)) return;
      allActivities.push({ coords: activity.coordinates, label: activity.name, time: activity.time });
    });
  });

  allActivities
    .sort((a, b) => (a.time ?? '99:99').localeCompare(b.time ?? '99:99'))
    .forEach(a => pins.push({ coords: a.coords, label: a.label, index: idx++ }));

  return pins;
}

const kindPrefix: Record<EventKind, string> = {
  'flight-dep': '✈',
  'flight-arr': '↙',
  'hotel-in':   '↓',
  'hotel-out':  '↑',
  'activity':   '',
};

export default function Page() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [weather, setWeather] = useState<Record<string, DayWeather>>({});
  const todayRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setTrips(loadTrips());
  }, []);

  // Lấy dự báo thời tiết cho từng ngày của chuyến đi
  useEffect(() => {
    if (trips.length === 0) return;
    let alive = true;
    fetchTripWeather(trips[0])
      .then(w => { if (alive) setWeather(w); })
      .catch(() => { /* bỏ qua: chỉ ẩn badge thời tiết */ });
    return () => { alive = false; };
  }, [trips]);

  // Auto-scroll to today's section once the trip is loaded
  useEffect(() => {
    if (trips.length === 0) return;
    const el = todayRef.current;
    if (!el) return;
    const id = requestAnimationFrame(() =>
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    );
    return () => cancelAnimationFrame(id);
  }, [trips]);

  const trip = trips[0];
  const today = format(new Date(), 'yyyy-MM-dd');

  if (!trip) {
    return (
      <main style={S.root}>
        <div style={S.wrap}>
          <p style={{ color: '#999', fontSize: 14 }}>Không có chuyến đi nào.</p>
        </div>
      </main>
    );
  }

  const currentDay = getCurrentDay(trip);
  const totalDays = getTripDayCount(trip);
  const allDates = getTripDates(trip);

  return (
    <main style={S.root}>
      <div style={S.wrap}>

        {/* Header */}
        <header style={{ marginBottom: 72 }}>
          <p style={S.meta}>
            {format(parseISO(trip.startDate), 'd MMM', { locale: vi }).toUpperCase()}
            {' – '}
            {format(parseISO(trip.endDate), 'd MMM yyyy', { locale: vi }).toUpperCase()}
            {'  ·  NGÀY '}
            {currentDay}/{totalDays}
          </p>
          <h1 style={S.title}>{trip.name}</h1>
          <p style={S.subtitle}>
            {trip.destinations.map((d, i) => (
              <span key={d.id}>
                {i > 0 && <span style={{ color: '#ccc', margin: '0 10px' }}>→</span>}
                {d.name}
              </span>
            ))}
          </p>
          <Link to="/safety/thailand" style={S.safetyLink}>
            🛡️ Cẩm nang an toàn Thái Lan →
          </Link>
        </header>

        {/* Timeline */}
        <div>
          {allDates.map(dateStr => {
            const isToday = dateStr === today;
            const isPast = isBefore(parseISO(dateStr), parseISO(today));
            const events = buildTimeline(trip, dateStr);
            const untimed = getUntimed(trip, dateStr);
            const pins = getDayPins(trip, dateStr);
            const wx = weather[dateStr];

            if (events.length === 0 && untimed.length === 0) return null;

            return (
              <section
                key={dateStr}
                ref={isToday ? todayRef : undefined}
                style={{
                  marginBottom: 52,
                  scrollMarginTop: 24,
                  opacity: isPast ? 0.45 : 1,
                  transition: 'opacity 0.2s',
                }}
              >

                {/* Day header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 10,
                  marginBottom: 0,
                  borderBottom: isToday ? '2px solid #0a0a0a' : '1px solid #e0e0e0',
                }}>
                  <span style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: isToday ? '#0a0a0a' : '#444',
                  }}>
                    {format(parseISO(dateStr), 'EEEE, d MMMM', { locale: vi })}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {wx && (
                      <span style={S.weather} title={`${wx.label} · mưa ${wx.precipProb}%`}>
                        <span style={{ fontSize: 14 }}>{wx.icon}</span>
                        <span style={S.weatherTemp}>{wx.tMax}°<span style={{ color: '#bbb' }}>/{wx.tMin}°</span></span>
                        {wx.rainy && wx.precipProb > 0 && (
                          <span style={S.weatherRain}>💧{wx.precipProb}%</span>
                        )}
                      </span>
                    )}
                    {isToday && (
                      <span style={S.todayBadge}>Hôm nay</span>
                    )}
                  </span>
                </div>

                {/* Dải thời tiết theo giờ */}
                {wx && wx.hours.length > 0 && (
                  <HourlyWeather hours={wx.hours} />
                )}

                {/* Mini map */}
                <DayMap pins={pins} />

                {/* Timed events */}
                {events.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    {events.map((evt, i) => {
                      const isFlight = evt.kind === 'flight-dep' || evt.kind === 'flight-arr';
                      const isFlightDep = evt.kind === 'flight-dep';
                      const prefix = kindPrefix[evt.kind];

                      return (
                        <div key={i} style={S.row}>
                          {/* Time */}
                          <span style={S.time}>{evt.time}</span>
                          {/* Content */}
                          <div>
                            <div style={{
                              fontSize: 14,
                              fontWeight: isFlightDep ? 700 : 500,
                              lineHeight: 1.3,
                              letterSpacing: isFlightDep ? '0.02em' : 'normal',
                              color: '#0a0a0a',
                            }}>
                              {prefix && (
                                <span style={{ marginRight: 7, fontSize: isFlightDep ? 13 : 12, opacity: isFlight ? 1 : 0.5 }}>
                                  {prefix}
                                </span>
                              )}
                              {evt.primary}
                            </div>
                            {evt.secondary && (
                              <div style={{
                                fontSize: 12,
                                color: '#999',
                                marginTop: 3,
                                fontFamily: isFlightDep ? 'var(--font-mono)' : 'var(--font-body)',
                                letterSpacing: isFlightDep ? '0.03em' : 'normal',
                              }}>
                                {evt.secondary}
                              </div>
                            )}
                            {evt.openingHours && (
                              <div style={S.hours}>
                                <span style={S.hoursIcon}>🕐</span>
                                <span>{evt.openingHours}</span>
                              </div>
                            )}
                            {evt.ticket && (
                              <div style={S.ticket}>
                                <span style={S.ticketPrice}>🎫 {evt.ticket.price}</span>
                                {evt.ticket.bookOnline && (
                                  <span style={S.ticketHint}>nên đặt online</span>
                                )}
                                {evt.ticket.note && (
                                  <span style={S.ticketNote}>{evt.ticket.note}</span>
                                )}
                                {evt.ticket.url && (
                                  <a
                                    href={evt.ticket.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={S.ticketLink}
                                  >
                                    Đặt vé ↗
                                  </a>
                                )}
                              </div>
                            )}
                            {evt.eats && evt.eats.length > 0 && (
                              <div style={S.eats}>
                                {evt.eats.map((e, i) => (
                                  <div key={i} style={S.eatRow}>
                                    <span style={{ ...S.eatMeal, color: mealColor[e.meal] }}>{mealLabel[e.meal]}</span>
                                    <span style={S.eatName}>{e.name}</span>
                                    {e.dish && <span style={S.eatDish}>· {e.dish}</span>}
                                  </div>
                                ))}
                              </div>
                            )}
                            {evt.images && evt.images.length > 0 && (
                              <ImageCarousel images={evt.images} alt={evt.primary} />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Untimed activities */}
                {untimed.length > 0 && (
                  <div style={{
                    marginTop: events.length > 0 ? 20 : 0,
                    paddingLeft: 60,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}>
                    {untimed.map((name, i) => (
                      <div key={i} style={{ fontSize: 13, color: '#777', lineHeight: 1.5 }}>
                        {name}
                      </div>
                    ))}
                  </div>
                )}

              </section>
            );
          })}
        </div>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid #f0f0f0', paddingTop: 32, marginTop: 8 }}>
          <p style={{ fontSize: 11, color: '#ccc', margin: 0, fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}>
            {trip.flights.length} chuyến bay
            {'  ·  '}
            {trip.accommodations.length} chỗ ở
            {'  ·  '}
            {trip.destinations.reduce((s, d) => s + d.activities.length, 0)} địa điểm
          </p>
        </footer>

      </div>
    </main>
  );
}

const S: Record<string, React.CSSProperties> = {
  root: {
    background: '#ffffff',
    color: '#0a0a0a',
    minHeight: '100vh',
  },
  wrap: {
    maxWidth: 600,
    margin: '0 auto',
    padding: '72px 28px 96px',
    fontFamily: 'var(--font-body)',
  },
  meta: {
    fontSize: 11,
    letterSpacing: '0.12em',
    color: '#bbb',
    marginBottom: 14,
    marginTop: 0,
    fontFamily: 'var(--font-mono)',
  },
  title: {
    fontSize: 34,
    fontWeight: 800,
    margin: '0 0 14px',
    letterSpacing: '-0.025em',
    lineHeight: 1.1,
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    margin: 0,
    letterSpacing: '0.01em',
  },
  safetyLink: {
    display: 'inline-block',
    marginTop: 16,
    fontSize: 12,
    fontWeight: 600,
    color: '#b45309',
    textDecoration: 'none',
    letterSpacing: '0.02em',
    borderBottom: '1px dotted #b45309',
    paddingBottom: 1,
  },
  weather: {
    display: 'flex',
    alignItems: 'center',
    gap: 5,
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    letterSpacing: '0.01em',
  },
  weatherTemp: {
    fontWeight: 600,
    color: '#444',
  },
  weatherRain: {
    fontSize: 10,
    color: '#0369a1',
    fontWeight: 600,
  },
  todayBadge: {
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: '0.18em',
    textTransform: 'uppercase' as const,
    border: '1px solid #0a0a0a',
    padding: '2px 7px',
    lineHeight: 1.8,
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '48px 1fr',
    columnGap: 20,
    alignItems: 'start',
  },
  time: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    color: '#bbb',
    paddingTop: 2,
    textAlign: 'right' as const,
    letterSpacing: '0.02em',
  },
  hours: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 6,
    fontSize: 11.5,
    lineHeight: 1.45,
    color: '#888',
    fontFamily: 'var(--font-mono)',
    letterSpacing: '0.01em',
  },
  hoursIcon: {
    fontSize: 11,
    opacity: 0.7,
    flexShrink: 0,
  },
  ticket: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    alignItems: 'center',
    gap: 8,
    marginTop: 7,
  },
  ticketPrice: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 600,
    color: '#047857',
    background: '#ecfdf5',
    border: '1px solid #a7f3d0',
    borderRadius: 6,
    padding: '2px 7px',
    letterSpacing: '0.01em',
  },
  ticketHint: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase' as const,
    color: '#059669',
  },
  ticketNote: {
    fontSize: 12,
    color: '#999',
    flexBasis: '100%',
  },
  ticketLink: {
    fontSize: 12,
    fontWeight: 600,
    color: '#047857',
    textDecoration: 'none',
    borderBottom: '1px dotted #047857',
  },
  eats: {
    marginTop: 7,
    paddingTop: 7,
    borderTop: '1px dashed #eee',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 3,
  },
  eatRow: {
    fontSize: 12,
    lineHeight: 1.4,
    color: '#666',
  },
  eatMeal: {
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    fontWeight: 700,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.04em',
    marginRight: 6,
  },
  eatName: {
    color: '#0a0a0a',
    fontWeight: 500,
  },
  eatDish: {
    color: '#aaa',
    marginLeft: 4,
  },
};
