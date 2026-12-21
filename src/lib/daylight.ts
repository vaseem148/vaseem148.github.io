import { DARK_BELOW, atDubaiMinutes, dubaiMinutes, sunPosition, type SunPosition } from './sun';

export interface Daylight {
  /** Minutes since midnight in Dubai. */
  minutes: number;
  sun: SunPosition;
  /** True while the page shows the present, false while the visitor has chosen another hour. */
  live: boolean;
}

const at = (minutes: number, live: boolean): Daylight => ({
  minutes,
  live,
  sun: sunPosition(atDubaiMinutes(new Date(), minutes)),
});

// The server and the first paint agree on one hour; the browser corrects it as soon as it runs.
const FIRST: Daylight = { minutes: 1080, live: true, sun: { altitude: -6, azimuth: 247 } };

let state = FIRST;
const listeners = new Set<() => void>();

function publish(next: Daylight) {
  state = next;
  if (typeof document !== 'undefined')
    document.documentElement.dataset.sky = next.sun.altitude < DARK_BELOW ? 'night' : 'day';
  for (const listener of listeners) listener();
}

export const daylight = {
  get: () => state,
  first: () => FIRST,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  choose: (minutes: number) => publish(at(((minutes % 1440) + 1440) % 1440, false)),
  now: () => publish(at(dubaiMinutes(new Date()), true)),
};
