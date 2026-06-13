'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plane, MapPin, Calendar, ChevronRight, Clock, Hotel, Zap } from 'lucide-react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import CountdownTimer from '@/components/CountdownTimer';
import DayTimeline from '@/components/DayTimeline';
import { loadTrips } from '@/lib/storage';
import {
  getCurrentDestination,
  getTripProgress,
  getCurrentDay,
  getTripDayCount,
  getNextFlight,
  getNextAccommodation,
  getDayEvents,
  formatDate,
  formatTime,
} from '@/lib/utils';
import { differenceInDays, parseISO } from 'date-fns';
import { format } from 'date-fns';
import type { Trip } from '@/types/travel';

const TravelMap = dynamic(() => import('@/components/TravelMap'), { ssr: false });

export default function Dashboard() {
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    setTrips(loadTrips());
  }, []);

  const activeTrip = trips.find(t => {
    const p = getTripProgress(t);
    return p > 0 && p < 100;
  }) ?? trips[0];

  if (!activeTrip) {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex items-center justify-center min-h-screen bg-slate-950">
          <div className="text-center">
            <div className="text-5xl mb-4">✈️</div>
            <h2 className="text-2xl font-bold text-slate-300 mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              Chưa có chuyến đi nào
            </h2>
            <p className="text-slate-500 mb-6">Thêm chuyến đi đầu tiên của bạn để bắt đầu</p>
            <Link href="/trips" className="px-6 py-3 bg-amber-500 text-slate-950 font-semibold rounded-xl hover:bg-amber-400 transition-colors">
              Xem tất cả chuyến đi
            </Link>
          </div>
        </main>
      </>
    );
  }

  const progress = getTripProgress(activeTrip);
  const currentDay = getCurrentDay(activeTrip);
  const totalDays = getTripDayCount(activeTrip);
  const currentDest = getCurrentDestination(activeTrip);
  const nextFlight = getNextFlight(activeTrip);
  const nextAcc = getNextAccommodation(activeTrip);
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const todayEvents = getDayEvents(activeTrip, todayStr);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

          {/* Hero */}
          <div className="relative rounded-2xl overflow-hidden mb-6 border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/3 rounded-full blur-3xl pointer-events-none" />

            <div className="relative p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {progress === 0 ? (
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-sky-400 bg-sky-500/10 border border-sky-500/25 px-2.5 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                        Sắp khởi hành
                      </span>
                    ) : progress >= 100 ? (
                      <span className="text-xs font-semibold text-slate-500 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-full">
                        Đã hoàn thành
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Đang diễn ra
                      </span>
                    )}
                    <span className="text-xs text-slate-500">
                      {progress === 0
                        ? (() => {
                            const d = differenceInDays(parseISO(activeTrip.startDate), new Date());
                            return d > 0 ? `Còn ${d} ngày nữa` : 'Hôm nay khởi hành!';
                          })()
                        : `Ngày ${currentDay}/${totalDays}`}
                    </span>
                  </div>
                  <h1
                    className="text-3xl sm:text-4xl font-bold text-slate-100 leading-tight mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {activeTrip.name}
                  </h1>
                  {currentDest && (
                    <p className="flex items-center gap-1.5 text-emerald-400 font-medium text-sm">
                      <MapPin className="w-4 h-4" />
                      Đang ở <span className="font-bold ml-1">{currentDest.flag} {currentDest.name}, {currentDest.country}</span>
                    </p>
                  )}
                </div>

                <Link
                  href={`/trips/${activeTrip.id}`}
                  className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-slate-950 font-semibold rounded-xl hover:bg-amber-400 transition-all text-sm shadow-lg shadow-amber-500/20 flex-shrink-0 self-start"
                >
                  Xem chi tiết
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(activeTrip.startDate)}
                  </span>
                  <span className="font-semibold text-amber-400">{progress}% hoàn thành</span>
                  <span>{formatDate(activeTrip.endDate)}</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden progress-bar">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-300 transition-all duration-1000"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Destination route pills */}
          <div className="mb-6 overflow-x-auto pb-1">
            <div className="flex items-center gap-2 min-w-max">
              {activeTrip.destinations.map((dest, i) => {
                const now = new Date();
                const departure = new Date(dest.departureDate);
                const isDone = departure < now;
                const isCurrent = currentDest?.id === dest.id;

                return (
                  <div key={dest.id} className="flex items-center gap-2">
                    {i > 0 && (
                      <div className="flex items-center gap-1">
                        <div className={`w-5 h-px ${isDone ? 'bg-slate-800' : 'bg-amber-500/40'}`} />
                        <Plane className={`w-3 h-3 ${isDone ? 'text-slate-700' : 'text-amber-500/50'}`} />
                        <div className={`w-5 h-px ${isDone ? 'bg-slate-800' : 'bg-amber-500/40'}`} />
                      </div>
                    )}
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium border ${
                      isCurrent
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                        : isDone
                        ? 'bg-slate-800/40 border-slate-700/40 text-slate-600'
                        : 'bg-amber-500/8 border-amber-500/20 text-amber-300'
                    }`}>
                      <span>{dest.flag}</span>
                      <span className="font-semibold">{dest.name}</span>
                      {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-0.5" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {nextFlight && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-amber-500/20 transition-all">
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                  <Plane className="w-3.5 h-3.5" />
                  Chuyến bay tiếp theo
                </h2>
                <p className="text-lg font-bold text-slate-100 mb-0.5" style={{ fontFamily: 'var(--font-display)' }}>
                  {nextFlight.fromCode} → {nextFlight.toCode}
                </p>
                <p className="text-xs text-slate-500 mb-3">
                  {nextFlight.airline} · {nextFlight.flightNumber} · {formatDate(nextFlight.departureTime)} {formatTime(nextFlight.departureTime)}
                </p>
                <CountdownTimer targetDate={nextFlight.departureTime} />
              </div>
            )}

            {nextAcc && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-amber-500/20 transition-all">
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                  <Hotel className="w-3.5 h-3.5" />
                  Check-in tiếp theo
                </h2>
                <p className="text-lg font-bold text-slate-100 mb-0.5" style={{ fontFamily: 'var(--font-display)' }}>
                  {nextAcc.name}
                </p>
                <p className="text-xs text-slate-500 mb-3 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />{nextAcc.city} · {formatDate(nextAcc.checkIn)}
                </p>
                <CountdownTimer targetDate={nextAcc.checkIn} />
              </div>
            )}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-4">
                <Zap className="w-3.5 h-3.5" />
                Thống kê
              </h2>
              <div className="space-y-2.5">
                {[
                  { label: 'Tổng số ngày', value: `${totalDays} ngày` },
                  { label: 'Điểm đến', value: `${activeTrip.destinations.length} nơi` },
                  { label: 'Chuyến bay', value: `${activeTrip.flights.length} chuyến` },
                  { label: 'Nơi ở', value: `${activeTrip.accommodations.length} khách sạn` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">{label}</span>
                    <span className="text-sm font-semibold text-slate-300">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Today + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-5">
                <Clock className="w-3.5 h-3.5" />
                Hôm nay · {formatDate(todayStr)}
              </h2>
              <DayTimeline events={todayEvents} date={todayStr} />
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-5 pt-5 pb-3">
                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  Bản đồ hành trình
                </h2>
                <Link
                  href={`/trips/${activeTrip.id}/map`}
                  className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
                >
                  Toàn màn hình <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <TravelMap
                destinations={activeTrip.destinations}
                currentDestinationId={currentDest?.id}
                height="340px"
              />
            </div>
          </div>

        </div>
      </main>
    </>
  );
}
