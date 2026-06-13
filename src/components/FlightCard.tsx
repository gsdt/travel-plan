import { Plane, Terminal, Clock } from 'lucide-react';
import type { Flight } from '@/types/travel';
import { formatTime, formatDate } from '@/lib/utils';
import StatusBadge from './StatusBadge';

export default function FlightCard({ flight }: { flight: Flight }) {
  const isCompleted = flight.status === 'completed';
  const isCancelled = flight.status === 'cancelled';
  const isDelayed = flight.status === 'delayed';
  const isBoarding = flight.status === 'boarding';

  return (
    <div className={`rounded-2xl border p-5 transition-all ${
      isBoarding ? 'border-amber-500/60 bg-amber-500/5 shadow-amber-500/10 shadow-lg' :
      isDelayed  ? 'border-rose-500/40 bg-rose-500/5' :
      isCancelled ? 'border-rose-800/30 bg-slate-900/50 opacity-60' :
      isCompleted ? 'border-slate-700/50 bg-slate-900/40 opacity-70' :
      'border-slate-700 bg-slate-900 hover:border-slate-600'
    }`}>
      {/* Airline + status */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">{flight.airline}</p>
          <p
            className="text-lg font-bold text-slate-200 mt-0.5"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {flight.flightNumber}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <StatusBadge status={flight.status} />
          {flight.confirmationCode && (
            <span className="text-[10px] font-mono text-slate-500">{flight.confirmationCode}</span>
          )}
        </div>
      </div>

      {/* Route */}
      <div className="flex items-center gap-3 mb-4">
        <div className="text-center">
          <div
            className="text-3xl font-bold text-slate-100 leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {flight.fromCode}
          </div>
          <div className="text-xs text-slate-500 mt-1">{flight.fromCity}</div>
          <div className="text-sm font-semibold text-amber-400 mt-1" style={{ fontFamily: 'var(--font-mono)' }}>
            {formatTime(flight.departureTime)}
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center gap-1">
          <div className="flex items-center w-full gap-1">
            <div className="h-px flex-1 bg-slate-700" />
            <Plane className={`w-4 h-4 ${isCompleted ? 'text-slate-600' : 'text-amber-400'}`} />
            <div className="h-px flex-1 bg-slate-700" />
          </div>
          <span className="text-[10px] text-slate-600 font-medium">
            {formatDate(flight.departureTime, 'dd/MM/yyyy')}
          </span>
        </div>

        <div className="text-center">
          <div
            className="text-3xl font-bold text-slate-100 leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {flight.toCode}
          </div>
          <div className="text-xs text-slate-500 mt-1">{flight.toCity}</div>
          <div className="text-sm font-semibold text-amber-400 mt-1" style={{ fontFamily: 'var(--font-mono)' }}>
            {formatTime(flight.arrivalTime)}
          </div>
        </div>
      </div>

      {/* Details */}
      {(flight.terminal || flight.gate) && (
        <div className="flex items-center gap-4 pt-3 border-t border-slate-800">
          {flight.terminal && (
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Terminal className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-slate-500">Terminal</span>
              <span className="font-semibold text-slate-300">{flight.terminal}</span>
            </div>
          )}
          {flight.gate && (
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-slate-500">Gate</span>
              <span className="font-semibold text-slate-300">{flight.gate}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
