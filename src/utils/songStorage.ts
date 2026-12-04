import type { SongId } from './audio';

const TITLES_STORAGE_KEY = 'puspa_custom_song_titles_v1';
const DB_NAME = 'puspa_birthday_songs_db';
const STORE_NAME = 'audio_files';

export interface SavedSongMeta {
  title: string;
  fileName: string;
}

export function loadSavedSongTitles(): Partial<Record<SongId, SavedSongMeta>> {
  try {
    const raw = localStorage.getItem(TITLES_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<Record<SongId, SavedSongMeta>>;
  } catch {
    return {};
  }
}

export function saveSongMeta(songId: SongId, meta: SavedSongMeta | null): void {
  try {
    const current = loadSavedSongTitles();
    if (meta) {
      current[songId] = meta;
    } else {
      delete current[songId];
    }
    localStorage.setItem(TITLES_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors
  }
}

function openSongsDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    try {
      if (!('indexedDB' in window)) {
        resolve(null);
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveSongBlob(songId: SongId, file: Blob): Promise<void> {
  const db = await openSongsDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(file, songId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function loadAllSavedSongBlobs(): Promise<Partial<Record<SongId, string>>> {
  const db = await openSongsDb();
  if (!db) return {};

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const keysReq = store.getAllKeys();
      const valsReq = store.getAll();

      tx.oncomplete = () => {
        const result: Partial<Record<SongId, string>> = {};
        const keys = keysReq.result as SongId[];
        const vals = valsReq.result as Blob[];
        keys.forEach((key, idx) => {
          const blob = vals[idx];
          if (blob) {
            result[key] = URL.createObjectURL(blob);
          }
        });
        resolve(result);
      };
      tx.onerror = () => resolve({});
    } catch {
      resolve({});
    }
  });
}

export async function deleteSongBlob(songId: SongId): Promise<void> {
  const db = await openSongsDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(songId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}
