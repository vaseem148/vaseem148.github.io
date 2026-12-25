import { describe, expect, it } from 'vitest';
import { corner, rows, unroll, windowAt } from './front';
import { FLOOR, SLUGS, TOWERS, room } from './towers';

describe('the unrolled front', () => {
  it.each(SLUGS)('of %s finds every window where it is drawn', (slug) => {
    const { blocks } = TOWERS[slug];
    const { walls } = unroll(blocks);
    for (let n = 0; n < room(blocks); n++) {
      const [x, y] = corner(walls, n);
      expect(windowAt(walls, x + 0.5, y + FLOOR / 2)).toBe(n);
    }
  });

  it('has nothing beside the house and between two houses', () => {
    const { walls, box } = unroll(TOWERS.daftar.blocks);
    expect(windowAt(walls, box[0] + 0.1, 3)).toBe(-1);
    expect(windowAt(walls, 0, 3)).toBe(-1);
  });

  it('draws one line for each floor, and the last one only as far as there are tests', () => {
    const { walls } = unroll([{ x: 0, z: 0, w: 3, d: 2, from: 0, floors: 4 }]);
    const lines = rows(walls, 12).split('M').slice(1);
    expect(lines).toHaveLength(3);
    expect(lines.map((line) => Number(line.split('h')[1]))).toEqual([4.72, 4.72, 1.72]);
  });
});
