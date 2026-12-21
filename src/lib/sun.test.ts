import { describe, expect, it } from 'vitest';
import { atDubaiMinutes, clock, daytime, dubaiMinutes, sunPosition } from './sun';

/** The minute (Dubai time) at which the sun's upper edge crosses the horizon. */
function crossing(day: string, from: number, to: number) {
  const noon = new Date(`${day}T08:00:00Z`);
  const edge = -0.833; // refraction and the radius of the disc
  for (let minute = from; minute < to; minute++) {
    const before = sunPosition(atDubaiMinutes(noon, minute)).altitude > edge;
    const after = sunPosition(atDubaiMinutes(noon, minute + 1)).altitude > edge;
    if (before !== after) return minute;
  }
  throw new Error('The sun did not cross the horizon');
}

describe('the sun over Dubai', () => {
  it('rises and sets when the almanac says, in winter and in summer', () => {
    // timeanddate.com for Dubai: 21 December 07:00 and 17:34, 21 June 05:29 and 19:12.
    expect(Math.abs(crossing('2026-12-21', 300, 600) - 420)).toBeLessThanOrEqual(2);
    expect(Math.abs(crossing('2026-12-21', 900, 1200) - 1054)).toBeLessThanOrEqual(2);
    expect(Math.abs(crossing('2026-06-21', 240, 600) - 329)).toBeLessThanOrEqual(2);
    expect(Math.abs(crossing('2026-06-21', 900, 1300) - 1152)).toBeLessThanOrEqual(2);
  });

  it('stands almost overhead at noon in June and far lower in December', () => {
    const june = sunPosition(new Date('2026-06-21T08:21:00Z'));
    const december = sunPosition(new Date('2026-12-21T08:17:00Z'));
    expect(june.altitude).toBeGreaterThan(87);
    expect(december.altitude).toBeCloseTo(41.4, 0);
    expect(december.azimuth).toBeCloseTo(180, -1);
  });

  it('sets in the south-west in December and in the north-west in June', () => {
    expect(sunPosition(new Date('2026-12-21T13:34:00Z')).azimuth).toBeCloseTo(244, -1);
    expect(sunPosition(new Date('2026-06-21T15:12:00Z')).azimuth).toBeCloseTo(296, -1);
  });
});

describe('the clock in Dubai', () => {
  it('is four hours ahead of UTC, also across midnight', () => {
    expect(clock(dubaiMinutes(new Date('2026-12-20T18:40:00Z')))).toBe('22:40');
    expect(clock(dubaiMinutes(new Date('2026-12-20T21:05:00Z')))).toBe('01:05');
  });

  it('finds another time on the same day', () => {
    const evening = new Date('2026-12-20T21:05:00Z'); // 01:05 on the 21st
    expect(atDubaiMinutes(evening, 720).toISOString()).toBe('2026-12-21T08:00:00.000Z');
  });

  it('names the time of day by the sun and not by the hour', () => {
    expect(daytime(sunPosition(new Date('2026-12-20T18:40:00Z')))).toBe('night');
    expect(daytime(sunPosition(new Date('2026-12-21T13:20:00Z')))).toBe('sunset');
    expect(daytime(sunPosition(new Date('2026-12-21T02:45:00Z')))).toBe('dawn');
    expect(daytime(sunPosition(new Date('2026-12-21T08:17:00Z')))).toBe('noon');
  });
});
