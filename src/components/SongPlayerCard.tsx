import { useRef } from 'react';
import { BUILTIN_SONGS, type SongId } from '../utils/audio';

interface SongPlayerCardProps {
  isPlaying: boolean;
  activeSongId: SongId;
  customSongName: string | null;
  volume: number;
  onTogglePlay: () => void;
  onSelectSong: (songId: SongId) => void;
  onUploadCustomSong: (file: File) => void;
  onChangeVolume: (volume: number) => void;
}

export function SongPlayerCard({
  isPlaying,
  activeSongId,
  customSongName,
  volume,
  onTogglePlay,
  onSelectSong,
  onUploadCustomSong,
  onChangeVolume,
}: SongPlayerCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentTrack =
    activeSongId === 'custom'
      ? {
          title: customSongName || 'Your Custom Song',
          subtitle: 'Uploaded Personal Audio',
        }
      : BUILTIN_SONGS.find((s) => s.id === activeSongId) || BUILTIN_SONGS[0];

  return (
    <div className="bg-surface-container-low rounded-xl p-space-md shadow-md border border-outline-variant/25 flex flex-col gap-space-sm">
      {/* Header row */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-inner shrink-0">
            <span className="material-symbols-outlined material-fill text-2xl">
              {isPlaying ? 'music_note' : 'album'}
            </span>
          </div>
          <div className="min-w-0">
            <h3 className="font-headline-sm text-base text-on-surface font-semibold truncate">
              {currentTrack.title}
            </h3>
            <p className="font-body-sm text-xs text-on-surface-variant truncate">
              {currentTrack.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause Song' : 'Play Song'}
          className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md hover:scale-105 transition-transform shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined">
            {isPlaying ? 'pause' : 'play_arrow'}
          </span>
        </button>
      </div>

      {/* Song Selector Pills */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        {BUILTIN_SONGS.map((song) => {
          const active = activeSongId === song.id;
          return (
            <button
              key={song.id}
              type="button"
              onClick={() => onSelectSong(song.id)}
              className={`px-3 py-1.5 rounded-lg font-label-sm text-xs transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary font-semibold shadow-xs'
                  : 'bg-surface text-on-surface-variant border border-outline-variant/30 hover:text-primary'
              }`}
            >
              {song.title}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`px-3 py-1.5 rounded-lg font-label-sm text-xs transition-colors whitespace-nowrap inline-flex items-center gap-1 cursor-pointer ${
            activeSongId === 'custom'
              ? 'bg-secondary text-on-secondary font-semibold shadow-xs'
              : 'bg-surface text-primary border border-primary/30 hover:bg-primary-fixed/40'
          }`}
        >
          <span className="material-symbols-outlined text-sm">upload_file</span>
          <span>{customSongName ? 'Change MP3' : 'Add Your Song'}</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onUploadCustomSong(file);
            }
            e.target.value = '';
          }}
        />
      </div>

      {/* Equalizer + Volume Row */}
      <div className="flex items-center justify-between gap-4 pt-1 border-t border-outline-variant/20">
        <div className="flex items-end gap-1 h-5 text-primary shrink-0" aria-hidden="true">
          <span className={`w-1 h-3 bg-primary rounded-full ${isPlaying ? 'eq-bar' : ''}`} />
          <span
            className={`w-1 h-5 bg-primary rounded-full ${isPlaying ? 'eq-bar' : ''}`}
            style={{ animationDelay: '0.12s' }}
          />
          <span
            className={`w-1 h-2.5 bg-primary rounded-full ${isPlaying ? 'eq-bar' : ''}`}
            style={{ animationDelay: '0.24s' }}
          />
          <span
            className={`w-1 h-4 bg-primary rounded-full ${isPlaying ? 'eq-bar' : ''}`}
            style={{ animationDelay: '0.36s' }}
          />
        </div>

        <label className="flex items-center gap-2 flex-1 max-w-[180px] text-on-surface-variant">
          <span className="material-symbols-outlined text-base">volume_up</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            aria-label="Song volume"
            onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
            className="w-full accent-primary cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
}
