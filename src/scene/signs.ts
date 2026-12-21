import { BufferAttribute, BufferGeometry, CanvasTexture, LinearFilter } from 'three';
import { linear } from '@/lib/sky';
import { PLOT, QUAY, SLUGS, TOWERS, TURN, type Slug } from '@/lib/towers';
import { Shape, type Vec } from './shape';

const PAGE = { width: 2048, height: 1024, row: 190, column: 512 };
const PER_ROW = PAGE.width / PAGE.column;
const BOARD = { y: PAGE.row * 3, width: 1024, height: 440 };

/** One picture with the names of all towers and the text of the board, drawn with the font of the page. */
export function drawSigns(family: string): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE.width;
  canvas.height = PAGE.height;
  const ink = canvas.getContext('2d')!;
  ink.textAlign = 'center';
  ink.textBaseline = 'middle';
  ink.fillStyle = '#fff';
  ink.font = `700 108px ${family}`;
  SLUGS.forEach((slug, i) => {
    const x = ((i % PER_ROW) + 0.5) * PAGE.column;
    const y = (Math.floor(i / PER_ROW) + 0.5) * PAGE.row;
    ink.save();
    ink.shadowColor = 'rgba(255, 255, 255, 0.5)';
    ink.shadowBlur = 30;
    ink.fillText(TOWERS[slug].sign.text, x, y);
    ink.restore();
    ink.fillText(TOWERS[slug].sign.text, x, y);
  });
  ink.font = `700 140px ${family}`;
  ink.fillText('مشروعك هنا', BOARD.width / 2, BOARD.y + 140);
  ink.font = `600 88px ${family}`;
  ink.fillText('Your project here', BOARD.width / 2, BOARD.y + 325);

  const texture = new CanvasTexture(canvas);
  texture.minFilter = LinearFilter;
  texture.generateMipmaps = false;
  texture.premultiplyAlpha = false;
  return texture;
}

export function signs(anchors: Record<Slug, Vec>, side: 1 | -1): BufferGeometry {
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
    const { x, z, sign } = TOWERS[slug];
    grid.at(x * side, z, TURN);
    const from: [number, number] = [
      (i % PER_ROW) * PAGE.column,
      Math.floor(i / PER_ROW) * PAGE.row,
    ];
    const width = sign.width * 1.5;
    const size: [number, number] = [width, (width * PAGE.row) / PAGE.column];
    add(anchors[slug], size, from, [from[0] + PAGE.column, from[1] + PAGE.row], sign.colour, 0);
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
