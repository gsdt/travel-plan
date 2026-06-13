'use client';
import { useEffect, useState } from 'react';
import { getCountdown } from '@/lib/utils';

interface Props {
  targetDate: string;
  label?: string;
  compact?: boolean;
}

export default function CountdownTimer({ targetDate, label, compact = false }: Props) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const { days, hours, minutes, seconds, isPast } = getCountdown(targetDate);

  if (isPast) {
    return (
      <span className="text-slate-500 text-sm font-medium">
        {label ? `${label} đã qua` : 'Đã qua'}
      </span>
    );
  }

  if (compact) {
    return (
      <span className="font-mono text-amber-400 font-semibold">
        {days > 0 ? `${days}d ` : ''}{String(hours).padStart(2,'0')}:{String(minutes).padStart(2,'0')}:{String(seconds).padStart(2,'0')}
      </span>
    );
  }

  const units = [
    { value: days, label: 'ngày' },
    { value: hours, label: 'giờ' },
    { value: minutes, label: 'phút' },
    { value: seconds, label: 'giây' },
  ].filter((u, i) => i > 0 || u.value > 0);

  return (
    <div>
      {label && <p className="text-xs text-slate-500 font-medium uppercase tracking-widest mb-2">{label}</p>}
      <div className="flex items-end gap-2">
        {units.map(({ value, label: unit }, i) => (
          <div key={unit} className="flex items-end gap-1">
            {i > 0 && <span className="text-slate-600 text-lg font-light mb-0.5">:</span>}
            <div className="text-center min-w-[2.5rem]">
              <div
                className="text-3xl font-bold tabular-nums text-amber-400 leading-none"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {String(value).padStart(2, '0')}
              </div>
              <div className="text-[10px] text-slate-500 font-medium mt-1 uppercase tracking-wider">{unit}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
