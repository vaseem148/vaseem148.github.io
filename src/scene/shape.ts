import { BufferAttribute, BufferGeometry } from 'three';
import { linear } from '@/lib/sky';

export type Vec = [number, number, number];

const minus = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

/** Collects triangles of plain colour into one mesh, so that a whole city costs one draw call. */
export class Shape {
  private position: number[] = [];
  private normal: number[] = [];
  private tone: number[] = [];
  private turn = { x: 0, z: 0, cos: 1, sin: 0 };

  /** From here on, points are given on the grid of a tower. */
  at(x: number, z: number, angle = 0) {
    this.turn = { x, z, cos: Math.cos(angle), sin: Math.sin(angle) };
    return this;
  }

  point([x, y, z]: Vec): Vec {
    const t = this.turn;
    return [t.x + x * t.cos + z * t.sin, y, t.z - x * t.sin + z * t.cos];
  }

  quad(a: Vec, b: Vec, c: Vec, d: Vec, colour: string, shine = 0) {
    this.triangle(a, b, c, colour, shine);
    this.triangle(a, c, d, colour, shine);
  }

  triangle(a: Vec, b: Vec, c: Vec, colour: string, shine = 0) {
    const [p, q, r] = [this.point(a), this.point(b), this.point(c)];
    const n = cross(minus(q, p), minus(r, p));
    const length = Math.hypot(...n) || 1;
    const rgb = linear(colour);
    for (const v of [p, q, r]) {
      this.position.push(...v);
      this.normal.push(n[0] / length, n[1] / length, n[2] / length);
      this.tone.push(...rgb, shine);
    }
  }

  /** A box by its centre on the ground plane, its bottom and its size. */
  box(
    x: number,
    bottom: number,
    z: number,
    w: number,
    h: number,
    d: number,
    colour: string,
    shine = 0,
  ) {
    const [x0, x1] = [x - w / 2, x + w / 2];
    const [y0, y1] = [bottom, bottom + h];
    const [z0, z1] = [z - d / 2, z + d / 2];
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], colour, shine);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], colour, shine);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], colour, shine);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], colour, shine);
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], colour, shine);
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], colour, shine);
    return this;
  }

  /** A round bar or cone between two points. */
  bar(from: Vec, to: Vec, r0: number, r1: number, colour: string, sides = 6, shine = 0) {
    const axis = minus(to, from);
    const length = Math.hypot(...axis) || 1;
    const u: Vec = [axis[0] / length, axis[1] / length, axis[2] / length];
    const side = cross(u, Math.abs(u[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]);
    const s = Math.hypot(...side);
    const a: Vec = [side[0] / s, side[1] / s, side[2] / s];
    const b = cross(u, a);
    const ring = (centre: Vec, r: number, i: number): Vec => {
      const angle = (i / sides) * Math.PI * 2;
      const [c, d] = [Math.cos(angle) * r, Math.sin(angle) * r];
      return [
        centre[0] + a[0] * c + b[0] * d,
        centre[1] + a[1] * c + b[1] * d,
        centre[2] + a[2] * c + b[2] * d,
      ];
    };
    for (let i = 0; i < sides; i++) {
      this.quad(
        ring(from, r0, i),
        ring(from, r0, i + 1),
        ring(to, r1, i + 1),
        ring(to, r1, i),
        colour,
        shine,
      );
      if (r1 > 0.02) this.triangle(to, ring(to, r1, i), ring(to, r1, i + 1), colour, shine);
    }
    return this;
  }

  build(): BufferGeometry {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(this.position), 3));
    geometry.setAttribute('normal', new BufferAttribute(new Float32Array(this.normal), 3));
    geometry.setAttribute('tone', new BufferAttribute(new Float32Array(this.tone), 4));
    return geometry;
  }
}

/** A point on a way with corners: 0 is its beginning, 1 its end. */
export function along(way: Vec[], share: number): Vec {
  const legs = way.slice(1).map((p, i) => Math.hypot(...minus(p, way[i])));
  let rest = share * legs.reduce((sum, leg) => sum + leg, 0);
  let i = 0;
  while (i < legs.length - 1 && rest > legs[i]) rest -= legs[i++];
  const k = legs[i] ? rest / legs[i] : 0;
  const [a, b] = [way[i], way[i + 1]];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

/** The same way with round corners. */
export function soften(way: Vec[], radius: number): Vec[] {
  return way.flatMap((corner, i): Vec[] => {
    if (i === 0 || i === way.length - 1) return [corner];
    const toward = (to: Vec): Vec => {
      const leg = Math.hypot(...minus(to, corner));
      return along([corner, to], Math.min(0.5, radius / leg));
    };
    const [a, b] = [toward(way[i - 1]), toward(way[i + 1])];
    return [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) =>
      along([along([a, corner], t), along([corner, b], t)], t),
    );
  });
}

/** Random numbers that are the same on every visit. */
export function dice(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
