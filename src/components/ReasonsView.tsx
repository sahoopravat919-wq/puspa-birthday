import { useState } from 'react';
import { SPECIAL_REASONS, type ScreenId } from '../data/celebrationData';
import { playCelebrationChord, playChime } from '../utils/audio';

interface ReasonsViewProps {
  onNavigate: (screen: ScreenId) => void;
  onBurstLove: () => void;
}

export function ReasonsView({ onNavigate, onBurstLove }: ReasonsViewProps) {
  const [flippedIds, setFlippedIds] = useState<Record<number, boolean>>({});

  const revealedCount = Object.values(flippedIds).filter(Boolean).length;

  const toggleCard = (id: number) => {
    setFlippedIds((prev) => {
      const next = !prev[id];
      playChime(next ? 587.33 : 440);
      return { ...prev, [id]: next };
    });
  };

  const handleRevealAll = () => {
    const all: Record<number, boolean> = {};
    SPECIAL_REASONS.forEach((r) => {
      all[r.id] = true;
    });
    setFlippedIds(all);
    playCelebrationChord();
    onBurstLove();
  };

  const handleResetAll = () => {
    setFlippedIds({});
    playChime(392);
  };

  return (
    <main className="flex-1 pt-space-lg pb-space-xl px-space-md max-w-4xl mx-auto w-full">
      {/* Header Banner */}
      <section className="text-center my-space-md space-y-3">
        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm mb-1 shadow-sm">
          <span className="material-symbols-outlined material-fill text-base mr-1.5">
            auto_awesome
          </span>
          <span>Birthday Celebration Special</span>
        </div>

        <h1 className="font-headline-xl text-on-surface">
          10 Reasons Why You Are Special ✨
        </h1>

        <p className="font-body-lg text-on-surface-variant max-w-lg mx-auto">
          Tap each card to reveal a heartfelt note dedicated entirely to celebrate the wonderful
          person you are, Puspa.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <span className="font-label-sm text-on-surface-variant tabular-nums">
            {revealedCount} / {SPECIAL_REASONS.length} revealed
          </span>
          <span aria-hidden="true" className="text-outline-variant">
            ·
          </span>
          <button
            type="button"
            onClick={revealedCount === SPECIAL_REASONS.length ? handleResetAll : handleRevealAll}
            className="font-label-sm font-semibold text-primary hover:underline cursor-pointer"
          >
            {revealedCount === SPECIAL_REASONS.length ? 'Reset All Cards' : 'Reveal All 10 Notes'}
          </button>
        </div>
      </section>

      {/* 10 Interactive 3D Flip Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md mt-space-lg">
        {SPECIAL_REASONS.map((reason) => {
          const isFlipped = !!flippedIds[reason.id];
          return (
            <button
              key={reason.id}
              type="button"
              onClick={() => toggleCard(reason.id)}
              aria-pressed={isFlipped}
              className="perspective-1000 w-full h-48 cursor-pointer group text-left focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
            >
              <div
                className="relative w-full h-full duration-500 transform-style-3d shadow-md hover:shadow-xl rounded-lg transition-transform"
                style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
              >
                {/* Front */}
                <div className="absolute inset-0 w-full h-full bg-surface-container-low rounded-lg p-space-md flex flex-col justify-between backface-hidden border border-outline-variant/30">
                  <div className="flex justify-between items-center">
                    <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm font-bold tabular-nums">
                      {reason.numberLabel}
                    </span>
                    <span className="material-symbols-outlined material-fill text-primary text-3xl">
                      {reason.icon}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-on-surface">{reason.title}</h2>
                    <p className="font-body-sm text-on-surface-variant mt-1">Tap to read more...</p>
                  </div>
                </div>

                {/* Back */}
                <div className="absolute inset-0 w-full h-full bg-primary-container text-on-primary-container rounded-lg p-space-md flex flex-col justify-center backface-hidden rotate-y-180 border border-primary/20">
                  <h2 className="font-headline-sm font-bold mb-1.5">{reason.title}</h2>
                  <p className="font-body-sm md:font-body-md leading-relaxed">{reason.fullNote}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Continue CTA */}
      <div className="mt-space-xl flex justify-center">
        <button
          type="button"
          onClick={() => onNavigate('memories')}
          className="px-space-lg py-3 rounded-full bg-primary text-on-primary font-label-md font-semibold shadow-md hover:bg-primary/90 transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Explore Polaroid Memories</span>
          <span className="material-symbols-outlined text-base">photo_library</span>
        </button>
      </div>
    </main>
  );
}
