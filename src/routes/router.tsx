import { createBrowserRouter, type RouteObject } from 'react-router';
import { BASE_URL } from '@/lib/base-url';
import { AppLayout } from '@/components/layout/AppLayout';
import { ErrorPage } from '@/pages/ErrorPage';
import { ExamPage } from '@/pages/ExamPage';
import { HomePage } from '@/pages/HomePage';
import { LearnPage } from '@/pages/LearnPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { OfflinePage } from '@/pages/OfflinePage';
import { PracticePage } from '@/pages/PracticePage';
import { ProgressPage } from '@/pages/ProgressPage';
import { ReviewPage } from '@/pages/ReviewPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { SubjectPage } from '@/pages/SubjectPage';
import { SubjectsPage } from '@/pages/SubjectsPage';
import { WorksheetPage } from '@/pages/WorksheetPage';

/** Stable public routes — PROJECT_REQUIREMENTS §8. */
export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'subjects', element: <SubjectsPage /> },
      { path: 'subjects/:subjectId', element: <SubjectPage /> },
      { path: 'learn/:subjectId/:lessonId', element: <LearnPage /> },
      { path: 'practice/:subjectId/:topicId', element: <PracticePage /> },
      { path: 'worksheet/:subjectId/:worksheetId', element: <WorksheetPage /> },
      { path: 'exam/:subjectId', element: <ExamPage /> },
      { path: 'review/:subjectId', element: <ReviewPage /> },
      { path: 'progress', element: <ProgressPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'offline', element: <OfflinePage /> },
      // Engine playground: only in `--mode playground` builds (E2E); removed from production.
      ...(import.meta.env.MODE === 'playground'
        ? [
            {
              path: 'dev/questions',
              lazy: () =>
                import('@/dev/PlaygroundPage').then((m) => ({ Component: m.PlaygroundPage })),
            },
          ]
        : []),
      // Layout check (every real question on one page): dev server only.
      ...(import.meta.env.DEV
        ? [
            {
              path: 'dev/all/:subjectId',
              lazy: () =>
                import('@/dev/AllContentPage').then((m) => ({ Component: m.AllContentPage })),
            },
          ]
        : []),
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const createAppRouter = () =>
  createBrowserRouter(routes, { basename: BASE_URL.replace(/\/$/, '') || '/' });
