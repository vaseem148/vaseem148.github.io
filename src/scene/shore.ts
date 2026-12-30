import { PLOT, QUAY, TURN } from '@/lib/towers';
import { toGrid, type Lamp, type Solid } from './model';
import { Shape, type Vec } from './shape';

export const LAMP_SPACING = 5.2;
export const LAMP_Z = 5.6;
/** Where the quay ends and the water begins. */
export const EDGE = 7.4;
/** The first and the last lamp; railing, palms and gardens reach as far. The city grows to one side only. */
const LAMPS = { from: -23, to: 55 };
/** The middle of all that is built, for the plain and the town behind it. */
export const MIDDLE = 79;
/** How far the boat goes before it begins again on the other side. */
export const LANE = 360;

const STREET = '#ffb56a';
const DANGER = '#ff3b2e';

/** The promenade: paving, sea wall, railing, lamps, palms, benches and a jetty for the abra. */
export function quay(m: Shape, lamps: Lamp[], side: 1 | -1, random: () => number) {
  m.at(0, 0);
  const far = 480;
  m.quad([-far, QUAY, EDGE], [far, QUAY, EDGE], [far, QUAY, -260], [-far, QUAY, -260], '#b9b0a2');
  m.quad([-far, 0, EDGE], [far, 0, EDGE], [far, QUAY, EDGE], [-far, QUAY, EDGE], '#a59a8a');
  m.box(0, QUAY, EDGE - 0.1, far * 2, 0.09, 0.34, '#d5cdbf');
  const [first, last] = [LAMPS.from * LAMP_SPACING, LAMPS.to * LAMP_SPACING];
  for (let x = first; x <= last; x += 1.3)
    m.box(x * side, QUAY, EDGE - 0.1, 0.045, 0.62, 0.045, '#4a5154');
  const rail = (side * (first + last)) / 2;
  m.box(rail, QUAY + 0.6, EDGE - 0.1, last - first, 0.05, 0.06, '#4a5154');
  m.box(rail, QUAY + 0.34, EDGE - 0.1, last - first, 0.03, 0.03, '#4a5154');

  for (let i = LAMPS.from; i <= LAMPS.to; i++) {
    const x = i * LAMP_SPACING * side;
    m.bar([x, QUAY, LAMP_Z], [x, QUAY + 1.9, LAMP_Z], 0.05, 0.035, '#3f4649', 5);
    m.box(x, QUAY + 1.88, LAMP_Z, 0.26, 0.07, 0.26, '#3f4649');
    m.box(x, QUAY + 1.72, LAMP_Z, 0.16, 0.16, 0.16, '#ffe0b0', 2.6);
    lamps.push({ at: [x, QUAY + 1.8, LAMP_Z], colour: STREET, size: 2.2, beat: 1 });
  }
  for (let i = LAMPS.from; i < LAMPS.to; i++) {
    const x = ((i + 0.5) * LAMP_SPACING + (random() - 0.5) * 0.8) * side;
    // Nothing grows in front of the board of the empty plot.
    if (Math.abs(x * side - PLOT.x) > 7.4)
      palm(m, [x, LAMP_Z - 1.1 - random() * 0.8], 2.6 + random() * 0.9, random);
    if (i % 2 === 0) m.box(x + 1.3, QUAY, LAMP_Z + 0.3, 1, 0.24, 0.3, '#8d6f52');
  }
  // Low gardens between the towers.
  for (let i = 0; i < 113; i++) {
    const x = (first + 4 + i * 3.5 + random()) * side;
    const z = 2.4 - random() * 1.5;
    const colour = i % 3 ? '#5c7448' : '#738a55';
    m.box(x, QUAY, z, 1 + random() * 1.6, 0.25 + random() * 0.25, 0.7, colour);
  }
  // A wooden jetty.
  m.box(-21, 0.35, EDGE + 2, 2.2, 0.14, 4.2, '#8a6b4d');
  for (const [x, z] of [
    [-22, 1],
    [-20, 1],
    [-22, 3.8],
    [-20, 3.8],
  ])
    m.bar([x, 0, EDGE + z], [x, 0.95, EDGE + z], 0.09, 0.09, '#6b5038', 6);
  lamps.push({ at: [-20, 1.2, EDGE + 3.8], colour: STREET, size: 1.5, beat: 1 });
}

function palm(m: Shape, [x, z]: [number, number], height: number, random: () => number) {
  const top: Vec = [x + (random() - 0.5) * 0.5, QUAY + height, z];
  m.bar([x, QUAY, z], top, 0.11, 0.075, '#7d6247', 5);
  const fronds = 11;
  const start = random() * 6;
  for (let i = 0; i < fronds; i++) {
    const angle = start + (i / fronds) * Math.PI * 2;
    const [dx, dz] = [Math.cos(angle), Math.sin(angle)];
    const rise = 0.25 + 0.4 * random();
    const reach = 1.05 + random() * 0.35;
    const colour = i % 2 ? '#51693f' : '#607a49';
    // A leaf is a strip that rises, bends and hangs down.
    const spine = [0, 0.4, 0.75, 1].map((t): Vec => [
      top[0] + dx * reach * t,
      top[1] + rise * Math.sin(t * 2.4) - 0.55 * t * t * t,
      top[2] + dz * reach * t,
    ]);
    const widths = [0.04, 0.17, 0.13, 0.01];
    const edge = (k: number, sign: number): Vec => [
      spine[k][0] - dz * widths[k] * sign,
      spine[k][1] - 0.05,
      spine[k][2] + dx * widths[k] * sign,
    ];
    for (let s = 0; s < 3; s++)
      m.quad(edge(s, 1), edge(s, -1), edge(s + 1, -1), edge(s + 1, 1), colour);
  }
}

/** The empty plot: a frame of three floors, a board and a crane. */
export function site(m: Shape, solids: Solid[], lamps: Lamp[], side: 1 | -1) {
  const x = PLOT.x * side;
  m.at(x, PLOT.z, TURN);
  const [w, d] = [PLOT.w, PLOT.d];
  const concrete = '#a8a49b';
  m.box(0, QUAY, 0, w + 1, 0.06, d + 1, '#b59a76');
  for (let floor = 0; floor < 3; floor++) {
    const y = QUAY + floor * 1.5;
    for (const cx of [-2, 0, 2])
      for (const cz of [-1.6, 1]) m.box(cx, y, cz, 0.26, 1.5, 0.26, concrete);
    const less = floor === 2 ? 1.6 : 0;
    m.box(-less / 2, y + 1.38, -0.3, 4.9 - less, 0.14, 3.4, concrete);
  }
  // Steel that waits for the next floor.
  for (const cx of [-2, 0, 2])
    for (const [a, b] of [
      [-0.08, 0],
      [0.08, 0],
      [-0.08, 0.16],
      [0.08, 0.16],
    ])
      m.box(cx + a, QUAY + 4.5, 0.92 + b, 0.025, 0.8, 0.025, '#8a5a40');
  const [gx, gz] = toGrid(x, PLOT.z);
  solids.push({
    x: gx,
    z: gz - 0.3,
    halfX: 2.45,
    halfZ: 1.7,
    bottom: QUAY + 1.38,
    top: QUAY + 4.5,
    tower: -1,
    first: -1,
    columns: 0,
    depth: 0,
  });

  // The hoarding, with the board in the middle of the front.
  const board = (i: number) => (i % 2 ? '#dfe3e1' : '#eceeea');
  for (let i = 0; i < 8; i++)
    m.box(-w / 2 + 0.45 + i * 0.89, QUAY, d / 2, 0.86, 1.15, 0.06, board(i));
  for (let i = 0; i < 7; i++)
    m.box(-w / 2, QUAY, -d / 2 + 0.45 + i * 0.89, 0.06, 1.15, 0.86, board(i));
  for (const s of [-2.6, 2.6]) m.box(s, QUAY, d / 2 + 0.02, 0.12, 4.3, 0.12, '#4a5154');
  m.box(0, QUAY + 1.35, d / 2 + 0.02, 6.2, 2.9, 0.1, '#3c4447');
  for (const s of [-1.6, 1.6]) {
    m.bar([s, QUAY + 4.25, d / 2 + 0.05], [s, QUAY + 4.6, d / 2 + 0.7], 0.03, 0.03, '#3c4447', 4);
    const at = m.point([s, QUAY + 4.55, d / 2 + 0.72]);
    lamps.push({ at, colour: '#ffd9a8', size: 1.5, beat: 1 });
  }
  crane(m, lamps, side);
}

function crane(m: Shape, lamps: Lamp[], side: 1 | -1) {
  const yellow = '#e0a526';
  const steel = '#4a5154';
  const [cx, cz, high] = [2.4, -2.3, 25];
  const half = 0.42;
  for (const a of [-half, half])
    for (const b of [-half, half]) m.box(cx + a, QUAY, cz + b, 0.09, high, 0.09, yellow);
  for (let k = 0; k < 26; k++) {
    const y = QUAY + (k / 26) * high;
    const next = QUAY + ((k + 1) / 26) * high;
    const flip = k % 2 ? half : -half;
    for (const s of [-half, half]) {
      m.bar([cx - flip, y, cz + s], [cx + flip, next, cz + s], 0.026, 0.026, yellow, 3);
      m.bar([cx + s, y, cz - flip], [cx + s, next, cz + flip], 0.026, 0.026, yellow, 3);
    }
  }
  const top = QUAY + high;
  // The arm points back over the city.
  const arm = side === 1 ? Math.PI * 0.93 : Math.PI * 0.12;
  const out = (r: number, h: number, s = 0): Vec => [
    cx + Math.cos(arm) * r - Math.sin(arm) * s,
    top + h,
    cz + Math.sin(arm) * r + Math.cos(arm) * s,
  ];
  m.box(cx, top, cz, 1.2, 1.1, 1.2, '#f0efe9');
  for (const s of [-0.3, 0.3]) m.bar(out(-4.6, 1.2, s), out(13.5, 1.2, s), 0.055, 0.045, yellow, 4);
  m.bar(out(0, 2.1), out(13, 1.9), 0.05, 0.035, yellow, 4);
  for (let k = 0; k < 16; k++) {
    const s = k % 2 ? 0.3 : -0.3;
    m.bar(out(k * 0.82, 1.2, s), out(k * 0.82 + 0.41, 2.08), 0.022, 0.022, yellow, 3);
    m.bar(out(k * 0.82 + 0.41, 2.08), out(k * 0.82 + 0.82, 1.2, s), 0.022, 0.022, yellow, 3);
  }
  m.bar(out(0, 1.1), out(0, 4.4), 0.1, 0.05, yellow, 4);
  m.bar(out(0, 4.3), out(9.5, 2), 0.022, 0.022, steel, 3);
  m.bar(out(0, 4.3), out(-4.2, 1.3), 0.022, 0.022, steel, 3);
  const weight = out(-3.9, 0);
  m.box(weight[0], top - 0.2, weight[2], 1, 1.5, 0.9, '#8d8a83');

  const [hx, , hz] = out(8.6, 0);
  m.bar([hx, top + 1.2, hz], [hx, top - 8.4, hz], 0.02, 0.02, steel, 3);
  for (const s of [-1.1, 1.1])
    m.bar([hx, top - 8.4, hz], [hx + s, top - 9.5, hz], 0.016, 0.016, steel, 3);
  m.box(hx, top - 9.75, hz, 3, 0.26, 0.3, '#b0492f');
  lamps.push({ at: m.point(out(13.4, 1.5)), colour: DANGER, size: 1.7, beat: -1.2 });
  lamps.push({ at: m.point(out(0, 4.6)), colour: DANGER, size: 1.9, beat: -1.7 });
}

/** The rest of the town, pale in the haze and without lights: every lit window belongs to a project. */
export function farAway(m: Shape, side: 1 | -1, random: () => number) {
  const row = (count: number, z: number, spread: number, low: number, high: number) => {
    for (let i = 0; i < count; i++) {
      const x = (((i + random() * 0.8) / count - 0.5) * spread + MIDDLE) * side;
      const height = low + (high - low) * random() ** 2.2;
      const w = 3 + random() * 5;
      m.at(x, z - random() * 26, TURN * (random() > 0.5 ? 1 : -0.4));
      m.box(0, QUAY, 0, w, height, 3 + random() * 4, '#8f949a');
      if (random() > 0.6) m.box(0.4, QUAY + height, 0, w * 0.5, height * 0.18, 2, '#8f949a');
    }
  };
  row(86, -48, 510, 4, 15);
  row(98, -92, 630, 6, 27);
  row(102, -150, 780, 10, 46);
}

/** An abra: the wooden boat that crosses the creek for one dirham. */
export function boat() {
  const m = new Shape();
  const wood = '#7c5738';
  const stations = [-3.1, -2.4, -1.2, 0, 1.2, 2.4, 3.2];
  const half = [0.12, 0.6, 0.86, 0.92, 0.86, 0.56, 0.06];
  const deck = [0.98, 0.74, 0.62, 0.58, 0.62, 0.78, 1.12];
  for (let i = 0; i < stations.length - 1; i++) {
    const rim = (k: number, s: number): Vec => [stations[k], deck[k], half[k] * s];
    const keel = (k: number, s: number): Vec => [stations[k], 0, half[k] * 0.55 * s];
    m.quad(keel(i, 1), keel(i + 1, 1), rim(i + 1, 1), rim(i, 1), wood);
    m.quad(keel(i + 1, -1), keel(i, -1), rim(i, -1), rim(i + 1, -1), wood);
    m.quad(rim(i, 1), rim(i + 1, 1), rim(i + 1, -1), rim(i, -1), '#a27a52');
  }
  for (const x of [-1.5, 0, 1.5])
    for (const z of [-0.7, 0.7]) m.bar([x, 0.6, z], [x, 2, z], 0.035, 0.035, '#5b4028', 4);
  m.box(0, 1.98, 0, 3.9, 0.09, 1.8, '#e6dcc8', 0.1);
  m.box(0, 0.62, 0, 3, 0.3, 0.36, '#8d6a48');
  m.box(0, 1.86, 0, 0.16, 0.1, 0.16, '#ffdca0', 3);
  // Passengers.
  const passengers: [number, number, string][] = [
    [-1, 0.4, '#e9e6df'],
    [-0.3, -0.4, '#3a5566'],
    [0.6, 0.42, '#8a4a3a'],
    [1.2, -0.38, '#e9e6df'],
  ];
  for (const [x, z, colour] of passengers) {
    m.box(x, 0.86, z, 0.24, 0.5, 0.22, colour);
    m.box(x, 1.36, z, 0.16, 0.18, 0.16, '#8a6248');
  }
  return m.build();
}
