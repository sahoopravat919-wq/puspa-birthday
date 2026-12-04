/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CakeCeremonyView } from './components/CakeCeremonyView';
import { CelebrationEffects } from './components/CelebrationEffects';
import { FinaleView } from './components/FinaleView';
import { LetterView } from './components/LetterView';
import { MemoriesView } from './components/MemoriesView';
import { PasswordGate } from './components/PasswordGate';
import { ReasonsView } from './components/ReasonsView';
import { Shell } from './components/Shell';
import { SurpriseHomeView } from './components/SurpriseHomeView';
import type { ScreenId } from './data/celebrationData';
import {
  BUILTIN_SONGS,
  setCustomSongSource,
  setSongVolume,
  startSongPlayback,
  stopSongPlayback,
  type SongId,
} from './utils/audio';

const UNLOCK_STORAGE_KEY = 'puspa_celebration_unlocked';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(UNLOCK_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [activeScreen, setActiveScreen] = useState<ScreenId>('surprise');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [activeSongId, setActiveSongId] = useState<SongId>('birthday-serenade');
  const [customSongName, setCustomSongName] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.75);
  const [burstTick, setBurstTick] = useState(0);

  const handleNavigate = (screen: ScreenId) => {
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBurstLove = () => {
    setBurstTick((t) => t + 1);
  };

  const handleUnlock = (startMusic: boolean) => {
    setIsUnlocked(true);
    setActiveScreen('surprise');
    try {
      sessionStorage.setItem(UNLOCK_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    handleBurstLove();
    if (startMusic) {
      setIsMusicPlaying(true);
      startSongPlayback(activeSongId);
    }
  };

  const handleLockApp = () => {
    stopSongPlayback();
    setIsMusicPlaying(false);
    setIsUnlocked(false);
    try {
      sessionStorage.removeItem(UNLOCK_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleToggleMusic = () => {
    setIsMusicPlaying((prev) => {
      const next = !prev;
      if (next) {
        startSongPlayback(activeSongId);
      } else {
        stopSongPlayback();
      }
      return next;
    });
  };

  const handleSelectSong = (songId: SongId) => {
    setActiveSongId(songId);
    setIsMusicPlaying(true);
    startSongPlayback(songId);
  };

  const handleUploadCustomSong = (file: File) => {
    const objectUrl = URL.createObjectURL(file);
    setCustomSongSource(objectUrl);
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    setCustomSongName(cleanName);
    setActiveSongId('custom');
    setIsMusicPlaying(true);
    startSongPlayback('custom');
  };

  const handleChangeVolume = (nextVol: number) => {
    setVolume(nextVol);
    setSongVolume(nextVol);
  };

  useEffect(() => {
    return () => {
      stopSongPlayback();
      setCustomSongSource(null);
    };
  }, []);

  const currentSongTitle =
    activeSongId === 'custom'
      ? customSongName || 'Custom Song'
      : BUILTIN_SONGS.find((s) => s.id === activeSongId)?.title || 'Birthday Song';

  return (
    <>
      <CelebrationEffects burstTick={burstTick} />
      {!isUnlocked ? (
        <PasswordGate onUnlock={handleUnlock} />
      ) : (
        <Shell
          activeScreen={activeScreen}
          onNavigate={handleNavigate}
          isMusicPlaying={isMusicPlaying}
          currentSongTitle={currentSongTitle}
          onToggleMusic={handleToggleMusic}
          onBurstLove={handleBurstLove}
          onLockApp={handleLockApp}
        >
        {activeScreen === 'surprise' && (
          <SurpriseHomeView
            onNavigate={handleNavigate}
            onBurstLove={handleBurstLove}
            isMusicPlaying={isMusicPlaying}
            activeSongId={activeSongId}
            customSongName={customSongName}
            volume={volume}
            onToggleMusic={handleToggleMusic}
            onSelectSong={handleSelectSong}
            onUploadCustomSong={handleUploadCustomSong}
            onChangeVolume={handleChangeVolume}
          />
        )}
        {activeScreen === 'ceremony' && (
          <CakeCeremonyView
            onNavigate={handleNavigate}
            onBurstLove={handleBurstLove}
            isMusicPlaying={isMusicPlaying}
            activeSongId={activeSongId}
            customSongName={customSongName}
            volume={volume}
            onToggleMusic={handleToggleMusic}
            onSelectSong={handleSelectSong}
            onUploadCustomSong={handleUploadCustomSong}
            onChangeVolume={handleChangeVolume}
          />
        )}
        {activeScreen === 'letter' && (
          <LetterView onNavigate={handleNavigate} onBurstLove={handleBurstLove} />
        )}
        {activeScreen === 'reasons' && (
          <ReasonsView onNavigate={handleNavigate} onBurstLove={handleBurstLove} />
        )}
        {activeScreen === 'memories' && <MemoriesView onNavigate={handleNavigate} />}
        {activeScreen === 'finale' && (
          <FinaleView onNavigate={handleNavigate} onBurstLove={handleBurstLove} />
        )}
        </Shell>
      )}
    </>
  );
}
