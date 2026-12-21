'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { UI, type Locale } from '@/content/ui';
import { daylight } from '@/lib/daylight';
import { atDubaiMinutes, clock, daytime, sunPosition } from '@/lib/sun';

const WIDTH = 330;
const HORIZON = 36;
const x = (minutes: number) => (minutes / 1440) * WIDTH;
const y = (altitude: number) => HORIZON - (altitude > 0 ? altitude * 0.36 : altitude * 0.14);

const never = () => () => {};

/** The day as the path of the sun over Dubai. Dragging along it moves the sun over the city. */
export function Hour({ locale }: { locale: Locale }) {
  const t = UI[locale].time;
  const { minutes, sun, live } = useSyncExternalStore(
    daylight.subscribe,
    daylight.get,
    daylight.first,
  );
  // The server does not know which day it will be, so the path is drawn in the browser.
  const here = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  const [above, below] = useMemo(() => {
    if (!here) return ['', ''];
    const today = new Date();
    const parts = ['', ''];
    let last = -1;
    for (let m = 0; m <= 1440; m += 12) {
      const { altitude } = sunPosition(atDubaiMinutes(today, Math.min(m, 1439.9)));
      const part = altitude > 0 ? 0 : 1;
      parts[part] += `${part === last ? 'L' : 'M'}${x(m).toFixed(1)} ${y(altitude).toFixed(1)}`;
      last = part;
    }
    return parts;
  }, [here]);

  const says = t.names[daytime(sun)];
  return (
    <div className="hour">
      <svg viewBox={`0 0 ${WIDTH} 50`} aria-hidden>
        <path className="horizon" d={`M0 ${HORIZON}H${WIDTH}`} />
        <path className="path" d={above} />
        <path className="path below" d={below} />
        <circle
          className={sun.altitude < -0.8 ? 'sun down' : 'sun'}
          cx={x(minutes).toFixed(1)}
          cy={y(sun.altitude).toFixed(1)}
          r="7"
        />
      </svg>
      <input
        type="range"
        min={0}
        max={1439}
        step={1}
        value={Math.floor(minutes)}
        aria-label={t.label}
        aria-valuetext={`${clock(minutes)}, ${says}`}
        onChange={(event) => daylight.choose(Number(event.target.value))}
      />
      <div className="says">
        <span>
          <b dir="ltr">{clock(minutes)}</b> {t.inDubai}
          {locale === 'ar' ? '، ' : ', '}
          {says}
        </span>
        <button type="button" hidden={live} onClick={() => daylight.now()}>
          {t.now}
        </button>
      </div>
    </div>
  );
}
