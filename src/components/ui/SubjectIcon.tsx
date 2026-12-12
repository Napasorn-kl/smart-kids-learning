import type { ReactNode } from 'react';
import type { SubjectId } from '@/schemas/content';

/**
 * Hand-drawn subject icons (48×48) that say what the subject is at a glance, even for a child
 * who cannot read yet: a Thai book marked "ก", a maths tile with + − × ÷, an "ABC" speech bubble, a bubbling flask,
 * a home and tree in a community, a Sukhothai lotus-bud chedi, a tooth with an apple, and
 * a Chinese practice grid with "中". Drawn in `currentColor` so each tile keeps its subject colour.
 */
const W = '#ffffff';
const S = {
  stroke: 'currentColor',
  strokeWidth: 2.5,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const;

const icons: Record<SubjectId, ReactNode> = {
  thai: (
    <>
      <rect x="9" y="5" width="30" height="38" rx="4" fill="currentColor" />
      <rect x="9" y="5" width="7" height="38" rx="3.5" fill={W} fillOpacity="0.3" />
      <rect x="16" y="36" width="20" height="4" rx="1.5" fill={W} />
      <text
        x="27"
        y="22"
        fill={W}
        fontSize="21"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
      >
        ก
      </text>
    </>
  ),
  math: (
    <>
      <rect x="4" y="4" width="40" height="40" rx="9" fill="currentColor" />
      <path d="M24 9v30M9 24h30" fill="none" stroke={W} strokeOpacity="0.35" strokeWidth="1.5" />
      <path d="M15 10.5v9M10.5 15h9" fill="none" {...S} stroke={W} strokeWidth={3.2} />
      <path d="M28.5 15h9" fill="none" {...S} stroke={W} strokeWidth={3.2} />
      <path d="M11.5 29.5l7 7M18.5 29.5l-7 7" fill="none" {...S} stroke={W} strokeWidth={3.2} />
      <path d="M28.5 33h9" fill="none" {...S} stroke={W} strokeWidth={3.2} />
      <circle cx="33" cy="28.5" r="1.9" fill={W} />
      <circle cx="33" cy="37.5" r="1.9" fill={W} />
    </>
  ),
  english: (
    <>
      <path
        d="M8 7h32a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H23l-9 8v-8H8a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4z"
        fill="currentColor"
      />
      <text
        x="24"
        y="20.5"
        fill={W}
        fontSize="13"
        fontWeight="800"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="ui-rounded, system-ui, sans-serif"
      >
        ABC
      </text>
    </>
  ),
  science: (
    <>
      <path
        d="M14 28h20l5 9a4 4 0 0 1-3.5 6h-23A4 4 0 0 1 9 37z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <path d="M20 5v12L9 37a4 4 0 0 0 3.5 6h23a4 4 0 0 0 3.5-6L28 17V5" fill="none" {...S} />
      <path d="M17 5h14" fill="none" {...S} />
      <circle cx="20" cy="36" r="2.2" fill={W} />
      <circle cx="27" cy="39" r="1.6" fill={W} />
      <circle cx="29" cy="33" r="1.3" fill={W} />
      <circle cx="35" cy="9" r="2.2" fill="currentColor" fillOpacity="0.55" />
      <circle cx="40" cy="4.5" r="1.6" fill="currentColor" fillOpacity="0.4" />
    </>
  ),
  social: (
    <>
      <path d="M3 42h42" fill="none" {...S} />
      <rect x="10.5" y="27" width="4" height="15" rx="1" fill="currentColor" />
      <circle cx="12.5" cy="20" r="9" fill="currentColor" fillOpacity="0.6" />
      <circle cx="9" cy="17" r="2" fill={W} fillOpacity="0.6" />
      <rect x="23" y="25" width="19" height="17" fill={W} {...S} />
      <path d="M20 27 32.5 14 45 27z" fill="currentColor" {...S} />
      <rect x="29.5" y="32" width="6" height="10" rx="1" fill="currentColor" />
      <circle cx="40" cy="7" r="3.5" fill="currentColor" fillOpacity="0.45" />
    </>
  ),
  history: (
    <>
      <path d="M24 1.5v4" fill="none" {...S} />
      <path d="M24 5c6 5 7.5 11 4.5 15h-9C16.5 16 18 10 24 5z" fill="currentColor" />
      <rect x="18" y="20" width="12" height="9" fill={W} {...S} />
      <rect x="22" y="22.5" width="4" height="6.5" rx="2" fill="currentColor" />
      <rect x="14" y="29" width="20" height="4.5" rx="1" fill="currentColor" fillOpacity="0.8" />
      <rect x="11" y="33.5" width="26" height="4.5" rx="1" fill="currentColor" fillOpacity="0.9" />
      <rect x="7" y="38" width="34" height="5" rx="1" fill="currentColor" />
    </>
  ),
  health: (
    <>
      <g transform="translate(-1 2) scale(0.8)">
        <path
          d="M14 8c4-2 7 0 10 1 3-1 6-3 10-1 5 3 5 10 3 15-1 3-2 6-2.5 10-.4 3-1.2 7-3.5 7-2.5 0-2.5-7-4-10-1-1.8-2.6-1.8-3.6 0-1.5 3-1.5 10-4 10-2.3 0-3.1-4-3.5-7-.5-4-1.5-7-2.5-10-2-5-2-12 3-15z"
          fill={W}
          {...S}
          strokeWidth={3}
        />
        <path d="M18.5 19q5.5 5 11 0" fill="none" {...S} strokeWidth={3} />
      </g>
      <path
        d="M37 29c-2-1.5-8-1.2-8 5 0 5 4.5 9.5 8 8.5 3.5 1 8-3.5 8-8.5 0-6.2-6-6.5-8-5z"
        fill="currentColor"
      />
      <path d="M37 29c0-2 .5-3.5 2-4.5" fill="none" {...S} strokeWidth={2} />
      <path d="M38 27c1-3 3.5-4 6-3.5-1 2.8-3.4 3.8-6 3.5z" fill="currentColor" fillOpacity="0.6" />
      <path d="M41 6v6M38 9h6" fill="none" {...S} strokeWidth={2} />
    </>
  ),
  chinese: (
    <>
      <rect x="4" y="4" width="40" height="40" rx="4" fill={W} {...S} />
      <path
        d="M4 4l40 40M44 4 4 44M24 4v40M4 24h40"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        strokeDasharray="2.5 2.5"
      />
      <rect x="13" y="16" width="22" height="13" rx="1.5" fill="none" {...S} strokeWidth={4} />
      <path d="M24 8.5v31" fill="none" {...S} strokeWidth={4} />
    </>
  ),
};

export function SubjectIcon({ id, className }: { id: SubjectId; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {icons[id]}
    </svg>
  );
}
