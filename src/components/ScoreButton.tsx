import { useEffect, useRef, useState } from 'react';
import { Trophy, Plus, Minus, X } from 'lucide-react';
import { doc, onSnapshot, setDoc, increment } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface Scores {
  com: number;
  tuan: number;
}

const SCORE_DOC = doc(db, 'scores', 'main');
const POS_KEY = 'scoreButtonPos';
const BTN_SIZE = 56;
const DRAG_THRESHOLD = 6; // px moved before a press counts as a drag, not a tap

const players: { key: keyof Scores; name: string; color: string }[] = [
  { key: 'com', name: 'Cốm', color: '#db2777' },
  { key: 'tuan', name: 'Tuấn', color: '#2563eb' },
];

function loadPos(): { x: number; y: number } {
  try {
    const raw = localStorage.getItem(POS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  // default: bottom-right
  return {
    x: window.innerWidth - BTN_SIZE - 16,
    y: window.innerHeight - BTN_SIZE - 96,
  };
}

function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}

export default function ScoreButton() {
  const [scores, setScores] = useState<Scores>({ com: 0, tuan: 0 });
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(loadPos);

  const dragging = useRef(false);
  const moved = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  // Real-time sync with Firestore
  useEffect(() => {
    const unsub = onSnapshot(SCORE_DOC, snap => {
      const data = snap.data() as Partial<Scores> | undefined;
      setScores({ com: data?.com ?? 0, tuan: data?.tuan ?? 0 });
    });
    return unsub;
  }, []);

  // Keep button on-screen when the viewport resizes
  useEffect(() => {
    const onResize = () =>
      setPos(p => ({
        x: clamp(p.x, 8, window.innerWidth - BTN_SIZE - 8),
        y: clamp(p.y, 8, window.innerHeight - BTN_SIZE - 8),
      }));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  function onPointerDown(e: React.PointerEvent) {
    dragging.current = true;
    moved.current = false;
    offset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!dragging.current) return;
    const nx = e.clientX - offset.current.x;
    const ny = e.clientY - offset.current.y;
    if (
      Math.abs(nx - pos.x) > DRAG_THRESHOLD ||
      Math.abs(ny - pos.y) > DRAG_THRESHOLD
    ) {
      moved.current = true;
    }
    setPos({
      x: clamp(nx, 8, window.innerWidth - BTN_SIZE - 8),
      y: clamp(ny, 8, window.innerHeight - BTN_SIZE - 8),
    });
  }

  function onPointerUp() {
    if (!dragging.current) return;
    dragging.current = false;
    if (moved.current) {
      try {
        localStorage.setItem(POS_KEY, JSON.stringify(pos));
      } catch {
        /* ignore */
      }
    } else {
      setOpen(true); // it was a tap, not a drag
    }
  }

  function adjust(key: keyof Scores, delta: number) {
    // Atomic increment so concurrent edits from two devices don't clobber.
    void setDoc(SCORE_DOC, { [key]: increment(delta) }, { merge: true });
  }

  return (
    <>
      <button
        type="button"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{ left: pos.x, top: pos.y, width: BTN_SIZE, height: BTN_SIZE }}
        className="fixed z-50 flex touch-none select-none items-center justify-center rounded-full bg-amber-500 text-white shadow-lg shadow-amber-500/40 active:scale-95"
        aria-label="Bảng điểm"
      >
        <Trophy size={26} />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl bg-white p-5 shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800">
                <Trophy size={20} className="text-amber-500" /> Bảng điểm
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1 text-gray-400 hover:bg-gray-100"
                aria-label="Đóng"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3">
              {players.map(p => (
                <div
                  key={p.key}
                  className="flex items-center justify-between rounded-xl bg-gray-50 p-3"
                >
                  <span className="font-semibold" style={{ color: p.color }}>
                    {p.name}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => adjust(p.key, -1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow active:scale-90"
                      aria-label={`Giảm điểm ${p.name}`}
                    >
                      <Minus size={18} />
                    </button>
                    <span className="w-8 text-center text-2xl font-bold tabular-nums text-gray-800">
                      {scores[p.key]}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjust(p.key, 1)}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-white shadow active:scale-90"
                      style={{ backgroundColor: p.color }}
                      aria-label={`Tăng điểm ${p.name}`}
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
