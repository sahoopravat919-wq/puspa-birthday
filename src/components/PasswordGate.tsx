import { useState, type FormEvent } from 'react';
import { playCelebrationChord, playChime } from '../utils/audio';

interface PasswordGateProps {
  onUnlock: (startMusic: boolean) => void;
}

const SECRET_PASSWORD = '061205';

export function PasswordGate({ onUnlock }: PasswordGateProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [startMusicOnUnlock, setStartMusicOnUnlock] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const entered = password.trim();

    if (!entered) {
      setErrorMsg('Please enter the password to open your surprise.');
      playChime(329.63);
      return;
    }

    if (entered === SECRET_PASSWORD) {
      setErrorMsg(null);
      if (!startMusicOnUnlock) {
        playCelebrationChord();
      }
      onUnlock(startMusicOnUnlock);
    } else {
      setErrorMsg('Wrong password. Access denied — please enter the correct password.');
      playChime(293.66);
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-on-background flex flex-col items-center justify-center p-space-md relative overflow-hidden">
      {/* Ambient Stitch pastel glows */}
      <div
        className="absolute -top-16 -left-16 w-72 h-72 rounded-full bg-primary-fixed/50 blur-3xl animate-pulse-soft pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -right-16 w-80 h-80 rounded-full bg-secondary-fixed/45 blur-3xl animate-pulse-soft pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md bg-surface-container-lowest/90 backdrop-blur-xl border border-outline-variant/35 rounded-lg p-space-lg sm:p-space-xl shadow-xl flex flex-col items-center text-center">
        {/* Crest Icon */}
        <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-space-md shadow-sm floating-element">
          <span className="material-symbols-outlined material-fill text-3xl">lock</span>
        </div>

        <p className="font-label-sm text-primary font-semibold tracking-wide mb-1">
          Private Birthday Sanctuary
        </p>

        <h1 className="font-headline-lg text-on-surface mb-2">
          A Special Surprise for Puspa
        </h1>

        <p className="font-body-sm text-on-surface-variant mb-space-lg leading-relaxed">
          Enter the secret password to step inside your celebration, cake ceremony, letter, and
          cherished memories.
        </p>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-space-sm text-left">
          <div>
            <label
              htmlFor="celebration-password"
              className="block font-label-sm text-on-surface-variant mb-1.5"
            >
              Secret Password
            </label>
            <div className="relative flex items-center">
              <input
                id="celebration-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Enter secret password..."
                autoComplete="off"
                className="w-full pl-4 pr-12 py-3 rounded-xl bg-surface-container-low border border-outline-variant/60 text-on-surface font-body-md placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 min-h-[38px] min-w-[38px] flex items-center justify-center text-on-surface-variant hover:text-primary rounded-lg cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2 p-2.5 rounded-lg bg-error-container text-on-error-container font-body-sm text-xs"
            >
              <span className="material-symbols-outlined text-base shrink-0 mt-0.5">error</span>
              <span>{errorMsg}</span>
            </div>
          )}

          <label className="flex items-center gap-2.5 py-1 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={startMusicOnUnlock}
              onChange={(e) => setStartMusicOnUnlock(e.target.checked)}
              className="w-4 h-4 rounded accent-primary cursor-pointer"
            />
            <span className="font-body-sm text-xs text-on-surface-variant">
              Play Happy Birthday song when unlocked
            </span>
          </label>

          <button
            type="submit"
            className="w-full mt-1 py-3.5 px-space-lg rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-label-md font-semibold shadow-lg hover:shadow-primary/35 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">lock_open</span>
            <span>Unlock Your Surprise</span>
          </button>
        </form>
      </div>
    </div>
  );
}
