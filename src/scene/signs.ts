import { BufferAttribute, BufferGeometry, CanvasTexture, LinearFilter } from 'three';
import { linear } from '@/lib/sky';
import { PLOT, QUAY, SLUGS, TOWERS, TURN, type Slug } from '@/lib/towers';
import { Shape, type Vec } from './shape';

const PER_ROW = 4;
const [ROW, COLUMN] = [190, 512];
const ROWS = Math.ceil(SLUGS.length / PER_ROW);
/** The names in rows of four, and below them the text of the board. */
const BOARD = { y: ROW * ROWS, width: 1024, height: 440 };
const PAGE = { width: COLUMN * PER_ROW, height: BOARD.y + BOARD.height };

const cell = (i: number): [x: number, y: number] => [
  (i % PER_ROW) * COLUMN,
  Math.floor(i / PER_ROW) * ROW,
];

/** The picture, and how wide each name is in it. */
export interface Lettering {
  texture: CanvasTexture;
  widths: number[];
}

/** One picture with the names of all towers and the text of the board, drawn with the font of the page. */
export function drawSigns(family: string, names: string[], board: [string, string]): Lettering {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE.width;
  canvas.height = PAGE.height;
  const ink = canvas.getContext('2d')!;
  ink.textAlign = 'center';
  ink.textBaseline = 'middle';
  ink.fillStyle = '#fff';
  ink.font = `700 108px ${family}`;
  const most = COLUMN - 24;
  const widths = names.map((name) => Math.min(most, ink.measureText(name).width));
  names.forEach((name, i) => {
    const [left, top] = cell(i);
    const [x, y] = [left + COLUMN / 2, top + ROW / 2];
    ink.save();
    ink.shadowColor = 'rgba(255, 255, 255, 0.5)';
    ink.shadowBlur = 30;
    ink.fillText(name, x, y, most);
    ink.restore();
    ink.fillText(name, x, y, most);
  });
  ink.font = `700 140px ${family}`;
  ink.fillText(board[0], BOARD.width / 2, BOARD.y + 140, BOARD.width - 60);
  ink.font = `600 88px ${family}`;
  ink.fillText(board[1], BOARD.width / 2, BOARD.y + 325, BOARD.width - 60);

  const texture = new CanvasTexture(canvas);
  texture.minFilter = LinearFilter;
  texture.generateMipmaps = false;
  texture.premultiplyAlpha = false;
  return { texture, widths };
}

export function signs(anchors: Record<Slug, Vec>, side: 1 | -1, widths: number[]): BufferGeometry {
  const position: number[] = [];
  const uv: number[] = [];
  const tint: number[] = [];
  const board: number[] = [];
  const grid = new Shape();
  /** A sheet of the picture: `from` and `to` are pixels, counted from the top left. */
  const add = (
    [x, y, z]: Vec,
    [w, h]: [number, number],
    from: [number, number],
    to: [number, number],
    colour: string,
    kind: 0 | 1,
  ) => {
    for (const [s, t] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 0],
      [1, 1],
      [0, 1],
    ]) {
      position.push(...grid.point([x - w / 2 + w * s, y + h * t, z]));
      uv.push(
        (from[0] + (to[0] - from[0]) * s) / PAGE.width,
        1 - (to[1] + (from[1] - to[1]) * t) / PAGE.height,
      );
      tint.push(...linear(colour));
      board.push(kind);
    }
  };

  SLUGS.forEach((slug, i) => {
    const { x, z, sign, blocks } = TOWERS[slug];
    grid.at(x * side, z, TURN);
    const from = cell(i);
    // A long name gets smaller letters, so that it hardly hangs over the roof.
    const roof = Math.max(3, sign.on?.w ?? blocks[blocks.length - 1].w) * 1.25;
    const scale = Math.min((sign.width * 1.5) / COLUMN, roof / widths[i]);
    const size: [number, number] = [COLUMN * scale, ROW * scale];
    add(anchors[slug], size, from, [from[0] + COLUMN, from[1] + ROW], sign.colour, 0);
  });
  grid.at(PLOT.x * side, PLOT.z, TURN);
  add(
    [0, QUAY + 1.45, PLOT.d / 2 + 0.09],
    [6, 2.7],
    [0, BOARD.y],
    [BOARD.width, BOARD.y + BOARD.height],
    '#ffffff',
    1,
  );

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
  geometry.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  geometry.setAttribute('tint', new BufferAttribute(new Float32Array(tint), 3));
  geometry.setAttribute('board', new BufferAttribute(new Float32Array(board), 1));
  return geometry;
}
