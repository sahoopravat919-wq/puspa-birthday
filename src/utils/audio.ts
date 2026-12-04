// Multi-voice Web Audio API song synthesizer + per-track custom audio file playback

export type SongId = 'birthday-serenade' | 'her-fav-1' | 'her-fav-2' | 'my-song-for-her';

export interface SongTrack {
  id: SongId;
  badge: string;
  title: string;
  subtitle: string;
}

export const BUILTIN_SONGS: SongTrack[] = [
  {
    id: 'her-fav-1',
    badge: 'Her Favorite #1',
    title: 'Dhadak (Title Track)',
    subtitle: 'Ajay-Atul • Ajay Gogavale & Shreya Ghoshal',
  },
  {
    id: 'her-fav-2',
    badge: 'Her Favorite #2',
    title: 'Sapna Jahan',
    subtitle: 'Brothers • Sonu Nigam & Neeti Mohan',
  },
  {
    id: 'my-song-for-her',
    badge: 'My Song for Her',
    title: 'Achchi Lagti Ho',
    subtitle: 'Dedicated to Puspa ❤️ • Kuch Naa Kaho',
  },
  {
    id: 'birthday-serenade',
    badge: 'Birthday Anthem',
    title: 'Happy Birthday Serenade',
    subtitle: 'Warm Piano & Strings Arrangement',
  },
];

interface MelodyStep {
  melody: number;
  chord?: number[];
  bass?: number;
  ms: number;
}

const N = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  Cs4: 277.18,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  Cs5: 554.37,
  D5: 587.33,
  Eb5: 622.25,
  E5: 659.25,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
};

const SONG_ARRANGEMENTS: Record<SongId, MelodyStep[]> = {
  // Her Favorite #1: Romantic D major ballad (D - A - Bm - G)
  'her-fav-1': [
    { melody: N.Fs4, chord: [N.D3, N.A3, N.D4], bass: N.D3, ms: 460 },
    { melody: N.A4, ms: 420 },
    { melody: N.D5, ms: 540 },
    { melody: N.Cs5, chord: [N.A3, N.Cs4, N.E4], bass: N.A3, ms: 460 },
    { melody: N.A4, ms: 420 },
    { melody: N.E4, ms: 560 },

    { melody: N.D4, chord: [N.B3, N.D4, N.Fs4], bass: N.B3, ms: 440 },
    { melody: N.Fs4, ms: 420 },
    { melody: N.B4, ms: 520 },
    { melody: N.A4, chord: [N.G3, N.B3, N.D4], bass: N.G3, ms: 460 },
    { melody: N.G4, ms: 440 },
    { melody: N.Fs4, ms: 620 },

    { melody: N.A4, chord: [N.D3, N.A3, N.Fs4], bass: N.D3, ms: 440 },
    { melody: N.D5, ms: 420 },
    { melody: N.Fs5, ms: 560 },
    { melody: N.E5, chord: [N.A3, N.Cs4, N.E4], bass: N.A3, ms: 460 },
    { melody: N.Cs5, ms: 420 },
    { melody: N.A4, ms: 540 },

    { melody: N.B4, chord: [N.G3, N.B3, N.D4], bass: N.G3, ms: 460 },
    { melody: N.A4, ms: 420 },
    { melody: N.G4, chord: [N.A3, N.D4, N.E4], bass: N.A3, ms: 460 },
    { melody: N.Fs4, chord: [N.D3, N.A3, N.D4, N.Fs4], bass: N.D3, ms: 960 },
  ],

  // Her Favorite #2: Dreamy Acoustic Am - F - C - G melody
  'her-fav-2': [
    { melody: N.E4, chord: [N.A3, N.C4, N.E4], bass: N.A3, ms: 420 },
    { melody: N.A4, ms: 380 },
    { melody: N.C5, ms: 440 },
    { melody: N.B4, ms: 420 },
    { melody: N.A4, chord: [N.F3, N.A3, N.C4], bass: N.F3, ms: 440 },
    { melody: N.F4, ms: 420 },
    { melody: N.E4, ms: 560 },

    { melody: N.G4, chord: [N.C3, N.G3, N.E4], bass: N.C3, ms: 420 },
    { melody: N.C5, ms: 380 },
    { melody: N.E5, ms: 480 },
    { melody: N.D5, chord: [N.G3, N.B3, N.D4], bass: N.G3, ms: 440 },
    { melody: N.B4, ms: 420 },
    { melody: N.G4, ms: 560 },

    { melody: N.A4, chord: [N.F3, N.C4, N.F4], bass: N.F3, ms: 420 },
    { melody: N.C5, ms: 380 },
    { melody: N.D5, ms: 440 },
    { melody: N.E5, chord: [N.C3, N.E3, N.G3], bass: N.C3, ms: 480 },
    { melody: N.C5, ms: 420 },
    { melody: N.B4, chord: [N.G3, N.B3, N.D4], bass: N.G3, ms: 440 },
    { melody: N.A4, chord: [N.A3, N.C4, N.E4], bass: N.A3, ms: 920 },
  ],

  // My Song for Her: Heartfelt G major dedication song (G - D - Em - C)
  'my-song-for-her': [
    { melody: N.D4, chord: [N.G3, N.B3, N.D4], bass: N.G3, ms: 380 },
    { melody: N.G4, ms: 360 },
    { melody: N.B4, ms: 420 },
    { melody: N.D5, chord: [N.G3, N.B3, N.D4], ms: 540 },
    { melody: N.B4, ms: 380 },

    { melody: N.C5, chord: [N.C3, N.E3, N.G3], bass: N.C3, ms: 400 },
    { melody: N.A4, ms: 380 },
    { melody: N.Fs4, chord: [N.D3, N.A3, N.D4], bass: N.D3, ms: 440 },
    { melody: N.D4, ms: 480 },

    { melody: N.E4, chord: [N.E3, N.G3, N.B3], bass: N.E3, ms: 380 },
    { melody: N.G4, ms: 360 },
    { melody: N.B4, ms: 420 },
    { melody: N.E5, chord: [N.C3, N.E3, N.G3, N.B3], bass: N.C3, ms: 560 },
    { melody: N.D5, ms: 400 },

    { melody: N.B4, chord: [N.D3, N.G3, N.B3], bass: N.D3, ms: 440 },
    { melody: N.A4, ms: 400 },
    { melody: N.G4, chord: [N.G3, N.B3, N.D4, N.G4], bass: N.G3, ms: 980 },
  ],

  // Classic Happy Birthday Serenade (F major)
  'birthday-serenade': [
    { melody: N.C4, ms: 280 },
    { melody: N.C4, ms: 200 },
    { melody: N.D4, chord: [N.F3, N.A3, N.C4], bass: N.F3, ms: 480 },
    { melody: N.C4, ms: 460 },
    { melody: N.F4, chord: [N.F3, N.A3, N.C4], ms: 480 },
    { melody: N.E4, chord: [N.C3, N.G3, N.Bb3, N.E4], bass: N.C3, ms: 900 },

    { melody: N.C4, ms: 280 },
    { melody: N.C4, ms: 200 },
    { melody: N.D4, chord: [N.C3, N.G3, N.Bb3], bass: N.C3, ms: 480 },
    { melody: N.C4, ms: 460 },
    { melody: N.G4, chord: [N.C3, N.G3, N.Bb3], ms: 480 },
    { melody: N.F4, chord: [N.F3, N.A3, N.C4], bass: N.F3, ms: 900 },

    { melody: N.C4, ms: 280 },
    { melody: N.C4, ms: 200 },
    { melody: N.C5, chord: [N.F3, N.A3, N.C4], bass: N.F3, ms: 480 },
    { melody: N.A4, ms: 480 },
    { melody: N.F4, chord: [N.Bb3, N.D4, N.F4], bass: N.Bb3, ms: 480 },
    { melody: N.E4, ms: 460 },
    { melody: N.D4, chord: [N.Bb3, N.D4, N.F4], ms: 840 },

    { melody: N.Bb4, ms: 280 },
    { melody: N.Bb4, ms: 200 },
    { melody: N.A4, chord: [N.F3, N.C4, N.F4], bass: N.C3, ms: 480 },
    { melody: N.F4, ms: 480 },
    { melody: N.G4, chord: [N.C3, N.G3, N.Bb3], bass: N.C3, ms: 480 },
    { melody: N.F4, chord: [N.F3, N.A3, N.C4, N.F4], bass: N.F3, ms: 1050 },
  ],
};

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let melodyTimer: number | null = null;
let melodyStep = 0;
let activeSongId: SongId = 'her-fav-1';
let masterVolume = 0.75;

// Per-track uploaded custom audio URLs
const trackCustomAudioUrls: Partial<Record<SongId, string>> = {};
let activeHtmlAudio: HTMLAudioElement | null = null;

function getAudioContext(): { ctx: AudioContext; out: GainNode } | null {
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(masterVolume, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    if (!masterGain) {
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(masterVolume, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }
    return { ctx: audioCtx, out: masterGain };
  } catch {
    return null;
  }
}

export function setSongVolume(volume: number): void {
  masterVolume = Math.min(1, Math.max(0, volume));
  if (audioCtx && masterGain) {
    masterGain.gain.setTargetAtTime(masterVolume, audioCtx.currentTime, 0.04);
  }
  if (activeHtmlAudio) {
    activeHtmlAudio.volume = masterVolume;
  }
}

export function playChime(
  freq = 523.25,
  type: OscillatorType = 'sine',
  duration = 0.35,
  volume = 0.14
): void {
  const audio = getAudioContext();
  if (!audio) return;

  try {
    const { ctx, out } = audio;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(out);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio context errors
  }
}

function playWarmPianoVoice(freq: number, durationSec: number, gainPeak: number): void {
  const audio = getAudioContext();
  if (!audio) return;
  const { ctx, out } = audio;

  try {
    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + durationSec);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.018);
    env.gain.exponentialRampToValueAtTime(gainPeak * 0.45, now + durationSec * 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    osc1.connect(filter);
    osc2.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(env);
    env.connect(out);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.05);
    osc2.stop(now + durationSec + 0.05);
  } catch {
    // Ignore
  }
}

function playSoftPadVoice(freq: number, durationSec: number, gainPeak = 0.035): void {
  const audio = getAudioContext();
  if (!audio) return;
  const { ctx, out } = audio;

  try {
    const now = ctx.currentTime;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.14);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    osc.connect(env);
    env.connect(out);

    osc.start(now);
    osc.stop(now + durationSec + 0.06);
  } catch {
    // Ignore
  }
}

export function playCelebrationChord(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((note, idx) => {
    window.setTimeout(() => playWarmPianoVoice(note, 0.7, 0.13), idx * 120);
  });
}

export function setTrackCustomAudioUrl(songId: SongId, objectUrl: string | null): void {
  const prevUrl = trackCustomAudioUrls[songId];
  if (prevUrl && prevUrl !== objectUrl) {
    URL.revokeObjectURL(prevUrl);
  }
  if (objectUrl) {
    trackCustomAudioUrls[songId] = objectUrl;
  } else {
    delete trackCustomAudioUrls[songId];
  }
}

const STATIC_SONG_URLS: Partial<Record<SongId, string>> = {
  'her-fav-1':
    '/assets/aistudio/Dhadak_-_Title_Track___Dhadak___Ishaan___Janhvi___Ajay_Gogavale___Shreya_Ghoshal___Ajay-Atul_128k__bd4a850d.mp3',
  'her-fav-2':
    '/assets/aistudio/Sapna_Jahan_Full_Video_-_Brothers_Akshay_Kumar__Jacqueline_Sonu_Nigam__Neeti_Mohan_128k__3d575927.mp3',
  'my-song-for-her':
    '/assets/aistudio/Achchi_Lagti_Ho_-_Full_Video___Kuch_Naa_Kaho___Abhishek_Bachchan___Aishwarya_Rai_Bachchan_128k__98a79895.mp3',
};

const failedStaticSongs = new Set<SongId>();

export function hasBuiltInStaticAudio(songId: SongId): boolean {
  return Boolean(STATIC_SONG_URLS[songId]) && !failedStaticSongs.has(songId);
}

function startSynthArrangement(songId: SongId): void {
  const arrangement = SONG_ARRANGEMENTS[songId];
  melodyStep = 0;

  const scheduleNext = () => {
    const step = arrangement[melodyStep % arrangement.length];
    const durationSec = Math.max(0.45, (step.ms / 1000) * 1.35);

    playWarmPianoVoice(step.melody, durationSec, 0.16);

    if (step.chord) {
      step.chord.forEach((chordNote) => {
        playSoftPadVoice(chordNote, Math.max(0.9, durationSec * 1.4), 0.035);
      });
    }

    if (step.bass) {
      playSoftPadVoice(step.bass, Math.max(0.95, durationSec * 1.45), 0.055);
    }

    melodyStep = (melodyStep + 1) % arrangement.length;
    melodyTimer = window.setTimeout(scheduleNext, step.ms);
  };

  scheduleNext();
}

export function startSongPlayback(songId: SongId = activeSongId): void {
  stopSongPlayback();
  activeSongId = songId;

  const customUrl = trackCustomAudioUrls[songId];
  if (customUrl) {
    const el = new Audio(customUrl);
    el.loop = true;
    el.volume = masterVolume;
    activeHtmlAudio = el;
    void el.play().catch(() => {
      startSynthArrangement(songId);
    });
    return;
  }

  const staticUrl = STATIC_SONG_URLS[songId];
  if (staticUrl && !failedStaticSongs.has(songId)) {
    const el = new Audio(staticUrl);
    el.loop = true;
    el.volume = masterVolume;
    el.onerror = () => {
      failedStaticSongs.add(songId);
      if (activeHtmlAudio === el) {
        activeHtmlAudio = null;
        startSynthArrangement(songId);
      }
    };
    activeHtmlAudio = el;
    void el.play().catch((err: unknown) => {
      const errorName = err instanceof Error ? err.name : '';
      if (errorName !== 'NotAllowedError') {
        failedStaticSongs.add(songId);
      }
      if (activeHtmlAudio === el) {
        activeHtmlAudio = null;
        startSynthArrangement(songId);
      }
    });
    return;
  }

  startSynthArrangement(songId);
}

export function stopSongPlayback(): void {
  if (melodyTimer !== null) {
    window.clearTimeout(melodyTimer);
    melodyTimer = null;
  }
  if (activeHtmlAudio) {
    activeHtmlAudio.pause();
    activeHtmlAudio.currentTime = 0;
    activeHtmlAudio = null;
  }
}
