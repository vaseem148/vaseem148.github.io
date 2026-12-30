/**
 * The shape of the city. Every project is a tower, and every window is one automated test of that project, so the
 * number of windows decides how high a tower gets. Lengths are in windows: one column is one unit wide.
 */

export const SLUGS = [
  'sakan',
  'rihla',
  'muzayada',
  'binaya',
  'sayyara',
  'safha',
  'hyperseo',
  'radar',
  'nisba',
  'kashif',
  'qanat',
  'mizan',
  'majlis',
  'sira',
  'makhzan',
  'ratib',
  'daftar',
  'nida',
  'masroof',
  'thaman',
  'sanad',
  'jawab',
  'sufra',
  'sama',
  'khayt',
  'barid',
  'baqala',
  'luqma',
] as const;

export type Slug = (typeof SLUGS)[number];

/** A stack of equal floors. `w` columns on the front, `d` on the side, standing on floor `from`. */
export interface Block {
  x: number;
  z: number;
  w: number;
  d: number;
  from: number;
  floors: number;
}

export interface Facade {
  /** Stone, plaster or metal between the windows. */
  frame: string;
  /** The tint of the glass in daylight. */
  glass: string;
  /** Free space around the pane inside one cell: at each side, below, above. */
  margins: [number, number, number];
  /** Bars that divide the pane. */
  bars: number;
}

export interface TowerSpec {
  x: number;
  z: number;
  blocks: Block[];
  facade: Facade;
  /**
   * The Arabic name; on the English pages the sign carries the name in Latin letters. It stands at the front of the
   * last roof, unless `on` says otherwise: its middle, how far above that roof and behind its edge, and how wide it
   * may get.
   */
  sign: {
    text: string;
    colour: string;
    width: number;
    on?: { x: number; up: number; back: number; w: number };
  };
}

export const FLOOR = 1.08;
export const QUAY = 1.2;
export const LOBBY = 1.7;
/** All towers stand on one grid that is turned against the view, so that two faces of each can be seen. */
export const TURN = (28 * Math.PI) / 180;

const block = (w: number, d: number, floors: number, from = 0, x = 0, z = 0): Block => ({
  w,
  d,
  floors,
  from,
  x,
  z,
});

/** From left to right in the order in which they were built. */
export const TOWERS: Record<Slug, TowerSpec> = {
  // Homes: terraces that step back.
  sakan: {
    x: -56,
    z: -3,
    blocks: [block(6, 5, 3), block(5, 4, 3, 3, 0.5, -0.5), block(3, 3, 2, 6, 0.5, -0.5)],
    facade: { frame: '#e6d9c6', glass: '#9fb7b8', margins: [0.14, 0.12, 0.2], bars: 1 },
    sign: { text: 'سكن', colour: '#ffe2b0', width: 3.4 },
  },
  // Travel: a slab under a sail.
  rihla: {
    x: -48,
    z: -12,
    blocks: [block(4, 3, 10)],
    facade: { frame: '#c98f6b', glass: '#a5c4c9', margins: [0.2, 0.2, 0.2], bars: 0 },
    sign: { text: 'رحلة', colour: '#ffd0a0', width: 3.6 },
  },
  // An auction: one volume pushed out over the other.
  muzayada: {
    x: -39.4,
    z: -3,
    blocks: [block(5, 4, 5), block(5, 3, 6, 5, -1.2, 0.5)],
    facade: { frame: '#b9bec4', glass: '#7d97a8', margins: [0.07, 0.1, 0.1], bars: 2 },
    sign: { text: 'مزايدة', colour: '#ff9b86', width: 4.4 },
  },
  // Building management: a plain house with a wind tower, as old Dubai built them.
  binaya: {
    x: -32,
    z: -14,
    blocks: [block(4, 3, 12)],
    facade: { frame: '#d8bd95', glass: '#8fa5a3', margins: [0.24, 0.16, 0.16], bars: 1 },
    sign: { text: 'بناية', colour: '#fff0cf', width: 3.6 },
  },
  // Cars: a low block with a spiral ramp.
  sayyara: {
    x: -25,
    z: -3,
    blocks: [block(5, 5, 7)],
    facade: { frame: '#dfdcd5', glass: '#86a9bd', margins: [0.05, 0.24, 0.2], bars: 0 },
    sign: { text: 'سيارة', colour: '#bfe4ff', width: 4 },
  },
  // A page in two languages: two halves side by side.
  safha: {
    x: -17,
    z: -11,
    blocks: [block(2, 3, 8, 0, -1.6), block(2, 3, 8, 0, 1.6)],
    facade: { frame: '#e2ded5', glass: '#a8b9c6', margins: [0.12, 0.14, 0.14], bars: 1 },
    sign: { text: 'صفحة', colour: '#ffffff', width: 4 },
  },
  // Thousands of pages: steps that get finer and finer.
  hyperseo: {
    x: -9.2,
    z: -18,
    blocks: [block(5, 4, 7), block(4, 3, 7, 7, 0.5, -0.5), block(3, 2, 5, 14, 0.5, -0.5)],
    facade: { frame: '#8fa3a6', glass: '#6f95a0', margins: [0.12, 0.06, 0.1], bars: 3 },
    sign: { text: 'هايبر', colour: '#b8f0dc', width: 3.4 },
  },
  // A radar: a straight shaft with a dish on top.
  radar: {
    x: -2,
    z: -5,
    blocks: [block(4, 4, 24)],
    facade: { frame: '#a39a90', glass: '#7f9196', margins: [0.16, 0.1, 0.12], bars: 1 },
    sign: { text: 'رادار', colour: '#ff8f7a', width: 3.8 },
  },
  // Shares: three parts of one whole.
  nisba: {
    x: 6.4,
    z: -15,
    blocks: [block(5, 4, 12), block(4, 4, 11, 12, 0.5), block(3, 3, 10, 23, 0.5, -0.5)],
    facade: { frame: '#d9d4ca', glass: '#7fa4b4', margins: [0.18, 0.05, 0.08], bars: 1 },
    sign: { text: 'نسبة', colour: '#ffe9c4', width: 3 },
  },
  // The one who uncovers: dark glass with a searchlight.
  kashif: {
    x: 14.4,
    z: -4,
    blocks: [block(4, 4, 28)],
    facade: { frame: '#3f4a52', glass: '#8fc0d8', margins: [0.05, 0.05, 0.05], bars: 1 },
    sign: { text: 'كاشف', colour: '#d6ecff', width: 3.8 },
  },
  // A channel: two towers, and a bridge with nobody in between.
  qanat: {
    x: 23.2,
    z: -12,
    blocks: [block(2, 3, 12, 0, -2.6), block(2, 3, 12, 0, 2.6)],
    facade: { frame: '#cfd8d6', glass: '#79a7a8', margins: [0.1, 0.12, 0.12], bars: 1 },
    sign: { text: 'قناة', colour: '#a9f0ea', width: 3.2 },
  },
  // The books of a company: a solid trading house under a pair of scales.
  mizan: {
    x: 31.6,
    z: -4,
    blocks: [block(5, 4, 10)],
    facade: { frame: '#cdb891', glass: '#8aa39b', margins: [0.22, 0.14, 0.18], bars: 1 },
    sign: { text: 'ميزان', colour: '#ffe08a', width: 3.8 },
  },
  // The room where people sit and talk: low and wide, with a tent on the roof.
  majlis: {
    x: 40.2,
    z: -4,
    blocks: [block(6, 5, 7)],
    facade: { frame: '#e4d3bb', glass: '#9db0ac', margins: [0.16, 0.2, 0.24], bars: 0 },
    sign: { text: 'مجلس', colour: '#ffe9cf', width: 3.8 },
  },
  // A sheet of paper with marked lines.
  sira: {
    x: 49.6,
    z: -13,
    blocks: [block(5, 2, 18)],
    facade: { frame: '#f1eee6', glass: '#8fa9cc', margins: [0.09, 0.3, 0.12], bars: 0 },
    sign: { text: 'سيرة', colour: '#ffe45c', width: 3.6 },
  },
  // Stock: a storehouse, broad and deep, with containers on the roof.
  makhzan: {
    x: 61.4,
    z: -7,
    blocks: [block(12, 8, 14)],
    facade: { frame: '#6d8f7f', glass: '#9db7a8', margins: [0.08, 0.24, 0.26], bars: 2 },
    sign: { text: 'مخزن', colour: '#ffc46e', width: 6, on: { x: 0, up: 6.4, back: 5, w: 11 } },
  },
  // Salaries: every month another coin.
  ratib: {
    x: 72.4,
    z: -15,
    blocks: [block(6, 5, 25)],
    facade: { frame: '#8c7fb0', glass: '#a99fcb', margins: [0.15, 0.12, 0.12], bars: 1 },
    sign: { text: 'راتب', colour: '#d9bcff', width: 4.6 },
  },
  // A ledger: two sides that are equal at every moment, under the double line of a final sum.
  daftar: {
    x: 85,
    z: -8,
    blocks: [block(6, 5, 36, 0, -4.6), block(6, 5, 36, 0, 4.6)],
    facade: { frame: '#8a4d4c', glass: '#a7b3bd', margins: [0.16, 0.16, 0.16], bars: 1 },
    sign: { text: 'دفتر', colour: '#ffd3a1', width: 6.4, on: { x: 0, up: 2.3, back: 0.6, w: 11 } },
  },
  // A call: the highest of all, with a microphone at the top.
  nida: {
    x: 102.6,
    z: -16,
    blocks: [block(14, 11, 18), block(12, 9, 18, 18), block(10, 7, 16, 36), block(7, 5, 17, 52)],
    facade: { frame: '#b7c3cf', glass: '#5f94c4', margins: [0.09, 0.08, 0.1], bars: 1 },
    sign: { text: 'نداء', colour: '#ffb98a', width: 6.6 },
  },
  // Expenses: a receipt, long, white and torn off at the top.
  masroof: {
    x: 117.4,
    z: -7,
    blocks: [block(11, 4, 42)],
    facade: { frame: '#f4ece6', glass: '#a8929c', margins: [0.08, 0.36, 0.2], bars: 0 },
    sign: { text: 'مصروف', colour: '#ff9fb4', width: 7, on: { x: 0, up: 2, back: 0.3, w: 11 } },
  },
  // Prices: a dark house that holds up a price tag.
  thaman: {
    x: 128.6,
    z: -14,
    blocks: [block(8, 7, 31)],
    facade: { frame: '#5d6874', glass: '#93a7b8', margins: [0.12, 0.1, 0.18], bars: 2 },
    sign: { text: 'ثمن', colour: '#fff3b0', width: 5 },
  },
  // Answers with their source: a thread ties what the bot says to a page at the foot of the house.
  sanad: {
    x: 138.6,
    z: -5,
    blocks: [block(4, 3, 22)],
    facade: { frame: '#5b7fb5', glass: '#a9c3e4', margins: [0.12, 0.14, 0.14], bars: 0 },
    sign: { text: 'سند', colour: '#d7e6ff', width: 3.8 },
  },
  // An interview: seven slim houses, as high as a voice is loud.
  jawab: {
    x: 148.2,
    z: -13,
    blocks: [
      block(1, 2, 3, 0, -4.65),
      block(1, 2, 5, 0, -3.1),
      block(1, 2, 8, 0, -1.55),
      block(1, 2, 7, 0, 1.55),
      block(1, 2, 2, 0, 3.1),
      block(1, 2, 1, 0, 4.65),
      block(1, 2, 9),
    ],
    facade: { frame: '#d06a5c', glass: '#e6b9af', margins: [0.16, 0.12, 0.14], bars: 0 },
    sign: { text: 'جواب', colour: '#ffb3a4', width: 4.4, on: { x: 0, up: 1, back: 0, w: 5 } },
  },
  // A restaurant: the table on the roof is laid.
  sufra: {
    x: 158,
    z: -4,
    blocks: [block(6, 4, 7)],
    facade: { frame: '#3f8a75', glass: '#a5cdb9', margins: [0.14, 0.16, 0.2], bars: 1 },
    sign: { text: 'سفرة', colour: '#ffe6ad', width: 4 },
  },
  // An airline: the room of the controllers on a slim shaft, and an aircraft that has just left.
  sama: {
    x: 167,
    z: -13,
    blocks: [block(2, 2, 12), block(5, 3, 4, 12)],
    facade: { frame: '#dde6ee', glass: '#6aa0df', margins: [0.06, 0.1, 0.12], bars: 0 },
    sign: { text: 'سماء', colour: '#ffd29c', width: 3.8 },
  },
  // A laundry: a house of linen with a seam of red thread, and the reel on the roof.
  khayt: {
    x: 175,
    z: -5,
    blocks: [block(4, 3, 11)],
    facade: { frame: '#eadfc9', glass: '#9fb2d8', margins: [0.18, 0.2, 0.16], bars: 1 },
    sign: { text: 'خيط', colour: '#ffb9ad', width: 3.6 },
  },
  // A workflow engine: two post offices, and the glass tubes between them.
  barid: {
    x: 183.6,
    z: -13,
    blocks: [block(4, 3, 4, 0, -2.4), block(3, 3, 7, 0, 2.4)],
    facade: { frame: '#a3b0b4', glass: '#c9dedb', margins: [0.2, 0.22, 0.12], bars: 1 },
    sign: { text: 'بريد', colour: '#ffc2a6', width: 3.4 },
  },
  // The grocery at the corner, which brings a bag in fifteen minutes.
  baqala: {
    x: 193.4,
    z: -4,
    blocks: [block(7, 5, 7)],
    facade: { frame: '#b4567f', glass: '#e3b8cb', margins: [0.13, 0.18, 0.2], bars: 1 },
    sign: { text: 'بقالة', colour: '#ffd0e2', width: 4.6 },
  },
  // Food that is brought up to the door: the way of one order, along the street and up in the lift.
  luqma: {
    x: 203,
    z: -13,
    blocks: [block(5, 4, 17)],
    facade: { frame: '#3b4d5a', glass: '#8fb0c2', margins: [0.1, 0.12, 0.14], bars: 1 },
    sign: { text: 'لقمة', colour: '#ffc09a', width: 4.2 },
  },
};

/** The empty plot at the end of the quay. */
export const PLOT = { x: 214.4, z: -4, w: 7, d: 6 };

export interface PlacedBlock extends Block {
  /** The number of the first window of this block. */
  first: number;
  /** Windows on one floor: the front, then the side. */
  stride: number;
}

export function place(blocks: Block[]): PlacedBlock[] {
  let first = 0;
  return blocks.map((b) => {
    const stride = b.w + b.d;
    const placed = { ...b, first, stride };
    first += stride * b.floors;
    return placed;
  });
}

/** How many windows the two visible faces of a tower have room for. */
export const room = (blocks: Block[]) => blocks.reduce((sum, b) => sum + (b.w + b.d) * b.floors, 0);

/** Height of the roof above the water, without masts and signs. */
export const roof = (blocks: Block[]) =>
  QUAY + LOBBY + Math.max(...blocks.map((b) => b.from + b.floors)) * FLOOR;

export interface View {
  /** The point the camera stands in front of. */
  x: number;
  z: number;
  /** Height of the camera above the water. It always looks straight ahead, so walls stay upright. */
  height: number;
  distance: number;
  /** Degrees around the point; positive walks to the right. */
  yaw: number;
  /** Where the point and the horizon appear, from -1 (left, bottom) to 1. */
  shiftX: number;
  shiftY: number;
}

export interface Frame {
  width: number;
  height: number;
  /** Share of the width that the text column covers, 0 on phones. */
  column: number;
  rtl: boolean;
}

export const FIELD = 30;
const TAN = Math.tan((FIELD * Math.PI) / 360);

/** What stands on the roofs, in units above them. */
const CROWN: Partial<Record<Slug, number>> = {
  rihla: 8,
  binaya: 4.6,
  radar: 8.4,
  nisba: 8,
  kashif: 5,
  mizan: 7.4,
  majlis: 6.2,
  sira: 6.6,
  makhzan: 9.6,
  ratib: 9,
  daftar: 6,
  nida: 15,
  masroof: 5.6,
  thaman: 9.6,
  sanad: 7.8,
  sufra: 6.4,
  sama: 10.4,
  khayt: 7,
  barid: 6,
  baqala: 9,
  luqma: 7.6,
};

/** From which side a tower is seen best, and no neighbour stands in the way. A unit test looks after that. */
const YAW: Record<Slug, number> = {
  sakan: 12,
  rihla: -6,
  muzayada: 20,
  binaya: -10,
  sayyara: 16,
  safha: 30,
  hyperseo: -4,
  radar: 14,
  nisba: -8,
  kashif: 4,
  qanat: 10,
  mizan: 12,
  majlis: 16,
  sira: -6,
  makhzan: 10,
  ratib: -4,
  daftar: 14,
  nida: 6,
  masroof: 12,
  thaman: 2,
  sanad: 14,
  jawab: 0,
  sufra: 14,
  sama: 0,
  khayt: 14,
  barid: 0,
  baqala: 14,
  luqma: 0,
};

/** In the mirrored city other neighbours stand in the way. */
const YAW_RTL: Partial<Record<Slug, number>> = { safha: 16 };

const mirror = (view: View, rtl: boolean): View =>
  rtl ? { ...view, x: -view.x, shiftX: -view.shiftX } : view;

/** The whole skyline. On a narrow screen only the part that climbs to the highest tower. */
export function overview(frame: Frame): View {
  const aspect = frame.width / frame.height;
  const wide = aspect > 1.05;
  const across = wide ? Math.max(290, 134 * aspect) : Math.max(114, 246 * aspect);
  return mirror(
    {
      x: wide ? 77 : 113 - across / 2,
      z: -8,
      height: wide ? 4.6 : 4.2,
      distance: across / (2 * TAN * aspect),
      yaw: 0,
      shiftX: 0,
      // On a low screen the water needs a larger share, because the hour is shown on it.
      shiftY: wide ? -0.5 + Math.max(0, 0.5 - frame.height / 1500) : -0.47,
    },
    frame.rtl,
  );
}

/** Where to stand to see one tower from the pavement to its crown, beside or above the text. */
export function stop(slug: Slug, frame: Frame): View {
  const tower = TOWERS[slug];
  const aspect = frame.width / frame.height;
  const top = roof(tower.blocks) + (CROWN[slug] ?? 3.4) - QUAY;
  const half = Math.max(...tower.blocks.map((b) => Math.abs(b.x) + (b.w + b.d) / 2));
  const phone = frame.column === 0;
  const tall = top / (phone ? 0.46 : 0.8);
  const wide = (half * 2 * 1.35) / (aspect * (1 - frame.column));
  const visible = Math.max(tall, wide, 17);
  const height = Math.min(9, 2.6 + top * 0.12);
  const ground = phone ? -0.04 : -0.74;
  return mirror(
    {
      x: tower.x,
      z: tower.z,
      height,
      distance: visible / (2 * TAN),
      yaw: (frame.rtl ? YAW_RTL[slug] : undefined) ?? YAW[slug],
      shiftX: frame.column,
      shiftY: ground + ((height - QUAY) / visible) * 2,
    },
    frame.rtl,
  );
}

export function plot(frame: Frame): View {
  const phone = frame.column === 0;
  const aspect = frame.width / frame.height;
  const visible = Math.max(phone ? 40 : 22, 15 / (aspect * (1 - frame.column)));
  return mirror(
    {
      x: PLOT.x,
      z: PLOT.z,
      height: 4.4,
      distance: visible / (2 * TAN),
      yaw: 22,
      shiftX: frame.column,
      shiftY: (phone ? -0.36 : -0.7) + ((4.4 - QUAY) / visible) * 2,
    },
    frame.rtl,
  );
}

/** Between two views. The camera rests at each one and hurries in between. */
export function between(a: View, b: View, t: number): View {
  const s = t * t * t * (t * (t * 6 - 15) + 10);
  const mix = (key: keyof View) => a[key] + (b[key] - a[key]) * s;
  // A little further back on the way, so that the neighbours pass by.
  const away = Math.sin(s * Math.PI) * 0.16;
  return {
    x: mix('x'),
    z: mix('z'),
    height: mix('height'),
    distance: mix('distance') * (1 + away),
    yaw: mix('yaw'),
    shiftX: mix('shiftX'),
    shiftY: mix('shiftY'),
  };
}
