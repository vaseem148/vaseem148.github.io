import { describe, expect, it } from 'vitest';
import tests from '@/content/tests.json';
import { buildCity, toGrid } from '@/scene/model';
import { SLUGS, TOWERS, between, overview, place, room, stop } from './towers';
import type { Frame, Slug } from './towers';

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

/** What stands in the city, once as the English pages show it and once mirrored. */
const solidsFor = (side: 1 | -1) =>
  buildCity(
    side,
    SLUGS.map(() => 3),
  ).solids;
const CITY = { english: solidsFor(1), arabic: solidsFor(-1) };

/** The share of a tower's front that others hide from somebody who stands at its stop. */
function hidden(slug: Slug, frame: Frame) {
  const solids = frame.rtl ? CITY.arabic : CITY.english;
  const view = stop(slug, frame);
  const yaw = (view.yaw * Math.PI) / 180;
  const [ex, ez] = toGrid(
    view.x + Math.sin(yaw) * view.distance,
    view.z + Math.cos(yaw) * view.distance,
  );
  const eye = [ex, view.height, ez];
  const me = SLUGS.indexOf(slug);
  const others = solids.filter((s) => s.tower >= 0 && s.tower !== me);
  let [all, covered] = [0, 0];
  for (const s of solids.filter((solid) => solid.tower === me))
    for (let i = 0.5; i < 8; i++)
      for (let k = 0.5; k < 8; k++) {
        const x = s.x + (i / 4 - 1) * s.halfX;
        const y = s.bottom + (k / 8) * (s.top - s.bottom);
        const way = [x - ex, y - eye[1], s.z + s.halfZ - ez];
        all++;
        const inTheWay = others.some((o) => {
          const box = [
            [o.x - o.halfX, o.x + o.halfX],
            [o.bottom, o.top],
            [o.z - o.halfZ, o.z + o.halfZ],
          ];
          const spans = box.map((side, n) =>
            side.map((at) => (at - eye[n]) / way[n]).sort((a, b) => a - b),
          );
          const enter = Math.max(...spans.map((span) => span[0]));
          return enter > 0 && enter < 1 && enter < Math.min(...spans.map((span) => span[1]));
        });
        if (inTheWay) covered++;
      }
  return covered / all;
}

describe('the camera', () => {
  it.each([
    ['in English', frame],
    ['in Arabic', { ...frame, rtl: true }],
    ['on a phone', { width: 390, height: 844, column: 0, rtl: false }],
    ['on a phone in Arabic', { width: 390, height: 844, column: 0, rtl: true }],
  ])('stands where no neighbour hides the tower, %s', (_, at) => {
    expect(SLUGS.filter((slug) => hidden(slug, at) > 0)).toEqual([]);
  });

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
