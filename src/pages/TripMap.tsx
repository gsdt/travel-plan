'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowLeft, MapPin } from 'lucide-react';
import { loadTrip } from '@/lib/storage';
import { getCurrentDestination } from '@/lib/utils';
import type { Trip } from '@/types/travel';

const TravelMap = dynamic(() => import('@/components/TravelMap'), { ssr: false });

export default function TripMapPage() {
  const params = useParams();
  const [trip, setTrip] = useState<Trip | null>(null);

  useEffect(() => {
    const t = loadTrip(params.id as string);
    if (t) setTrip(t);
  }, [params.id]);

  if (!trip) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="w-10 h-10 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const currentDest = getCurrentDestination(trip);

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 overflow-hidden">
      {/* Floating header */}
      <div className="absolute top-0 left-0 right-0 z-[1000] bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link
            href={`/trips/${trip.id}?tab=map`}
            className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại
          </Link>
          <div className="w-px h-4 bg-slate-700" />
          <MapPin className="w-4 h-4 text-amber-400" />
          <span className="font-semibold text-slate-200 text-sm" style={{ fontFamily: 'var(--font-display)' }}>
            {trip.name}
          </span>
          {currentDest && (
            <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full ml-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {currentDest.flag} {currentDest.name}
            </span>
          )}
        </div>
      </div>

      {/* Full screen map */}
      <div className="flex-1 pt-12">
        <TravelMap
          destinations={trip.destinations}
          currentDestinationId={currentDest?.id}
          height="100%"
        />
      </div>
    </div>
  );
}
