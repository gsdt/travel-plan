export type FlightStatus = 'upcoming' | 'boarding' | 'delayed' | 'completed' | 'cancelled';
export type ActivityCategory = 'sightseeing' | 'adventure' | 'culture' | 'shopping' | 'other';

export interface Ticket {
  price: string;          // giá hiển thị, vd "500 THB", "~53 SGD"
  bookOnline?: boolean;   // nên đặt vé online trước
  url?: string;           // link đặt vé (tuỳ chọn)
  note?: string;          // ghi chú ngắn, vd "Supertree & show miễn phí"
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface EatSpot {
  meal: MealType;
  name: string;       // tên quán
  dish?: string;      // món nên thử
  area?: string;      // khoảng cách / khu vực gần địa điểm
}

export interface Activity {
  id: string;
  name: string;
  description?: string;
  time?: string;
  done: boolean;
  category: ActivityCategory;
  openingHours?: string;  // giờ mở/đóng cửa, vd "8:00–18:00"
  coordinates?: [number, number];
  images?: string[];
  ticket?: Ticket;
  eats?: EatSpot[];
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
