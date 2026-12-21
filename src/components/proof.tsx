import type { CSSProperties } from 'react';
import { PROJECTS } from '@/content/projects';
import type { Locale } from '@/content/ui';
import type { Slug } from '@/lib/towers';

/** A result as a row of windows: lit for what came through, dark for the rest. */
export function Proof({ slug, locale }: { slug: Slug; locale: Locale }) {
  const project = PROJECTS[slug];
  const text = <p>{project[locale].proof}</p>;
  const introduces = project[locale].proof.endsWith(':');
  return (
    <div className="proof">
      {introduces && text}
      {project.proof.map((row, i) => (
        <div className="row" key={i}>
          {row.value && (
            <p className="value">
              <b>{row.value}</b> {row[locale]}
            </p>
          )}
          <div className={row.of === 100 ? 'hundred' : 'panes'} aria-hidden>
            {Array.from({ length: row.of }, (_, n) => (
              <i
                key={n}
                className={n < row.lit ? 'on' : undefined}
                style={{ '--i': n } as CSSProperties}
              />
            ))}
          </div>
        </div>
      ))}
      {!introduces && text}
    </div>
  );
}
