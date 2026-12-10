import { initialSession } from '@/features/session/reducer';
import type { SessionState } from '@/features/session/types';
import type { Backup, BackupData } from './backup-parse';
import type { Profile } from './db';

export type { Backup, BackupData };

/** docs/SECURITY.md §4.3 — size and record limits for imported progress files. */
export const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
export const BACKUP_FORMAT = 'skl-progress' as const;
export const BACKUP_VERSION = 1 as const;

/** Unfinished exams stay on the device that started them — they are not exported. */
export function toBackup(
  entries: { profile: Profile; state: SessionState }[],
  now = Date.now(),
): Backup {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: now,
    profiles: entries.map(({ profile, state }) => ({
      profile,
      data: {
        wrong: state.wrong,
        attempts: state.attempts,
        lessons: state.lessons,
        stars: state.stars,
        prefs: state.prefs,
      },
    })),
  };
}

export const fromBackupData = (d: BackupData): SessionState => ({
  ...initialSession,
  ...d,
  exams: {},
});

/** What the confirm dialog shows before importing. */
export const backupSummary = (b: Backup) =>
  b.profiles.map(({ profile, data }) => ({
    nickname: profile.nickname,
    avatar: profile.avatar,
    attempts: data.attempts.length,
    wrong: Object.keys(data.wrong).length,
    lessons: Object.keys(data.lessons).length,
    stars: data.stars,
  }));

/** Fill fields that older snapshots may lack. */
export function normalizeSnapshot(s: Partial<SessionState> | undefined): SessionState {
  return {
    ...initialSession,
    ...s,
    prefs: { ...initialSession.prefs, ...s?.prefs },
  };
}
