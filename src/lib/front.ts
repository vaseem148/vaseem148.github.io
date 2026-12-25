import { FLOOR, place, type Block, type PlacedBlock } from './towers';

/** The front of a tower, unrolled: the two visible faces of every block lie flat, next to each other. */
export interface Wall extends PlacedBlock {
  left: number;
  top: number;
}

/** Between two houses that stand side by side. */
const GAP = 1.1;
/** A window in its place, which is one wide and one floor high. */
export const PANE = { left: 0.14, top: 0.14, width: 0.72, height: 0.8 };

export function unroll(blocks: Block[]): { walls: Wall[]; box: number[] } {
  const highest = Math.max(...blocks.map((b) => b.from + b.floors));
  const placed = place(blocks);
  const walls = placed.map((b) => {
    const beside = placed.filter((p) => p.from === b.from);
    const whole = beside.reduce((sum, p) => sum + p.stride, 0) + GAP * (beside.length - 1);
    const before = beside.slice(0, beside.indexOf(b)).reduce((sum, p) => sum + p.stride + GAP, 0);
    return {
      ...b,
      left: before - whole / 2 + (beside.length > 1 ? 0 : b.x),
      top: (highest - b.from - b.floors) * FLOOR,
    };
  });
  const from = Math.min(...walls.map((wall) => wall.left));
  const to = Math.max(...walls.map((wall) => wall.left + wall.stride));
  return { walls, box: [from - 0.3, -0.3, to - from + 0.6, highest * FLOOR + 1.2] };
}

/** The left upper corner of the place of a window. */
export function corner(walls: Wall[], n: number): [number, number] {
  const wall = walls.findLast((w) => w.first <= n)!;
  const at = n - wall.first;
  const below = wall.floors - 1 - Math.floor(at / wall.stride);
  return [wall.left + (at % wall.stride), wall.top + below * FLOOR];
}

/** The number of the window at a point, or -1. */
export function windowAt(walls: Wall[], x: number, y: number): number {
  for (const wall of walls) {
    const column = Math.floor(x - wall.left);
    const below = Math.floor((y - wall.top) / FLOOR);
    if (column >= 0 && column < wall.stride && below >= 0 && below < wall.floors)
      return wall.first + (wall.floors - 1 - below) * wall.stride + column;
  }
  return -1;
}

/** One line for each floor. Drawn in dashes it is a row of windows. */
export function rows(walls: Wall[], windows: number): string {
  let path = '';
  for (const wall of walls)
    for (let n = wall.first; n < Math.min(windows, wall.first + wall.stride * wall.floors);) {
      const [x, y] = corner(walls, n);
      const many = Math.min(wall.stride, windows - n);
      const middle = y + PANE.top + PANE.height / 2;
      path += `M${+(x + PANE.left).toFixed(2)} ${+middle.toFixed(2)}h${many - 1 + PANE.width}`;
      n += wall.stride;
    }
  return path;
}
