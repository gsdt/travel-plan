import { Hotel, MapPin, Calendar, Hash } from 'lucide-react';
import type { Accommodation } from '@/types/travel';
import { formatDate, formatTime } from '@/lib/utils';
import { isAfter, isBefore, parseISO } from 'date-fns';

export default function AccommodationCard({ acc }: { acc: Accommodation }) {
  const now = new Date();
  const checkIn = parseISO(acc.checkIn);
  const checkOut = parseISO(acc.checkOut);
  const isActive = isAfter(now, checkIn) && isBefore(now, checkOut);
  const isUpcoming = isAfter(checkIn, now);
  const isPast = !isActive && !isUpcoming;

  return (
    <div className={`rounded-2xl border p-5 transition-all ${
      isActive   ? 'border-emerald-500/40 bg-emerald-500/5 shadow-emerald-500/10 shadow-lg' :
      isUpcoming ? 'border-slate-700 bg-slate-900 hover:border-slate-600' :
                   'border-slate-800 bg-slate-900/40 opacity-65'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
            isActive ? 'bg-emerald-500/20' : isUpcoming ? 'bg-amber-500/15' : 'bg-slate-800'
          }`}>
            <Hotel className={`w-4.5 h-4.5 ${
              isActive ? 'text-emerald-400' : isUpcoming ? 'text-amber-400' : 'text-slate-600'
            }`} />
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-medium">{acc.city}</p>
          </div>
        </div>
        {isActive && (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Đang ở
          </span>
        )}
        {isPast && (
          <span className="text-xs text-slate-600 bg-slate-800 px-2 py-0.5 rounded-full">Đã rời</span>
        )}
      </div>

      <h3
        className="text-xl font-bold text-slate-100 mb-1 leading-tight"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {acc.name}
      </h3>

      <p className="flex items-start gap-1 text-xs text-slate-500 mb-4">
        <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-600" />
        {acc.address}
      </p>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-slate-800/60 rounded-xl p-3">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-medium mb-1">Check-in</p>
          <p className="text-sm font-semibold text-slate-200">{formatDate(acc.checkIn)}</p>
          <p className="text-xs text-amber-400 font-mono">{formatTime(acc.checkIn)}</p>
        </div>
        <div className="bg-slate-800/60 rounded-xl p-3">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-medium mb-1">Check-out</p>
          <p className="text-sm font-semibold text-slate-200">{formatDate(acc.checkOut)}</p>
          <p className="text-xs text-amber-400 font-mono">{formatTime(acc.checkOut)}</p>
        </div>
      </div>

      {acc.confirmationNumber && (
        <div className="flex items-center gap-1.5 text-xs pt-2 border-t border-slate-800">
          <Hash className="w-3 h-3 text-slate-600" />
          <span className="text-slate-500">Mã xác nhận:</span>
          <span className="font-mono font-medium text-slate-300">{acc.confirmationNumber}</span>
        </div>
      )}
    </div>
  );
}
