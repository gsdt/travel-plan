import type { FlightStatus } from '@/types/travel';

const config: Record<FlightStatus, { label: string; classes: string }> = {
  upcoming: { label: 'Sắp bay', classes: 'bg-sky-500/15 text-sky-400 border border-sky-500/30' },
  boarding: { label: 'Lên máy bay', classes: 'bg-amber-500/15 text-amber-400 border border-amber-500/30 animate-pulse' },
  delayed: { label: 'Trễ chuyến', classes: 'bg-rose-500/15 text-rose-400 border border-rose-500/30' },
  completed: { label: 'Đã bay', classes: 'bg-slate-700/50 text-slate-400 border border-slate-600/30' },
  cancelled: { label: 'Huỷ chuyến', classes: 'bg-rose-900/40 text-rose-400 border border-rose-700/30 line-through' },
};

export default function StatusBadge({ status }: { status: FlightStatus }) {
  const { label, classes } = config[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${classes}`}>
      {label}
    </span>
  );
}
