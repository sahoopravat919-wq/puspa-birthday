import { useEffect, useState } from 'react';
import { LETTERS, type ScreenId } from '../data/celebrationData';
import { playCelebrationChord, playChime } from '../utils/audio';

interface LetterViewProps {
  onNavigate: (screen: ScreenId) => void;
  onBurstLove: () => void;
}

type LetterMode = keyof typeof LETTERS;

export function LetterView({ onNavigate, onBurstLove }: LetterViewProps) {
  const [letterMode, setLetterMode] = useState<LetterMode>('personal');
  const [isOpened, setIsOpened] = useState(false);
  const [typedLength, setTypedLength] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState<
    Array<{ id: number; offsetX: number; size: number; delay: number }>
  >([]);

  const currentLetter = LETTERS[letterMode];
  const fullText = currentLetter.content;

  useEffect(() => {
    if (!isOpened) {
      setTypedLength(0);
      return;
    }

    const startDelay = window.setTimeout(() => {
      const speed = letterMode === 'personal' ? 16 : 24;
      const interval = window.setInterval(() => {
        setTypedLength((prev) => {
          if (prev >= fullText.length) {
            window.clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, speed);

      return () => window.clearInterval(interval);
    }, 450);

    return () => window.clearTimeout(startDelay);
  }, [isOpened, letterMode, fullText]);

  const handleOpenEnvelope = () => {
    if (isOpened) return;
    setIsOpened(true);
    setTypedLength(0);
    playCelebrationChord();

    const hearts = Array.from({ length: 8 }, (_, idx) => ({
      id: Date.now() + idx,
      offsetX: Math.random() * 180 - 90,
      size: Math.floor(Math.random() * 12) + 18,
      delay: Math.random() * 0.4,
    }));
    setFloatingHearts(hearts);
    window.setTimeout(() => setFloatingHearts([]), 2600);
  };

  const handleResetEnvelope = () => {
    setIsOpened(false);
    setTypedLength(0);
    playChime(440);
  };

  const handleSwitchMode = (mode: LetterMode) => {
    setLetterMode(mode);
    if (isOpened) {
      setTypedLength(0);
    }
    playChime(523.25);
  };

  return (
    <main className="flex-1 pt-space-lg pb-space-xl px-space-md max-w-2xl mx-auto w-full flex flex-col items-center justify-center relative overflow-hidden">
      {/* Subtle ambient glows */}
      <div className="absolute -top-10 -left-10 w-52 h-52 bg-primary-fixed rounded-full blur-3xl opacity-45 pointer-events-none" />
      <div className="absolute top-1/2 -right-10 w-56 h-56 bg-secondary-fixed rounded-full blur-3xl opacity-35 pointer-events-none" />

      {/* Main Heading */}
      <div className="text-center mb-space-md z-10">
        <h1 className="font-headline-lg text-primary mb-1">A Letter From My Heart 💌</h1>
        <p className="font-body-sm text-on-surface-variant">
          Tap the golden seal to open your special message
        </p>
      </div>

      {/* Letter Version Segmented Control */}
      <div
        role="tablist"
        aria-label="Letter style"
        className="inline-flex items-center gap-1 p-1 bg-surface-container-low border border-outline-variant/30 rounded-full mb-space-xl z-10"
      >
        {(Object.keys(LETTERS) as LetterMode[]).map((mode) => {
          const active = letterMode === mode;
          return (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSwitchMode(mode)}
              className={`px-4 py-1.5 rounded-full font-label-sm transition-all whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary font-semibold shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {LETTERS[mode].label}
            </button>
          );
        })}
      </div>

      {/* Center Stage Envelope Container */}
      <div className="relative w-full max-w-sm h-96 flex items-end justify-center pb-8 my-space-sm z-20">
        {/* Envelope-local Floating Hearts */}
        <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
          {floatingHearts.map((heart) => (
            <span
              key={heart.id}
              className="material-symbols-outlined material-fill absolute text-primary burst-heart"
              style={
                {
                  left: `calc(50% + ${heart.offsetX}px)`,
                  bottom: '90px',
                  fontSize: `${heart.size}px`,
                  animationDelay: `${heart.delay}s`,
                  '--tx': `${heart.offsetX * 0.4}px`,
                  '--ty': '-150px',
                  '--rot': '12deg',
                } as React.CSSProperties
              }
            >
              favorite
            </span>
          ))}
        </div>

        {/* Envelope Body */}
        <div
          role="button"
          tabIndex={0}
          aria-label={isOpened ? 'Opened birthday letter envelope' : 'Tap golden seal to open birthday letter'}
          onClick={handleOpenEnvelope}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpenEnvelope();
            }
          }}
          className={`relative w-80 h-52 bg-surface-container-high rounded-lg shadow-lg border border-outline-variant/40 transition-transform duration-300 ${
            isOpened ? '' : 'cursor-pointer hover:scale-[1.02]'
          }`}
        >
          {/* Letter Card */}
          <div
            className={`absolute inset-x-2 -top-8 h-76 bg-surface-container-lowest rounded-lg p-space-md shadow-xl border border-primary-fixed flex flex-col justify-between transition-transform duration-700 ${
              isOpened
                ? '-translate-y-32 z-30 pointer-events-auto'
                : 'translate-y-16 z-20 pointer-events-none opacity-0'
            }`}
            style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
          >
            <div className="flex flex-col min-h-0 flex-1">
              <div className="flex justify-between items-center mb-2 shrink-0">
                <span className="font-headline-sm text-base text-primary font-bold">
                  Dearest Puspa,
                </span>
                <span className="material-symbols-outlined material-fill text-primary text-sm">
                  favorite
                </span>
              </div>
              <p className="font-body-sm text-xs sm:text-sm text-on-surface leading-relaxed overflow-y-auto pr-1 flex-1">
                {fullText.slice(0, typedLength)}
                {isOpened && typedLength < fullText.length && (
                  <span className="inline-block w-1.5 h-3.5 bg-primary ml-0.5 animate-pulse align-middle" />
                )}
              </p>
            </div>
            <div className="flex justify-between items-center pt-2 mt-2 border-t border-surface-variant text-[11px] text-on-surface-variant shrink-0">
              <span>{currentLetter.footerLeft}</span>
              <span className="italic font-headline-sm text-xs text-primary">
                {currentLetter.footerRight}
              </span>
            </div>
          </div>

          {/* Envelope Back Pocket */}
          <div className="absolute inset-0 bg-surface-container rounded-lg z-10 pointer-events-none" />

          {/* Envelope Flap */}
          <div
            className={`absolute top-0 left-0 w-full h-24 bg-surface-container-highest rounded-t-lg origin-top transition-transform duration-500 ${
              isOpened ? 'z-10' : 'z-30'
            }`}
            style={{
              clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
              transform: isOpened ? 'rotateX(180deg)' : 'rotateX(0deg)',
            }}
          />

          {/* Golden Wax Seal */}
          <div
            className={`absolute top-16 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-12 h-12 bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 rounded-full shadow-md flex items-center justify-center border-2 border-amber-200 transition-all duration-300 ${
              isOpened ? 'scale-0 rotate-45 opacity-0' : 'scale-100 hover:scale-110 opacity-100'
            }`}
          >
            <span className="material-symbols-outlined material-fill text-on-primary text-lg">
              favorite
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-space-md z-20 flex flex-wrap items-center justify-center gap-3">
        {!isOpened ? (
          <button
            type="button"
            onClick={handleOpenEnvelope}
            className="px-space-lg py-2.5 bg-primary text-on-primary rounded-full font-label-md font-semibold shadow-md hover:opacity-90 active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">mark_email_read</span>
            <span>Open Envelope</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleResetEnvelope}
            className="px-space-md py-2.5 bg-primary-container text-on-primary-container rounded-full font-label-md font-semibold shadow-sm hover:opacity-90 active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">refresh</span>
            <span>Reset / Re-read Letter</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            onBurstLove();
            onNavigate('reasons');
          }}
          className="px-space-md py-2.5 bg-surface-container-low text-primary border border-outline-variant/40 rounded-full font-label-md font-semibold hover:bg-surface-container transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <span>10 Reasons Next</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </button>
      </div>
    </main>
  );
}
