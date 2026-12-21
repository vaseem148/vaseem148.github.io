import { describe, expect, it } from 'vitest';
import tests from '@/content/tests.json';
import { SLUGS, TOWERS, between, overview, place, room, stop, type Frame } from './towers';

const frame: Frame = { width: 1440, height: 900, column: 0.46, rtl: false };

describe('the towers', () => {
  it.each(SLUGS)('%s has a window for every test and at most one floor to spare', (slug) => {
    const count = tests[slug].api.length + tests[slug].web.length;
    const spare = room(TOWERS[slug].blocks) - count;
    const top = TOWERS[slug].blocks.at(-1)!;
    expect(spare).toBeGreaterThanOrEqual(0);
    expect(spare).toBeLessThanOrEqual(top.w + top.d);
  });

  it('numbers the windows of a tower without gaps', () => {
    for (const slug of SLUGS) {
      let next = 0;
      for (const block of place(TOWERS[slug].blocks)) {
        expect(block.first).toBe(next);
        next += block.stride * block.floors;
      }
    }
  });

  it('stands them apart, from left to right in the order they were built', () => {
    const xs = SLUGS.map((slug) => TOWERS[slug].x);
    for (let i = 1; i < xs.length; i++) expect(xs[i] - xs[i - 1]).toBeGreaterThan(6);
  });
});

describe('the camera', () => {
  it('shows a higher tower from further away', () => {
    expect(stop('nisba', frame).distance).toBeGreaterThan(stop('sakan', frame).distance * 1.5);
  });

  it('looks at the mirrored city in Arabic, with the tower on the other side of the text', () => {
    const arabic = stop('nisba', { ...frame, rtl: true });
    expect(arabic.x).toBe(-TOWERS.nisba.x);
    expect(arabic.shiftX).toBe(-stop('nisba', frame).shiftX);
  });

  it('starts and ends a walk exactly at the stops', () => {
    const [a, b] = [overview(frame), stop('sakan', frame)];
    expect(between(a, b, 0)).toEqual(a);
    for (const key of Object.keys(b) as (keyof typeof b)[]) {
      expect(between(a, b, 1)[key]).toBeCloseTo(b[key], 9);
    }
  });
});
