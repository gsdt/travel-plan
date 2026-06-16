import { format, formatDistance, differenceInDays, differenceInHours, differenceInMinutes, isSameDay, parseISO, isAfter, isBefore } from 'date-fns';
import { vi } from 'date-fns/locale';
import type { Trip, Destination, DayEvent } from '@/types/travel';

export function formatDate(dateStr: string, fmt = 'dd/MM/yyyy'): string {
  return format(parseISO(dateStr), fmt, { locale: vi });
}

export function formatDateTime(dateStr: string): string {
  return format(parseISO(dateStr), 'HH:mm - dd/MM', { locale: vi });
}

export function formatTime(dateStr: string): string {
  return format(parseISO(dateStr), 'HH:mm');
}

export function getTripProgress(trip: Trip): number {
  const now = new Date();
  const start = parseISO(trip.startDate);
  const end = parseISO(trip.endDate);
  const total = differenceInDays(end, start);
  const elapsed = differenceInDays(now, start);
  return Math.min(100, Math.max(0, Math.round((elapsed / total) * 100)));
}

export function getTripDayCount(trip: Trip): number {
  return differenceInDays(parseISO(trip.endDate), parseISO(trip.startDate));
}

export function getCurrentDay(trip: Trip): number {
  const now = new Date();
  const start = parseISO(trip.startDate);
  return Math.max(1, Math.min(getTripDayCount(trip), differenceInDays(now, start) + 1));
}

export function getCurrentDestination(trip: Trip): Destination | undefined {
  const now = new Date();
  const matches = trip.destinations.filter(d => {
    const arrival = parseISO(d.arrivalDate);
    const departure = parseISO(d.departureDate);
    return (isAfter(now, arrival) || isSameDay(now, arrival)) &&
           (isBefore(now, departure) || isSameDay(now, departure));
  });
  // On transition days (departure + arrival same day), prefer the destination we're arriving at
  return matches.length > 1 ? matches[matches.length - 1] : matches[0];
}

export function getDestinationStatus(dest: Destination, trip?: Trip): 'completed' | 'current' | 'upcoming' {
  const now = new Date();
  const arrival = parseISO(dest.arrivalDate);
  const departure = parseISO(dest.departureDate);
  // Strictly past: departure day has passed
  if (isBefore(departure, now) && !isSameDay(departure, now)) return 'completed';
  // In range including arrival and departure days
  const inRange = (isAfter(now, arrival) || isSameDay(now, arrival)) &&
                  (isBefore(now, departure) || isSameDay(now, departure));
  if (!inRange) return 'upcoming';
  // If arriving today - this is "current" only if there's no later arrival today
  if (trip) {
    const laterArrivalToday = trip.destinations.some(d =>
      d.id !== dest.id &&
      isSameDay(parseISO(d.arrivalDate), now) &&
      isAfter(parseISO(d.arrivalDate), arrival)
    );
    if (laterArrivalToday) return 'completed';
  }
  return 'current';
}

export function getNextFlight(trip: Trip) {
  const now = new Date();
  return trip.flights
    .filter(f => f.status === 'upcoming' || f.status === 'boarding' || f.status === 'delayed')
    .filter(f => isAfter(parseISO(f.departureTime), now))
    .sort((a, b) => parseISO(a.departureTime).getTime() - parseISO(b.departureTime).getTime())[0];
}

export function getNextAccommodation(trip: Trip) {
  const now = new Date();
  return trip.accommodations
    .filter(a => isAfter(parseISO(a.checkIn), now))
    .sort((a, b) => parseISO(a.checkIn).getTime() - parseISO(b.checkIn).getTime())[0];
}

export function getCountdown(targetDateStr: string): { days: number; hours: number; minutes: number; seconds: number; isPast: boolean } {
  const now = new Date();
  const target = parseISO(targetDateStr);
  const isPast = isBefore(target, now);
  if (isPast) return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };

  const totalMs = target.getTime() - now.getTime();
  const days = Math.floor(totalMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((totalMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((totalMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((totalMs % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds, isPast: false };
}

export function getDayEvents(trip: Trip, date: string): DayEvent[] {
  const events: DayEvent[] = [];
  const targetDate = parseISO(date);

  // Flights: show departure event, and always show arrival event separately
  trip.flights.forEach(flight => {
    if (isSameDay(parseISO(flight.departureTime), targetDate)) {
      events.push({
        time: formatTime(flight.departureTime),
        title: `✈ ${flight.flightNumber}: ${flight.fromCode} → ${flight.toCode}`,
        description: `${flight.airline}${flight.terminal ? ` · Terminal ${flight.terminal}` : ''}${flight.gate ? ` · Gate ${flight.gate}` : ''}`,
        type: 'flight',
        done: flight.status === 'completed',
        statusColor: flight.status === 'completed' ? 'emerald' : flight.status === 'delayed' ? 'amber' : 'sky',
      });
    }
    if (isSameDay(parseISO(flight.arrivalTime), targetDate)) {
      events.push({
        time: formatTime(flight.arrivalTime),
        title: `🛬 Đến ${flight.toCity}`,
        description: `${flight.flightNumber} · ${flight.airline}`,
        type: 'flight',
        done: flight.status === 'completed',
        statusColor: 'sky',
      });
    }
  });

  // Accommodations: use actual check-in/check-out times from data
  trip.accommodations.forEach(acc => {
    if (isSameDay(parseISO(acc.checkIn), targetDate)) {
      events.push({
        time: formatTime(acc.checkIn),
        title: `🏨 Check-in: ${acc.name}`,
        description: acc.address,
        type: 'accommodation',
        statusColor: 'amber',
      });
    }
  });

  // Activities: use "Ngày X" prefix to map each activity to its exact date
  trip.destinations.forEach(dest => {
    const arrivalDate = parseISO(dest.arrivalDate);
    const departureDate = parseISO(dest.departureDate);

    dest.activities
      .filter(a => a.time)
      .forEach(activity => {
        const m = activity.description?.match(/^Ngày (\d+)/);
        if (m) {
          // Activity has explicit day label — compute exact date
          const dayNum = parseInt(m[1]);
          const actDate = new Date(arrivalDate);
          actDate.setDate(actDate.getDate() + dayNum - 1);
          if (!isSameDay(actDate, targetDate)) return;
        } else {
          // No day label — show on all days within the destination range
          const inRange = (isSameDay(targetDate, arrivalDate) || isAfter(targetDate, arrivalDate)) &&
                          (isSameDay(targetDate, departureDate) || isBefore(targetDate, departureDate));
          if (!inRange) return;
        }

        events.push({
          time: activity.time!,
          title: activity.name,
          description: activity.description?.replace(/^Ngày \d+ · /, ''),
          type: 'activity',
          done: activity.done,
          statusColor: activity.done ? 'emerald' : 'amber',
        });
      });
  });

  return events.sort((a, b) => a.time.localeCompare(b.time));
}

export function getDestinationForDate(trip: Trip, dateStr: string): Destination | undefined {
  if (trip.destinations.length === 0) return undefined;
  const target = parseISO(dateStr);
  const inRange = trip.destinations.find(d => {
    const arrival = parseISO(d.arrivalDate);
    const departure = parseISO(d.departureDate);
    return (isSameDay(target, arrival) || isAfter(target, arrival)) &&
           (isSameDay(target, departure) || isBefore(target, departure));
  });
  if (inRange) return inRange;
  // Ngoài mọi khoảng (vd ngày bay đến): chọn địa điểm có ngày đến gần nhất
  return [...trip.destinations].sort((a, b) =>
    Math.abs(differenceInDays(parseISO(a.arrivalDate), target)) -
    Math.abs(differenceInDays(parseISO(b.arrivalDate), target))
  )[0];
}

export function getTripDates(trip: Trip): string[] {
  const dates: string[] = [];
  const start = parseISO(trip.startDate);
  const end = parseISO(trip.endDate);
  const days = differenceInDays(end, start);
  for (let i = 0; i <= days; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    dates.push(format(d, 'yyyy-MM-dd'));
  }
  return dates;
}
