import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/features/pwa/sw', () => ({
  useUpdateWaiting: () => true,
  useOnline: () => true,
  applyUpdate: vi.fn(),
}));
const { AppStatus } = await import('@/features/pwa/AppStatus');

const at = (path: string) =>
  render(
    <RouterProvider
      router={createMemoryRouter([{ path: '*', element: <AppStatus /> }], {
        initialEntries: [path],
      })}
    />,
  );

describe('update banner', () => {
  it('offers the update outside an exam', () => {
    at('/subjects/science');
    expect(screen.getByRole('button', { name: 'อัปเดต' })).toBeInTheDocument();
  });
  it('never appears during an exam', () => {
    at('/exam/science');
    expect(screen.queryByRole('button', { name: 'อัปเดต' })).toBeNull();
  });
});
