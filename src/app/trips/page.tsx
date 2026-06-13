'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Globe } from 'lucide-react';
import Navbar from '@/components/Navbar';
import TripCard from '@/components/TripCard';
import { loadTrips } from '@/lib/storage';
import type { Trip } from '@/types/travel';

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    setTrips(loadTrips());
  }, []);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-950 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

          {/* Header */}
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                Tất cả hành trình
              </p>
              <h1
                className="text-4xl font-bold text-slate-100"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Chuyến đi của bạn
              </h1>
            </div>
            <span className="text-slate-600 text-sm">{trips.length} chuyến</span>
          </div>

          {/* Trip list */}
          {trips.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl">
              <div className="text-5xl mb-4">🗺️</div>
              <h2 className="text-xl font-bold text-slate-400 mb-2">Chưa có chuyến đi nào</h2>
              <p className="text-slate-600 text-sm">Dữ liệu mẫu sẽ được tải tự động</p>
            </div>
          ) : (
            <div className="space-y-4">
              {trips.map(trip => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
