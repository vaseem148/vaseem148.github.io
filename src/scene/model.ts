import { BufferAttribute, BufferGeometry } from 'three';
import { linear } from '@/lib/sky';
import {
  FLOOR,
  LOBBY,
  PLOT,
  QUAY,
  SLUGS,
  TOWERS,
  TURN,
  place,
  roof,
  type Slug,
} from '@/lib/towers';
import { crown } from './crowns';
import { dice, Shape, type Vec } from './shape';
import { farAway, quay, site } from './shore';
import { signs } from './signs';

/** One box of the city on the common grid, for shadows and for finding what somebody points at. */
export interface Solid {
  x: number;
  z: number;
  halfX: number;
  halfZ: number;
  bottom: number;
  top: number;
  /** Which tower, the first window and the windows per floor of this block; -1 for anything else. */
  tower: number;
  first: number;
  columns: number;
  depth: number;
  /** A room below a block: it stops the pointer, but the shadow of the block is enough for both. */
  inside?: boolean;
}

export interface Lamp {
  at: Vec;
  colour: string;
  size: number;
  /** 1 shines all night; below zero it blinks, each at its own moment. */
  beat: number;
}

/** Points on roofs where something moves: the dish, the searchlight, the bridges, and ways with corners. */
export interface Anchors {
  dish: Vec;
  light: Vec;
  bridges: { from: Vec; to: Vec; colour: string }[];
  /** Here the sparks follow each other in one direction. */
  ways: { points: Vec[]; colour: string; sparks: number; seconds: number }[];
  signs: Record<Slug, Vec>;
}

export interface City {
  facades: BufferGeometry;
  matte: BufferGeometry;
  signs: BufferGeometry;
  lamps: BufferGeometry;
  solids: Solid[];
  /** The boxes that throw a shadow. Every one of them is tested for every point, so there are as few as possible. */
  shades: { x: number; z: number; halfX: number; halfZ: number; bottom: number; top: number }[];
  anchors: Anchors;
}

const cos = Math.cos(TURN);
const sin = Math.sin(TURN);

/** From the world to the grid that all buildings stand on. */
export const toGrid = (x: number, z: number): [number, number] => [
  x * cos - z * sin,
  x * sin + z * cos,
];

/** `side` is -1 for readers of Arabic: the first tower then stands on the right. `widths` belong to the signs. */
export function buildCity(side: 1 | -1, widths: number[]): City {
  const matte = new Shape();
  const solids: Solid[] = [];
  const lamps: Lamp[] = [];
  const random = dice(148);
  const anchors: Anchors = {
    dish: [0, 0, 0],
    light: [0, 0, 0],
    bridges: [],
    ways: [],
    signs: {} as Record<Slug, Vec>,
  };

  const walls = {
    position: [] as number[],
    normal: [] as number[],
    tangent3: [] as number[],
    cell: [] as number[],
    face: [] as number[],
    tower: [] as number[],
  };
  const turn = (v: Vec): Vec => [v[0] * cos + v[2] * sin, v[1], -v[0] * sin + v[2] * cos];
  const wall = (
    corner: Vec,
    along: Vec,
    out: Vec,
    size: [columns: number, floors: number],
    windows: [first: number, stride: number],
    tower: number,
  ) => {
    const [columns, floors] = size;
    for (const [u, v] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 0],
      [1, 1],
      [0, 1],
    ]) {
      const point: Vec = [
        corner[0] + along[0] * columns * u,
        corner[1] + floors * FLOOR * v,
        corner[2] + along[2] * columns * u,
      ];
      walls.position.push(...matte.point(point));
      walls.normal.push(...turn(out));
      walls.tangent3.push(...turn(along));
      walls.cell.push(columns * u, floors * v);
      walls.face.push(columns, floors, ...windows);
      walls.tower.push(tower);
    }
  };

  SLUGS.forEach((slug, index) => {
    const spec = TOWERS[slug];
    const x = spec.x * side;
    const { frame } = spec.facade;
    matte.at(x, spec.z, TURN);
    const [gx, gz] = toGrid(x, spec.z);
    const blocks = place(spec.blocks);

    for (const b of blocks) {
      const { w, d, floors, first, stride } = b;
      const bottom = QUAY + LOBBY + b.from * FLOOR;
      const top = bottom + floors * FLOOR;
      const [left, front] = [b.x - w / 2, b.z + d / 2];
      solids.push({
        x: gx + b.x,
        z: gz + b.z,
        halfX: w / 2,
        halfZ: d / 2,
        bottom,
        top,
        tower: index,
        first,
        columns: w,
        depth: d,
      });
      // The front and the left side carry the windows; nobody ever sees the other two.
      wall([left, bottom, front], [1, 0, 0], [0, 0, 1], [w, floors], [first, stride], index);
      wall(
        [left, bottom, front - d],
        [0, 0, 1],
        [-1, 0, 0],
        [d, floors],
        [first + w, stride],
        index,
      );
      wall([left + w, bottom, front], [0, 0, -1], [1, 0, 0], [d, floors], [-1, 0], index);
      wall([left + w, bottom, front - d], [-1, 0, 0], [0, 0, -1], [w, floors], [-1, 0], index);

      // A roof with a parapet.
      matte.box(b.x, top, b.z, w + 0.16, 0.12, d + 0.16, frame);
      matte.box(b.x, top + 0.12, front - 0.03, w + 0.16, 0.32, 0.1, frame);
      matte.box(left + 0.03, top + 0.12, b.z, 0.1, 0.32, d + 0.16, frame);
      matte.box(left + w - 0.03, top + 0.12, b.z, 0.1, 0.32, d + 0.16, frame);
      if (b.from > 0) matte.box(b.x, bottom - 0.08, b.z, w + 0.1, 0.08, d + 0.1, frame);
      if (b.from === 0) lobby(matte, b, frame, solids, [gx, gz]);
    }

    const last = blocks[blocks.length - 1];
    const top = roof(spec.blocks) + 0.12;
    const { x: middle, up, back } = spec.sign.on ?? { x: last.x, up: 0, back: 0 };
    const edge = last.z + last.d / 2 - back;
    anchors.signs[slug] = [middle, top + up + 0.36, edge - 0.05];
    for (const s of [-0.36, 0, 0.36])
      matte.box(middle + spec.sign.width * s, top, edge - 0.2, 0.05, up + 1.25, 0.05, '#5d6468');
    crown(slug, matte, last, top, anchors, lamps);
    if (top > 22)
      for (const s of [-1, 1])
        lamps.push({
          at: matte.point([last.x + (last.w / 2 - 0.1) * s, top + 0.5, last.z - last.d / 2]),
          colour: '#ff3b2e',
          size: 1.3,
          beat: -1 - index * 0.13,
        });
  });

  quay(matte, lamps, side, random);
  site(matte, solids, lamps, side);
  farAway(matte, side, random);

  return {
    facades: geometry({
      position: [walls.position, 3],
      normal: [walls.normal, 3],
      tangent3: [walls.tangent3, 3],
      cell: [walls.cell, 2],
      face: [walls.face, 4],
      tower: [walls.tower, 1],
    }),
    matte: matte.build(),
    signs: signs(anchors.signs, side, widths),
    lamps: geometry({
      position: [lamps.flatMap((l) => l.at), 3],
      tone: [lamps.flatMap((l) => [...linear(l.colour), l.beat]), 4],
      size: [lamps.map((l) => l.size), 1],
    }),
    solids,
    shades: solids
      .filter((solid) => !solid.inside)
      .map(({ x, z, halfX, halfZ, bottom, top }) => ({
        x,
        z,
        halfX,
        halfZ,
        bottom: bottom === QUAY + LOBBY ? QUAY : bottom,
        top,
      })),
    anchors,
  };
}

/** Glass behind thin columns under a canopy. It is one room and not a window, so it counts for nothing. */
function lobby(
  m: Shape,
  b: { x: number; z: number; w: number; d: number },
  frame: string,
  solids: Solid[],
  [gx, gz]: [number, number],
) {
  const [left, front] = [b.x - b.w / 2, b.z + b.d / 2];
  m.box(b.x, QUAY, b.z, b.w - 0.5, LOBBY, b.d - 0.5, '#ffc98a', 0.5);
  for (let i = 0; i <= b.w; i++) m.box(left + i, QUAY, front - 0.1, 0.14, LOBBY, 0.14, frame);
  for (let i = 0; i < b.d; i++) m.box(left + 0.1, QUAY, front - b.d + i, 0.14, LOBBY, 0.14, frame);
  m.box(b.x, QUAY + LOBBY - 0.16, b.z, b.w + 0.9, 0.16, b.d + 0.9, frame);
  m.box(b.x, QUAY, b.z, b.w + 1.6, 0.1, b.d + 1.6, '#cfc8bb');
  solids.push({
    x: gx + b.x,
    z: gz + b.z,
    halfX: b.w / 2 + 0.2,
    halfZ: b.d / 2 + 0.2,
    bottom: QUAY,
    top: QUAY + LOBBY,
    tower: -1,
    first: -1,
    columns: 0,
    depth: 0,
    inside: true,
  });
}

export function geometry(attributes: Record<string, [values: number[], size: number]>) {
  const result = new BufferGeometry();
  for (const [name, [values, size]] of Object.entries(attributes))
    result.setAttribute(name, new BufferAttribute(new Float32Array(values), size));
  return result;
}

export { PLOT };
