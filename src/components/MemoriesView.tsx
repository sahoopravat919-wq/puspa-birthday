import { useEffect, useState } from 'react';
import { POLAROID_MEMORIES, type PolaroidMemory, type ScreenId } from '../data/celebrationData';
import { playChime } from '../utils/audio';
import { ResilientImage } from './ResilientImage';

interface MemoriesViewProps {
  onNavigate: (screen: ScreenId) => void;
}

const AMBIENT_HEARTS = Array.from({ length: 10 }, (_, idx) => ({
  id: idx,
  left: `${8 + idx * 9}%`,
  size: 16 + (idx % 4) * 5,
  duration: `${4.5 + (idx % 3) * 1.2}s`,
  delay: `${(idx % 5) * 0.9}s`,
}));

export function MemoriesView({ onNavigate }: MemoriesViewProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedMemory: PolaroidMemory | null =
    selectedIndex !== null ? POLAROID_MEMORIES[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % POLAROID_MEMORIES.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + POLAROID_MEMORIES.length) % POLAROID_MEMORIES.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const handleOpenMemory = (idx: number) => {
    setSelectedIndex(idx);
    playChime(587.33);
  };

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-space-md py-space-lg relative overflow-hidden">
      {/* Background Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        {AMBIENT_HEARTS.map((heart) => (
          <span
            key={heart.id}
            className="material-symbols-outlined material-fill ambient-heart absolute text-primary-container"
            style={{
              left: heart.left,
              bottom: '-24px',
              fontSize: `${heart.size}px`,
              animationDuration: heart.duration,
              animationDelay: heart.delay,
            }}
          >
            favorite
          </span>
        ))}
      </div>

      {/* Header Section */}
      <section className="text-center mb-space-xl relative z-10">
        <h1 className="font-headline-xl text-primary mb-2">Little Pieces of Puspa</h1>
        <p className="font-body-lg text-on-surface-variant max-w-xl mx-auto">
          A curated gallery of cherished moments, laughter, and sunshine.
        </p>
      </section>

      {/* Polaroid Grid (12 items) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-space-lg relative z-10 mb-space-xl">
        {POLAROID_MEMORIES.map((memory, idx) => (
          <button
            key={memory.id}
            type="button"
            onClick={() => handleOpenMemory(idx)}
            className={`text-left bg-surface-container-lowest p-3 pb-5 rounded-md shadow-lg transition-transform duration-300 hover:scale-105 hover:rotate-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${memory.rotationClass}`}
          >
            <div className="w-full h-64 bg-surface-variant overflow-hidden rounded-sm mb-3">
              <ResilientImage
                src={memory.src}
                fallbackSrc={memory.fallbackSrc}
                alt={memory.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-headline-sm text-on-surface text-center italic text-sm leading-snug">
              &ldquo;{memory.caption}&rdquo;
            </p>
          </button>
        ))}
      </section>

      {/* Continue to Finale */}
      <div className="relative z-10 flex justify-center pb-4">
        <button
          type="button"
          onClick={() => onNavigate('finale')}
          className="px-space-lg py-3 rounded-full bg-primary text-on-primary font-label-md font-semibold shadow-md hover:bg-primary/90 transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <span>See Final Birthday Blessing</span>
          <span className="material-symbols-outlined text-base">auto_awesome</span>
        </button>
      </div>

      {/* Lightbox Modal */}
      {selectedMemory && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/80 backdrop-blur-md flex items-center justify-center p-space-md"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative bg-surface p-space-md rounded-lg max-w-lg w-full flex flex-col items-center shadow-2xl border border-outline-variant/30"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-3 right-3 text-on-surface-variant hover:text-primary min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>

            <div className="w-full max-h-[65vh] overflow-hidden rounded mb-space-md flex items-center justify-center bg-surface-container-low">
              <ResilientImage
                src={selectedMemory.src}
                fallbackSrc={selectedMemory.fallbackSrc}
                alt={selectedMemory.alt}
                className="max-h-[60vh] w-auto object-contain rounded"
              />
            </div>

            <p className="font-headline-md text-on-surface text-center italic text-lg sm:text-xl mb-4">
              &ldquo;{selectedMemory.caption}&rdquo;
            </p>

            <div className="flex items-center justify-between w-full pt-2 border-t border-outline-variant/25">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + POLAROID_MEMORIES.length) % POLAROID_MEMORIES.length
                  )
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-primary hover:bg-primary-fixed/40 font-label-sm font-semibold cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">arrow_back</span>
                <span>Previous</span>
              </button>

              <span className="font-label-sm text-on-surface-variant tabular-nums">
                {selectedIndex + 1} / {POLAROID_MEMORIES.length}
              </span>

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % POLAROID_MEMORIES.length)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-primary hover:bg-primary-fixed/40 font-label-sm font-semibold cursor-pointer"
              >
                <span>Next</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
