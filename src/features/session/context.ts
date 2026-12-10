import { createContext, useContext, type Dispatch } from 'react';
import type { AvatarId, Profile } from '@/storage/db';
import type { Backup } from '@/storage/backup';
import { initialSession, type SessionAction } from './reducer';
import type { SessionState } from './types';

export const SessionContext = createContext<{
  state: SessionState;
  dispatch: Dispatch<SessionAction>;
}>({ state: initialSession, dispatch: () => {} });

/** The active learner's data (wrong answers, exams, attempts, lessons, stars, prefs). Saved to IndexedDB. */
export const useSession = () => useContext(SessionContext);

export interface ProfilesApi {
  profiles: Profile[];
  active: Profile;
  /** false = IndexedDB unavailable; data lives in memory until the tab closes. */
  persistent: boolean;
  /** Message from the last profile operation (shown on the settings page). */
  notice?: { text: string; at: number };
  create(nickname: string, avatar: AvatarId): Promise<void>;
  update(p: Profile): Promise<void>;
  switchTo(id: string): Promise<void>;
  /** Deletes a profile and its data. The last profile cannot be deleted (reset it instead). */
  remove(id: string): Promise<void>;
  /** Clears the active profile's data, keeps the profile. */
  reset(): Promise<void>;
  exportBackup(): Promise<Backup>;
  /** Writes imported profiles (same id → replaced). Rolls back on failure. */
  importBackup(b: Backup): Promise<void>;
}

export const ProfilesContext = createContext<ProfilesApi | null>(null);

export function useProfiles(): ProfilesApi {
  const ctx = useContext(ProfilesContext);
  if (!ctx) throw new Error('useProfiles outside SessionProvider');
  return ctx;
}
