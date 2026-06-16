export type FlightStatus = 'upcoming' | 'boarding' | 'delayed' | 'completed' | 'cancelled';
export type ActivityCategory = 'sightseeing' | 'adventure' | 'culture' | 'shopping' | 'other';

export interface Activity {
  id: string;
  name: string;
  description?: string;
  time?: string;
  done: boolean;
  category: ActivityCategory;
  coordinates?: [number, number];
}

export interface Food {
  id: string;
  name: string;
  description?: string;
  restaurant?: string;
  tried: boolean;
  rating?: 1 | 2 | 3 | 4 | 5;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  flag: string;
  coordinates: [number, number];
  arrivalDate: string;
  departureDate: string;
  activities: Activity[];
  foods: Food[];
  notes?: string;
}

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  fromCity: string;
  toCity: string;
  fromCode: string;
  toCode: string;
  departureTime: string;
  arrivalTime: string;
  status: FlightStatus;
  terminal?: string;
  gate?: string;
  confirmationCode?: string;
}

export interface Accommodation {
  id: string;
  name: string;
  city: string;
  address: string;
  checkIn: string;
  checkOut: string;
  confirmationNumber?: string;
  coordinates?: [number, number];
}

export interface DayEvent {
  time: string;
  title: string;
  description?: string;
  type: 'flight' | 'activity' | 'accommodation' | 'food' | 'transfer';
  done?: boolean;
  statusColor?: string;
}

export interface Trip {
  id: string;
  name: string;
  description?: string;
  startDate: string;
  endDate: string;
  destinations: Destination[];
  flights: Flight[];
  accommodations: Accommodation[];
}
