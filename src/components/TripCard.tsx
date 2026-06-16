import { Link } from 'react-router-dom';
import { Calendar, MapPin, Plane } from 'lucide-react';
import type { Trip } from '@/types/travel';
import { formatDate, getTripProgress, getTripDayCount, getCurrentDestination } from '@/lib/utils';

export default function TripCard({ trip }: { trip: Trip }) {
  const progress = getTripProgress(trip);
  const totalDays = getTripDayCount(trip);
  const currentDest = getCurrentDestination(trip);
  const isActive = progress > 0 && progress < 100;
  const isCompleted = progress >= 100;

  return (
    <Link to={`/trips/${trip.id}`} className="block group">
      <div className={`relative rounded-2xl border p-6 transition-all duration-300 overflow-hidden
        ${isActive
          ? 'bg-slate-900 border-amber-500/30 hover:border-amber-500/60 shadow-lg shadow-amber-500/5'
          : 'bg-slate-900 border-slate-800 hover:border-slate-600'
        }`}
      >
        {/* Background glow for active trip */}
        {isActive && (
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent pointer-events-none" />
        )}

        <div className="relative">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              {trip.destinations.slice(0, 3).map(d => (
                <span key={d.id} className="text-xl" title={d.name}>{d.flag}</span>
              ))}
              {trip.destinations.length > 3 && (
                <span className="text-xs text-slate-500 font-medium">+{trip.destinations.length - 3}</span>
              )}
            </div>
            {isActive && (
              <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Đang đi
              </span>
            )}
            {isCompleted && (
              <span className="text-xs font-semibold text-slate-500 bg-slate-800 px-2.5 py-1 rounded-full">Đã xong</span>
            )}
            {!isActive && !isCompleted && (
              <span className="text-xs font-semibold text-sky-400 bg-sky-500/10 border border-sky-500/25 px-2.5 py-1 rounded-full">Sắp tới</span>
            )}
          </div>

          {/* Trip name */}
          <h2
            className="text-2xl font-bold mb-1 text-slate-100 group-hover:text-amber-400 transition-colors leading-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {trip.name}
          </h2>

          {currentDest && isActive && (
            <p className="text-sm text-emerald-400 font-medium flex items-center gap-1 mb-3">
              <MapPin className="w-3.5 h-3.5" />
              Đang ở {currentDest.flag} {currentDest.name}
            </p>
          )}

          {trip.description && (
            <p className="text-sm text-slate-500 mb-4 line-clamp-2">{trip.description}</p>
          )}

          {/* Destination pills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {trip.destinations.map(d => (
              <span key={d.id} className="text-xs px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700">
                {d.flag} {d.name}
              </span>
            ))}
          </div>

          {/* Progress */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs text-slate-500 font-medium">Tiến độ</span>
              <span className="text-xs font-semibold text-amber-400">{progress}%</span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden progress-bar">
              <div
                className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(trip.startDate)} → {formatDate(trip.endDate)}
            </span>
            <span className="flex items-center gap-1">
              <Plane className="w-3.5 h-3.5" />
              {totalDays} ngày · {trip.flights.length} chuyến bay
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
