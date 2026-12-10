import 'fake-indexeddb/auto';
import { act, render, screen, waitFor } from '@testing-library/react';
import { openDB } from 'idb';
import { useLayoutEffect } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fixtureQuestions } from '@/dev/fixtures';
import { badges, subjectStats } from '@/features/progress/stats';
import { useProfiles, useSession } from '@/features/session/context';
import { initialSession, MAX_ATTEMPTS, sessionReducer, starsFor } from '@/features/session/reducer';
import { SAVE_DELAY_MS, SessionProvider } from '@/features/session/SessionProvider';
import type { AttemptRecord, SessionState } from '@/features/session/types';
import { backupSummary, MAX_IMPORT_BYTES, normalizeSnapshot, toBackup } from '@/storage/backup';
import { parseBackup } from '@/storage/backup-parse';
import {
  DB_VERSION,
  memoryStorage,
  openIdbStorage,
  type Profile,
  type Storage,
} from '@/storage/db';

const q = fixtureQuestions.find((x) => x.subjectId === 'science')!;
const attempt = (p: Partial<AttemptRecord> = {}): AttemptRecord => ({
  kind: 'practice',
  subjectId: 'science',
  topicId: 'all',
  score: 4,
  maxScore: 5,
  total: 5,
  finishedAt: 1,
  ...p,
});
const profile = (id: string, nickname = 'เด็ก'): Profile => ({
  id,
  nickname,
  avatar: 'cat',
  createdAt: 1,
});
let dbCount = 0;
const freshDb = () => openIdbStorage(`test-${++dbCount}`);

describe('IndexedDB storage', () => {
  it('stores profiles and snapshots; deleting a profile deletes its data', async () => {
    const s = await freshDb();
    expect(s.persistent).toBe(true);
    await s.putProfile(profile('b'));
    await s.putProfile({ ...profile('a'), createdAt: 0 });
    expect((await s.listProfiles()).map((p) => p.id)).toEqual(['a', 'b']);
    await s.putSnapshot('a', { ...initialSession, stars: 3 });
    expect((await s.getSnapshot('a'))?.stars).toBe(3);
    await s.deleteProfile('a');
    expect(await s.getSnapshot('a')).toBeUndefined();
    expect((await s.listProfiles()).map((p) => p.id)).toEqual(['b']);
  });
  it('creates the v1 stores and keeps data when reopened', async () => {
    const name = `test-${++dbCount}`;
    const s = await openIdbStorage(name);
    await s.setMeta('activeProfile', 'x');
    const raw = await openDB(name);
    expect(raw.version).toBe(DB_VERSION);
    expect([...raw.objectStoreNames].sort()).toEqual(['meta', 'profiles', 'snapshots']);
    raw.close();
    expect(await (await openIdbStorage(name)).getMeta('activeProfile')).toBe('x');
  });
  it('normalizeSnapshot fills fields missing from older snapshots', () => {
    const old = { wrong: {}, exams: {}, attempts: [] } as unknown as Partial<SessionState>;
    expect(normalizeSnapshot(old)).toEqual(initialSession);
    expect(normalizeSnapshot(undefined)).toEqual(initialSession);
  });
});

describe('reducer: stars, lessons, prefs', () => {
  it('stars: 1 for finishing, +1 at 80 %, +1 at 100 %', () => {
    expect(starsFor({ score: 1, maxScore: 5 })).toBe(1);
    expect(starsFor({ score: 4, maxScore: 5 })).toBe(2);
    expect(starsFor({ score: 5, maxScore: 5 })).toBe(3);
    expect(starsFor({ score: 0, maxScore: 0 })).toBe(1);
  });
  it('keeps at most MAX_ATTEMPTS attempts', () => {
    let s = initialSession;
    for (let i = 0; i < MAX_ATTEMPTS + 5; i++)
      s = sessionReducer(s, { type: 'attempt', attempt: attempt({ finishedAt: i }) });
    expect(s.attempts).toHaveLength(MAX_ATTEMPTS);
    expect(s.attempts[0]!.finishedAt).toBe(5);
  });
  it('a lesson gives one star only once', () => {
    let s = sessionReducer(initialSession, {
      type: 'lesson/complete',
      lessonId: 'science.air',
      at: 1,
    });
    s = sessionReducer(s, { type: 'lesson/complete', lessonId: 'science.air', at: 2 });
    expect(s.stars).toBe(1);
    expect(s.lessons).toEqual({ 'science.air': 1 });
  });
  it('prefs merge', () => {
    const s = sessionReducer(initialSession, { type: 'prefs', prefs: { fontScale: 'large' } });
    expect(s.prefs.fontScale).toBe('large');
  });
});

describe('progress stats', () => {
  const state: SessionState = {
    ...initialSession,
    attempts: [
      attempt({
        score: 2,
        maxScore: 4,
        byTopic: [
          { topicId: 'science.air.a', score: 0, maxScore: 2 },
          { topicId: 'science.air.b', score: 2, maxScore: 2 },
        ],
      }),
      attempt({ kind: 'exam', score: 9, maxScore: 10, finishedAt: 2 }),
      attempt({ subjectId: 'thai', score: 1, maxScore: 1 }),
    ],
    lessons: { 'science.air': 1, 'thai.vocab': 1 },
    wrong: { [q.id]: { question: q, subjectId: 'science', count: 1, lastWrongAt: 1 } },
  };
  it('per subject: latest, best, wrong, lessons, weakest topics first', () => {
    const st = subjectStats(state, 'science');
    expect(st.attempts).toHaveLength(2);
    expect(st.latest?.kind).toBe('exam');
    expect(st.best).toBe(90);
    expect(st.wrong).toBe(1);
    expect(st.lessonsDone).toBe(1);
    expect(st.topics.map((t) => [t.topicId, t.percent])).toEqual([
      ['science.air.a', 0],
      ['science.air.b', 100],
    ]);
    expect(st.recommended.map((t) => t.topicId)).toEqual(['science.air.a']);
    expect(st.history[0]!.kind).toBe('exam');
    expect(st.stars).toBe(1 + 2 + 1);
  });
  it('empty subject', () => {
    const st = subjectStats(initialSession, 'health');
    expect(st.best).toBeUndefined();
    expect(st.topics).toEqual([]);
  });
  it('badges come from saved data only', () => {
    const earned = badges(state)
      .filter((b) => b.earned)
      .map((b) => b.id);
    expect(earned).toEqual(['first', 'lesson', 'perfect', 'exam']);
    expect(badges(initialSession).some((b) => b.earned)).toBe(false);
  });
});

describe('backup export/import', () => {
  const state: SessionState = {
    ...initialSession,
    attempts: [attempt()],
    lessons: { 'science.air': 5 },
    stars: 3,
    wrong: { [q.id]: { question: q, subjectId: 'science', count: 2, lastWrongAt: 9 } },
    exams: { science: {} as never },
  };
  const json = () => JSON.stringify(toBackup([{ profile: profile('p1'), state }], 10));

  it('round-trips and never exports unfinished exams', () => {
    const r = parseBackup(json());
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(JSON.stringify(r.backup)).not.toContain('"exams"');
    expect(r.backup.profiles[0]!.data.stars).toBe(3);
    expect(backupSummary(r.backup)).toEqual([
      { nickname: 'เด็ก', avatar: 'cat', attempts: 1, wrong: 1, lessons: 1, stars: 3 },
    ]);
  });
  it('rejects bad JSON, wrong format, extra fields and huge files without throwing', () => {
    expect(parseBackup('{oops').ok).toBe(false);
    expect(parseBackup('{"format":"other"}').ok).toBe(false);
    const extra = JSON.parse(json());
    extra.profiles[0].profile.email = 'x@example.com';
    expect(parseBackup(JSON.stringify(extra)).ok).toBe(false);
    expect(parseBackup(' '.repeat(MAX_IMPORT_BYTES + 1)).ok).toBe(false);
  });
  it('rejects __proto__ / odd record keys and script in nicknames', () => {
    const proto = json().replace('"science.air":5', '"__proto__":5');
    expect(proto).toContain('__proto__');
    expect(parseBackup(proto).ok).toBe(false);
    expect(parseBackup(json().replace('"science.air":5', '"constructor":5')).ok).toBe(false);
    const bad = JSON.parse(json());
    bad.profiles[0].profile.nickname = '<script>alert(1)</script>';
    expect(parseBackup(JSON.stringify(bad)).ok).toBe(false);
  });
  it('rejects out-of-range values', () => {
    const bad = JSON.parse(json());
    bad.profiles[0].data.stars = -1;
    expect(parseBackup(JSON.stringify(bad)).ok).toBe(false);
    const avatar = JSON.parse(json());
    avatar.profiles[0].profile.avatar = 'dragon';
    expect(parseBackup(JSON.stringify(avatar)).ok).toBe(false);
  });
});

/** Renders the provider and exposes its APIs to the test. */
function harness(storage: Storage) {
  const api: {
    session?: ReturnType<typeof useSession>;
    profiles?: ReturnType<typeof useProfiles>;
  } = {};
  function Probe() {
    const session = useSession();
    const profiles = useProfiles();
    // Layout effect: runs in the same commit as the DOM update, so `api` is set
    // before findByText() can see the new text (a passive effect raced on CI).
    useLayoutEffect(() => {
      api.session = session;
      api.profiles = profiles;
    });
    return <p>{`${profiles.active.nickname}:${session.state.stars}`}</p>;
  }
  render(
    <SessionProvider storage={storage}>
      <Probe />
    </SessionProvider>,
  );
  return api;
}

describe('SessionProvider', () => {
  it('creates a default profile and saves changes after a short delay', async () => {
    const storage = await freshDb();
    const api = harness(storage);
    await screen.findByText('ฉัน:0');
    vi.useFakeTimers();
    act(() => api.session!.dispatch({ type: 'lesson/complete', lessonId: 'science.air', at: 1 }));
    expect(screen.getByText('ฉัน:1')).toBeInTheDocument();
    const id = api.profiles!.active.id;
    await act(async () => vi.advanceTimersByTimeAsync(SAVE_DELAY_MS + 10));
    vi.useRealTimers();
    await waitFor(async () => expect((await storage.getSnapshot(id))?.stars).toBe(1));
  });

  it('restores saved progress on the next visit', async () => {
    const storage = memoryStorage();
    await storage.putProfile(profile('kid', 'มะลิ'));
    await storage.putSnapshot('kid', { ...initialSession, stars: 7 });
    harness(storage);
    expect(await screen.findByText('มะลิ:7')).toBeInTheDocument();
  });

  it('flushes immediately when the page is hidden', async () => {
    const storage = memoryStorage();
    const api = harness(storage);
    await screen.findByText('ฉัน:0');
    act(() => api.session!.dispatch({ type: 'lesson/complete', lessonId: 'thai.vocab', at: 1 }));
    window.dispatchEvent(new Event('pagehide'));
    await waitFor(async () =>
      expect((await storage.getSnapshot(api.profiles!.active.id))?.stars).toBe(1),
    );
  });

  it('profiles: create, switch, reset and delete keep data separate', async () => {
    const storage = memoryStorage();
    const api = harness(storage);
    await screen.findByText('ฉัน:0');
    act(() => api.session!.dispatch({ type: 'lesson/complete', lessonId: 'thai.vocab', at: 1 }));
    const first = api.profiles!.active.id;
    await act(() => api.profiles!.create('ต้นกล้า', 'fox'));
    expect(await screen.findByText('ต้นกล้า:0')).toBeInTheDocument();
    expect((await storage.getSnapshot(first))?.stars).toBe(1);

    await act(() => api.profiles!.switchTo(first));
    expect(await screen.findByText('ฉัน:1')).toBeInTheDocument();

    await act(() => api.profiles!.reset());
    expect(await screen.findByText('ฉัน:0')).toBeInTheDocument();
    expect((await storage.getSnapshot(first))?.stars).toBe(0);

    await act(() => api.profiles!.remove(first));
    expect(await screen.findByText('ต้นกล้า:0')).toBeInTheDocument();
    expect(await storage.getSnapshot(first)).toBeUndefined();
    expect(await storage.listProfiles()).toHaveLength(1);
    // the last profile cannot be removed
    await act(() => api.profiles!.remove(api.profiles!.active.id));
    expect(await storage.listProfiles()).toHaveLength(1);
  });

  it('export → import restores data; a failed import rolls back', async () => {
    const storage = memoryStorage();
    const api = harness(storage);
    await screen.findByText('ฉัน:0');
    act(() => api.session!.dispatch({ type: 'lesson/complete', lessonId: 'thai.vocab', at: 1 }));
    const backup = await api.profiles!.exportBackup();
    expect(backup.profiles[0]!.data.stars).toBe(1);

    await act(() => api.profiles!.reset());
    await screen.findByText('ฉัน:0');
    await act(() => api.profiles!.importBackup(backup));
    expect(await screen.findByText('ฉัน:1')).toBeInTheDocument();

    const before = await storage.getSnapshot(api.profiles!.active.id);
    const broken = structuredClone(backup);
    broken.profiles[0]!.data.stars = 99;
    const realPut = storage.putSnapshot;
    storage.putSnapshot = async (id, s) => {
      if (s.stars === 99) throw new Error('disk full');
      return realPut(id, s);
    };
    await expect(act(() => api.profiles!.importBackup(broken))).rejects.toThrow('disk full');
    expect(await storage.getSnapshot(api.profiles!.active.id)).toEqual(before);
  });

  it('after a failed profile operation the session keeps saving', async () => {
    const storage = memoryStorage();
    const api = harness(storage);
    await screen.findByText('ฉัน:0');
    const realSetMeta = storage.setMeta;
    storage.setMeta = async () => {
      throw new Error('quota');
    };
    await expect(act(() => api.profiles!.create('ต้นกล้า', 'fox'))).rejects.toThrow('quota');
    storage.setMeta = realSetMeta;
    act(() => api.session!.dispatch({ type: 'lesson/complete', lessonId: 'thai.vocab', at: 1 }));
    await waitFor(async () =>
      expect((await storage.getSnapshot(api.profiles!.active.id))?.stars).toBe(1),
    );
  });
});
