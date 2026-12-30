import { FLOOR, LOBBY, QUAY, TOWERS, type Slug } from '@/lib/towers';
import type { Anchors, Lamp } from './model';
import { along, Shape, soften, type Vec } from './shape';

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
      const [l, r, f, b, foot] = [x - w / 2, x + w / 2, z + d / 2, z - d / 2, y + 0.1];
      torn(m, [l, foot, f], [1, 0, 0], [0, 0, 1], [5, w / 5, 1.7], paper);
      torn(m, [l, foot, b], [0, 0, 1], [-1, 0, 0], [2, d / 2, 1.7], paper);
      torn(m, [r, foot, f], [0, 0, -1], [1, 0, 0], [2, d / 2, 1.7], paper);
      torn(m, [r, foot, b], [-1, 0, 0], [0, 0, -1], [5, w / 5, 1.7], paper);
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
      board(m, edge, front, thick, [yellow, '#d8ad12'], 0.75);
      m.bar([x - 3.7, middle, front], [x - 3.7, middle, front + 0.04], 0.42, 0.42, '#39424c', 14);
      price(m, [x - 2.5, low + 0.75, front + 0.03], '2495');
      break;
    }
    case 'sanad': {
      // What the bot says, and the thread that ties it to the sentence it was taken from.
      const [white, ink, marker] = ['#f6f9fd', '#2c4b78', '#ffcb2e'];
      const [low, front, left, wall] = [y + 3.4, z + 0.6, x - w / 2 - 0.3, z + d / 2];
      box(0, -0.6, 3.7, 2.5, 1.5, '#dce7f6');
      for (const s of [-1, 1.4])
        m.bar([x + s, y + 2.4, z], [x + s, low + 0.3, z], 0.13, 0.13, ink, 6);
      const round = (cx: number, cy: number, from: number): [number, number][] =>
        [0, 1, 2, 3, 4].map((i) => {
          const angle = (from + i / 16) * Math.PI * 2;
          return [cx + Math.cos(angle) * 1.1, cy + Math.sin(angle) * 1.1];
        });
      const [near, far, foot, head] = [left - 0.2, left + 7, low, low + 4];
      board(
        m,
        [
          ...round(near + 1.1, foot + 1.1, 0.5),
          ...round(far - 1.1, foot + 1.1, 0.75),
          ...round(far - 1.1, head - 1.1, 0),
          ...round(near + 1.1, head - 1.1, 0.25),
        ],
        front,
        0.5,
        [white, '#c3d2e8'],
        0.6,
      );
      const tail: [number, number][] = [
        [far - 1.1, low - 1.1],
        [far - 1.5, low + 0.4],
        [far - 3.1, low + 0.2],
      ];
      board(m, tail, front, 0.5, [white, '#c3d2e8'], 0.6);
      [5.4, 4.2].forEach((long, i) =>
        m.box(left + 0.5 + long / 2, low + 2.9 - i * 0.8, front + 0.03, long, 0.34, 0.06, ink),
      );
      m.box(left + 2.8, low + 1.02, front + 0.03, 5.6, 0.8, 0.06, marker, 1);
      m.box(left + 2.6, low + 1.25, front + 0.07, 4.2, 0.34, 0.06, ink);
      // The page stands beside the entrance. The same sentence is marked on it.
      const [paper, line] = [wall + 1.7, QUAY + 1.75];
      m.box(left + 1.35, QUAY, paper, 3, 3.5, 0.12, white, 0.3);
      [0.5, 0.95, 1.4, 2.3, 2.75].forEach((h, i) =>
        m.box(
          left + 1.25 - (i % 2) * 0.2,
          QUAY + h,
          paper + 0.08,
          2.3 - (i % 2) * 0.4,
          0.14,
          0.05,
          ink,
        ),
      );
      m.box(left + 1.35, line - 0.05, paper + 0.08, 2.7, 0.42, 0.06, marker, 1);
      const thread: Vec[] = [
        [left, line + 0.16, paper + 0.12],
        [left, line + 1.6, wall + 0.3],
        [left, y + 0.4, wall + 0.3],
        [left, low + 1.42, front + 0.12],
      ];
      wire(m, thread, 0.075, marker, 1.4);
      anchors.ways.push({
        points: thread.map((p) => m.point(p)),
        colour: '#ffe9a0',
        sparks: 2,
        seconds: 6,
      });
      break;
    }
    case 'jawab': {
      // A voice, drawn as loud as it is. Its lights run from left to right while somebody speaks.
      const bars = [...TOWERS.jawab.blocks].sort((a, b) => a.x - b.x);
      bars.forEach((b, i) => {
        const h = QUAY + LOBBY + b.floors * FLOOR + 0.5;
        m.box(b.x, h, b.z, b.w + 0.1, 0.36, b.d + 0.1, '#ff5d47', 1.5);
        const at = m.point([b.x, h + 0.5, b.z + b.d / 2]);
        lamps.push({ at, colour: '#ff7a62', size: 1.9, beat: -1 - i * 0.12 });
      });
      m.box(x, y - 0.06, z + d / 2 - 0.25, 4, 0.12, 0.12, '#5d6468');
      break;
    }
    case 'sufra': {
      // The table is laid: a white cloth with a blue hem, and what is under the dome is still hot.
      const [cloth, blue, brass] = ['#f8f5ee', '#2b4fc0', '#d9a436'];
      const [wide, deep, flat] = [w + 0.4, d - 0.6, y + 2.8];
      m.box(x, flat, z, wide, 0.12, deep, cloth, 0.12);
      for (const sx of [-0.5, 0.5])
        for (const sz of [-0.5, 0.5])
          m.box(x + sx * (wide - 0.8), y, z + sz * (deep - 0.8), 0.24, 2.8, 0.24, '#7a5a3e');
      // It hangs down in folds.
      const hang = (from: Vec, side: Vec, out: Vec, length: number) => {
        const folds = Math.round(length / 0.45);
        const at = (i: number, drop: number): Vec => {
          const [u, thick] = [(i / folds) * length, drop && (i % 2 ? 0.26 : 0.04)];
          return [
            from[0] + side[0] * u + out[0] * thick,
            flat + 0.12 - drop,
            from[2] + side[2] * u + out[2] * thick,
          ];
        };
        for (let i = 0; i < folds; i++) {
          m.quad(at(i, 1.75), at(i + 1, 1.75), at(i + 1, 0), at(i, 0), cloth, 0.12);
          m.quad(at(i, 2.1), at(i + 1, 2.1), at(i + 1, 1.75), at(i, 1.75), blue, 0.3);
        }
      };
      const [l, r, f, b] = [x - wide / 2, x + wide / 2, z + deep / 2, z - deep / 2];
      hang([l, 0, f], [1, 0, 0], [0, 0, 1], wide);
      hang([l, 0, b], [0, 0, 1], [-1, 0, 0], deep);
      hang([r, 0, f], [0, 0, -1], [1, 0, 0], deep);
      const plate = flat + 0.12;
      m.bar([x, plate, z], [x, plate + 0.12, z], 2.2, 2.45, '#ffffff', 28, 0.2);
      m.bar([x, plate + 0.12, z], [x, plate + 0.2, z], 2.45, 2.45, blue, 28, 0.3);
      m.bar([x, plate + 0.2, z], [x, plate + 0.34, z], 1.86, 1.86, '#ffb347', 24, 2.4);
      ball(m, [x, plate + 0.34, z], 1.95, [brass, brass], 6);
      ball(m, [x, plate + 2.55, z], 0.32, [brass, brass]);
      for (const s of [-1, 1]) {
        const at = (h: number): Vec => [x + s * 2.95, plate + h, z + 0.7];
        m.bar(at(0), at(0.06), 0.3, 0.3, '#dfeaf5', 10, 0.2);
        m.bar(at(0.06), at(0.6), 0.05, 0.05, '#dfeaf5', 5, 0.2);
        m.bar(at(0.6), at(1.3), 0.16, 0.36, '#dfeaf5', 10, 0.35);
      }
      break;
    }
    case 'sama': {
      // An aircraft that has just left, and the line that it draws behind it.
      const [from, up, over, to]: Vec[] = [
        [x - 3.6, QUAY + 0.2, z + 3],
        [x - 6.4, y * 0.62, z + 1],
        [x - 4.6, y + 6.6, z],
        [x + 2.2, y + 7.4, z],
      ];
      const steps = 30;
      const trail = Array.from({ length: steps + 1 }, (_, i): Vec => {
        const [t, s] = [i / steps, 1 - i / steps];
        const on = (k: number) =>
          s * s * s * from[k] + 3 * s * s * t * up[k] + 3 * s * t * t * over[k] + t * t * t * to[k];
        return [on(0), on(1), on(2)];
      });
      trail.slice(1).forEach((p, i) => {
        const thick = (n: number) => 0.03 + 0.15 * (n / steps);
        m.bar(trail[i], p, thick(i), thick(i + 1), '#eef4fa', 6, 0.75);
      });
      box(0, -0.5, 4.2, 1.9, 1.5, '#eef4fa');
      m.bar([x + 1.7, y + 1.9, z - 0.7], [x + 1.7, y + 4.4, z - 0.7], 0.06, 0.03, '#b94a3c', 5);
      aircraft(m, lamps, to, 0.2);
      break;
    }
    case 'khayt': {
      // A reel of red thread. It runs down to the needle, and its seam goes around the house.
      const [red, dark, wood] = ['#cf1b36', '#a80f29', '#c28d58'];
      const [low, back] = [y + 2.2, z - 0.4];
      box(0, -0.4, 3.7, 2.2, 1.9, '#f5ecd9');
      const disc = (h: number) =>
        m.bar([x, low + h, back], [x, low + h + 0.45, back], 2, 2, wood, 26, 0.08);
      disc(0);
      for (let i = 0; i < 13; i++) {
        const [h, r] = [low + 0.45 + i * 0.25, 1.52 + (i % 2) * 0.06];
        m.bar([x, h, back], [x, h + 0.25, back], r, r, i % 2 ? red : dark, 26, 0.4);
      }
      disc(3.7);
      m.bar([x, low + 4.15, back], [x, low + 4.2, back], 0.5, 0.5, '#6d4a2b', 14);

      const [left, front] = [x - w / 2, z + d / 2];
      const seam = (floor: number) => QUAY + LOBBY + floor * FLOOR;
      for (const floor of [3, 6, 9]) {
        for (let i = 0; i < w; i++)
          m.box(left + i + 0.5, seam(floor) - 0.09, front + 0.03, 0.66, 0.19, 0.14, red, 0.7);
        for (let i = 0; i < d; i++)
          m.box(left - 0.03, seam(floor) - 0.09, front - i - 0.5, 0.14, 0.19, 0.66, red, 0.7);
      }
      const [eye, tip]: Vec[] = [
        [left - 2.9, QUAY + 8.4, front + 0.8],
        [left - 3.7, QUAY, front + 1.3],
      ];
      wire(
        m,
        soften(
          [
            [x - 1.55, low + 3.4, back + 0.3],
            [left - 0.75, y + 1.6, front - 0.4],
            [left - 0.3, seam(9), front + 0.1],
            [left - 1.3, seam(6.4), front + 0.5],
            eye,
            [left - 1.5, seam(5), front + 0.6],
            [left - 0.1, seam(3), front + 0.1],
          ],
          1.6,
        ),
        0.075,
        red,
        0.9,
      );
      // The needle, with a slit for the thread.
      const steel = '#e6ebf0';
      const on = (t: number, aside = 0): Vec => [
        tip[0] + (eye[0] - tip[0]) * t + aside,
        tip[1] + (eye[1] - tip[1]) * t,
        tip[2] + (eye[2] - tip[2]) * t,
      ];
      m.bar(on(0), on(0.94), 0.02, 0.15, steel, 8, 0.3);
      for (const s of [-0.15, 0.15]) {
        m.bar(on(0.94), on(0.97, s), 0.12, 0.08, steel, 6, 0.3);
        m.bar(on(0.97, s), on(1.05, s), 0.08, 0.08, steel, 6, 0.3);
        m.bar(on(1.05, s), on(1.08), 0.08, 0.1, steel, 6, 0.3);
      }
      break;
    }
    case 'barid': {
      // The post goes through tubes of glass, and a capsule that is stopped goes on where it was.
      const [low, high] = TOWERS.barid.blocks;
      const [glass, steel, signal] = ['#d5ece9', '#87949a', '#f0431c'];
      const flat = QUAY + LOBBY + low.floors * FLOOR + 0.12;
      const tube = (corners: Vec[], seconds: number, sparks: number) => {
        const way = soften(corners, 1.3);
        wire(m, way, 0.3, glass, 0.4, 10);
        // Rings of steel hold the pieces together.
        for (let i = 1; i < corners.length; i++) {
          const [a, b] = [corners[i - 1], corners[i]];
          for (const t of i === 1 ? [0.02, 0.5] : i === corners.length - 1 ? [0.5, 0.98] : [0.5]) {
            const at = (u: number): Vec => [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * u) as Vec;
            const half = 0.12 / Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
            m.bar(at(t - half), at(t + half), 0.4, 0.4, steel, 10);
          }
        }
        const points = way.map((p) => m.point(p));
        anchors.ways.push({ points, colour: '#ff8a4e', sparks, seconds });
      };
      box(-0.1, -0.7, 2.6, 2, 1.3, '#eef3f3');
      tube(
        [
          [low.x - 1.3, flat, 0.5],
          [low.x - 1.3, y + 4.6, 0.5],
          [high.x + 0.9, y + 4.6, 0.3],
          [high.x + 0.9, y, 0.3],
        ],
        7,
        3,
      );
      const joint = QUAY + LOBBY + 6 * FLOOR;
      tube(
        [
          [low.x + 0.5, flat, -0.4],
          [low.x + 0.5, joint, -0.4],
          [high.x - high.w / 2, joint, -0.4],
        ],
        3,
        1,
      );
      const [aside, street] = [high.x + high.w / 2 + 0.7, high.d / 2 + 2];
      tube(
        [
          [aside - 6.2, QUAY + 0.45, street],
          [aside, QUAY + 0.45, street],
          [aside, QUAY + 0.45, 0.6],
          [aside, joint + FLOOR / 2, 0.6],
          [high.x + high.w / 2, joint + FLOOR / 2, 0.6],
        ],
        7,
        2,
      );
      // The pillar box in which it begins.
      const box0: Vec = [aside - 6.4, QUAY, street];
      const up = (h: number): Vec => [box0[0], QUAY + h, box0[2]];
      m.bar(up(0), up(1.9), 0.62, 0.62, signal, 18, 0.35);
      m.bar(up(1.9), up(2.1), 0.74, 0.74, signal, 18, 0.35);
      m.bar(up(2.1), up(2.4), 0.7, 0.2, signal, 18, 0.35);
      m.box(box0[0], QUAY + 1.45, box0[2] + 0.6, 0.6, 0.1, 0.08, '#2a1a16');
      break;
    }
    case 'baqala': {
      // The awning over the goods, and on the roof a bag that is ready to go.
      const [beet, cream, kraft] = ['#a81f60', '#fdf5ee', '#cfa066'];
      const [left, front, top] = [x - w / 2, z + d / 2, QUAY + LOBBY + 0.02];
      const awning = (from: Vec, side: Vec, out: Vec, length: number) => {
        const stripes = Math.round(length / 0.56);
        const at = (i: number, reach: number, h: number): Vec => {
          const u = (i / stripes) * length;
          return [
            from[0] + side[0] * u + out[0] * reach,
            h,
            from[2] + side[2] * u + out[2] * reach,
          ];
        };
        for (let i = 0; i < stripes; i++) {
          const colour = i % 2 ? cream : beet;
          m.quad(
            at(i, 1.5, top - 0.62),
            at(i + 1, 1.5, top - 0.62),
            at(i + 1, 0, top),
            at(i, 0, top),
            colour,
            0.3,
          );
          m.quad(
            at(i, 1.5, top - 0.95),
            at(i + 1, 1.5, top - 0.95),
            at(i + 1, 1.5, top - 0.62),
            at(i, 1.5, top - 0.62),
            colour,
            0.3,
          );
        }
      };
      awning([left - 0.45, 0, front + 0.45], [1, 0, 0], [0, 0, 1], w + 0.9);
      awning([left - 0.45, 0, front - d - 0.45], [0, 0, 1], [-1, 0, 0], d + 0.9);
      const corner: Vec = [left - 0.45, top, front + 0.45];
      m.triangle(
        corner,
        [left - 1.95, top - 0.62, front + 0.45],
        [left - 0.45, top - 0.62, front + 1.95],
        beet,
        0.3,
      );
      ['#e4572e', '#f0b429', '#5f9e3f', '#c8304a', '#7f4b94'].forEach((fruit, i) => {
        const at = left + 0.8 + i * 1.35;
        m.box(at, QUAY, front + 1.25, 1.15, 0.5, 0.85, '#b38a57');
        for (let k = 0; k < 6; k++)
          m.box(
            at - 0.36 + (k % 3) * 0.36,
            QUAY + 0.48,
            front + 1.05 + (k % 2) * 0.36,
            0.3,
            0.26,
            0.3,
            fruit,
            0.25,
          );
      });

      box(0, -0.5, 5.4, 2.1, 2.2, '#fbeff5');
      const [low, high, wide, deep] = [y + 2.1, 3.7, 3.6, 2.1];
      const [bl, br, bf, bb] = [x - wide / 2, x + wide / 2, z - 0.5 + deep / 2, z - 0.5 - deep / 2];
      m.box(x, low, z - 0.5, wide, high, deep, kraft, 0.2);
      m.box(x, low + 0.9, z - 0.5, wide + 0.04, 0.95, deep + 0.04, beet, 0.5);
      const rim = low + high;
      torn(m, [bl, rim, bf], [1, 0, 0], [0, 0, 1], [9, wide / 9, 0.34], kraft);
      torn(m, [bl, rim, bb], [0, 0, 1], [-1, 0, 0], [5, deep / 5, 0.34], kraft);
      torn(m, [br, rim, bf], [0, 0, -1], [1, 0, 0], [5, deep / 5, 0.34], kraft);
      const middle = z - 0.5;
      for (const [dx, tilt, long] of [
        [-1.1, -0.75, 2.7],
        [-0.55, -0.3, 2.3],
      ])
        m.bar(
          [x + dx, rim - 0.4, middle],
          [x + dx + tilt, rim + long, middle],
          0.3,
          0.2,
          '#e0a85c',
          10,
          0.15,
        );
      // Leeks: white below, and green where they open.
      for (const s of [0, 1]) {
        const [bx, bz] = [x + 0.15 + s * 0.4, middle + 0.3 - s * 0.5];
        m.bar([bx, rim - 0.3, bz], [bx + 0.1, rim + 1.3, bz], 0.17, 0.19, '#eef0d8', 8, 0.15);
        for (const lean of [-0.6, 0, 0.65])
          m.bar(
            [bx + 0.1, rim + 1.2, bz],
            [bx + 0.1 + lean, rim + 2.9 - Math.abs(lean) * 0.7, bz],
            0.17,
            0.03,
            '#4c8a3d',
            5,
            0.15,
          );
      }
      ball(m, [x + 1.15, rim + 0.25, middle], 0.78, ['#7fb452', '#5f9a3d']);
      break;
    }
    case 'luqma': {
      // The way of one order: along the street, up in the lift, to a door on the thirteenth floor.
      const [orange, front, lift] = ['#ff6426', z + d / 2, x + w / 2 + 0.62];
      const door = QUAY + LOBBY + 13 * FLOOR;
      m.box(lift, QUAY, front - 0.62, 0.86, y - QUAY + 0.7, 0.86, '#9fb6c3', 0.16);
      for (let h = QUAY + LOBBY; h < y; h += FLOOR * 2)
        m.box(lift, h - 0.06, front - 0.62, 0.98, 0.12, 0.98, '#5d7382');
      const way: Vec[] = soften(
        [
          [x - 5.2, QUAY + 0.14, front + 3.6],
          [lift, QUAY + 0.14, front + 3.6],
          [lift, QUAY + 0.14, front - 0.02],
          [lift, door, front - 0.02],
          [x - 0.5, door, front + 0.12],
        ],
        0.7,
      );
      wire(m, way, 0.13, orange, 1.3);
      m.box(x - 0.5, door - 0.08, front + 0.3, 1.9, 0.14, 0.6, orange, 1);
      const points = way.map((p) => m.point(p));
      anchors.ways.push({ points, colour: '#ffd0a8', sparks: 2, seconds: 9 });
      lamps.push({
        at: m.point([x - 0.5, door + 0.1, front + 0.6]),
        colour: orange,
        size: 2.6,
        beat: 1,
      });

      // The pin of the map, and what it is about.
      const [face, tip, r] = [z + 0.3, y + 2.2, 1.9];
      box(0, -0.6, 4.3, 2.2, 1.6, '#e7eef2');
      const head = tip + 2 * r;
      const round = Array.from({ length: 25 }, (_, i): [number, number] => {
        const angle = ((i * 10 - 30) / 180) * Math.PI;
        return [x + Math.cos(angle) * r, head + Math.sin(angle) * r];
      });
      board(m, [...round, [x, tip]], face, 1.1, [orange, '#d9501c'], 0.8);
      const fork = (dy: number, fw: number, fh: number, dx = 0) =>
        m.box(x + dx, head + dy, face + 0.04, fw, fh, 0.12, '#fff6ee', 1);
      fork(-1.25, 0.28, 1.4);
      fork(0.05, 1.04, 0.26);
      for (const s of [-0.4, 0, 0.4]) fork(0.28, 0.2, 0.86, s);
      const above: Vec = [x, head + r + 0.2, face - 0.5];
      lamps.push({ at: m.point(above), colour: '#ff3b2e', size: 2, beat: -1.5 });
      break;
    }
  }
}

/** A flat board with an outline that bulges nowhere inwards; its points run against the clock. */
function board(
  m: Shape,
  outline: [number, number][],
  front: number,
  thick: number,
  [face, rim]: [string, string],
  shine: number,
) {
  const middle = [0, 1].map((k) => outline.reduce((sum, p) => sum + p[k], 0) / outline.length);
  const back = front - thick;
  outline.forEach(([ax, ay], i) => {
    const [bx, by] = outline[(i + 1) % outline.length];
    m.triangle([middle[0], middle[1], front], [ax, ay, front], [bx, by, front], face, shine);
    m.triangle([middle[0], middle[1], back], [bx, by, back], [ax, ay, back], face, shine);
    m.quad([ax, ay, back], [bx, by, back], [bx, by, front], [ax, ay, front], rim, shine * 0.4);
  });
}

/** A thread, a pipe or a line of light, bar after bar. */
function wire(m: Shape, way: Vec[], r: number, colour: string, shine: number, sides = 6) {
  for (let i = 1; i < way.length; i++) {
    const [a, b] = [way[i - 1], way[i]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    // Two bends that meet share a point.
    if (long < 1e-6) continue;
    // Every piece reaches a little into the next one, or a bend would gape on its outside.
    const more = (r * 0.17) / long;
    m.bar(along([a, b], -more), along([a, b], 1 + more), r, r, colour, sides, shine);
  }
}

/** The edge of torn paper: teeth of one width and one height that stand on `from`. */
function torn(
  m: Shape,
  from: Vec,
  along: Vec,
  out: Vec,
  [teeth, wide, high]: [number, number, number],
  paper: string,
) {
  const at = (u: number, h: number, thick: number): Vec => [
    from[0] + along[0] * u - out[0] * thick,
    from[1] + h,
    from[2] + along[2] * u - out[2] * thick,
  ];
  for (let i = 0; i < teeth; i++) {
    const [a, b, c] = [i * wide, (i + 0.5) * wide, (i + 1) * wide];
    m.triangle(at(a, 0, 0), at(c, 0, 0), at(b, high, 0), paper, 0.16);
    m.triangle(at(c, 0, 0.16), at(a, 0, 0.16), at(b, high, 0.16), paper, 0.16);
    m.quad(at(a, 0, 0.16), at(a, 0, 0), at(b, high, 0), at(b, high, 0.16), paper, 0.16);
    m.quad(at(b, high, 0.16), at(b, high, 0), at(c, 0, 0), at(c, 0, 0.16), paper, 0.16);
  }
}

/** Climbing to the right and turning away, so that its wings can be seen from the ground. */
function aircraft(m: Shape, lamps: Lamp[], at: Vec, climb: number) {
  const [white, blue, tail] = ['#f7fafc', '#2f63b8', '#f98039'];
  const bank = 0.62;
  const f: Vec = [Math.cos(climb), Math.sin(climb), 0];
  const s: Vec = [
    -Math.sin(climb) * Math.sin(bank),
    Math.cos(climb) * Math.sin(bank),
    Math.cos(bank),
  ];
  const u: Vec = [
    -Math.sin(climb) * Math.cos(bank),
    Math.cos(climb) * Math.cos(bank),
    -Math.sin(bank),
  ];
  /** Along the body, along the wing, above it. */
  const on = (a: number, b: number, c = 0): Vec =>
    [0, 1, 2].map((k) => at[k] + 1.25 * (f[k] * (a + 2.3) + s[k] * b + u[k] * c)) as Vec;
  const body: [number, number][] = [
    [-2.5, 0.05],
    [-1.5, 0.27],
    [-0.3, 0.36],
    [1.4, 0.36],
    [2, 0.24],
    [2.4, 0.04],
  ];
  for (let i = 1; i < body.length; i++) {
    const [[a, r0], [b, r1]] = [body[i - 1], body[i]];
    m.bar(on(a, 0), on(b, 0), r0 * 1.25, r1 * 1.25, white, 12, 0.5);
  }
  const wing = (points: [number, number, number][], colour: string) => {
    const [a, b, c, d] = points;
    m.quad(on(...a), on(...b), on(...c), on(...d), colour, 0.45);
    const over = ([x, y, z]: [number, number, number]): Vec => on(x, y, z + 0.05);
    m.quad(over(d), over(c), over(b), over(a), colour, 0.45);
  };
  for (const side of [-1, 1]) {
    wing(
      [
        [0.9, 0, 0],
        [-0.4, 0, 0],
        [-1, 2.9 * side, 0.16],
        [-0.6, 2.9 * side, 0.16],
      ],
      white,
    );
    wing(
      [
        [-1.7, 0, 0.1],
        [-2.2, 0, 0.1],
        [-2.5, 1.1 * side, 0.16],
        [-2.25, 1.1 * side, 0.16],
      ],
      white,
    );
    m.bar(on(0.75, side, -0.26), on(-0.05, side, -0.26), 0.2, 0.15, blue, 9, 0.2);
    const tip = m.point(on(-0.8, 2.95 * side, 0.16));
    lamps.push({ at: tip, colour: side > 0 ? '#ff4a3a' : '#4dff9a', size: 1.7, beat: 1 });
  }
  const fin: Vec[] = [on(-1.5, 0, 0.2), on(-2.3, 0, 0.1), on(-2.75, 0, 1.35), on(-2.4, 0, 1.35)];
  m.quad(fin[0], fin[1], fin[2], fin[3], tail, 0.9);
  m.quad(fin[3], fin[2], fin[1], fin[0], tail, 0.9);
  lamps.push({ at: m.point(on(-2.6, 0, 0.1)), colour: '#ffffff', size: 2.4, beat: -1.35 });
}

/** A round head of woven wire. With `first` it begins further up: half of its twelve rings make a dome. */
function ball(
  m: Shape,
  [x, y, z]: Vec,
  radius: number,
  [one, two]: [string, string],
  first = 0,
  shine = 0.22,
) {
  const [rings, sides] = [12, 22];
  const on = (r: number, i: number): Vec => {
    const [a, b] = [(r / rings) * Math.PI, (i / sides) * Math.PI * 2];
    const wide = Math.sin(a) * radius;
    return [x + Math.sin(b) * wide, y - Math.cos(a) * radius, z + Math.cos(b) * wide];
  };
  for (let r = first; r < rings; r++)
    for (let i = 0; i < sides; i++)
      m.quad(
        on(r, i),
        on(r, i + 1),
        on(r + 1, i + 1),
        on(r + 1, i),
        (r + i) % 2 ? one : two,
        shine,
      );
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
