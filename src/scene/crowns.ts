import { FLOOR, LOBBY, QUAY, TOWERS, type Slug } from '@/lib/towers';
import type { Anchors, Lamp } from './model';
import { Shape, type Vec } from './shape';

/** What makes the outline of each tower its own. Every crown says what the project does. */
export function crown(
  slug: Slug,
  m: Shape,
  top: { x: number; z: number; w: number; d: number },
  y: number,
  anchors: Anchors,
  lamps: Lamp[],
) {
  const { x, z, w, d } = top;
  const box = (dx: number, dz: number, bw: number, bh: number, bd: number, colour = '#b9b4aa') =>
    m.box(x + dx, y, z + dz, bw, bh, bd, colour);

  switch (slug) {
    case 'sakan': {
      // Green terraces where the house steps back.
      const green = ['#5f7a4a', '#6e8a52', '#4f6b41'];
      TOWERS.sakan.blocks.slice(0, 2).forEach((b, level) => {
        const h = QUAY + LOBBY + (b.from + b.floors) * FLOOR + 0.3;
        const high = (i: number) => 0.24 + ((i * 7 + level) % 3) * 0.13;
        for (let i = 0; i < b.w * 2; i++)
          m.box(
            b.x - b.w / 2 + 0.25 + i * 0.5,
            h,
            b.z + b.d / 2 - 0.2,
            0.42,
            high(i),
            0.34,
            green[i % 3],
          );
        for (let i = 0; i < b.d * 2 - 1; i++)
          m.box(
            b.x - b.w / 2 + 0.2,
            h,
            b.z - b.d / 2 + 0.3 + i * 0.5,
            0.34,
            high(i + 1),
            0.42,
            green[(i + 1) % 3],
          );
      });
      box(0.4, -0.6, 1.2, 0.8, 1);
      break;
    }
    case 'rihla': {
      // A lateen sail, as the dhows on the creek carry it.
      m.bar([x - 0.6, y, z - 0.2], [x - 0.6, y + 6.4, z - 0.2], 0.1, 0.06, '#7a5a3e');
      const foot: Vec = [x - 2.3, y + 0.8, z - 0.1];
      const peak: Vec = [x + 1.2, y + 8, z - 0.3];
      const sheet: Vec = [x + 2.1, y + 0.9, z - 0.1];
      m.bar(foot, peak, 0.08, 0.05, '#7a5a3e');
      const steps = 8;
      const on = (u: number, v: number): Vec => {
        const belly = Math.sin(v * Math.PI) * (1 - u) * 1.1 * (0.4 + u);
        const at = (k: number) => {
          const a = foot[k] + (peak[k] - foot[k]) * u;
          const b = sheet[k] + (peak[k] - sheet[k]) * u;
          return a + (b - a) * v;
        };
        return [at(0), at(1), at(2) + belly];
      };
      for (let i = 0; i < steps; i++)
        for (let j = 0; j < steps; j++)
          m.quad(
            on(i / steps, j / steps),
            on(i / steps, (j + 1) / steps),
            on((i + 1) / steps, (j + 1) / steps),
            on((i + 1) / steps, j / steps),
            '#f4ead8',
            0.34,
          );
      break;
    }
    case 'muzayada':
      box(1.2, -0.4, 1.5, 0.9, 1.1);
      box(-1, -0.6, 0.8, 0.6, 0.8);
      break;
    case 'binaya': {
      // A wind tower. It caught the breeze and led it down into the house.
      box(0.4, -0.2, 1.9, 4.3, 1.9, '#cfae82');
      for (let i = 0; i < 3; i++) {
        m.box(x - 0.16 + i * 0.56, y + 2.1, z + 0.76, 0.3, 1.7, 0.04, '#4b3a28');
        m.box(x - 0.56, y + 2.1, z - 0.76 + i * 0.56, 0.04, 1.7, 0.3, '#4b3a28');
      }
      for (const h of [1.7, 3.95])
        for (const s of [-0.1, 0.9]) m.box(x + s, y + h, z - 0.2, 0.09, 0.09, 2.7, '#6b4f33');
      break;
    }
    case 'sayyara': {
      // The ramp on which the cars drive up.
      const [cx, cz, r] = [x + w / 2 + 1.1, z + d / 2 - 1.6, 2.1];
      m.bar([cx, QUAY, cz], [cx, y, cz], r * 0.62, r * 0.62, '#ffd2a0', 18, 0.3);
      for (let i = 0; i <= 9; i++) {
        const level = QUAY + 0.5 + i * 0.96;
        m.bar([cx, level, cz], [cx, level + 0.34, cz], r, r, '#eceae5', 22);
      }
      box(-0.6, -0.8, 1.6, 0.7, 1.2);
      break;
    }
    case 'safha':
      for (const h of [-3.4, -0.3]) m.box(0, y + h, z - 0.6, 1.4, 0.16, 1.4, '#d8d5cc');
      break;
    case 'hyperseo':
      for (let i = 0; i < 5; i++)
        m.box(x - 1 + i * 0.5, y, z - 0.5, 0.08, 1.6 + i * 0.55, 0.08, '#8fa3a6');
      break;
    case 'radar': {
      box(0, -0.5, 2, 1, 2, '#8d857c');
      m.bar([x, y + 1, z - 0.5], [x, y + 3.1, z - 0.5], 0.26, 0.2, '#c9c4bb', 8);
      m.bar([x + 1.2, y, z - 1.2], [x + 1.2, y + 8, z - 1.2], 0.07, 0.03, '#b94a3c');
      for (const h of [2.4, 4.2, 6])
        m.box(x + 1.2, y + h, z - 1.2, 0.9 - h * 0.09, 0.05, 0.05, '#d8d4cb');
      anchors.dish = m.point([x, y + 3.6, z - 0.5]);
      lamps.push({
        at: m.point([x + 1.2, y + 8.1, z - 1.2]),
        colour: '#ff3b2e',
        size: 2.1,
        beat: -1.4,
      });
      break;
    }
    case 'nisba':
      // Three parts that make a whole, and a needle.
      [1.9, 2.8, 3.9].forEach((h, i) => box(-0.7 + i * 0.8, -0.4, 0.8, h, 0.8, '#d9d4ca'));
      m.bar([x + 0.9, y + 3.9, z - 0.4], [x + 0.9, y + 8, z - 0.4], 0.12, 0.02, '#e9e6df');
      lamps.push({
        at: m.point([x + 0.9, y + 8.1, z - 0.4]),
        colour: '#ff3b2e',
        size: 1.9,
        beat: -1.9,
      });
      break;
    case 'kashif': {
      // A wedge of dark glass that carries the searchlight.
      const [l, r, f, b] = [x - w / 2, x + w / 2, z + d / 2 - 0.5, z - d / 2];
      const dark = '#3a4248';
      m.quad([l, y, f], [r, y, f], [r, y + 3.6, b], [l, y + 3.6, b], dark);
      m.quad([r, y, b], [l, y, b], [l, y + 3.6, b], [r, y + 3.6, b], dark);
      m.triangle([l, y, b], [l, y, f], [l, y + 3.6, b], dark);
      m.triangle([r, y, f], [r, y, b], [r, y + 3.6, b], dark);
      m.bar([x, y + 3.4, b + 0.5], [x, y + 4.4, b + 0.5], 0.42, 0.34, '#cfd6da', 10);
      m.bar([x, y + 4.4, b + 0.5], [x, y + 4.9, b + 0.5], 0.3, 0.3, '#e8f4ff', 10, 2);
      anchors.light = m.point([x, y + 4.65, b + 0.5]);
      lamps.push({ at: anchors.light, colour: '#cfe6ff', size: 3.6, beat: 1 });
      break;
    }
    case 'qanat':
      // The bridges: straight from one side to the other.
      for (const floor of [4, 9]) {
        const h = QUAY + LOBBY + floor * FLOOR;
        m.box(0, h, 0.2, 3.2, 0.14, 1.1, '#cfd8d6');
        m.box(0, h + 0.14, 0.2, 3.2, 0.66, 0.8, '#8fe6df', 0.6);
        m.box(0, h + 0.8, 0.2, 3.2, 0.14, 1.1, '#cfd8d6');
        anchors.bridges.push({
          from: m.point([-1.6, h + 0.46, 0.8]),
          to: m.point([1.6, h + 0.46, 0.8]),
          colour: '#aef7ef',
        });
      }
      box(0, -0.4, 1.1, 0.9, 1.1);
      break;
    case 'mizan': {
      // A pair of scales, and always level.
      const brass = '#d0a548';
      box(0, -0.3, 2.6, 0.6, 2, '#cdb891');
      box(0, -0.3, 1.6, 1.1, 1.2, '#cdb891');
      const [px, pz, beam] = [x, z - 0.3, y + 6.2];
      m.bar([px, y + 1.1, pz], [px, beam + 0.5, pz], 0.2, 0.12, brass, 10, 0.12);
      m.bar([px, beam + 0.5, pz], [px, beam + 1.1, pz], 0.24, 0.03, brass, 10, 0.12);
      m.bar([px - 2.7, beam, pz], [px + 2.7, beam, pz], 0.11, 0.11, brass, 8, 0.12);
      for (const s of [-2.6, 2.6]) {
        const pan = beam - 2.9;
        for (const angle of [0.5, 2.6, 4.7])
          m.bar(
            [px + s, beam, pz],
            [px + s + Math.cos(angle) * 1.05, pan + 0.3, pz + Math.sin(angle) * 1.05],
            0.03,
            0.03,
            brass,
            3,
          );
        m.bar([px + s, pan, pz], [px + s, pan + 0.3, pz], 0.55, 1.12, brass, 18, 0.16);
      }
      break;
    }
    case 'majlis': {
      // A tent of woven wool: red, black and the white of the sheep.
      const wool = ['#9c3327', '#9c3327', '#efe4cf', '#2c2623', '#efe4cf', '#9c3327'];
      const [across, along] = [24, 8];
      const [wide, deep] = [w - 0.3, d - 0.4];
      const on = (i: number, j: number): Vec => {
        const [u, v] = [i / across, j / along];
        // Three poles hold the cloth up, and it hangs between them.
        const poles = Math.abs(Math.cos(u * Math.PI * 3 - Math.PI / 2)) ** 1.6;
        const roof = (1 - Math.abs(2 * v - 1)) ** 0.8;
        return [x + (u - 0.5) * wide, y + 2.5 + roof * (1.7 + 1.5 * poles), z + (v - 0.5) * deep];
      };
      for (let i = 0; i < across; i++)
        for (let j = 0; j < along; j++)
          m.quad(
            on(i, j + 1),
            on(i + 1, j + 1),
            on(i + 1, j),
            on(i, j),
            wool[i % wool.length],
            0.1,
          );
      for (const u of [1 / 6, 1 / 2, 5 / 6]) {
        const at = x + (u - 0.5) * wide;
        m.bar([at, y, z], [at, y + 6.05, z], 0.07, 0.05, '#7a5a3e', 5);
      }
      for (let i = 0; i <= 6; i++)
        for (const s of [-0.5, 0.5]) {
          const at = x + (i / 6 - 0.5) * wide;
          m.bar([at, y, z + s * deep], [at, y + 2.5, z + s * deep], 0.05, 0.05, '#7a5a3e', 4);
        }
      // Cushions around the sides.
      m.box(x, y, z - 1.4, 4.6, 0.7, 0.7, '#8c2f26');
      for (const s of [-2, 2]) m.box(x + s, y, z - 0.2, 0.7, 0.7, 2.2, '#8c2f26');
      break;
    }
    case 'sira': {
      // Lines that are marked in yellow, and the pen that did it.
      const yellow = '#ffd92e';
      const stroke = (floor: number, from: number, columns: number) => {
        const h = QUAY + LOBBY + floor * FLOOR - 0.1;
        const left = x - w / 2 + from;
        m.box(left + columns / 2, h, z + d / 2 + 0.03, columns, 0.42, 0.12, yellow, 0.42);
        // A stroke that begins at the edge goes around it.
        if (from === 0) m.box(x - w / 2 - 0.03, h, z, 0.12, 0.42, d + 0.18, yellow, 0.42);
      };
      stroke(14, 0, 4);
      stroke(13, 1, 3);
      stroke(9, 0, 5);
      stroke(5, 1, 4);
      const tip: Vec = [x - 0.9, y + 0.5, z - 0.2];
      const pen = (t: number): Vec => [tip[0] + 2.3 * t, tip[1] + 5.9 * t, tip[2]];
      m.bar(tip, pen(0.13), 0.12, 0.34, '#2a3350', 8);
      m.bar(pen(0.13), pen(0.72), 0.52, 0.52, yellow, 14, 0.3);
      m.bar(pen(0.72), pen(1), 0.56, 0.5, '#24304f', 14);
      break;
    }
    case 'makhzan': {
      // Containers from the port, and the crane that puts them down.
      const paint = ['#d98a2b', '#2f7d62', '#a9452f', '#e6dcc4', '#34677f'];
      const bay = (i: number) => x - 4.4 + i * 2.2;
      [3, 2, 3, 1, 2].forEach((high, i) => {
        for (let level = 0; level < high; level++)
          for (const row of [0, 1]) {
            const colour = paint[(i * 2 + level + row * 3) % paint.length];
            m.box(bay(i), y + level * 1.16, z - 0.7 - row * 1.9, 2.05, 1.1, 1.65, colour);
          }
      });
      const red = '#c9482f';
      for (const s of [-5.6, 5.6])
        for (const foot of [-3.4, 1.4])
          m.bar([x + s, y, z + foot], [x + s, y + 6.2, z - 1], 0.16, 0.13, red, 4);
      m.box(x, y + 6, z - 1, 12.2, 0.55, 0.6, red);
      m.box(bay(3), y + 5.4, z - 1, 1.1, 0.6, 1.1, '#f0efe9');
      for (const s of [-0.8, 0.8])
        m.bar([bay(3), y + 5.4, z - 1], [bay(3) + s, y + 4.1, z - 1], 0.03, 0.03, '#4a5154', 3);
      m.box(bay(3), y + 3, z - 1, 2.05, 1.1, 1.65, paint[0]);
      break;
    }
    case 'ratib':
      // One salary on the other: every stack is higher than the one before. The pale house below them stands
      // behind the letters of the sign, so that they can be read by day.
      box(0, -0.4, 5.8, 3.7, 3.6, '#f4f0fb');
      [5, 8, 12].forEach((coins, i) => {
        const [cx, cz] = [x - 1.95 + i * 1.95, z - 0.2 - (i % 2) * 0.5];
        for (let n = 0; n < coins; n++) {
          const at = cx + ((n * 5 + i * 3) % 4) * 0.035;
          const low = y + 3.7 + n * 0.4;
          const gold = n % 2 ? '#e3b44e' : '#bd8a2a';
          m.bar([at, low, cz], [at, low + 0.35, cz], 0.94, 0.94, gold, 18, 0.14);
        }
      });
      break;
    case 'daftar': {
      // The double line that is drawn under a final sum lies level on both sides.
      const [left, right] = TOWERS.daftar.blocks;
      const wide = right.x - left.x + right.w + 1.2;
      const [debit, credit] = ['#d97a2b', '#3e74d6'];
      m.box(0, y + 0.3, z, wide, 0.6, d + 0.5, debit, 0.7);
      m.box(0, y + 1.4, z, wide, 0.6, d + 0.5, credit, 0.8);
      for (let i = 0; i <= 8; i++)
        m.box((i / 8 - 0.5) * (wide - 0.6), y + 0.9, z + d / 2 - 0.2, 0.12, 0.5, 0.12, '#5d6468');
      // Every transfer is written twice: taken from one side, given to the other.
      const [from, to] = [left.x + left.w / 2, right.x - right.w / 2];
      for (const floor of [5, 11, 16, 23, 29]) {
        const h = QUAY + LOBBY + floor * FLOOR;
        m.bar([from, h, z + 1.2], [to, h, z + 1.2], 0.07, 0.07, '#e9dccb', 6, 0.5);
        m.box(from + 0.1, h - 0.25, z + 1.2, 0.2, 0.5, 0.5, debit, 0.9);
        m.box(to - 0.1, h - 0.25, z + 1.2, 0.2, 0.5, 0.5, credit, 1.1);
        anchors.bridges.push({
          from: m.point([from, h, z + 1.3]),
          to: m.point([to, h, z + 1.3]),
          colour: '#ffd9a8',
        });
      }
      break;
    }
    case 'nida': {
      // A microphone over the city. Its red light says that it listens.
      const orange = '#ff8a4c';
      const [cz, head] = [z - 0.4, y + 10.6];
      box(0, -0.4, 5.6, 4, 3.4, '#f1f4f7');
      m.bar([x, y + 4, cz], [x, head - 2.5, cz], 0.65, 1.15, '#3a4550', 18);
      m.bar([x, head - 2.5, cz], [x, head - 1.7, cz], 1.5, 1.9, orange, 22, 0.8);
      ball(m, [x, head, cz], 2.35, ['#dfe5ea', '#9aa6b1']);
      m.bar([x - 6.2, head, cz], [x + 6.2, head, cz], 0.05, 0.05, '#7d8893', 4);
      // Its waves, one after the other.
      [4.1, 5.2, 6.3].forEach((r, wave) => {
        const reach = 0.72 - wave * 0.05;
        const steps = 10;
        for (const s of [-1, 1]) {
          const on = (i: number): Vec => {
            const angle = ((i / steps) * 2 - 1) * reach;
            return [x + s * Math.cos(angle) * r, head + Math.sin(angle) * r, cz];
          };
          for (let i = 0; i < steps; i++) m.bar(on(i), on(i + 1), 0.13, 0.13, orange, 5, 0.7);
          for (const i of [1, 5, 9])
            lamps.push({ at: m.point(on(i)), colour: orange, size: 1.9, beat: -1 + wave * 0.16 });
        }
      });
      lamps.push({ at: m.point([x, head + 2.6, cz]), colour: '#ff3b2e', size: 3, beat: -1.3 });
      break;
    }
    case 'masroof': {
      // Torn off at the top, as every receipt is. At its foot stands the bar code.
      const paper = '#fbf5ee';
      const tear = (from: Vec, along: Vec, out: Vec, teeth: number, wide: number) => {
        const at = (u: number, h: number, thick: number): Vec => [
          from[0] + along[0] * u - out[0] * thick,
          y + 0.1 + h,
          from[2] + along[2] * u - out[2] * thick,
        ];
        for (let i = 0; i < teeth; i++) {
          const [a, b, c] = [i * wide, (i + 0.5) * wide, (i + 1) * wide];
          m.triangle(at(a, 0, 0), at(c, 0, 0), at(b, 1.7, 0), paper, 0.16);
          m.triangle(at(c, 0, 0.16), at(a, 0, 0.16), at(b, 1.7, 0.16), paper, 0.16);
          m.quad(at(a, 0, 0.16), at(a, 0, 0), at(b, 1.7, 0), at(b, 1.7, 0.16), paper, 0.16);
          m.quad(at(b, 1.7, 0.16), at(b, 1.7, 0), at(c, 0, 0), at(c, 0, 0.16), paper, 0.16);
        }
      };
      const [l, r, f, b] = [x - w / 2, x + w / 2, z + d / 2, z - d / 2];
      tear([l, 0, f], [1, 0, 0], [0, 0, 1], 5, w / 5);
      tear([l, 0, b], [0, 0, 1], [-1, 0, 0], 2, d / 2);
      tear([r, 0, f], [0, 0, -1], [1, 0, 0], 2, d / 2);
      tear([r, 0, b], [-1, 0, 0], [0, 0, -1], 5, w / 5);
      // The sum, with a line above and below it.
      for (const floor of [8, 9])
        m.box(x, QUAY + LOBBY + floor * FLOOR + 0.02, f + 0.03, w, 0.26, 0.12, '#f0506e', 0.5);
      m.box(x, QUAY + 0.2, f + 0.5, 7.4, 1.25, 0.08, paper, 0.3);
      let at = x - 3.3;
      for (const bar of [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2]) {
        m.box(at + bar * 0.05, QUAY + 0.34, f + 0.56, bar * 0.1, 0.96, 0.06, '#26222a');
        at += bar * 0.1 + 0.15;
      }
      break;
    }
    case 'thaman': {
      // The price tag of the shelf below.
      const yellow = '#ffd21f';
      const [low, high, front, thick] = [y + 4.2, y + 8.4, z + 0.2, 0.4];
      box(0, -0.4, 7, 3.7, 4.4, '#eef1f4');
      for (const s of [-1.8, 2.6])
        m.bar([x + s, y + 3.7, z], [x + s, low + 0.3, z], 0.16, 0.16, '#39424c', 6);
      const middle = (low + high) / 2;
      const edge: [number, number][] = [
        [x - 5, middle],
        [x - 3.2, low],
        [x + 4.4, low],
        [x + 4.4, high],
        [x - 3.2, high],
      ];
      edge.forEach(([ax, ay], i) => {
        const [bx, by] = edge[(i + 1) % edge.length];
        const centre: [number, number] = [x + 0.5, middle];
        m.triangle([...centre, front], [ax, ay, front], [bx, by, front], yellow, 0.75);
        const back = front - thick;
        m.triangle([...centre, back], [bx, by, back], [ax, ay, back], yellow, 0.75);
        m.quad([ax, ay, back], [bx, by, back], [bx, by, front], [ax, ay, front], '#d8ad12', 0.3);
      });
      m.bar([x - 3.7, middle, front], [x - 3.7, middle, front + 0.04], 0.42, 0.42, '#39424c', 14);
      price(m, [x - 2.5, low + 0.75, front + 0.03], '2495');
      break;
    }
  }
}

/** A round head of woven wire. */
function ball(m: Shape, [x, y, z]: Vec, radius: number, [one, two]: [string, string]) {
  const [rings, sides] = [12, 22];
  const on = (r: number, i: number): Vec => {
    const [a, b] = [(r / rings) * Math.PI, (i / sides) * Math.PI * 2];
    const wide = Math.sin(a) * radius;
    return [x + Math.sin(b) * wide, y - Math.cos(a) * radius, z + Math.cos(b) * wide];
  };
  for (let r = 0; r < rings; r++)
    for (let i = 0; i < sides; i++)
      m.quad(on(r, i), on(r, i + 1), on(r + 1, i + 1), on(r + 1, i), (r + i) % 2 ? one : two, 0.22);
}

/** Four digits as an electronic label shows them; the last two are small, as prices are written. */
function price(m: Shape, [x, y, z]: Vec, digits: string) {
  // The seven bars of each digit: top, right above, right below, bottom, left below, left above, middle.
  const bars: Record<string, string> = {
    2: '1101101',
    4: '0110011',
    5: '1011011',
    9: '1111011',
  };
  let left = x;
  [...digits].forEach((digit, i) => {
    const size = i < 2 ? 1 : 0.56;
    const [wide, high, t] = [1.15 * size, 2.7 * size, 0.3 * size];
    const foot = y + 2.7 - high;
    const half = high / 2;
    const place: [number, number, number, number][] = [
      [wide / 2, high - t, wide, t],
      [wide - t / 2, half, t, half],
      [wide - t / 2, 0, t, half],
      [wide / 2, 0, wide, t],
      [t / 2, 0, t, half],
      [t / 2, half, t, half],
      [wide / 2, half - t / 2, wide, t],
    ];
    place.forEach(([dx, dy, w, h], bar) => {
      if (bars[digit][bar] === '1') m.box(left + dx, foot + dy, z, w, h, 0.05, '#1f262e');
    });
    left += wide + 0.5 * size + (i === 1 ? 0.12 : 0);
  });
}

/** The dish turns, so it is a mesh of its own around its centre. */
export function dish() {
  const m = new Shape();
  const [rings, sides, radius] = [5, 20, 1.7];
  const on = (r: number, i: number): Vec => {
    const angle = (i / sides) * Math.PI * 2;
    const s = (r / rings) * radius;
    return [Math.cos(angle) * s, Math.sin(angle) * s, 0.34 * (s / radius) ** 2 * radius - 0.3];
  };
  for (let r = 0; r < rings; r++)
    for (let i = 0; i < sides; i++)
      m.quad(on(r, i), on(r + 1, i), on(r + 1, i + 1), on(r, i + 1), '#e9e6df', 0.14);
  m.bar([0, 0, -0.3], [0, 0, 1], 0.05, 0.04, '#8d857c', 5);
  m.box(0, -0.12, 1, 0.22, 0.24, 0.2, '#b94a3c');
  m.bar([0, 0, -0.35], [0, -0.7, -0.2], 0.12, 0.16, '#c9c4bb', 6);
  return m.build();
}
