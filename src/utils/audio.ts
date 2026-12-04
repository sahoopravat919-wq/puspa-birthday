// Gentle Web Audio API chime & Happy Birthday music box synthesizer

let audioCtx: AudioContext | null = null;
let melodyTimer: number | null = null;
let melodyStep = 0;

function getAudioContext(): AudioContext | null {
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function playChime(
  freq = 523.25,
  type: OscillatorType = 'sine',
  duration = 0.35,
  volume = 0.14
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Audio playback blocked or unavailable
  }
}

export function playCelebrationChord(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((note, idx) => {
    window.setTimeout(() => playChime(note, 'triangle', 0.45, 0.14), idx * 140);
  });
}

// Happy Birthday melody in F major (soft music-box notes)
const HAPPY_BIRTHDAY_NOTES: Array<{ freq: number; ms: number }> = [
  { freq: 349.23, ms: 320 }, // F4
  { freq: 349.23, ms: 220 }, // F4
  { freq: 392.0, ms: 480 },  // G4
  { freq: 349.23, ms: 480 }, // F4
  { freq: 466.16, ms: 480 }, // Bb4
  { freq: 440.0, ms: 850 },  // A4

  { freq: 349.23, ms: 320 }, // F4
  { freq: 349.23, ms: 220 }, // F4
  { freq: 392.0, ms: 480 },  // G4
  { freq: 349.23, ms: 480 }, // F4
  { freq: 523.25, ms: 480 }, // C5
  { freq: 466.16, ms: 850 }, // Bb4

  { freq: 349.23, ms: 320 }, // F4
  { freq: 349.23, ms: 220 }, // F4
  { freq: 698.46, ms: 480 }, // F5
  { freq: 587.33, ms: 480 }, // D5
  { freq: 466.16, ms: 480 }, // Bb4
  { freq: 440.0, ms: 480 },  // A4
  { freq: 392.0, ms: 820 },  // G4

  { freq: 622.25, ms: 320 }, // Eb5
  { freq: 622.25, ms: 220 }, // Eb5
  { freq: 587.33, ms: 480 }, // D5
  { freq: 466.16, ms: 480 }, // Bb4
  { freq: 523.25, ms: 480 }, // C5
  { freq: 466.16, ms: 950 }, // Bb4
];

export function startBirthdayMelody(onTick?: () => void): void {
  stopBirthdayMelody();

  const scheduleNext = () => {
    const step = HAPPY_BIRTHDAY_NOTES[melodyStep % HAPPY_BIRTHDAY_NOTES.length];
    playChime(step.freq, 'triangle', Math.max(0.35, step.ms / 1000), 0.11);
    onTick?.();
    melodyStep = (melodyStep + 1) % HAPPY_BIRTHDAY_NOTES.length;
    melodyTimer = window.setTimeout(scheduleNext, step.ms);
  };

  scheduleNext();
}

export function stopBirthdayMelody(): void {
  if (melodyTimer !== null) {
    window.clearTimeout(melodyTimer);
    melodyTimer = null;
  }
}
