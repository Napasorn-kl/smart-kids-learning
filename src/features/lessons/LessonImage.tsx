import { Maximize2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { withBase } from '@/lib/base-url';

/**
 * Lesson picture: always fits the screen width (no sideways scrolling). On phones the
 * small labels can be hard to read, so a tap opens the picture full size in a modal
 * <dialog> (Esc / ✕ to close) where it can be scrolled.
 */
export function LessonImage({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const url = withBase(src);
  return (
    <figure className="mx-auto w-full max-w-3xl min-w-0">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`ขยายภาพ: ${alt}`}
        className="group block w-full cursor-zoom-in rounded-(--radius-card)"
      >
        <img
          src={url}
          alt={alt}
          className="h-auto w-full rounded-(--radius-card)"
          loading="lazy"
          decoding="async"
        />
        <span
          aria-hidden="true"
          className="mt-1 flex items-center justify-end gap-1 text-sm font-semibold text-(--subj-strong) group-hover:underline"
        >
          <Maximize2 className="size-4" />
          แตะเพื่อขยาย
        </span>
      </button>
      <dialog
        ref={ref}
        aria-label={alt}
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-surface p-0 backdrop:bg-ink/60"
      >
        {open && (
          <div className="flex h-full flex-col">
            <div className="flex shrink-0 justify-end border-b border-line p-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold hover:bg-bg"
              >
                <X className="size-5" aria-hidden="true" />
                ปิด
              </button>
            </div>
            <div
              className="min-h-0 flex-1 overflow-auto"
              // Scrollable region must be keyboard-focusable (axe: scrollable-region-focusable).
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
              role="group"
              aria-label="ภาพขนาดเต็ม (เลื่อนดูได้)"
            >
              <img src={url} alt="" className="h-auto w-full min-w-[720px] lg:min-w-0" />
            </div>
          </div>
        )}
      </dialog>
    </figure>
  );
}
