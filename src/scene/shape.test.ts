import { describe, expect, it } from 'vitest';
import { along, soften, type Vec } from './shape';

const corner: Vec[] = [
  [0, 0, 0],
  [10, 0, 0],
  [10, 30, 0],
];

describe('the way of a spark along a tube', () => {
  it('starts at the beginning and stops at the end', () => {
    expect(along(corner, 0)).toEqual([0, 0, 0]);
    expect(along(corner, 1)).toEqual([10, 30, 0]);
  });

  it('is as fast on a short piece as on a long one', () => {
    expect(along(corner, 0.125)).toEqual([5, 0, 0]);
    expect(along(corner, 0.25)).toEqual([10, 0, 0]);
    expect(along(corner, 0.5)).toEqual([10, 10, 0]);
  });

  it('goes around a soft corner without leaving it', () => {
    const soft = soften(corner, 2);
    expect(soft[0]).toEqual(corner[0]);
    expect(soft.at(-1)).toEqual(corner.at(-1));
    expect(soft.length).toBeGreaterThan(corner.length);
    for (const [x, y, z] of soft) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(10);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(z).toBe(0);
    }
    expect(soft.some(([x, y]) => x === 10 && y === 0)).toBe(false);
  });
});
