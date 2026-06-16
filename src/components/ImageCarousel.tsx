import { useRef, useState } from 'react';

interface Props {
  images: string[];
  alt: string;
}

export default function ImageCarousel({ images, alt }: Props) {
  const [current, setCurrent] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!images.length) return null;

  const scrollTo = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * el.offsetWidth, behavior: 'smooth' });
    setCurrent(idx);
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCurrent(Math.round(el.scrollLeft / el.offsetWidth));
  };

  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ borderRadius: 6, overflow: 'hidden' }}>
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          style={{
            display: 'flex',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
          }}
        >
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${alt} ${i + 1}`}
              style={{
                flexShrink: 0,
                width: '100%',
                height: 180,
                objectFit: 'cover',
                scrollSnapAlign: 'start',
                display: 'block',
              }}
              loading="lazy"
            />
          ))}
        </div>
      </div>
      {images.length > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 7 }}>
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Ảnh ${i + 1}`}
              style={{
                width: i === current ? 18 : 5,
                height: 4,
                borderRadius: 2,
                background: i === current ? '#0a0a0a' : '#ddd',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'width 0.2s ease, background 0.2s ease',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
