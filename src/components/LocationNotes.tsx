import { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Star, Utensils, Footprints, MapPin, Ticket } from 'lucide-react';
import type { Destination, Activity, Food } from '@/types/travel';
import { toggleActivity, toggleFood, loadTrip } from '@/lib/storage';

const categoryConfig = {
  sightseeing: { label: 'Tham quan', color: 'sky' },
  adventure:   { label: 'Phiêu lưu', color: 'rose' },
  culture:     { label: 'Văn hoá', color: 'purple' },
  shopping:    { label: 'Mua sắm', color: 'amber' },
  other:       { label: 'Khác', color: 'slate' },
};

const mealConfig = {
  breakfast: { label: 'Sáng', color: 'amber' },
  lunch:     { label: 'Trưa', color: 'sky' },
  dinner:    { label: 'Tối', color: 'purple' },
  snack:     { label: 'Vặt', color: 'rose' },
};

interface Props {
  tripId: string;
  destination: Destination;
}

export default function LocationNotes({ tripId, destination: initialDest }: Props) {
  const [tab, setTab] = useState<'activities' | 'foods'>('activities');
  const [dest, setDest] = useState(initialDest);

  const handleToggleActivity = (activityId: string) => {
    const updated = toggleActivity(tripId, dest.id, activityId);
    if (updated) {
      const updatedDest = updated.destinations.find(d => d.id === dest.id);
      if (updatedDest) setDest(updatedDest);
    }
  };

  const handleToggleFood = (foodId: string) => {
    const updated = toggleFood(tripId, dest.id, foodId);
    if (updated) {
      const updatedDest = updated.destinations.find(d => d.id === dest.id);
      if (updatedDest) setDest(updatedDest);
    }
  };

  const doneActivities = dest.activities.filter(a => a.done).length;
  const triedFoods = dest.foods.filter(f => f.tried).length;

  return (
    <div>
      {dest.notes && (
        <div className="mb-4 p-4 rounded-xl bg-amber-500/8 border border-amber-500/20">
          <p className="text-sm text-amber-200/80 leading-relaxed">
            <span className="font-semibold text-amber-400">Ghi chú: </span>
            {dest.notes}
          </p>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTab('activities')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            tab === 'activities'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30'
              : 'bg-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Footprints className="w-3.5 h-3.5" />
          Hoạt động
          <span className={`text-xs px-1.5 py-0.5 rounded-full ${
            tab === 'activities' ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-700 text-slate-400'
          }`}>
            {doneActivities}/{dest.activities.length}
          </span>
        </button>
        <button
          onClick={() => setTab('foods')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            tab === 'foods'
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
              : 'bg-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Utensils className="w-3.5 h-3.5" />
          Ẩm thực
          <span className={`text-xs px-1.5 py-0.5 rounded-full ${
            tab === 'foods' ? 'bg-white/20' : 'bg-slate-700 text-slate-400'
          }`}>
            {triedFoods}/{dest.foods.length}
          </span>
        </button>
      </div>

      {/* Activities */}
      {tab === 'activities' && (
        <div className="space-y-2 tab-content-enter">
          {dest.activities.map(activity => {
            const cat = categoryConfig[activity.category];
            return (
              <button
                key={activity.id}
                onClick={() => handleToggleActivity(activity.id)}
                className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border transition-all group ${
                  activity.done
                    ? 'bg-emerald-500/8 border-emerald-500/25 opacity-70'
                    : 'bg-slate-800/50 border-slate-700 hover:border-slate-600 hover:bg-slate-800'
                }`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {activity.done
                    ? <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    : <Circle className="w-5 h-5 text-slate-600 group-hover:text-slate-400" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className={`text-sm font-semibold ${activity.done ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                      {activity.name}
                    </p>
                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-${cat.color}-500/15 text-${cat.color}-400`}>
                      {cat.label}
                    </span>
                    {activity.time && (
                      <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded-md">
                        {activity.time}
                      </span>
                    )}
                    {activity.ticket && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/25 px-1.5 py-0.5 rounded-md">
                        <Ticket className="w-3 h-3" />
                        {activity.ticket.price}
                      </span>
                    )}
                  </div>
                  {activity.description && (
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{activity.description}</p>
                  )}
                  {activity.ticket && (activity.ticket.note || activity.ticket.bookOnline || activity.ticket.url) && (
                    <p className="flex items-start gap-1.5 text-[11px] text-emerald-400/80 mt-1.5 leading-relaxed">
                      <Ticket className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      <span>
                        {activity.ticket.bookOnline && (
                          <span className="font-semibold text-emerald-300">Nên đặt vé online · </span>
                        )}
                        {activity.ticket.note}
                      </span>
                    </p>
                  )}
                  {activity.eats && activity.eats.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-slate-700/40 space-y-1">
                      <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                        <Utensils className="w-3 h-3" /> Ăn gần đây
                      </p>
                      {activity.eats.map((e, i) => {
                        const m = mealConfig[e.meal];
                        return (
                          <div key={i} className="flex items-baseline gap-1.5 text-[11px] leading-relaxed">
                            <span className={`flex-shrink-0 text-[9px] font-bold uppercase px-1 py-0.5 rounded bg-${m.color}-500/15 text-${m.color}-400`}>
                              {m.label}
                            </span>
                            <span className="text-slate-300 font-medium">{e.name}</span>
                            {e.dish && <span className="text-slate-500">· {e.dish}</span>}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Foods */}
      {tab === 'foods' && (
        <div className="space-y-2 tab-content-enter">
          {dest.foods.map(food => (
            <button
              key={food.id}
              onClick={() => handleToggleFood(food.id)}
              className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border transition-all group ${
                food.tried
                  ? 'bg-rose-500/8 border-rose-500/25 opacity-75'
                  : 'bg-slate-800/50 border-slate-700 hover:border-slate-600 hover:bg-slate-800'
              }`}
            >
              <div className="flex-shrink-0 mt-0.5">
                {food.tried
                  ? <CheckCircle2 className="w-5 h-5 text-rose-400" />
                  : <Circle className="w-5 h-5 text-slate-600 group-hover:text-slate-400" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className={`text-sm font-semibold ${food.tried ? 'text-slate-400' : 'text-slate-200'}`}>
                    {food.name}
                  </p>
                  {food.tried && food.rating && (
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${i < food.rating! ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
                {food.restaurant && (
                  <p className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    {food.restaurant}
                  </p>
                )}
                {food.description && (
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{food.description}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
