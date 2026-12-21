import { afterEach, expect, it, vi } from 'vitest';
import { FIRST_SKY } from './first-sky';
import { DARK_BELOW, sunPosition } from './sun';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('chooses the same colours before the first paint as the page does later', () => {
  vi.useFakeTimers();
  const dataset: Record<string, string> = {};
  vi.stubGlobal('document', { documentElement: { dataset } });
  const run = new Function(FIRST_SKY);
  let compared = 0;
  for (let hour = 0; hour < 366 * 24; hour += 5) {
    const date = new Date(Date.UTC(2027, 0, 1, hour, 17));
    const { altitude } = sunPosition(date);
    // Within a tenth of a degree both answers are right.
    if (Math.abs(altitude - DARK_BELOW) < 0.1) continue;
    vi.setSystemTime(date);
    run();
    expect(dataset.sky, date.toISOString()).toBe(altitude < DARK_BELOW ? 'night' : 'day');
    compared++;
  }
  expect(compared).toBeGreaterThan(1700);
});
