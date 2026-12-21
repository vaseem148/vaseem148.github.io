/** Where the sun stands over Dubai. The formulas are NOAA's solar calculator, good to a fraction of a degree. */

export const DUBAI = { latitude: 25.2048, longitude: 55.2708, offsetMinutes: 240 } as const;

const DAY = 86_400_000;
const rad = Math.PI / 180;

export interface SunPosition {
  /** Degrees above the horizon; negative at night. */
  altitude: number;
  /** Degrees clockwise from north. */
  azimuth: number;
}

export function sunPosition(
  date: Date,
  latitude: number = DUBAI.latitude,
  longitude: number = DUBAI.longitude,
): SunPosition {
  const century = (date.getTime() / DAY + 2440587.5 - 2451545) / 36525;
  const meanLongitude = (280.46646 + century * (36000.76983 + century * 0.0003032)) % 360;
  const anomaly = 357.52911 + century * (35999.05029 - 0.0001537 * century);
  const eccentricity = 0.016708634 - century * (0.000042037 + 0.0000001267 * century);
  const centre =
    Math.sin(anomaly * rad) * (1.914602 - century * (0.004817 + 0.000014 * century)) +
    Math.sin(2 * anomaly * rad) * (0.019993 - 0.000101 * century) +
    Math.sin(3 * anomaly * rad) * 0.000289;
  const node = (125.04 - 1934.136 * century) * rad;
  const apparent = (meanLongitude + centre - 0.00569 - 0.00478 * Math.sin(node)) * rad;
  const tilt =
    (23 +
      (26 + (21.448 - century * (46.815 + century * (0.00059 - century * 0.001813))) / 60) / 60 +
      0.00256 * Math.cos(node)) *
    rad;
  const declination = Math.asin(Math.sin(tilt) * Math.sin(apparent));

  const y = Math.tan(tilt / 2) ** 2;
  const equationOfTime =
    (4 / rad) *
    (y * Math.sin(2 * meanLongitude * rad) -
      2 * eccentricity * Math.sin(anomaly * rad) +
      4 * eccentricity * y * Math.sin(anomaly * rad) * Math.cos(2 * meanLongitude * rad) -
      0.5 * y * y * Math.sin(4 * meanLongitude * rad) -
      1.25 * eccentricity * eccentricity * Math.sin(2 * anomaly * rad));

  const utcMinutes = (date.getTime() % DAY) / 60_000;
  const solarMinutes = (utcMinutes + equationOfTime + 4 * longitude + 2880) % 1440;
  const hourAngle = (solarMinutes / 4 - 180) * rad;
  const lat = latitude * rad;

  const sinAltitude =
    Math.sin(lat) * Math.sin(declination) +
    Math.cos(lat) * Math.cos(declination) * Math.cos(hourAngle);
  const altitude = Math.asin(Math.min(1, Math.max(-1, sinAltitude)));
  const azimuth = Math.atan2(
    -Math.sin(hourAngle) * Math.cos(declination),
    Math.sin(declination) * Math.cos(lat) -
      Math.cos(declination) * Math.sin(lat) * Math.cos(hourAngle),
  );
  return { altitude: altitude / rad, azimuth: (azimuth / rad + 360) % 360 };
}

/** Minutes since midnight on a clock in Dubai (no summer time there). */
export function dubaiMinutes(date: Date): number {
  return (date.getTime() / 60_000 + DUBAI.offsetMinutes) % 1440;
}

/** The moment at which a clock in Dubai shows `minutes`, on the same Dubai day as `date`. */
export function atDubaiMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + (minutes - dubaiMinutes(date)) * 60_000);
}

export function clock(minutes: number): string {
  const whole = Math.floor(((minutes % 1440) + 1440) % 1440);
  const two = (n: number) => String(n).padStart(2, '0');
  return `${two(Math.floor(whole / 60))}:${two(whole % 60)}`;
}

export type Daytime = 'night' | 'dawn' | 'morning' | 'noon' | 'afternoon' | 'sunset' | 'dusk';

export function daytime({ altitude, azimuth }: SunPosition): Daytime {
  const rising = azimuth < 180;
  if (altitude < -8) return 'night';
  if (altitude < -0.8) return rising ? 'dawn' : 'dusk';
  if (altitude < 7) return rising ? 'morning' : 'sunset';
  if (altitude > 34 || (azimuth > 160 && azimuth < 200)) return 'noon';
  return rising ? 'morning' : 'afternoon';
}

/** Below this altitude the page shows light text on a dark sky. */
export const DARK_BELOW = 7;
