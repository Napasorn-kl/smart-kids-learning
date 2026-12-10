import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { fromBackupData, normalizeSnapshot, toBackup, type Backup } from '@/storage/backup';
import { newId, openStorage, type AvatarId, type Profile, type Storage } from '@/storage/db';
import { ProfilesContext, SessionContext, type ProfilesApi } from './context';
import { initialSession, sessionReducer, type SessionAction } from './reducer';
import type { SessionState } from './types';

const ACTIVE_KEY = 'activeProfile';
/** docs/ARCHITECTURE.md §6 — exam state is written within 500 ms. */
export const SAVE_DELAY_MS = 300;
const FONT_SCALE = { normal: '1', large: '1.125', xlarge: '1.25' } as const;

interface Boot {
  storage: Storage;
  profiles: Profile[];
  activeId: string;
  snapshot: SessionState;
  /** Bumped on every reload so the session remounts even when the active id is unchanged (reset/import). */
  gen: number;
  /** Result of the last profile operation; outlives the remount it causes. */
  notice?: { text: string; at: number };
}

const newProfile = (nickname: string, avatar: AvatarId): Profile => ({
  id: newId(),
  nickname: nickname.trim().slice(0, 20),
  avatar,
  createdAt: Date.now(),
});

let generation = 0;

async function load(storage: Storage): Promise<Boot> {
  let profiles = await storage.listProfiles();
  if (profiles.length === 0) {
    const p = newProfile('ฉัน', 'owl');
    await storage.putProfile(p);
    profiles = [p];
  }
  const saved = await storage.getMeta(ACTIVE_KEY);
  const activeId = profiles.some((p) => p.id === saved) ? String(saved) : profiles[0]!.id;
  await storage.setMeta(ACTIVE_KEY, activeId);
  return {
    storage,
    profiles,
    activeId,
    snapshot: normalizeSnapshot(await storage.getSnapshot(activeId)),
    gen: ++generation,
  };
}

/** Loads the active profile from IndexedDB before rendering, so nothing a child does is overwritten. */
export function SessionProvider({ children, storage }: { children: ReactNode; storage?: Storage }) {
  const [boot, setBoot] = useState<Boot | null>(null);
  useEffect(() => {
    let live = true;
    void (async () => {
      const b = await load(storage ?? (await openStorage()));
      if (live) setBoot(b);
    })();
    return () => {
      live = false;
    };
  }, [storage]);
  if (!boot) return null;
  return (
    <ActiveSession key={`${boot.activeId}:${boot.gen}`} boot={boot} setBoot={setBoot}>
      {children}
    </ActiveSession>
  );
}

function ActiveSession({
  boot,
  setBoot,
  children,
}: {
  boot: Boot;
  setBoot: (b: Boot) => void;
  children: ReactNode;
}) {
  const { storage, activeId } = boot;
  const [state, rawDispatch] = useReducer(sessionReducer, boot.snapshot);
  /** Milestones (finished set/exam/lesson, settings) are written at once; answers are debounced. */
  const urgent = useRef(false);
  const dispatch = useCallback((a: SessionAction) => {
    if (a.type !== 'answered' && a.type !== 'exam/save') urgent.current = true;
    rawDispatch(a);
  }, []);

  // --- persistence: debounced write + flush when the page is hidden/closed ---
  const latest = useRef(state);
  const timer = useRef<number | undefined>(undefined);
  const dirty = useRef(false);
  /** Set once a profile operation starts: this session is about to be replaced, stop writing. */
  const frozen = useRef(false);
  const flush = useCallback(async () => {
    window.clearTimeout(timer.current);
    if (!dirty.current || frozen.current) return;
    dirty.current = false;
    try {
      await storage.putSnapshot(activeId, latest.current);
    } catch {
      dirty.current = true; // retry on the next change
    }
  }, [storage, activeId]);

  const first = useRef(true);
  useEffect(() => {
    latest.current = state;
    if (first.current) {
      first.current = false;
      return;
    }
    dirty.current = true;
    window.clearTimeout(timer.current);
    const delay = urgent.current ? 0 : SAVE_DELAY_MS;
    urgent.current = false;
    timer.current = window.setTimeout(() => void flush(), delay);
  }, [state, flush]);

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden') void flush();
    };
    const onPageHide = () => void flush();
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', onPageHide);
      void flush();
    };
  }, [flush]);

  // --- preferences ---
  useEffect(() => {
    document.documentElement.style.setProperty('--font-scale', FONT_SCALE[state.prefs.fontScale]);
  }, [state.prefs.fontScale]);

  // --- profiles ---
  const reload = useCallback(
    async (text?: string) =>
      setBoot({ ...(await load(storage)), notice: text ? { text, at: Date.now() } : undefined }),
    [storage, setBoot],
  );
  /** Save pending changes, then stop persisting this (soon replaced) session. */
  const freeze = useCallback(async () => {
    await flush();
    frozen.current = true;
  }, [flush]);

  const api = useMemo<ProfilesApi>(() => {
    const active = boot.profiles.find((p) => p.id === activeId)!;
    /** Freeze, run, and on failure let this (still mounted) session save again. */
    const run = async (f: () => Promise<void>) => {
      await freeze();
      try {
        await f();
      } catch (e) {
        frozen.current = false;
        throw e;
      }
    };
    const ops: ProfilesApi = {
      profiles: boot.profiles,
      active,
      persistent: storage.persistent,
      notice: boot.notice,
      async create(nickname, avatar) {
        await run(async () => {
          const p = newProfile(nickname, avatar);
          await storage.putProfile(p);
          await storage.setMeta(ACTIVE_KEY, p.id);
          await reload(`เพิ่ม ${p.nickname} แล้ว`);
        });
      },
      async update(p) {
        await run(async () => {
          await storage.putProfile({ ...p, nickname: p.nickname.trim().slice(0, 20) });
          await reload('บันทึกแล้ว');
        });
      },
      async switchTo(id) {
        if (id === activeId) return;
        await run(async () => {
          await storage.setMeta(ACTIVE_KEY, id);
          await reload(`เปลี่ยนเป็น ${boot.profiles.find((p) => p.id === id)?.nickname ?? ''} แล้ว`);
        });
      },
      async remove(id) {
        if (boot.profiles.length <= 1) return;
        await run(async () => {
          await storage.deleteProfile(id);
          if (id === activeId) {
            const next = boot.profiles.find((p) => p.id !== id)!;
            await storage.setMeta(ACTIVE_KEY, next.id);
          }
          await reload(`ลบ ${boot.profiles.find((p) => p.id === id)?.nickname ?? ''} แล้ว`);
        });
      },
      async reset() {
        await run(async () => {
          await storage.putSnapshot(activeId, initialSession);
          await reload('ล้างความก้าวหน้าแล้ว');
        });
      },
      async exportBackup() {
        await flush();
        const entries = await Promise.all(
          boot.profiles.map(async (profile) => ({
            profile,
            state: normalizeSnapshot(await storage.getSnapshot(profile.id)),
          })),
        );
        return toBackup(entries);
      },
      async importBackup(b: Backup) {
        await run(async () => {
          const before = new Map<string, { profile?: Profile; snap?: SessionState }>();
          const existing = new Map(boot.profiles.map((p) => [p.id, p]));
          for (const { profile } of b.profiles)
            before.set(profile.id, {
              profile: existing.get(profile.id),
              snap: await storage.getSnapshot(profile.id),
            });
          try {
            for (const { profile, data } of b.profiles) {
              await storage.putProfile(profile);
              // An unfinished exam on this device is kept (exams are never exported).
              const exams = before.get(profile.id)?.snap?.exams ?? {};
              await storage.putSnapshot(profile.id, { ...fromBackupData(data), exams });
            }
          } catch (e) {
            for (const [id, old] of before) {
              if (old.profile) {
                await storage.putProfile(old.profile);
                if (old.snap) await storage.putSnapshot(id, old.snap);
              } else await storage.deleteProfile(id);
            }
            frozen.current = false;
            throw e;
          }
          await storage.setMeta(ACTIVE_KEY, b.profiles[0]!.profile.id);
          await reload('นำเข้าข้อมูลเรียบร้อยแล้ว');
        });
      },
    };
    return ops;
  }, [boot.profiles, boot.notice, activeId, storage, flush, freeze, reload]);

  const value = useMemo(() => ({ state, dispatch }), [state, dispatch]);
  return (
    <ProfilesContext value={api}>
      <SessionContext value={value}>{children}</SessionContext>
    </ProfilesContext>
  );
}
