import { ChartLine, House, Library, Settings, type LucideIcon } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router';
import { Mascot } from '@/components/ui/Mascot';
import { AppStatus } from '@/features/pwa/AppStatus';
import { SessionProvider } from '@/features/session/SessionProvider';
import { cn } from '@/lib/cn';
import { defaultCurriculum } from '@/lib/catalog';

const nav: { to: string; label: string; icon: LucideIcon; end?: boolean }[] = [
  { to: '/', label: 'หน้าแรก', icon: House, end: true },
  { to: '/subjects', label: 'วิชา', icon: Library },
  { to: '/progress', label: 'ความก้าวหน้า', icon: ChartLine },
  { to: '/settings', label: 'ตั้งค่า', icon: Settings },
];

function NavItems({ orientation }: { orientation: 'bar' | 'rail' }) {
  return (
    <ul className={cn('flex', orientation === 'bar' ? 'justify-around' : 'flex-col gap-2')}>
      {nav.map(({ to, label, icon: Icon, end }) => (
        <li key={to} className={orientation === 'bar' ? 'flex-1' : undefined}>
          <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl px-2 text-xs font-semibold transition-colors',
                orientation === 'rail' && 'min-h-16 w-20 text-[0.8rem]',
                isActive ? 'bg-brand-soft text-brand' : 'text-muted hover:bg-line/60',
              )
            }
          >
            <Icon className="size-6" aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

/** Moves focus to <main> after client-side navigation (screen reader friendly). */
function useFocusMainOnNavigate() {
  const { pathname } = useLocation();
  const ref = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    ref.current?.focus({ preventScroll: true });
  }, [pathname]);
  return ref;
}

export function AppLayout() {
  const mainRef = useFocusMainOnNavigate();
  return (
    <div className="min-h-dvh lg:flex">
      <a
        href="#main"
        className="sr-only z-50 rounded-xl bg-surface px-4 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        ข้ามไปยังเนื้อหา
      </a>

      <nav
        aria-label="เมนูหลัก"
        className="sticky top-0 hidden h-dvh shrink-0 flex-col items-center gap-6 border-r border-line bg-surface px-3 py-5 lg:flex"
      >
        <Link to="/" aria-label="Smart Kids Learning หน้าแรก">
          <Mascot className="size-14" />
        </Link>
        <NavItems orientation="rail" />
      </nav>

      <div className="flex min-h-dvh flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-line/70 bg-bg/90 pt-[env(safe-area-inset-top)] backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 sm:px-6">
            <Link
              to="/"
              className="flex items-center gap-2 lg:hidden"
              aria-label="Smart Kids Learning หน้าแรก"
            >
              <Mascot className="size-10" />
            </Link>
            <div className="min-w-0 flex-1">
              <p
                lang="en"
                className="truncate font-en text-lg leading-tight font-extrabold text-brand"
              >
                Smart Kids Learning
              </p>
              <p className="truncate text-xs font-semibold text-muted sm:hidden">
                {defaultCurriculum.title} · {defaultCurriculum.examLabel}
              </p>
            </div>
            <p className="hidden shrink-0 rounded-full bg-surface px-3 py-1 text-sm font-semibold text-muted shadow-sm sm:block">
              {defaultCurriculum.title} · {defaultCurriculum.examLabel}
            </p>
          </div>
        </header>

        <main
          id="main"
          ref={mainRef}
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl min-w-0 flex-1 px-3 pt-5 pb-28 outline-none min-[400px]:px-4 sm:px-6 lg:pb-10"
        >
          <AppStatus />
          <SessionProvider>
            <Outlet />
          </SessionProvider>
        </main>
      </div>

      <nav
        aria-label="เมนูหลัก (มือถือ)"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden"
      >
        <NavItems orientation="bar" />
      </nav>
      <ScrollRestoration />
    </div>
  );
}
