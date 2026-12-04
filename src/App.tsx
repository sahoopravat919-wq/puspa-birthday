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
  setSongVolume,
  setTrackCustomAudioUrl,
  startSongPlayback,
  stopSongPlayback,
  type SongId,
} from './utils/audio';
import {
  deleteSongBlob,
  loadAllSavedSongBlobs,
  loadSavedSongTitles,
  saveSongBlob,
  saveSongMeta,
  type SavedSongMeta,
} from './utils/songStorage';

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
  const [activeSongId, setActiveSongId] = useState<SongId>('her-fav-1');
  const [customMeta, setCustomMeta] = useState<Partial<Record<SongId, SavedSongMeta>>>(() =>
    loadSavedSongTitles()
  );
  const [customAudioLoaded, setCustomAudioLoaded] = useState<Partial<Record<SongId, boolean>>>({});
  const [volume, setVolume] = useState(0.75);
  const [burstTick, setBurstTick] = useState(0);

  useEffect(() => {
    let mounted = true;
    void loadAllSavedSongBlobs().then((urls) => {
      if (!mounted) return;
      const loadedFlags: Partial<Record<SongId, boolean>> = {};
      (Object.keys(urls) as SongId[]).forEach((id) => {
        const url = urls[id];
        if (url) {
          setTrackCustomAudioUrl(id, url);
          loadedFlags[id] = true;
        }
      });
      setCustomAudioLoaded(loadedFlags);
    });
    return () => {
      mounted = false;
    };
  }, []);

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

  const handleUploadTrackAudio = (songId: SongId, file: File) => {
    const objectUrl = URL.createObjectURL(file);
    setTrackCustomAudioUrl(songId, objectUrl);
    void saveSongBlob(songId, file);

    const existingTitle = customMeta[songId]?.title;
    const cleanFileName = file.name.replace(/\.[^/.]+$/, '');
    const nextMeta: SavedSongMeta = {
      title: existingTitle || cleanFileName,
      fileName: file.name,
    };
    saveSongMeta(songId, nextMeta);

    setCustomMeta((prev) => ({ ...prev, [songId]: nextMeta }));
    setCustomAudioLoaded((prev) => ({ ...prev, [songId]: true }));
    setActiveSongId(songId);
    setIsMusicPlaying(true);
    startSongPlayback(songId);
  };

  const handleRenameTrack = (songId: SongId, newTitle: string) => {
    const prevMeta = customMeta[songId];
    const nextMeta: SavedSongMeta = {
      title: newTitle,
      fileName: prevMeta?.fileName || '',
    };
    saveSongMeta(songId, nextMeta);
    setCustomMeta((prev) => ({ ...prev, [songId]: nextMeta }));
  };

  const handleResetTrack = (songId: SongId) => {
    setTrackCustomAudioUrl(songId, null);
    void deleteSongBlob(songId);
    saveSongMeta(songId, null);

    setCustomMeta((prev) => {
      const copy = { ...prev };
      delete copy[songId];
      return copy;
    });
    setCustomAudioLoaded((prev) => ({ ...prev, [songId]: false }));

    if (activeSongId === songId && isMusicPlaying) {
      startSongPlayback(songId);
    }
  };

  const handleChangeVolume = (nextVol: number) => {
    setVolume(nextVol);
    setSongVolume(nextVol);
  };

  useEffect(() => {
    return () => {
      stopSongPlayback();
    };
  }, []);

  const baseTrack = BUILTIN_SONGS.find((s) => s.id === activeSongId);
  const currentSongTitle =
    customMeta[activeSongId]?.title || baseTrack?.title || 'Birthday Song';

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
            customMeta={customMeta}
            customAudioLoaded={customAudioLoaded}
            volume={volume}
            onToggleMusic={handleToggleMusic}
            onSelectSong={handleSelectSong}
            onUploadTrackAudio={handleUploadTrackAudio}
            onRenameTrack={handleRenameTrack}
            onResetTrack={handleResetTrack}
            onChangeVolume={handleChangeVolume}
          />
        )}
        {activeScreen === 'ceremony' && (
          <CakeCeremonyView
            onNavigate={handleNavigate}
            onBurstLove={handleBurstLove}
            isMusicPlaying={isMusicPlaying}
            activeSongId={activeSongId}
            customMeta={customMeta}
            customAudioLoaded={customAudioLoaded}
            volume={volume}
            onToggleMusic={handleToggleMusic}
            onSelectSong={handleSelectSong}
            onUploadTrackAudio={handleUploadTrackAudio}
            onRenameTrack={handleRenameTrack}
            onResetTrack={handleResetTrack}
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
