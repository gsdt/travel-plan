import type { Trip } from '@/types/travel';
import { allTrips, STORAGE_VERSION } from '@/data/sampleData';

const STORAGE_KEY = 'travel-plan-trips';
const VERSION_KEY = 'travel-plan-version';

export function loadTrips(): Trip[] {
  if (typeof window === 'undefined') return allTrips;
  try {
    // Reset localStorage if sample data version changed
    const storedVersion = localStorage.getItem(VERSION_KEY);
    if (storedVersion !== STORAGE_VERSION) {
      localStorage.setItem(VERSION_KEY, STORAGE_VERSION);
      saveTrips(allTrips);
      return allTrips;
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveTrips(allTrips);
      return allTrips;
    }
    return JSON.parse(raw) as Trip[];
  } catch {
    return allTrips;
  }
}

export function saveTrips(trips: Trip[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
}

export function loadTrip(id: string): Trip | undefined {
  return loadTrips().find(t => t.id === id);
}

export function updateTrip(trip: Trip): void {
  const trips = loadTrips();
  const idx = trips.findIndex(t => t.id === trip.id);
  if (idx >= 0) trips[idx] = trip;
  else trips.push(trip);
  saveTrips(trips);
}

export function toggleActivity(tripId: string, destId: string, activityId: string): Trip | undefined {
  const trips = loadTrips();
  const trip = trips.find(t => t.id === tripId);
  if (!trip) return undefined;
  const dest = trip.destinations.find(d => d.id === destId);
  if (!dest) return undefined;
  const activity = dest.activities.find(a => a.id === activityId);
  if (!activity) return undefined;
  activity.done = !activity.done;
  saveTrips(trips);
  return trip;
}

export function toggleFood(tripId: string, destId: string, foodId: string): Trip | undefined {
  const trips = loadTrips();
  const trip = trips.find(t => t.id === tripId);
  if (!trip) return undefined;
  const dest = trip.destinations.find(d => d.id === destId);
  if (!dest) return undefined;
  const food = dest.foods.find(f => f.id === foodId);
  if (!food) return undefined;
  food.tried = !food.tried;
  saveTrips(trips);
  return trip;
}
