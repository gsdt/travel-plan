import { Plane, Hotel, Footprints, CheckCircle2, Circle } from 'lucide-react';
import type { DayEvent } from '@/types/travel';

const typeConfig = {
  flight: { icon: Plane, color: 'sky', dot: 'bg-sky-500' },
  accommodation: { icon: Hotel, color: 'amber', dot: 'bg-amber-500' },
  activity: { icon: Footprints, color: 'emerald', dot: 'bg-emerald-500' },
  food: { icon: Footprints, color: 'rose', dot: 'bg-rose-500' },
  transfer: { icon: Footprints, color: 'slate', dot: 'bg-slate-500' },
};

interface Props {
  events: DayEvent[];
  date: string;
}

export default function DayTimeline({ events, date }: Props) {
  if (events.length === 0) {
    return (
      <div className="text-center py-10 text-slate-600">
        <Circle className="w-10 h-10 mx-auto mb-3 opacity-40" />
        <p className="text-sm">Không có sự kiện nào ngày này</p>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-amber-500/50 via-slate-700 to-transparent" />

      <div className="space-y-1">
        {events.map((event, i) => {
          const cfg = typeConfig[event.type] || typeConfig.activity;
          const Icon = cfg.icon;
          const isDone = event.done;

          return (
            <div key={i} className="relative flex gap-4 group">
              {/* Dot */}
              <div className={`relative z-10 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border transition-all
                ${isDone
                  ? 'bg-emerald-500/15 border-emerald-500/30'
                  : `bg-slate-800 border-slate-700 group-hover:border-slate-600`
                }`}
              >
                {isDone
                  ? <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  : <Icon className={`w-4 h-4 text-${cfg.color}-400`} />
                }
              </div>

              {/* Content */}
              <div className={`flex-1 pb-4 pt-1 rounded-xl px-4 mb-1 transition-all
                ${isDone ? 'opacity-60' : 'hover:bg-slate-800/50'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className={`text-sm font-semibold leading-snug ${isDone ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                      {event.title}
                    </p>
                    {event.description && (
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{event.description}</p>
                    )}
                  </div>
                  <span
                    className="flex-shrink-0 text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {event.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
