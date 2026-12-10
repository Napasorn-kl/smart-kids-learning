import { Download, RotateCcw, ShieldCheck, Trash2, Upload, UserPlus } from 'lucide-react';
import { useId, useRef, useState, type FormEvent } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ChoiceChips } from '@/components/ui/ChoiceChips';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ShareButton } from '@/components/ui/ShareButton';
import { useProfiles, useSession } from '@/features/session/context';
import type { FontScale } from '@/features/session/types';
import { thaiDigits } from '@/lib/catalog';
import { backupSummary, MAX_IMPORT_BYTES, type Backup } from '@/storage/backup';
import { AVATAR_EMOJI, AVATARS, type AvatarId, type Profile } from '@/storage/db';
import { withBase } from '@/lib/base-url';

const AVATAR_LABEL: Record<AvatarId, string> = {
  owl: 'นกฮูก',
  cat: 'แมว',
  dog: 'หมา',
  rabbit: 'กระต่าย',
  panda: 'แพนด้า',
  fox: 'จิ้งจอก',
  turtle: 'เต่า',
  fish: 'ปลา',
};

export const NICKNAME_MAX = 20;

export function SettingsPage() {
  return (
    <div className="flex flex-col gap-4">
      <PageHeader title="ตั้งค่า" />
      <Notice />
      <PrivacyCard />
      <ProfilesCard />
      <FontCard />
      <BackupCard />
      <ResetCard />
      <Card>
        <h2 className="mb-3 text-lg font-semibold">แชร์เว็บไซต์นี้</h2>
        <ShareButton path="/" title="Smart Kids Learning" text="เว็บทบทวนบทเรียน ป.3 ฟรี ไม่ต้องสมัคร" />
      </Card>
      <p className="text-center text-sm text-muted">
        <a href={withBase('/third-party-notices.txt')} className="underline underline-offset-4">
          สัญญาอนุญาตของซอฟต์แวร์และฟอนต์ที่ใช้
        </a>
      </p>
    </div>
  );
}

/** Result of the last profile/backup action — the page remounts after it, so the message lives in the provider. */
function Notice() {
  const { notice } = useProfiles();
  const [now] = useState(Date.now);
  if (!notice || now - notice.at > 10_000) return null;
  return (
    <p role="status" className="rounded-xl bg-success-soft p-3 font-semibold text-success">
      {notice.text}
    </p>
  );
}

function PrivacyCard() {
  const { persistent } = useProfiles();
  return (
    <Card>
      <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold">
        <ShieldCheck className="size-5 text-success" aria-hidden="true" />
        ข้อมูลของฉันอยู่ที่ไหน
      </h2>
      <p>
        ความก้าวหน้าถูกบันทึกไว้ในเบราว์เซอร์ของอุปกรณ์นี้เท่านั้น ไม่มีการส่งข้อมูลออกไปภายนอก
        ถ้าเปลี่ยนเครื่องหรือเปลี่ยนเบราว์เซอร์ ให้ใช้ปุ่ม &ldquo;สำรองข้อมูล&rdquo; ด้านล่าง
      </p>
      {!persistent && (
        <p role="alert" className="mt-3 rounded-xl bg-warn-soft p-3 font-semibold text-warn">
          เบราว์เซอร์นี้ไม่อนุญาตให้บันทึกข้อมูล (เช่น โหมดไม่ระบุตัวตน) ความก้าวหน้าจะหายเมื่อปิดหน้าเว็บ
        </p>
      )}
    </Card>
  );
}

function ProfileForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial?: Profile;
  submitLabel: string;
  onSubmit: (nickname: string, avatar: AvatarId) => Promise<void>;
  onCancel?: () => void;
}) {
  const [nickname, setNickname] = useState(initial?.nickname ?? '');
  const [avatar, setAvatar] = useState<AvatarId>(initial?.avatar ?? 'cat');
  const id = useId();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (nickname.trim()) void onSubmit(nickname.trim(), avatar);
  };
  return (
    <form onSubmit={submit} className="flex flex-col gap-3 rounded-xl bg-bg p-4">
      <label htmlFor={id} className="font-semibold">
        ชื่อเล่น (ไม่ต้องใช้ชื่อจริง)
      </label>
      <input
        id={id}
        value={nickname}
        maxLength={NICKNAME_MAX}
        onChange={(e) => setNickname(e.target.value)}
        autoComplete="off"
        className="min-h-12 rounded-(--radius-control) border-2 border-line bg-surface px-4"
      />
      <ChoiceChips
        legend="ตัวการ์ตูน"
        name={`${id}-avatar`}
        value={avatar}
        onChange={setAvatar}
        options={AVATARS.map((a) => ({ value: a, label: `${AVATAR_EMOJI[a]} ${AVATAR_LABEL[a]}` }))}
      />
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={!nickname.trim()}>
          {submitLabel}
        </Button>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            ยกเลิก
          </Button>
        )}
      </div>
    </form>
  );
}

function ProfilesCard() {
  const { profiles, active, create, update, switchTo, remove } = useProfiles();
  const [mode, setMode] = useState<'idle' | 'add' | 'edit'>('idle');
  const [toDelete, setToDelete] = useState<Profile | null>(null);
  return (
    <Card>
      <h2 className="mb-3 text-lg font-semibold">ผู้เรียนบนเครื่องนี้</h2>
      <ul className="mb-4 flex flex-col gap-2">
        {profiles.map((p) => {
          const isActive = p.id === active.id;
          return (
            <li
              key={p.id}
              className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-line p-3 data-[active=true]:border-(--subj-strong)"
              data-active={isActive}
            >
              <span className="text-3xl" aria-hidden="true">
                {AVATAR_EMOJI[p.avatar]}
              </span>
              <span className="flex-1 font-semibold">
                {p.nickname}
                {isActive && <span className="block text-sm font-normal text-muted">กำลังใช้อยู่</span>}
              </span>
              {!isActive && (
                <Button variant="secondary" onClick={() => void switchTo(p.id)}>
                  ใช้ชื่อนี้
                </Button>
              )}
              {profiles.length > 1 && (
                <Button
                  variant="ghost"
                  aria-label={`ลบ ${p.nickname}`}
                  icon={<Trash2 className="size-5" aria-hidden="true" />}
                  onClick={() => setToDelete(p)}
                />
              )}
            </li>
          );
        })}
      </ul>
      {mode === 'add' ? (
        <ProfileForm
          submitLabel="เพิ่มผู้เรียน"
          onCancel={() => setMode('idle')}
          onSubmit={async (n, a) => {
            await create(n, a);
            setMode('idle');
          }}
        />
      ) : mode === 'edit' ? (
        <ProfileForm
          initial={active}
          submitLabel="บันทึก"
          onCancel={() => setMode('idle')}
          onSubmit={async (nickname, avatar) => {
            await update({ ...active, nickname, avatar });
            setMode('idle');
          }}
        />
      ) : (
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setMode('edit')}>
            แก้ชื่อเล่น/ตัวการ์ตูน
          </Button>
          <Button
            variant="secondary"
            icon={<UserPlus className="size-5" aria-hidden="true" />}
            onClick={() => setMode('add')}
          >
            เพิ่มผู้เรียน
          </Button>
        </div>
      )}
      <ConfirmDialog
        open={toDelete !== null}
        danger
        title={`ลบ ${toDelete?.nickname ?? ''}?`}
        confirmLabel="ลบ"
        cancelLabel="ไม่ลบ"
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          const p = toDelete;
          setToDelete(null);
          if (p) void remove(p.id);
        }}
      >
        คะแนนและความก้าวหน้าทั้งหมดของผู้เรียนนี้จะหายไป ย้อนกลับไม่ได้
      </ConfirmDialog>
    </Card>
  );
}

function FontCard() {
  const { state, dispatch } = useSession();
  return (
    <Card>
      <ChoiceChips<FontScale>
        legend="ขนาดตัวอักษร"
        name="font-scale"
        value={state.prefs.fontScale}
        onChange={(fontScale) => dispatch({ type: 'prefs', prefs: { fontScale } })}
        options={[
          { value: 'normal', label: 'ปกติ' },
          { value: 'large', label: 'ใหญ่' },
          { value: 'xlarge', label: 'ใหญ่มาก' },
        ]}
      />
    </Card>
  );
}

function BackupCard() {
  const { exportBackup, importBackup } = useProfiles();
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Backup | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const doExport = async () => {
    const b = await exportBackup();
    const blob = new Blob([JSON.stringify(b, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smart-kids-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMsg({ ok: true, text: 'บันทึกไฟล์สำรองข้อมูลแล้ว' });
  };

  const pick = async (file: File | undefined) => {
    if (fileRef.current) fileRef.current.value = '';
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) return setMsg({ ok: false, text: 'ไฟล์ใหญ่เกินไป (เกิน 5 MB)' });
    const { parseBackup } = await import('@/storage/backup-parse');
    const r = parseBackup(await file.text());
    if (!r.ok) return setMsg({ ok: false, text: r.error });
    setMsg(null);
    setPending(r.backup);
  };

  const confirm = async () => {
    const b = pending;
    setPending(null);
    if (!b) return;
    try {
      await importBackup(b); // success message: <Notice /> (this card remounts)
    } catch {
      setMsg({ ok: false, text: 'นำเข้าไม่สำเร็จ ข้อมูลเดิมยังอยู่ครบ' });
    }
  };

  return (
    <Card>
      <h2 className="mb-2 text-lg font-semibold">สำรองและย้ายข้อมูล</h2>
      <p className="mb-3 text-muted">
        บันทึกความก้าวหน้าเป็นไฟล์ไว้ในเครื่อง แล้วนำไปเปิดในเครื่องอื่นได้ ไฟล์อยู่กับคุณเท่านั้น
        (ข้อสอบจำลองที่ยังทำไม่เสร็จจะไม่ถูกสำรอง)
      </p>
      <div className="flex flex-wrap gap-3">
        <Button
          icon={<Download className="size-5" aria-hidden="true" />}
          onClick={() => void doExport()}
        >
          สำรองข้อมูล
        </Button>
        <Button
          variant="secondary"
          icon={<Upload className="size-5" aria-hidden="true" />}
          onClick={() => fileRef.current?.click()}
        >
          นำเข้าข้อมูล
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          tabIndex={-1}
          aria-label="เลือกไฟล์สำรองข้อมูล"
          onChange={(e) => void pick(e.target.files?.[0])}
        />
      </div>
      {msg && (
        <p
          role={msg.ok ? 'status' : 'alert'}
          className={`mt-3 font-semibold ${msg.ok ? 'text-success' : 'text-danger'}`}
        >
          {msg.text}
        </p>
      )}
      <ConfirmDialog
        open={pending !== null}
        title="นำเข้าข้อมูลนี้?"
        confirmLabel="นำเข้า"
        cancelLabel="ยกเลิก"
        onCancel={() => setPending(null)}
        onConfirm={() => void confirm()}
      >
        <ul className="mb-3 flex flex-col gap-1">
          {pending &&
            backupSummary(pending).map((s, i) => (
              <li key={i}>
                {AVATAR_EMOJI[s.avatar]} <strong>{s.nickname}</strong> — ทำแบบฝึก{' '}
                {thaiDigits(s.attempts)} ชุด · อ่านจบ {thaiDigits(s.lessons)} บท ·{' '}
                {thaiDigits(s.stars)} ดาว
              </li>
            ))}
        </ul>
        <p className="text-muted">ผู้เรียนชื่อเดียวกันจากไฟล์นี้จะแทนที่ข้อมูลเดิมในเครื่อง</p>
      </ConfirmDialog>
    </Card>
  );
}

function ResetCard() {
  const { active, reset } = useProfiles();
  const [open, setOpen] = useState(false);
  return (
    <Card>
      <h2 className="mb-2 text-lg font-semibold">เริ่มใหม่</h2>
      <p className="mb-3 text-muted">ล้างคะแนน ข้อที่ผิด และดาวของ {active.nickname} ชื่อเล่นยังอยู่</p>
      <Button
        variant="danger"
        icon={<RotateCcw className="size-5" aria-hidden="true" />}
        onClick={() => setOpen(true)}
      >
        ล้างความก้าวหน้า
      </Button>
      <ConfirmDialog
        open={open}
        danger
        title="ล้างความก้าวหน้าทั้งหมด?"
        confirmLabel="ล้างข้อมูล"
        cancelLabel="ไม่ล้าง"
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          setOpen(false);
          void reset();
        }}
      >
        คะแนน ข้อที่ผิด บทเรียนที่อ่านจบ และดาวของ {active.nickname} จะหายไป ย้อนกลับไม่ได้ แนะนำให้สำรองข้อมูลก่อน
      </ConfirmDialog>
    </Card>
  );
}
