import {
  FINALE_PORTRAIT_IMAGE,
  POLAROID_MEMORIES,
  type ScreenId,
} from '../data/celebrationData';
import { playCelebrationChord } from '../utils/audio';
import { ResilientImage } from './ResilientImage';

interface FinaleViewProps {
  onNavigate: (screen: ScreenId) => void;
  onBurstLove: () => void;
}

export function FinaleView({ onNavigate, onBurstLove }: FinaleViewProps) {
  const handleReplay = () => {
    playCelebrationChord();
    onBurstLove();
    onNavigate('surprise');
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-space-md py-space-xl max-w-4xl mx-auto w-full relative overflow-hidden">
      {/* Ambient background decorative glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-primary-fixed/35 blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-16 right-10 w-96 h-96 rounded-full bg-secondary-fixed/25 blur-3xl animate-pulse-soft" />
      </div>

      {/* Central Celebratory Card */}
      <div className="relative z-10 w-full bg-surface-container-lowest/85 backdrop-blur-xl border border-outline-variant/30 rounded-lg p-space-lg md:p-space-xl shadow-xl flex flex-col items-center text-center">
        {/* Icon Badge */}
        <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-space-md shadow-sm">
          <span className="material-symbols-outlined material-fill text-3xl">favorite</span>
        </div>

        {/* Title */}
        <h1 className="font-headline-xl text-primary mb-space-md tracking-tight max-w-2xl">
          Happy Birthday Once Again, Puspa! ❤️
        </h1>

        {/* Message */}
        <p className="font-body-md md:font-body-lg text-on-surface-variant max-w-2xl mb-space-lg leading-relaxed">
          May God bless you with endless happiness, success and everything your heart wishes for.
          Keep smiling, keep shining and never stop being yourself.
        </p>

        {/* Portrait Photo Frame */}
        <div className="w-full max-w-md h-72 md:h-80 rounded-lg overflow-hidden shadow-md mb-space-lg relative group bg-surface-container-low">
          <ResilientImage
            src={FINALE_PORTRAIT_IMAGE}
            fallbackSrc={POLAROID_MEMORIES[6].src}
            alt="Birthday celebration portrait surrounded by soft pink roses and warm glowing fairy lights."
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center justify-center px-space-lg py-3.5 rounded-full bg-primary text-on-primary font-label-md font-semibold shadow-lg hover:bg-surface-tint active:scale-[0.98] transition-all gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined">replay</span>
          <span>Replay Your Surprise</span>
        </button>
      </div>
    </main>
  );
}
