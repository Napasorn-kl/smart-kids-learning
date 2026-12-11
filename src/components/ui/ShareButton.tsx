import { Check, Link as LinkIcon, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { buildShareUrl, copyText, lineShareUrl, shareOrCopy } from '@/lib/share';

interface Props {
  path: string;
  title: string;
  text: string;
}

/** Share via Web Share API, copy link, or LINE. Never includes personal data. */
export function ShareButton({ path, title, text }: Props) {
  const [status, setStatus] = useState<string>('');
  const url = buildShareUrl(path);

  const onShare = async () => {
    const r = await shareOrCopy(title, text, url);
    if (r === 'copied') setStatus('คัดลอกลิงก์แล้ว');
    else if (r === 'failed') setStatus('คัดลอกไม่สำเร็จ ลองกดค้างที่ลิงก์เพื่อคัดลอก');
  };
  const onCopy = async () => {
    const r = await copyText(url);
    setStatus(r === 'copied' ? 'คัดลอกลิงก์แล้ว' : 'คัดลอกไม่สำเร็จ');
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="secondary"
        icon={<Share2 className="size-5" aria-hidden="true" />}
        onClick={onShare}
      >
        แชร์
      </Button>
      <Button
        variant="ghost"
        icon={<LinkIcon className="size-5" aria-hidden="true" />}
        onClick={onCopy}
      >
        คัดลอกลิงก์
      </Button>
      <a
        href={lineShareUrl(text, url)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center rounded-(--radius-control) px-4 font-display font-semibold text-[#06752f] hover:bg-[#e8f8ee]"
      >
        แชร์ทาง LINE
      </a>
      <p role="status" aria-live="polite" className="w-full text-sm text-muted">
        {status && (
          <span className="inline-flex items-center gap-1">
            <Check className="size-4" aria-hidden="true" />
            {status}
          </span>
        )}
      </p>
    </div>
  );
}
