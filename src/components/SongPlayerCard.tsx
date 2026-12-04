import { useRef, useState } from 'react';
import { BUILTIN_SONGS, hasBuiltInStaticAudio, type SongId } from '../utils/audio';
import type { SavedSongMeta } from '../utils/songStorage';

interface SongPlayerCardProps {
  isPlaying: boolean;
  activeSongId: SongId;
  customMeta: Partial<Record<SongId, SavedSongMeta>>;
  customAudioLoaded: Partial<Record<SongId, boolean>>;
  volume: number;
  onTogglePlay: () => void;
  onSelectSong: (songId: SongId) => void;
  onUploadTrackAudio: (songId: SongId, file: File) => void;
  onRenameTrack: (songId: SongId, newTitle: string) => void;
  onResetTrack: (songId: SongId) => void;
  onChangeVolume: (volume: number) => void;
}

export function SongPlayerCard({
  isPlaying,
  activeSongId,
  customMeta,
  customAudioLoaded,
  volume,
  onTogglePlay,
  onSelectSong,
  onUploadTrackAudio,
  onRenameTrack,
  onResetTrack,
  onChangeVolume,
}: SongPlayerCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadTargetId, setUploadTargetId] = useState<SongId>('her-fav-1');
  const [editingTrackId, setEditingTrackId] = useState<SongId | null>(null);
  const [draftTitle, setDraftTitle] = useState('');

  const getDisplayTrack = (songId: SongId) => {
    const base = BUILTIN_SONGS.find((s) => s.id === songId) || BUILTIN_SONGS[0];
    const override = customMeta[songId];
    const hasCustomMp3 = !!customAudioLoaded[songId];
    const hasStaticMp3 = hasBuiltInStaticAudio(songId);
    const hasMp3 = hasCustomMp3 || hasStaticMp3;
    return {
      ...base,
      title: override?.title || base.title,
      subtitle: hasCustomMp3
        ? `Personal Audio · ${override?.fileName || 'Custom Track'}`
        : base.subtitle,
      hasCustomMp3,
      hasMp3,
    };
  };

  const currentTrack = getDisplayTrack(activeSongId);

  const handleStartUpload = (songId: SongId) => {
    setUploadTargetId(songId);
    fileInputRef.current?.click();
  };

  const handleStartRename = (songId: SongId) => {
    const current = getDisplayTrack(songId);
    setEditingTrackId(songId);
    setDraftTitle(current.title);
  };

  const handleCommitRename = (songId: SongId) => {
    if (draftTitle.trim()) {
      onRenameTrack(songId, draftTitle.trim());
    }
    setEditingTrackId(null);
  };

  return (
    <div className="bg-surface-container-low rounded-xl p-space-md shadow-md border border-outline-variant/25 flex flex-col gap-space-sm">
      {/* Now Playing Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-inner shrink-0">
            <span className="material-symbols-outlined material-fill text-2xl">
              {isPlaying ? 'music_note' : 'album'}
            </span>
          </div>
          <div className="min-w-0">
            <div className="font-label-sm text-xs text-primary font-semibold truncate">
              {currentTrack.badge}
            </div>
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

      {/* Playlist Rows: Her 2 Favorites + My Song for Her + Birthday Anthem */}
      <div className="flex flex-col divide-y divide-outline-variant/20 border-t border-outline-variant/20 pt-1">
        {BUILTIN_SONGS.map((baseSong) => {
          const track = getDisplayTrack(baseSong.id);
          const isActive = activeSongId === baseSong.id;
          const isEditing = editingTrackId === baseSong.id;

          return (
            <div key={baseSong.id} className="py-2 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectSong(baseSong.id)}
                  className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer group"
                >
                  <span
                    className={`material-symbols-outlined text-lg shrink-0 ${
                      isActive ? 'material-fill text-primary' : 'text-on-surface-variant group-hover:text-primary'
                    }`}
                  >
                    {isActive && isPlaying ? 'equalizer' : 'play_circle'}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] text-on-surface-variant">
                      <span className={isActive ? 'text-primary font-semibold' : ''}>
                        {track.badge}
                      </span>
                      {track.hasMp3 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-secondary font-medium">
                            {track.hasCustomMp3 ? 'Custom MP3' : 'Song Ready'}
                          </span>
                        </>
                      )}
                    </div>
                    <div
                      className={`font-label-md text-sm truncate ${
                        isActive ? 'text-primary font-semibold' : 'text-on-surface'
                      }`}
                    >
                      {track.title}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    title="Rename song"
                    aria-label={`Rename ${track.badge}`}
                    onClick={() =>
                      isEditing ? handleCommitRename(baseSong.id) : handleStartRename(baseSong.id)
                    }
                    className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">
                      {isEditing ? 'check' : 'edit'}
                    </span>
                  </button>

                  <button
                    type="button"
                    title="Upload MP3 / audio for this song"
                    aria-label={`Upload audio file for ${track.badge}`}
                    onClick={() => handleStartUpload(baseSong.id)}
                    className="px-2.5 py-1 rounded-lg bg-surface border border-outline-variant/40 text-primary font-label-sm text-[11px] font-medium hover:bg-primary-fixed/40 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-sm">upload_file</span>
                    <span>{track.hasMp3 ? 'Replace' : 'MP3'}</span>
                  </button>

                  {track.hasCustomMp3 && (
                    <button
                      type="button"
                      title="Reset to default song"
                      aria-label={`Reset ${track.badge}`}
                      onClick={() => onResetTrack(baseSong.id)}
                      className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/40 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-base">restart_alt</span>
                    </button>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="flex items-center gap-2 pl-7">
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCommitRename(baseSong.id);
                      if (e.key === 'Escape') setEditingTrackId(null);
                    }}
                    placeholder="Enter song name..."
                    className="flex-1 px-2.5 py-1 rounded-lg bg-surface border border-primary/40 text-xs text-on-surface focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => handleCommitRename(baseSong.id)}
                    className="px-2.5 py-1 rounded-lg bg-primary text-on-primary text-xs font-medium cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            onUploadTrackAudio(uploadTargetId, file);
          }
          e.target.value = '';
        }}
      />

      {/* Equalizer + Volume Row */}
      <div className="flex items-center justify-between gap-4 pt-2 border-t border-outline-variant/20">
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
