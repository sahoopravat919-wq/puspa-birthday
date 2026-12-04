import { useEffect, useState } from 'react';
import {
  HERO_CELEBRATION_IMAGE,
  POLAROID_MEMORIES,
  SPECIAL_REASONS,
  TIMELINE_CHAPTERS,
  type ScreenId,
} from '../data/celebrationData';
import { playCelebrationChord, playChime } from '../utils/audio';
import { ResilientImage } from './ResilientImage';

interface SurpriseHomeViewProps {
  onNavigate: (screen: ScreenId) => void;
  onBurstLove: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function SurpriseHomeView({
  onNavigate,
  onBurstLove,
  isMusicPlaying,
  onToggleMusic,
}: SurpriseHomeViewProps) {
  // Live ticking milestone clock (counting toward next celebration midnight / milestone)
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });
  const [candlesOut, setCandlesOut] = useState<boolean[]>([false, false, false]);
  const [openReasons, setOpenReasons] = useState<Record<number, boolean>>({ 1: true });
  const [vaultUnlocked, setVaultUnlocked] = useState(false);

  useEffect(() => {
    const computeRemaining = () => {
      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(23, 59, 59, 999);
      const diff = Math.max(0, endOfDay.getTime() - now.getTime());
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ hours, minutes, seconds });
    };

    computeRemaining();
    const id = window.setInterval(computeRemaining, 1000);
    return () => window.clearInterval(id);
  }, []);

  const allCandlesOut = candlesOut.every(Boolean);

  const handleBlowSingleCandle = (index: number) => {
    if (candlesOut[index]) return;
    const next = [...candlesOut];
    next[index] = true;
    setCandlesOut(next);
    playChime(659.25);

    if (next.every(Boolean)) {
      playCelebrationChord();
      onBurstLove();
    }
  };

  const handleBlowAllCandles = () => {
    setCandlesOut([true, true, true]);
    playCelebrationChord();
    onBurstLove();
  };

  const handleRelightCandles = () => {
    setCandlesOut([false, false, false]);
    playChime(523.25);
  };

  const handleToggleReason = (id: number) => {
    setOpenReasons((prev) => {
      const nextOpen = !prev[id];
      if (nextOpen) playChime(440);
      return { ...prev, [id]: nextOpen };
    });
  };

  const handleUnlockVault = () => {
    if (!vaultUnlocked) {
      setVaultUnlocked(true);
      playChime(880);
      onBurstLove();
    }
  };

  const scrollToCake = () => {
    const el = document.getElementById('surprise-cake');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <main className="w-full max-w-6xl mx-auto px-space-md py-space-lg md:py-space-xl flex flex-col gap-space-xl relative overflow-hidden">
      {/* 1. Hero / Welcome Screen */}
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center py-space-sm">
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-primary-fixed rounded-full filter blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute top-20 -right-12 w-48 h-48 bg-secondary-fixed rounded-full filter blur-3xl opacity-55 pointer-events-none" />

        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left relative z-10">
          <div className="inline-flex items-center gap-space-xs bg-surface-container-low px-space-md py-1.5 rounded-full mb-space-md shadow-sm border border-outline-variant/30 floating-element">
            <span className="material-symbols-outlined material-fill text-primary text-sm">
              auto_awesome
            </span>
            <span className="font-label-sm text-on-surface-variant">Happy Birthday Puspa!</span>
          </div>

          <h1 className="font-headline-xl text-on-surface mb-space-md max-w-xl">
            A Little World Made Just for Puspa
          </h1>

          <p className="font-body-md md:font-body-lg text-on-surface-variant mb-space-lg max-w-md">
            Every second with you is a celebration of pure joy, elegance, and magic. Step inside
            your special digital sanctuary.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={scrollToCake}
              className="w-full sm:w-auto px-space-lg py-3.5 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label-md font-semibold rounded-full shadow-lg hover:shadow-primary/35 active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Open Your Surprise</span>
              <span className="material-symbols-outlined text-base">arrow_downward</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('memories')}
              className="w-full sm:w-auto px-space-md py-3.5 bg-surface-container-low text-primary font-label-md font-semibold rounded-full border border-outline-variant/40 hover:bg-surface-container transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">photo_library</span>
              <span>Memory Gallery</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative z-10">
          <div className="relative w-full h-72 sm:h-80 lg:h-96 rounded-lg overflow-hidden shadow-lg group border border-outline-variant/20">
            <ResilientImage
              src={HERO_CELEBRATION_IMAGE}
              fallbackSrc={POLAROID_MEMORIES[10].src}
              alt="A warm and romantic birthday celebration setup with glowing fairy lights, pastel pink roses, golden confetti, and a lavender silk gift box."
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/70 via-on-surface/15 to-transparent flex items-end p-space-md">
              <span className="text-inverse-on-surface font-headline-sm text-base">
                ✨ Celebrating You Today &amp; Always
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Countdown Banner + Interactive Birthday Cake Bento */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch">
        {/* Birthday Countdown & Celebration Banner */}
        <div className="lg:col-span-5 bg-surface-container-low rounded-lg p-space-lg shadow-sm border border-outline-variant/25 flex flex-col items-center justify-center text-center">
          <span className="font-label-sm uppercase tracking-wider text-primary mb-1 font-bold">
            Special Milestone
          </span>
          <h2 className="font-headline-md text-on-surface mb-space-md">
            The Day the World Got Brighter
          </h2>
          <div className="grid grid-cols-3 gap-space-sm w-full max-w-xs mb-space-md">
            <div className="bg-surface px-space-sm py-space-sm rounded-xl shadow-xs border border-primary-fixed-dim/30">
              <span className="block font-headline-sm text-primary font-bold tabular-nums">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-on-surface-variant">Hours</span>
            </div>
            <div className="bg-surface px-space-sm py-space-sm rounded-xl shadow-xs border border-primary-fixed-dim/30">
              <span className="block font-headline-sm text-primary font-bold tabular-nums">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-on-surface-variant">Minutes</span>
            </div>
            <div className="bg-surface px-space-sm py-space-sm rounded-xl shadow-xs border border-primary-fixed-dim/30">
              <span className="block font-headline-sm text-primary font-bold tabular-nums">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-on-surface-variant">Seconds</span>
            </div>
          </div>
          <p className="font-body-sm text-on-surface-variant mb-space-md">
            Wishing the happiest birthday to our favorite person!
          </p>
          <button
            type="button"
            onClick={() => onNavigate('ceremony')}
            className="text-primary font-label-md font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Open Full Cake Ceremony</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>
        </div>

        {/* Interactive Birthday Cake */}
        <div
          id="surprise-cake"
          className="lg:col-span-7 bg-surface-container-low/90 rounded-xl p-space-lg shadow-md border border-outline-variant/30 flex flex-col items-center text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/20 rounded-full blur-2xl pointer-events-none" />
          <h2 className="font-headline-md text-on-surface mb-1">Make a Birthday Wish!</h2>
          <p className="font-body-sm text-on-surface-variant mb-space-md max-w-md">
            Tap the candles to blow them out and trigger the magic celebration.
          </p>

          {/* Cake Graphic & Candles */}
          <div className="relative w-52 h-44 mx-auto mb-space-md flex items-end justify-center">
            <div className="w-44 h-28 bg-gradient-to-r from-primary-fixed to-primary-container rounded-t-3xl shadow-md relative flex justify-around items-start pt-2">
              <div className="absolute top-0 w-full h-6 bg-surface rounded-t-3xl opacity-90" />
              <div className="relative z-10 flex gap-5 -mt-12">
                {candlesOut.map((isOut, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Blow out candle ${idx + 1}`}
                    onClick={() => handleBlowSingleCandle(idx)}
                    className="flex flex-col items-center cursor-pointer group min-w-[32px] focus-visible:outline-2 focus-visible:outline-primary rounded"
                  >
                    <div
                      className={`w-4 h-6 bg-amber-400 rounded-full shadow-[0_0_12px_#fbbf24] transition-all duration-300 ${
                        isOut ? 'scale-0 opacity-0' : 'animate-flicker'
                      }`}
                      style={{ animationDelay: `${idx * 0.18}s` }}
                    />
                    <div className="w-2.5 h-10 bg-surface-container-highest rounded-sm border border-outline-variant/30" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleBlowAllCandles}
              className="px-space-lg py-2.5 bg-primary text-on-primary font-label-md font-semibold rounded-full shadow-md hover:bg-primary/90 active:scale-[0.98] transition-all cursor-pointer"
            >
              Blow Out All Candles 🎂
            </button>
            {allCandlesOut && (
              <button
                type="button"
                onClick={handleRelightCandles}
                className="px-space-md py-2.5 bg-surface text-primary font-label-md font-semibold rounded-full border border-primary/30 hover:bg-primary-fixed/40 transition-all cursor-pointer"
              >
                Relight Candles
              </button>
            )}
          </div>

          <p
            className={`font-body-sm text-primary font-semibold mt-space-sm transition-opacity duration-500 ${
              allCandlesOut ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            🎉 Yay! May all your beautiful wishes come true, Puspa!
          </p>
        </div>
      </section>

      {/* 4. Personal Birthday Letter + 5. Vibe Player & Secret Vault */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch">
        {/* Personal Birthday Letter Card */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-lg shadow-md border border-primary-fixed relative flex flex-col justify-between">
          <div>
            <div className="inline-block bg-primary text-on-primary px-space-sm py-1 rounded-full font-label-sm mb-space-sm">
              A Note For You 💌
            </div>
            <h2 className="font-headline-md text-on-surface mb-space-sm">Dearest Puspa,</h2>
            <p className="font-body-sm md:font-body-md text-on-surface-variant leading-relaxed mb-space-sm">
              Words cannot truly express how deeply grateful I am to have you in my life. Your
              kindness lights up every room, your laughter is pure music, and your resilient,
              gorgeous heart inspires everyone around you.
            </p>
            <p className="font-body-sm md:font-body-md text-on-surface-variant leading-relaxed mb-space-md">
              May this coming year bring you boundless adventures, quiet moments of peace, and all
              the dreams your heart dares to whisper. Never forget how fiercely loved and
              appreciated you are.
            </p>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4 pt-3 border-t border-outline-variant/20">
            <button
              type="button"
              onClick={() => onNavigate('letter')}
              className="px-space-md py-2 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md font-semibold hover:bg-primary-fixed-dim/70 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">mail</span>
              <span>Open Interactive Letter</span>
            </button>
            <div className="text-right font-headline-sm text-primary italic">
              With all my love, <br />
              Your Friend ❤️
            </div>
          </div>
        </div>

        {/* Right Column: Music Player + Secret Love Vault */}
        <div className="lg:col-span-5 flex flex-col gap-space-lg">
          {/* Interactive Music / Vibe Player */}
          <div className="bg-surface-container-low rounded-xl p-space-md shadow-md border border-outline-variant/25">
            <div className="flex items-center gap-space-md mb-space-md">
              <div className="w-14 h-14 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-inner shrink-0">
                <span className="material-symbols-outlined material-fill text-2xl">album</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-base text-on-surface font-semibold">
                  Birthday Serenade Vibe
                </h3>
                <p className="font-body-sm text-on-surface-variant">
                  Custom Soundtrack for Puspa
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-end gap-1.5 h-7 text-primary" aria-hidden="true">
                <span
                  className={`w-1.5 h-4 bg-primary rounded-full ${isMusicPlaying ? 'eq-bar' : ''}`}
                />
                <span
                  className={`w-1.5 h-7 bg-primary rounded-full ${isMusicPlaying ? 'eq-bar' : ''}`}
                  style={{ animationDelay: '0.12s' }}
                />
                <span
                  className={`w-1.5 h-3 bg-primary rounded-full ${isMusicPlaying ? 'eq-bar' : ''}`}
                  style={{ animationDelay: '0.24s' }}
                />
                <span
                  className={`w-1.5 h-5 bg-primary rounded-full ${isMusicPlaying ? 'eq-bar' : ''}`}
                  style={{ animationDelay: '0.36s' }}
                />
              </div>
              <button
                type="button"
                aria-label={isMusicPlaying ? 'Pause Birthday Serenade' : 'Play Birthday Serenade'}
                onClick={onToggleMusic}
                className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined">
                  {isMusicPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>
            </div>
          </div>

          {/* Secret Love Vault */}
          <div className="bg-gradient-to-br from-primary-fixed to-surface-container-low rounded-xl p-space-lg text-center shadow-md border border-primary/30 flex-1 flex flex-col items-center justify-center">
            <span
              className={`material-symbols-outlined text-primary text-4xl mb-1 ${
                vaultUnlocked ? '' : 'material-fill'
              }`}
            >
              {vaultUnlocked ? 'lock_open' : 'lock'}
            </span>
            <h3 className="font-headline-md text-on-surface mb-1">Secret Love Vault</h3>
            <p className="font-body-sm text-on-surface-variant mb-space-md">
              Tap to unlock your surprise digital gift box!
            </p>
            {!vaultUnlocked ? (
              <button
                type="button"
                onClick={handleUnlockVault}
                className="px-space-md py-2.5 bg-primary text-on-primary font-label-md font-semibold rounded-full shadow-sm hover:bg-primary/90 transition-all cursor-pointer"
              >
                Unlock Vault 🎁
              </button>
            ) : (
              <div className="mt-2 p-space-md bg-surface rounded-lg shadow-inner text-left w-full border border-primary/20">
                <span className="font-headline-sm text-sm text-primary block mb-1 font-semibold">
                  ✨ You&apos;ve Unlocked VIP Access!
                </span>
                <p className="font-body-sm text-on-surface-variant">
                  A special voucher for unlimited hugs, coffee dates, and your favorite treats on
                  demand whenever you want!
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. 10 Clickable Reasons Accordion + 7. Friendship Timeline */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-end justify-between gap-2 mb-space-md">
            <div>
              <h2 className="font-headline-md text-on-surface">10 Reasons You&apos;re Special</h2>
              <p className="font-body-sm text-on-surface-variant">
                Tap each card to discover why you are truly one of a kind.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reasons')}
              className="text-primary font-label-md font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>3D Flip Cards</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            {SPECIAL_REASONS.map((reason) => {
              const isOpen = !!openReasons[reason.id];
              return (
                <button
                  key={reason.id}
                  type="button"
                  onClick={() => handleToggleReason(reason.id)}
                  aria-expanded={isOpen}
                  className="text-left bg-surface-container-low rounded-lg p-space-sm shadow-xs border border-outline-variant/25 cursor-pointer transition-colors hover:bg-surface-container flex flex-col"
                >
                  <div className="flex justify-between items-center w-full gap-2">
                    <span className="font-headline-sm text-sm text-primary font-bold">
                      Reason #{reason.id}
                    </span>
                    <span
                      className={`material-symbols-outlined text-on-surface-variant transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </div>
                  {isOpen && (
                    <p className="font-body-sm text-on-surface-variant mt-space-xs">
                      {reason.shortReason}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7. Friendship Timeline */}
        <div className="lg:col-span-5 bg-surface-container-low rounded-xl p-space-lg border border-outline-variant/25">
          <div className="mb-space-md">
            <h2 className="font-headline-md text-on-surface">Our Milestone Journey</h2>
            <p className="font-body-sm text-on-surface-variant">
              Milestones of wonderful memories together.
            </p>
          </div>
          <div className="border-l-2 border-primary-container ml-3 pl-space-md space-y-space-lg">
            {TIMELINE_CHAPTERS.map((item) => (
              <div key={item.chapter} className="relative">
                <div className="absolute -left-[29px] top-0.5 w-4 h-4 rounded-full bg-primary border-4 border-surface-container-low" />
                <span className="font-label-sm text-primary font-bold block">{item.chapter}</span>
                <h3 className="font-headline-sm text-base text-on-surface font-semibold">
                  {item.title}
                </h3>
                <p className="font-body-sm text-on-surface-variant mt-0.5">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Polaroid Preview Strip + Final Wishes & Heart Burst */}
      <section className="bg-surface-container-lowest/90 rounded-xl p-space-lg border border-outline-variant/25 shadow-sm text-center flex flex-col items-center">
        <h2 className="font-headline-lg text-on-surface mb-1">Send Love to Puspa</h2>
        <p className="font-body-md text-on-surface-variant mb-space-md max-w-md">
          Tap below to shower the screen with floating hearts, or explore the full Polaroid Memory
          Lane!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-lg">
          <button
            type="button"
            onClick={() => {
              playChime(587.33);
              onBurstLove();
            }}
            className="w-full sm:flex-1 py-3.5 px-space-lg bg-gradient-to-r from-primary via-primary-container to-secondary text-on-primary font-label-md font-semibold rounded-full shadow-lg hover:shadow-primary/40 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined material-fill text-lg">favorite</span>
            <span>Send Love ❤️</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('finale')}
            className="w-full sm:w-auto py-3.5 px-space-lg bg-primary-fixed text-on-primary-fixed font-label-md font-semibold rounded-full hover:bg-primary-fixed-dim/70 transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-lg">auto_awesome</span>
            <span>View Final Blessing</span>
          </button>
        </div>
      </section>
    </main>
  );
}
