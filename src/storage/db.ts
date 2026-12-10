import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { SessionState } from '@/features/session/types';

/** An anonymous learner on this device — no real name (PROJECT_REQUIREMENTS §7). */
export interface Profile {
  id: string;
  nickname: string;
  avatar: AvatarId;
  createdAt: number;
}

export const AVATARS = ['owl', 'cat', 'dog', 'rabbit', 'panda', 'fox', 'turtle', 'fish'] as const;
export type AvatarId = (typeof AVATARS)[number];
export const AVATAR_EMOJI: Record<AvatarId, string> = {
  owl: '🦉',
  cat: '🐱',
  dog: '🐶',
  rabbit: '🐰',
  panda: '🐼',
  fox: '🦊',
  turtle: '🐢',
  fish: '🐟',
};

export const DB_NAME = 'skl';
export const DB_VERSION = 1;

interface SklDB extends DBSchema {
  profiles: { key: string; value: Profile };
  /** One snapshot of the learner's data per profile (key = profile id). */
  snapshots: { key: string; value: SessionState };
  meta: { key: string; value: string | number };
}

/** Storage used by the app. `persistent: false` = memory only (IndexedDB unavailable). */
export interface Storage {
  persistent: boolean;
  listProfiles(): Promise<Profile[]>;
  putProfile(p: Profile): Promise<void>;
  /** Deletes the profile and all of its data. */
  deleteProfile(id: string): Promise<void>;
  getSnapshot(id: string): Promise<SessionState | undefined>;
  putSnapshot(id: string, s: SessionState): Promise<void>;
  getMeta(key: string): Promise<string | number | undefined>;
  setMeta(key: string, value: string | number): Promise<void>;
}

/** Version-by-version upgrades. Add a `case` for each new DB_VERSION. */
export function upgrade(db: IDBPDatabase<SklDB>, oldVersion: number) {
  switch (oldVersion) {
    case 0:
      db.createObjectStore('profiles', { keyPath: 'id' });
      db.createObjectStore('snapshots');
      db.createObjectStore('meta');
  }
}

export async function openIdbStorage(name = DB_NAME): Promise<Storage> {
  const db = await openDB<SklDB>(name, DB_VERSION, {
    upgrade: (d, oldVersion) => upgrade(d, oldVersion),
  });
  return {
    persistent: true,
    listProfiles: async () =>
      (await db.getAll('profiles')).sort((a, b) => a.createdAt - b.createdAt),
    putProfile: async (p) => void (await db.put('profiles', p)),
    deleteProfile: async (id) => {
      const tx = db.transaction(['profiles', 'snapshots'], 'readwrite');
      await Promise.all([
        tx.objectStore('profiles').delete(id),
        tx.objectStore('snapshots').delete(id),
        tx.done,
      ]);
    },
    getSnapshot: (id) => db.get('snapshots', id),
    putSnapshot: async (id, s) => void (await db.put('snapshots', s, id)),
    getMeta: (key) => db.get('meta', key),
    setMeta: async (key, value) => void (await db.put('meta', value, key)),
  };
}

export function memoryStorage(): Storage {
  const profiles = new Map<string, Profile>();
  const snapshots = new Map<string, SessionState>();
  const meta = new Map<string, string | number>();
  return {
    persistent: false,
    listProfiles: async () => [...profiles.values()].sort((a, b) => a.createdAt - b.createdAt),
    putProfile: async (p) => void profiles.set(p.id, p),
    deleteProfile: async (id) => {
      profiles.delete(id);
      snapshots.delete(id);
    },
    getSnapshot: async (id) => snapshots.get(id),
    putSnapshot: async (id, s) => void snapshots.set(id, s),
    getMeta: async (k) => meta.get(k),
    setMeta: async (k, v) => void meta.set(k, v),
  };
}

/** IndexedDB, or memory when the browser refuses it (some private modes). */
export async function openStorage(): Promise<Storage> {
  try {
    if (typeof indexedDB === 'undefined') return memoryStorage();
    return await openIdbStorage();
  } catch {
    return memoryStorage();
  }
}

export const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
