import type { Trip } from '@/types/travel';
import { allTrips } from '@/data/sampleData';

export function loadTrips(): Trip[] {
  return allTrips;
}

export function saveTrips(_trips: Trip[]): void {}

export function loadTrip(id: string): Trip | undefined {
  return allTrips.find(t => t.id === id);
}

export function updateTrip(_trip: Trip): void {}

export function toggleActivity(tripId: string, destId: string, activityId: string): Trip | undefined {
  const trip = allTrips.find(t => t.id === tripId);
  if (!trip) return undefined;
  const dest = trip.destinations.find(d => d.id === destId);
  if (!dest) return undefined;
  const activity = dest.activities.find(a => a.id === activityId);
  if (!activity) return undefined;
  activity.done = !activity.done;
  return trip;
}

export function toggleFood(tripId: string, destId: string, foodId: string): Trip | undefined {
  const trip = allTrips.find(t => t.id === tripId);
  if (!trip) return undefined;
  const dest = trip.destinations.find(d => d.id === destId);
  if (!dest) return undefined;
  const food = dest.foods.find(f => f.id === foodId);
  if (!food) return undefined;
  food.tried = !food.tried;
  return trip;
}
