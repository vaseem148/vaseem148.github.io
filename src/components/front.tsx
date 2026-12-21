'use client';

import { useState, type SyntheticEvent } from 'react';
import { FLOOR, place, type Block } from '@/lib/towers';

const GAP = 1.1;

interface Pane {
  n: number;
  x: number;
  y: number;
}

/** Lays the two visible faces of every block flat, next to each other. Windows keep their numbers. */
function unroll(blocks: Block[], windows: number) {
  const panes: Pane[] = [];
  const walls: { x: number; y: number; w: number; h: number; fold: number }[] = [];
  const top = Math.max(...blocks.map((b) => b.from + b.floors));
  const placed = place(blocks);
  for (const b of placed) {
    const beside = placed.filter((p) => p.from === b.from);
    const whole = beside.reduce((sum, p) => sum + p.stride, 0) + GAP * (beside.length - 1);
    const before = beside.slice(0, beside.indexOf(b)).reduce((sum, p) => sum + p.stride + GAP, 0);
    const left = before - whole / 2 + (beside.length > 1 ? 0 : b.x);
    const y = (top - b.from - b.floors) * FLOOR;
    walls.push({ x: left, y, w: b.stride, h: b.floors * FLOOR, fold: left + b.w });
    for (let i = 0; i < b.stride * b.floors; i++) {
      const n = b.first + i;
      if (n >= windows) break;
      panes.push({
        n,
        x: left + (i % b.stride),
        y: (top - b.from - Math.floor(i / b.stride) - 1) * FLOOR,
      });
    }
  }
  const from = Math.min(...walls.map((w) => w.x));
  const to = Math.max(...walls.map((w) => w.x + w.w));
  return { panes, walls, box: [from - 0.3, -0.3, to - from + 0.6, top * FLOOR + 1.2] };
}

/** The front of a tower, unrolled. Every window is a test, and tells its name when it is touched. */
export function Front({
  blocks,
  api,
  web,
  words,
}: {
  blocks: Block[];
  api: string[];
  web: string[];
  words: { api: string; web: string };
}) {
  const names = [...api, ...web];
  const [chosen, choose] = useState(0);
  const { panes, walls, box } = unroll(blocks, names.length);
  const point = (event: SyntheticEvent) => {
    const n = (event.target as SVGElement).dataset.n;
    if (n) choose(Number(n));
  };
  return (
    <div className="house">
      <p className="said" dir="ltr" lang="en" aria-live="off">
        {names[chosen]}
        <small dir="auto">
          {chosen < api.length ? words.api : words.web} {chosen + 1}/{names.length}
        </small>
      </p>
      <svg viewBox={box.join(' ')} aria-hidden onPointerMove={point} onClick={point}>
        {walls.map((wall) => (
          <g key={wall.x + wall.y}>
            <path
              className="wall"
              d={`M${wall.x - 0.14} ${wall.y - 0.14}h${wall.w + 0.28}v${wall.h + 0.28}h${-wall.w - 0.28}z`}
            />
            <path className="fold" d={`M${wall.fold} ${wall.y}v${wall.h}`} />
          </g>
        ))}
        <path className="ground" d={`M${box[0]} ${box[1] + box[3] - 0.5}h${box[2]}`} />
        {panes.map((pane) => (
          <rect
            key={pane.n}
            data-n={pane.n}
            data-on={pane.n === chosen}
            x={pane.x + 0.14}
            y={pane.y + 0.14}
            width={0.72}
            height={0.8}
          />
        ))}
      </svg>
    </div>
  );
}
