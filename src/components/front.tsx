'use client';

import { useMemo, useState, type MouseEvent } from 'react';
import { number } from '@/content/ui';
import { PANE, corner, rows, unroll, windowAt } from '@/lib/front';
import { FLOOR, type Block } from '@/lib/towers';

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
  const windows = api.length + web.length;
  const [chosen, choose] = useState(0);
  const { walls, box, lit } = useMemo(() => {
    const front = unroll(blocks);
    return { ...front, lit: rows(front.walls, windows) };
  }, [blocks, windows]);
  const [x, y] = corner(walls, chosen);
  const point = (event: MouseEvent<SVGSVGElement>) => {
    const from = event.currentTarget.getScreenCTM();
    if (!from) return;
    const at = new DOMPoint(event.clientX, event.clientY).matrixTransform(from.inverse());
    const n = windowAt(walls, at.x, at.y);
    if (n >= 0 && n < windows) choose(n);
  };
  return (
    <div className="house">
      <p className="said" dir="ltr" lang="en" aria-live="off">
        {chosen < api.length ? api[chosen] : web[chosen - api.length]}
        <small dir="auto">
          {chosen < api.length ? words.api : words.web} {number(chosen + 1)}/{number(windows)}
        </small>
      </p>
      <svg viewBox={box.join(' ')} aria-hidden onPointerMove={point} onClick={point}>
        {walls.map(({ first, left, top, w, stride, floors }) => (
          <g key={first}>
            <rect
              className="wall"
              x={left - 0.14}
              y={top - 0.14}
              width={stride + 0.28}
              height={floors * FLOOR + 0.28}
            />
            <path className="fold" d={`M${left + w} ${top}v${floors * FLOOR}`} />
          </g>
        ))}
        <path className="ground" d={`M${box[0]} ${box[1] + box[3] - 0.5}h${box[2]}`} />
        <path
          className="lit"
          d={lit}
          strokeWidth={PANE.height}
          strokeDasharray={`${PANE.width} ${1 - PANE.width}`}
        />
        <rect
          className="chosen"
          data-n={chosen}
          x={x + PANE.left}
          y={y + PANE.top}
          width={PANE.width}
          height={PANE.height}
        />
      </svg>
    </div>
  );
}
