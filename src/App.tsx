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
import { ReasonsView } from './components/ReasonsView';
import { Shell } from './components/Shell';
import { SurpriseHomeView } from './components/SurpriseHomeView';
import type { ScreenId } from './data/celebrationData';
import { startBirthdayMelody, stopBirthdayMelody } from './utils/audio';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('surprise');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [burstTick, setBurstTick] = useState(0);

  const handleNavigate = (screen: ScreenId) => {
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBurstLove = () => {
    setBurstTick((t) => t + 1);
  };

  const handleToggleMusic = () => {
    setIsMusicPlaying((prev) => {
      const next = !prev;
      if (next) {
        startBirthdayMelody();
      } else {
        stopBirthdayMelody();
      }
      return next;
    });
  };

  useEffect(() => {
    return () => {
      stopBirthdayMelody();
    };
  }, []);

  return (
    <>
      <CelebrationEffects burstTick={burstTick} />
      <Shell
        activeScreen={activeScreen}
        onNavigate={handleNavigate}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
        onBurstLove={handleBurstLove}
      >
        {activeScreen === 'surprise' && (
          <SurpriseHomeView
            onNavigate={handleNavigate}
            onBurstLove={handleBurstLove}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
          />
        )}
        {activeScreen === 'ceremony' && (
          <CakeCeremonyView
            onNavigate={handleNavigate}
            onBurstLove={handleBurstLove}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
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
    </>
  );
}
