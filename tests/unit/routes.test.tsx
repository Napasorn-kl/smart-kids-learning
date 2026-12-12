import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { routes } from '@/routes/router';

const renderAt = (path: string) =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);

describe('routes', () => {
  it('home lists all eight subjects', async () => {
    renderAt('/');
    for (const name of [
      'ภาษาไทย',
      'คณิตศาสตร์',
      'ภาษาอังกฤษ',
      'วิทยาศาสตร์',
      'สังคมศึกษา',
      'ประวัติศาสตร์',
      'สุขศึกษา',
      'ภาษาจีน',
    ])
      expect(await screen.findByRole('heading', { name })).toBeInTheDocument();
  });

  it('shows no fake progress for a new user', async () => {
    renderAt('/');
    const bars = await screen.findAllByRole('progressbar');
    expect(bars).toHaveLength(8);
    for (const b of bars) expect(b).toHaveAttribute('aria-valuenow', '0');
  });

  it.each([
    ['/subjects/science', 'วิทยาศาสตร์'],
    ['/learn/science/science.air', 'อากาศและมลพิษของอากาศ'],
    ['/practice/thai/thai.grammar.karan', 'คำที่ใช้การันต์'],
    ['/exam/chinese', 'ข้อสอบจำลอง ภาษาจีน'],
    ['/review/health', 'ทบทวนข้อผิด สุขศึกษา'],
    ['/subjects/math', 'คณิตศาสตร์'],
    ['/progress', 'ความก้าวหน้าของฉัน'],
    ['/settings', 'ตั้งค่า'],
  ])('renders %s', async (path, heading) => {
    renderAt(path);
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  it.each([
    '/subjects/art',
    '/practice/science/nope',
    '/learn/thai/x',
    '/worksheet/thai/thai.ws99',
    '/worksheet/art/x',
    '/no-such-page',
  ])('shows not found for %s', async (path) => {
    renderAt(path);
    expect(await screen.findByText('ไม่พบหน้าที่ต้องการ')).toBeInTheDocument();
  });
});
