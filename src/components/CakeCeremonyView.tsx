import { useEffect, useState } from 'react';
import type { ScreenId } from '../data/celebrationData';
import { playCelebrationChord, playChime, type SongId } from '../utils/audio';
import type { SavedSongMeta } from '../utils/songStorage';
import { SongPlayerCard } from './SongPlayerCard';

interface CakeCeremonyViewProps {
  onNavigate: (screen: ScreenId) => void;
  onBurstLove: () => void;
  isMusicPlaying: boolean;
  activeSongId: SongId;
  customMeta: Partial<Record<SongId, SavedSongMeta>>;
  customAudioLoaded: Partial<Record<SongId, boolean>>;
  volume: number;
  onToggleMusic: () => void;
  onSelectSong: (songId: SongId) => void;
  onUploadTrackAudio: (songId: SongId, file: File) => void;
  onRenameTrack: (songId: SongId, newTitle: string) => void;
  onResetTrack: (songId: SongId) => void;
  onChangeVolume: (volume: number) => void;
}

interface ConfettiPiece {
  id: number;
  dx: number;
  dy: number;
  rot: number;
  size: number;
  color: string;
  isCircle: boolean;
}

const CONFETTI_COLORS = ['#f472b6', '#a43073', '#ffd8e7', '#ffafd3', '#e9ddff', '#6b38d4'];

export function CakeCeremonyView({
  onNavigate,
  onBurstLove,
  isMusicPlaying,
  activeSongId,
  customMeta,
  customAudioLoaded,
  volume,
  onToggleMusic,
  onSelectSong,
  onUploadTrackAudio,
  onRenameTrack,
  onResetTrack,
  onChangeVolume,
}: CakeCeremonyViewProps) {
  const [targetTimestamp] = useState(
    () => Date.now() + 5 * 24 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000
  );
  const [countdown, setCountdown] = useState({
    days: 5,
    hours: 12,
    minutes: 0,
    seconds: 0,
  });

  const [candlesLit, setCandlesLit] = useState(true);
  const [cakeSliced, setCakeSliced] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [secretModalOpen, setSecretModalOpen] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const distance = Math.max(0, targetTimestamp - Date.now());
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      setCountdown({ days, hours, minutes, seconds });
    };
    updateTimer();
    const timer = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(timer);
  }, [targetTimestamp]);

  const triggerConfetti = () => {
    const pieces: ConfettiPiece[] = Array.from({ length: 48 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 140 + 45;
      return {
        id: Date.now() + i + Math.random(),
        dx: Math.cos(angle) * velocity,
        dy: Math.sin(angle) * velocity,
        rot: Math.random() * 360,
        size: Math.random() * 7 + 5,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        isCircle: Math.random() > 0.5,
      };
    });
    setConfetti(pieces);
    window.setTimeout(() => setConfetti([]), 1600);
  };

  const handleLightCandles = () => {
    setCandlesLit(true);
    playChime(523.25);
  };

  const handleBlowCandles = () => {
    setCandlesLit(false);
    playCelebrationChord();
    triggerConfetti();
    onBurstLove();
  };

  const handleSliceCake = () => {
    setCakeSliced(true);
    playChime(783.99);
    triggerConfetti();
  };

  const handleOpenSecret = () => {
    setSecretModalOpen(true);
    playCelebrationChord();
    triggerConfetti();
  };

  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-space-md py-space-lg flex flex-col gap-space-xl">
      {/* Subheader bar matching Stitch screen */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('surprise')}
          className="inline-flex items-center gap-1.5 text-primary hover:text-primary-container transition-colors font-label-md font-medium min-h-[40px] cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
          <span>Magical Birthday Moment</span>
        </button>
        <span className="material-symbols-outlined material-fill text-xl text-primary">
          favorite
        </span>
      </div>

      {/* Hero Section / Greeting */}
      <section className="text-center flex flex-col items-center gap-space-sm">
        <div className="inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm shadow-sm animate-pulse-soft">
          <span className="material-symbols-outlined material-fill text-sm">auto_awesome</span>
          <span>Celebrating Puspa&apos;s Special Day</span>
          <span className="material-symbols-outlined material-fill text-sm">auto_awesome</span>
        </div>
        <h1 className="font-headline-xl text-on-surface tracking-tight mt-1">
          Puspa&apos;s Magical Celebration
        </h1>
        <p className="font-body-lg text-on-surface-variant max-w-xl mx-auto">
          Every second counts down to the most wonderful moment of the year. Make a wish and let
          the magic begin!
        </p>
      </section>

      {/* Live Birthday Countdown Timer */}
      <section className="bg-surface-container-low rounded-lg p-space-lg shadow-sm border border-outline-variant/30 relative overflow-hidden">
        <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
          <span className="material-symbols-outlined text-9xl text-primary">favorite</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-space-md">
          <h2 className="font-headline-md text-primary flex items-center gap-2">
            <span className="material-symbols-outlined material-fill">timer</span>
            <span>Live Birthday Countdown</span>
          </h2>
          <span className="font-label-sm text-on-surface-variant">Active Celebration</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md text-center">
          {[
            { label: 'Days', value: countdown.days, delay: '0s' },
            { label: 'Hours', value: countdown.hours, delay: '0.4s' },
            { label: 'Minutes', value: countdown.minutes, delay: '0.8s' },
            { label: 'Seconds', value: countdown.seconds, delay: '1.2s' },
          ].map((unit) => (
            <div
              key={unit.label}
              className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm border border-primary-fixed-dim/40 flex flex-col items-center justify-center floating-element"
              style={{ animationDelay: unit.delay }}
            >
              <span className="font-headline-lg text-primary tabular-nums">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-on-surface-variant uppercase tracking-wider mt-1">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Birthday Cake Section */}
      <section className="bg-gradient-to-b from-primary-fixed/25 to-surface-container-low rounded-lg p-space-lg shadow-sm border border-primary-fixed-dim/50 text-center relative overflow-hidden">
        {/* Confetti Overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="confetti-piece absolute left-1/2 top-1/2"
              style={
                {
                  width: `${piece.size}px`,
                  height: `${piece.size}px`,
                  backgroundColor: piece.color,
                  borderRadius: piece.isCircle ? '50%' : '2px',
                  '--dx': `${piece.dx}px`,
                  '--dy': `${piece.dy}px`,
                  '--rot': `${piece.rot}deg`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="flex flex-col items-center gap-2 mb-space-md">
          <span className="font-label-sm uppercase tracking-widest text-on-primary-container font-bold">
            Interactive Ceremony
          </span>
          <h2 className="font-headline-lg text-on-surface">The Magical Cake Ceremony</h2>
          <p className="font-body-sm text-on-surface-variant max-w-md">
            Tap the buttons below to light up the candles, then blow them out to trigger a
            wonderful surprise celebration!
          </p>
        </div>

        {/* 3-Tier Cake Graphic */}
        <div className="relative w-64 h-64 mx-auto my-space-md flex items-end justify-center">
          {/* Candles & Flames */}
          <div className="absolute top-6 w-48 flex justify-around z-10">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="relative flex flex-col items-center">
                <div
                  className={`w-4 h-6 bg-amber-400 rounded-full shadow-[0_0_12px_#fbbf24] transition-all duration-300 ${
                    candlesLit ? 'animate-flicker scale-100 opacity-100' : 'scale-0 opacity-0'
                  }`}
                />
                <div className="w-2 h-10 bg-amber-100 rounded-sm border border-amber-300/60" />
              </div>
            ))}
          </div>

          {/* Cake Tiers */}
          <div className="w-full flex flex-col items-center">
            {/* Top Tier */}
            <div className="w-36 h-14 bg-primary-container rounded-t-xl shadow-inner relative flex items-center justify-center border-b-2 border-primary/20">
              <div className="absolute -top-2 w-full flex justify-around px-2">
                {[0, 1, 2, 3].map((dot) => (
                  <div key={dot} className="w-4 h-4 rounded-full bg-surface-bright" />
                ))}
              </div>
              <span className="text-on-primary-container font-headline-sm text-xs font-bold tracking-wider">
                PUSPA
              </span>
            </div>

            {/* Middle Tier */}
            <div className="w-48 h-16 bg-secondary-fixed-dim/70 rounded-t-lg shadow-inner relative flex items-center justify-center">
              <div className="absolute top-0 w-full flex justify-around">
                {[0, 1, 2, 3, 4].map((dot) => (
                  <div key={dot} className="w-5 h-5 rounded-full bg-surface-bright" />
                ))}
              </div>
              <div className="flex gap-2 opacity-70 mt-2">
                {[0, 1, 2].map((h) => (
                  <span key={h} className="material-symbols-outlined text-sm text-secondary">
                    favorite
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Tier */}
            <div className="w-64 h-20 bg-primary/20 rounded-t-2xl shadow-md relative flex items-center justify-center">
              <div className="absolute top-0 w-full flex justify-around">
                {[0, 1, 2, 3, 4, 5].map((dot) => (
                  <div key={dot} className="w-6 h-6 rounded-full bg-surface-bright shadow-sm" />
                ))}
              </div>
              <span className="text-primary font-headline-sm text-sm font-bold tracking-widest mt-2">
                HAPPY BIRTHDAY
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons for Cake */}
        <div className="flex flex-wrap justify-center gap-3 mt-space-md">
          <button
            type="button"
            onClick={handleLightCandles}
            className="px-space-md py-2.5 bg-surface rounded-full shadow-sm text-primary font-label-md font-bold border border-primary/30 hover:bg-primary-fixed-dim/20 transition-all active:scale-[0.98] flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">local_fire_department</span>
            <span>Light Candles</span>
          </button>

          <button
            type="button"
            onClick={handleBlowCandles}
            className="px-space-lg py-2.5 bg-primary text-on-primary rounded-full shadow-lg font-label-md font-bold hover:opacity-95 transition-all active:scale-[0.98] flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">air</span>
            <span>Blow Out Candles</span>
          </button>

          <button
            type="button"
            onClick={() => {
              handleLightCandles();
              setCakeSliced(false);
            }}
            className="px-space-md py-2.5 bg-surface-container-high rounded-full shadow-sm text-on-surface font-label-md font-bold border border-outline-variant/30 hover:bg-surface-container-highest transition-all active:scale-[0.98] flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">refresh</span>
            <span>Reset</span>
          </button>
        </div>

        <p className="font-label-sm text-on-surface-variant mt-space-sm italic">
          {candlesLit
            ? 'Candles are glowing brightly awaiting your wish!'
            : '🎉 Yay! Happy Birthday Puspa! Your wish has been sent to the stars! ✨'}
        </p>

        {/* Virtual Cake Cutting */}
        <div className="mt-space-lg pt-space-md border-t border-primary-fixed-dim/30 flex flex-col items-center gap-3">
          <div>
            <h3 className="font-headline-md text-on-surface">Virtual Cake Cutting</h3>
            <p className="font-body-sm text-on-surface-variant">
              Click the knife to slice a delicious piece for Puspa!
            </p>
          </div>
          <button
            type="button"
            onClick={handleSliceCake}
            className="px-space-md py-2.5 bg-primary-container text-on-primary-container rounded-full shadow-md font-label-md font-bold hover:opacity-95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">content_cut</span>
            <span>Cut the Cake</span>
          </button>
          {cakeSliced && (
            <p className="font-label-sm italic text-primary font-semibold">
              🍰 Slice ready! A delicious layer of strawberry magic revealed!
            </p>
          )}
        </div>

        {/* Magical Birthday Song Player */}
        <div className="mt-space-lg pt-space-md border-t border-primary-fixed-dim/30 max-w-md mx-auto w-full text-left">
          <SongPlayerCard
            isPlaying={isMusicPlaying}
            activeSongId={activeSongId}
            customMeta={customMeta}
            customAudioLoaded={customAudioLoaded}
            volume={volume}
            onTogglePlay={onToggleMusic}
            onSelectSong={onSelectSong}
            onUploadTrackAudio={onUploadTrackAudio}
            onRenameTrack={onRenameTrack}
            onResetTrack={onResetTrack}
            onChangeVolume={onChangeVolume}
          />
        </div>

        {/* One Last Surprise Button */}
        <div className="mt-space-lg pt-space-md border-t border-primary-fixed-dim/30 flex flex-col items-center">
          <button
            type="button"
            onClick={handleOpenSecret}
            className="px-space-lg py-3 bg-secondary text-on-secondary rounded-full shadow-lg font-label-md font-bold hover:opacity-95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined">auto_awesome</span>
            <span>One Last Surprise For You</span>
          </button>
        </div>
      </section>

      {/* Personal Birthday Wish Message */}
      <section className="bg-surface-container-low rounded-lg p-space-lg shadow-sm border border-outline-variant/30 flex flex-col gap-space-md relative">
        <div className="absolute top-6 right-6 text-primary/20 pointer-events-none">
          <span className="material-symbols-outlined text-6xl">format_quote</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary font-bold text-lg shadow-sm shrink-0">
            BP
          </div>
          <div>
            <h3 className="font-headline-sm text-on-surface">A Special Note For Puspa</h3>
            <span className="font-label-sm text-on-surface-variant">From Your Best Friend</span>
          </div>
        </div>
        <div className="space-y-3 font-body-md text-on-surface-variant leading-relaxed">
          <p>Dearest Puspa,</p>
          <p>
            Happy, happy birthday to the most incredible soul I know! Your warmth, laughter, and
            radiant spirit light up every single room you walk into.
          </p>
          <p>
            May this coming year bring you boundless joy, magnificent adventures, and all the sweet
            moments your heart can hold. Never stop shining as brightly as you do today!
          </p>
          <p className="font-headline-sm text-primary italic pt-1">
            With all my love and endless hugs, <br />— Your Best Friend Forever
          </p>
        </div>
      </section>

      {/* Secret Message Modal */}
      {secretModalOpen && (
        <div
          className="fixed inset-0 bg-inverse-surface/65 backdrop-blur-sm z-50 flex items-center justify-center p-space-md"
          onClick={() => setSecretModalOpen(false)}
        >
          <div
            className="bg-surface rounded-lg p-space-lg max-w-md w-full shadow-lg border border-primary/30 flex flex-col items-center text-center relative gap-space-md"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close secret message"
              onClick={() => setSecretModalOpen(false)}
              className="absolute top-3 right-3 min-h-[40px] min-w-[40px] flex items-center justify-center text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <span className="material-symbols-outlined material-fill text-4xl text-primary">
              favorite
            </span>
            <h3 className="font-headline-lg text-on-surface">A Secret Message For You</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Puspa, you bring endless joy to everyone around you. May your dreams soar higher this
              year and every single day ahead be filled with boundless magic!
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSecretModalOpen(false);
                  onNavigate('letter');
                }}
                className="px-space-md py-2.5 bg-primary-fixed text-on-primary-fixed rounded-full font-label-md font-bold cursor-pointer"
              >
                Read Personal Letter
              </button>
              <button
                type="button"
                onClick={() => setSecretModalOpen(false)}
                className="px-space-md py-2.5 bg-primary text-on-primary rounded-full font-label-md font-bold cursor-pointer"
              >
                Close with Love
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
