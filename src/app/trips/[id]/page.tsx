'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  ArrowLeft, Plane, Hotel, CalendarDays, Map, StickyNote,
  LayoutDashboard, ChevronLeft, ChevronRight, MapPin,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import FlightCard from '@/components/FlightCard';
import AccommodationCard from '@/components/AccommodationCard';
import DayTimeline from '@/components/DayTimeline';
import LocationNotes from '@/components/LocationNotes';
import { loadTrip } from '@/lib/storage';
import {
  getTripProgress,
  getCurrentDay,
  getTripDayCount,
  getCurrentDestination,
  getDayEvents,
  getTripDates,
  formatDate,
  getDestinationStatus,
} from '@/lib/utils';
import type { Trip, Destination } from '@/types/travel';
import { format, parseISO } from 'date-fns';
import { vi } from 'date-fns/locale';

const TravelMap = dynamic(() => import('@/components/TravelMap'), { ssr: false });

type Tab = 'overview' | 'flights' | 'stays' | 'schedule' | 'map' | 'notes';

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'flights', label: 'Chuyến bay', icon: Plane },
  { id: 'stays', label: 'Nơi ở', icon: Hotel },
  { id: 'schedule', label: 'Lịch trình', icon: CalendarDays },
  { id: 'map', label: 'Bản đồ', icon: Map },
  { id: 'notes', label: 'Ghi chú', icon: StickyNote },
];

export default function TripDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>((searchParams.get('tab') as Tab) ?? 'overview');
  const [selectedDestIndex, setSelectedDestIndex] = useState(0);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);

  useEffect(() => {
    const t = loadTrip(params.id as string);
    if (t) {
      setTrip(t);
      // Set initial destination to current one
      const currentDest = getCurrentDestination(t);
      if (currentDest) {
        const idx = t.destinations.findIndex(d => d.id === currentDest.id);
        if (idx >= 0) setSelectedDestIndex(idx);
      }
      // Set initial date to today
      const dates = getTripDates(t);
      const todayStr = format(new Date(), 'yyyy-MM-dd');
      const todayIdx = dates.indexOf(todayStr);
      if (todayIdx >= 0) setSelectedDateIndex(todayIdx);
    }
  }, [params.id]);

  if (!trip) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen bg-slate-950">
          <div className="text-center">
            <div className="w-12 h-12 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-500 text-sm">Đang tải...</p>
          </div>
        </div>
      </>
    );
  }

  const progress = getTripProgress(trip);
  const currentDay = getCurrentDay(trip);
  const totalDays = getTripDayCount(trip);
  const currentDest = getCurrentDestination(trip);
  const allDates = getTripDates(trip);
  const selectedDate = allDates[selectedDateIndex] ?? allDates[0];
  const dayEvents = getDayEvents(trip, selectedDate);
  const selectedDest = trip.destinations[selectedDestIndex];

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    window.history.replaceState(null, '', `?tab=${tab}`);
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-950 min-h-screen">

        {/* Sticky header */}
        <div className="sticky top-16 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 py-3">
              <Link href="/trips" className="text-slate-500 hover:text-slate-300 transition-colors p-1">
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <div className="flex-1 min-w-0">
                <h1
                  className="text-xl font-bold text-slate-100 truncate"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {trip.name}
                </h1>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex-1 max-w-40 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">Ngày {currentDay}/{totalDays}</span>
                  {currentDest && (
                    <span className="text-xs text-emerald-400">{currentDest.flag} {currentDest.name}</span>
                  )}
                </div>
              </div>
              <Link
                href={`/trips/${trip.id}/map`}
                className="flex-shrink-0 text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors border border-amber-500/30 px-3 py-1.5 rounded-lg"
              >
                <Map className="w-3.5 h-3.5" />
                Bản đồ
              </Link>
            </div>

            {/* Tab nav */}
            <div className="flex gap-0.5 overflow-x-auto pb-0 no-scrollbar">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => handleTabChange(id)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                    activeTab === id
                      ? 'border-amber-400 text-amber-400'
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6 tab-content-enter">
              {/* Destination cards */}
              <div>
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  Hành trình
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {trip.destinations.map((dest, i) => {
                    const status = getDestinationStatus(dest, trip);
                    const doneActs = dest.activities.filter(a => a.done).length;
                    const triedFoods = dest.foods.filter(f => f.tried).length;
                    return (
                      <button
                        key={dest.id}
                        onClick={() => { setSelectedDestIndex(i); handleTabChange('notes'); }}
                        className={`text-left rounded-2xl border p-5 transition-all group ${
                          status === 'current'
                            ? 'border-emerald-500/40 bg-emerald-500/5 shadow-emerald-500/10 shadow-lg'
                            : status === 'completed'
                            ? 'border-slate-800 bg-slate-900/50 opacity-70 hover:opacity-90'
                            : 'border-slate-700 bg-slate-900 hover:border-amber-500/30'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-2xl">{dest.flag}</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                            status === 'current'
                              ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
                              : status === 'completed'
                              ? 'text-slate-500 bg-slate-800 border-slate-700'
                              : 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                          }`}>
                            {status === 'current' ? '● Đang ở' : status === 'completed' ? '✓ Đã qua' : '⌛ Sắp tới'}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg text-slate-100 mb-0.5" style={{ fontFamily: 'var(--font-display)' }}>
                          {dest.name}
                        </h3>
                        <p className="text-xs text-slate-500 mb-3">{dest.country}</p>
                        <p className="text-xs text-slate-600 mb-3">
                          {formatDate(dest.arrivalDate)} → {formatDate(dest.departureDate)}
                        </p>
                        <div className="flex gap-3 text-xs text-slate-500">
                          <span>🎯 {doneActs}/{dest.activities.length}</span>
                          <span>🍜 {triedFoods}/{dest.foods.length}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Upcoming flights */}
              <div>
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                  <Plane className="w-3.5 h-3.5" />
                  Chuyến bay sắp tới
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {trip.flights
                    .filter(f => f.status !== 'completed' && f.status !== 'cancelled')
                    .slice(0, 2)
                    .map(flight => (
                      <FlightCard key={flight.id} flight={flight} />
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* FLIGHTS TAB */}
          {activeTab === 'flights' && (
            <div className="space-y-4 tab-content-enter">
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <Plane className="w-3.5 h-3.5" />
                {trip.flights.length} chuyến bay
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trip.flights.map(flight => (
                  <FlightCard key={flight.id} flight={flight} />
                ))}
              </div>
            </div>
          )}

          {/* STAYS TAB */}
          {activeTab === 'stays' && (
            <div className="space-y-4 tab-content-enter">
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <Hotel className="w-3.5 h-3.5" />
                {trip.accommodations.length} nơi ở
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trip.accommodations.map(acc => (
                  <AccommodationCard key={acc.id} acc={acc} />
                ))}
              </div>
            </div>
          )}

          {/* SCHEDULE TAB */}
          {activeTab === 'schedule' && (
            <div className="tab-content-enter">
              {/* Date selector */}
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={() => setSelectedDateIndex(Math.max(0, selectedDateIndex - 1))}
                  disabled={selectedDateIndex === 0}
                  className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 disabled:opacity-30 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex-1 overflow-x-auto no-scrollbar">
                  <div className="flex gap-2 min-w-max mx-auto justify-start">
                    {allDates.map((date, i) => {
                      const d = parseISO(date);
                      const isToday = date === format(new Date(), 'yyyy-MM-dd');
                      const isSelected = i === selectedDateIndex;
                      const dest = trip.destinations.find(dest => {
                        const a = new Date(dest.arrivalDate);
                        const dep = new Date(dest.departureDate);
                        return d >= a && d <= dep;
                      });
                      return (
                        <button
                          key={date}
                          onClick={() => setSelectedDateIndex(i)}
                          className={`flex flex-col items-center px-3 py-2 rounded-xl min-w-[52px] text-center transition-all border ${
                            isSelected
                              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/30'
                              : isToday
                              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                              : 'bg-slate-800 border-slate-700 text-slate-500 hover:border-slate-600'
                          }`}
                        >
                          <span className="text-[10px] font-medium uppercase">
                            {format(d, 'EEE', { locale: vi })}
                          </span>
                          <span className="text-sm font-bold">{format(d, 'd')}</span>
                          {dest && (
                            <span className="text-[10px] mt-0.5">{dest.flag}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedDateIndex(Math.min(allDates.length - 1, selectedDateIndex + 1))}
                  disabled={selectedDateIndex === allDates.length - 1}
                  className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 disabled:opacity-30 transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Day header */}
              <div className="mb-5">
                <h2 className="text-2xl font-bold text-slate-100 mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                  {format(parseISO(selectedDate), "EEEE, d MMMM yyyy", { locale: vi })}
                </h2>
                {(() => {
                  const d = parseISO(selectedDate);
                  const dest = trip.destinations.find(dest => {
                    const a = new Date(dest.arrivalDate);
                    const dep = new Date(dest.departureDate);
                    return d >= a && d <= dep;
                  });
                  return dest ? (
                    <p className="flex items-center gap-1.5 text-sm text-slate-500">
                      <MapPin className="w-3.5 h-3.5" />
                      {dest.flag} {dest.name}, {dest.country}
                    </p>
                  ) : null;
                })()}
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <DayTimeline events={dayEvents} date={selectedDate} />
              </div>
            </div>
          )}

          {/* MAP TAB */}
          {activeTab === 'map' && (
            <div className="tab-content-enter space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Map className="w-3.5 h-3.5" />
                  Bản đồ hành trình
                </h2>
                <Link
                  href={`/trips/${trip.id}/map`}
                  className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
                >
                  Toàn màn hình <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <TravelMap
                destinations={trip.destinations}
                currentDestinationId={currentDest?.id}
                height="600px"
              />
            </div>
          )}

          {/* NOTES TAB */}
          {activeTab === 'notes' && (
            <div className="tab-content-enter">
              {/* Destination selector */}
              <div className="flex gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
                {trip.destinations.map((dest, i) => {
                  const status = getDestinationStatus(dest);
                  return (
                    <button
                      key={dest.id}
                      onClick={() => setSelectedDestIndex(i)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap border transition-all flex-shrink-0 ${
                        selectedDestIndex === i
                          ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/25'
                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-600'
                      }`}
                    >
                      <span>{dest.flag}</span>
                      <span>{dest.name}</span>
                      {status === 'current' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedDest && (
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-3xl">{selectedDest.flag}</span>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-100" style={{ fontFamily: 'var(--font-display)' }}>
                        {selectedDest.name}
                      </h2>
                      <p className="text-sm text-slate-500">
                        {selectedDest.country} · {formatDate(selectedDest.arrivalDate)} → {formatDate(selectedDest.departureDate)}
                      </p>
                    </div>
                  </div>
                  <LocationNotes tripId={trip.id} destination={selectedDest} />
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </>
  );
}
