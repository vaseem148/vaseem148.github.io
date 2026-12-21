/**
 * The colours of the sky for every height of the sun. Each row is a moment; everything in between is mixed.
 * `warm` is the horizon on the side of the sun, `cool` the horizon across from it.
 */

type Rgb = [number, number, number];

export interface Sky {
  zenith: Rgb;
  middle: Rgb;
  warm: Rgb;
  cool: Rgb;
  cloud: Rgb;
  /** Light that comes straight from the sun (or, at night, from the moon). */
  light: Rgb;
  /** Light from the whole sky, and what the ground sends back up. */
  ambient: Rgb;
  bounce: Rgb;
  water: Rgb;
  glow: number;
  stars: number;
}

interface Row {
  altitude: number;
  zenith: string;
  middle: string;
  warm: string;
  cool: string;
  cloud: string;
  light: [string, number];
  ambient: [string, number];
  bounce: [string, number];
  water: string;
  glow: number;
  stars: number;
}

const ROWS: Row[] = [
  {
    altitude: -16,
    zenith: '#060b1c',
    middle: '#101c3c',
    warm: '#4a3a56',
    cool: '#3c3450',
    cloud: '#1c2648',
    light: ['#9fb4e6', 0],
    ambient: ['#33467a', 0.42],
    bounce: ['#5a3d33', 0.22],
    water: '#060d1e',
    glow: 0,
    stars: 1,
  },
  {
    altitude: -9,
    zenith: '#0a1534',
    middle: '#1e2f63',
    warm: '#8a4b5a',
    cool: '#343a64',
    cloud: '#2b3263',
    light: ['#9fb4e6', 0],
    ambient: ['#42578f', 0.48],
    bounce: ['#5a3d3a', 0.22],
    water: '#0a1430',
    glow: 0.12,
    stars: 0.55,
  },
  {
    altitude: -4.5,
    zenith: '#12265c',
    middle: '#40508f',
    warm: '#f08349',
    cool: '#4d5a8e',
    cloud: '#75588a',
    light: ['#ff8a55', 0],
    ambient: ['#6373ac', 0.52],
    bounce: ['#7a5350', 0.24],
    water: '#14234e',
    glow: 0.45,
    stars: 0.08,
  },
  {
    altitude: -0.5,
    zenith: '#24488e',
    middle: '#857cad',
    warm: '#ff9346',
    cool: '#988aae',
    cloud: '#dc8f86',
    light: ['#ff7a3c', 0.4],
    ambient: ['#8f8bb6', 0.54],
    bounce: ['#9a6c5c', 0.28],
    water: '#27406f',
    glow: 0.8,
    stars: 0,
  },
  {
    altitude: 4,
    zenith: '#336bb2',
    middle: '#b0a8b6',
    warm: '#ffbb66',
    cool: '#bfb4be',
    cloud: '#f9cfa8',
    light: ['#ff9f58', 1.0],
    ambient: ['#a5a6c0', 0.52],
    bounce: ['#b98c70', 0.3],
    water: '#365a86',
    glow: 0.75,
    stars: 0,
  },
  {
    altitude: 11,
    zenith: '#2c74c0',
    middle: '#8bb3d5',
    warm: '#f8daa8',
    cool: '#c6d0d8',
    cloud: '#fbeedb',
    light: ['#ffd29a', 1.3],
    ambient: ['#a3bcd8', 0.52],
    bounce: ['#bfa585', 0.32],
    water: '#3d7399',
    glow: 0.5,
    stars: 0,
  },
  {
    altitude: 28,
    zenith: '#1f6cc0',
    middle: '#67a5d8',
    warm: '#dfe2d8',
    cool: '#c2d6e4',
    cloud: '#f2f7fa',
    light: ['#fff0d8', 1.5],
    ambient: ['#a0c2e2', 0.52],
    bounce: ['#c4b394', 0.34],
    water: '#2f7ba4',
    glow: 0.3,
    stars: 0,
  },
  {
    altitude: 65,
    zenith: '#1964bc',
    middle: '#5a9cd5',
    warm: '#d0dfe6',
    cool: '#bfd5e4',
    cloud: '#f6fafc',
    light: ['#fffaf0', 1.6],
    ambient: ['#a0c4e6', 0.54],
    bounce: ['#cbbb9e', 0.36],
    water: '#2880ae',
    glow: 0.2,
    stars: 0,
  },
];

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** '#rrggbb' to linear light, which is what adding and mixing need. */
export function linear(hex: string, strength = 1): Rgb {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255].map((c) => toLinear(c / 255) * strength) as Rgb;
}

const toSky = (row: Row): Sky => ({
  zenith: linear(row.zenith),
  middle: linear(row.middle),
  warm: linear(row.warm),
  cool: linear(row.cool),
  cloud: linear(row.cloud),
  light: linear(...row.light),
  ambient: linear(...row.ambient),
  bounce: linear(...row.bounce),
  water: linear(row.water),
  glow: row.glow,
  stars: row.stars,
});

const SKIES = ROWS.map(toSky);

export function skyAt(altitude: number): Sky {
  const after = ROWS.findIndex((row) => row.altitude >= altitude);
  if (after === 0) return SKIES[0];
  if (after < 0) return SKIES[SKIES.length - 1];
  const [a, b] = [SKIES[after - 1], SKIES[after]];
  const t =
    (altitude - ROWS[after - 1].altitude) / (ROWS[after].altitude - ROWS[after - 1].altitude);
  const mix = (x: number, y: number) => x + (y - x) * t;
  const colour = (key: 'zenith' | 'middle' | 'warm' | 'cool' | 'cloud' | 'water') =>
    a[key].map((x, i) => mix(x, b[key][i])) as Rgb;
  const lamp = (key: 'light' | 'ambient' | 'bounce') =>
    a[key].map((x, i) => mix(x, b[key][i])) as Rgb;
  return {
    zenith: colour('zenith'),
    middle: colour('middle'),
    warm: colour('warm'),
    cool: colour('cool'),
    cloud: colour('cloud'),
    water: colour('water'),
    light: lamp('light'),
    ambient: lamp('ambient'),
    bounce: lamp('bounce'),
    glow: mix(a.glow, b.glow),
    stars: mix(a.stars, b.stars),
  };
}

/** 0 by day, 1 when every window and lamp is on. The lights come on while the sun goes from +3 to -5 degrees. */
export function evening(altitude: number): number {
  return Math.min(1, Math.max(0, (3 - altitude) / 8));
}
