import { useState, type ReactNode } from 'react';
import type { ScreenId } from '../data/celebrationData';

interface ShellProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  isMusicPlaying: boolean;
  currentSongTitle: string;
  onToggleMusic: () => void;
  onBurstLove: () => void;
  onLockApp: () => void;
  children: ReactNode;
}

const DESKTOP_NAV: Array<{ id: ScreenId; label: string }> = [
  { id: 'surprise', label: 'Surprise' },
  { id: 'ceremony', label: 'Ceremony' },
  { id: 'letter', label: 'Letter' },
  { id: 'reasons', label: 'Reasons' },
  { id: 'memories', label: 'Memories' },
];

const MOBILE_NAV: Array<{ id: ScreenId; label: string; icon: string }> = [
  { id: 'surprise', label: 'Home', icon: 'favorite' },
  { id: 'ceremony', label: 'Cake', icon: 'cake' },
  { id: 'letter', label: 'Letter', icon: 'mail' },
  { id: 'reasons', label: 'Reasons', icon: 'card_giftcard' },
  { id: 'memories', label: 'Gallery', icon: 'photo_library' },
];

export function Shell({
  activeScreen,
  onNavigate,
  isMusicPlaying,
  currentSongTitle,
  onToggleMusic,
  onBurstLove,
  onLockApp,
  children,
}: ShellProps) {
  const [infoModal, setInfoModal] = useState<'about' | 'wishes' | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      {/* Top App Bar (3-zone contract) */}
      <header className="sticky top-0 left-0 w-full z-40 bg-surface/85 backdrop-blur-md border-b border-outline-variant/25">
        <div className="flex items-center justify-between gap-8 w-full px-space-md py-2.5 max-w-7xl mx-auto">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('surprise')}
            className="flex items-center gap-2 text-primary hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-lg px-1"
          >
            <span className="material-symbols-outlined material-fill text-xl">favorite</span>
            <span className="font-headline-sm font-semibold text-primary">For Puspa</span>
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Celebration Chapters"
            className="hidden md:flex items-center gap-6"
          >
            {DESKTOP_NAV.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`font-label-md text-sm whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                    isActive
                      ? 'text-primary border-primary font-semibold'
                      : 'text-on-surface-variant border-transparent hover:text-primary hover:border-primary/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Music toggle + Lock button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={isMusicPlaying}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label-md text-xs font-semibold whitespace-nowrap shrink-0 min-h-[40px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                isMusicPlaying
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-primary-container/30 text-primary hover:bg-primary-container/50'
              }`}
            >
              <span className="material-symbols-outlined text-base">
                {isMusicPlaying ? 'pause' : 'music_note'}
              </span>
              <span className="max-w-[140px] truncate">
                {isMusicPlaying ? `Playing: ${currentSongTitle}` : 'Play Song'}
              </span>
            </button>

            <button
              type="button"
              onClick={onLockApp}
              title="Lock website"
              aria-label="Lock website"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-surface-container-low border border-outline-variant/30 text-on-surface-variant hover:text-primary hover:bg-primary-fixed/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined text-lg">lock</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col pb-24 md:pb-10">{children}</div>

      {/* Footer */}
      <footer className="w-full bg-surface-container-low border-t border-outline-variant/20 py-space-lg px-space-md pb-24 md:pb-space-lg mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-space-sm text-center sm:text-left">
          <p className="font-body-sm text-on-surface-variant">
            Made with love for Puspa&apos;s Special Day
          </p>
          <div className="flex items-center gap-6 font-label-sm text-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate('finale')}
              className="hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
            >
              Finale Card
            </button>
            <button
              type="button"
              onClick={() => setInfoModal('wishes')}
              className="hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
            >
              Wishes
            </button>
            <button
              type="button"
              onClick={() => setInfoModal('about')}
              className="hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={onLockApp}
              className="hover:text-primary transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">lock</span>
              <span>Lock</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 w-full z-40 grid grid-cols-5 items-center px-1 py-1.5 bg-surface/95 backdrop-blur-md border-t border-outline-variant/30 shadow-lg"
      >
        {MOBILE_NAV.map((tab) => {
          const isActive = activeScreen === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center justify-center min-h-[44px] py-1 px-1 rounded-2xl transition-all cursor-pointer ${
                isActive
                  ? 'bg-primary-container text-on-primary-container font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-lg ${isActive ? 'material-fill' : ''}`}
              >
                {tab.icon}
              </span>
              <span className="font-label-sm text-[11px] leading-tight mt-0.5 whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Footer Info Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/65 backdrop-blur-sm flex items-center justify-center p-space-md"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="bg-surface rounded-lg p-space-lg max-w-md w-full shadow-xl border border-primary/25 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setInfoModal(null)}
              className="absolute top-3 right-3 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <span className="material-symbols-outlined material-fill text-4xl text-primary mb-2">
              {infoModal === 'about' ? 'favorite' : 'auto_awesome'}
            </span>
            <h3 className="font-headline-md text-on-surface mb-2">
              {infoModal === 'about'
                ? 'For Puspa — A Digital Keepsake'
                : 'Send a Birthday Wish'}
            </h3>
            <p className="font-body-sm text-on-surface-variant leading-relaxed mb-space-md">
              {infoModal === 'about'
                ? 'A special birthday sanctuary crafted with cherished memories, interactive candle magic, heartfelt letters, and 10 reasons why you are truly one of a kind.'
                : 'Every wish sent here carries endless happiness, warmth, and prayers for your brightest year ahead, Puspa.'}
            </p>
            <div className="flex justify-center gap-3">
              {infoModal === 'wishes' && (
                <button
                  type="button"
                  onClick={() => {
                    onBurstLove();
                    setInfoModal(null);
                  }}
                  className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-md font-semibold cursor-pointer"
                >
                  Shower Hearts
                </button>
              )}
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface font-label-md cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
