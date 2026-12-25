'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '@/content/projects';
import { UI, work, type Locale } from '@/content/ui';
import { daylight } from '@/lib/daylight';
import { dubaiMinutes } from '@/lib/sun';
import {
  QUAY,
  SLUGS,
  TOWERS,
  between,
  overview,
  plot,
  stop,
  type Frame,
  type Slug,
  type View,
} from '@/lib/towers';
import type { City, Hit } from '@/scene/city';

interface Tip {
  x: number;
  y: number;
  text: string;
  from: string;
}

interface Mark {
  at: number;
  view: View;
  slug: Slug | null;
}

type Tests = Record<Slug, { api: string[]; web: string[] }>;

const FONT = '"Kufam Variable"';
/** How long the last hours take on the first visit, and how long a tower needs to run its tests. */
const LAPSE = 4600;
const RUN = 1700;

const all = <T extends HTMLElement>(selector: string) => [
  ...document.querySelectorAll<T>(selector),
];

/**
 * The city behind every page. It stays when the page changes, so the camera travels from one tower to the next.
 * Elements with `data-stop` say what the camera sees while they are on the screen: a tower, the whole skyline
 * ("all") or the empty plot ("plot").
 */
export function Stage({ locale, windows }: { locale: Locale; windows: number[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const arrive = useRef<() => void>(undefined);
  const [state, setState] = useState<'waiting' | 'running' | 'failed'>('waiting');
  const [tip, setTip] = useState<Tip | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => arrive.current?.(), [pathname]);

  useEffect(() => {
    const surface = canvas.current!;
    const root = document.documentElement;
    const t = UI[locale].tour;
    const rtl = locale === 'ar';
    const side = rtl ? -1 : 1;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const query = new URLSearchParams(location.search);
    const gone = new AbortController();
    const { signal } = gone;
    let city: City | undefined;
    let tests: Tests | undefined;

    // ------------------------------------------------------------ Where the page is, and what the camera sees there
    const read = () => ({
      tour: document.querySelector<HTMLElement>('.tour'),
      quay: document.querySelector<HTMLElement>('.quay'),
      index: document.querySelector<HTMLElement>('.index'),
      labels: all<HTMLAnchorElement>('.quay a'),
      stops: all('[data-stop]'),
      covers: all('.solid'),
    });
    let page = read();
    let frame: Frame = { width: 0, height: 0, column: 0, rtl };
    let marks: Mark[] = [];
    let halves: number[] = [];
    let hidden = false;
    let current: Slug | null = null;
    let dirty = true;
    const started = new Map<Slug, number>();

    /** Returns whether the picture has another size now. */
    const measure = () => {
      const [width, height] = [surface.clientWidth, surface.clientHeight];
      const changed = width !== frame.width || height !== frame.height;
      const share = page.tour ? page.tour.offsetWidth / width : 0;
      frame = { width, height, column: share < 0.9 ? share : 0, rtl };
      const end = root.scrollHeight - window.innerHeight;
      marks = page.stops.map((element) => {
        const name = element.dataset.stop as Slug | 'all' | 'plot';
        const box = element.getBoundingClientRect();
        const top = box.top + window.scrollY;
        if (name === 'all') return { at: 0, view: overview(frame), slug: null };
        if (name === 'plot') return { at: Math.min(top, end), view: plot(frame), slug: null };
        // Beside the text a tower is reached when its text is in the middle, above the text as soon as it begins.
        const at = frame.column ? top + (box.height - height) / 2 : top - height * 0.06;
        return { at, view: stop(name, frame), slug: name };
      });
      halves = page.labels.map((label) => label.offsetWidth / 2);
      if (changed) city?.resize(width, height);
      dirty = true;
      return changed;
    };

    const look = (jump = false) => {
      if (!marks.length) return;
      const y = window.scrollY;
      const { height } = frame;
      const next = marks.findIndex((mark) => mark.at > y);
      const a = marks[next < 0 ? marks.length - 1 : Math.max(0, next - 1)];
      const b = next < 0 ? a : marks[next];
      const way = b.at > a.at ? (y - a.at) / (b.at - a.at) : 0;
      const eased = Math.min(1, Math.max(0, (way - 0.16) / 0.68));
      city?.setView(between(a.view, b.view, eased), jump || calm);

      const near = (way < 0.5 ? a : b).slug;
      if (near !== current) {
        current = near;
        if (near && !calm) started.set(near, performance.now());
      }
      const box = page.tour?.getBoundingClientRect();
      if (page.index) {
        page.index.dataset.on = String(
          !!box && box.top < height * 0.4 && box.bottom > height * 0.8,
        );
        for (const link of page.index.querySelectorAll('a'))
          if (link.hash === `#${near}`) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
      }
      if (page.quay) page.quay.style.opacity = String(Math.max(0, 1 - y / (height * 0.3)));
      hidden = page.covers.some((element) => {
        const { top, bottom } = element.getBoundingClientRect();
        return top <= 0 && bottom >= height;
      });
      // Half of the picture lies behind the text. There is no need to draw that half.
      const beside = !!box && frame.column > 0 && box.top <= 0 && box.bottom >= height;
      if (beside) city?.setVisible(rtl ? 0 : frame.column, 0, 1 - frame.column, 1);
      else city?.setVisible(0, 0, 1, 1);
      dirty = true;
    };

    /**
     * The names stand below their towers, at the edge of the water. Every second one stands a line lower (see the
     * style sheet), and its mark comes down between the names of the upper line.
     */
    const placeLabels = () => {
      if (!city || !page.quay || window.scrollY > frame.height * 0.4) return;
      const [, foot] = city.project(0, 0, 7.4);
      const placed = page.labels.map((label, i) => {
        const tower = TOWERS[label.dataset.tower as Slug];
        return { label, x: city!.project(tower.x * side, QUAY, tower.z)[0], half: halves[i] };
      });
      const lines = [0, 1].map((line) =>
        placed.filter((_, i) => i % 2 === line).sort((a, b) => a.x - b.x),
      );
      // One name may push the next one against a third, so they get a few rounds to settle. Where there is no room
      // for both, a mark may cross a name, but never one name another.
      for (let round = 0; round < 10; round++) {
        for (const name of round < 5 ? lines[0] : [])
          for (const mark of lines[1]) {
            const clash = name.half - 3 - Math.abs(name.x - mark.x);
            if (clash > 0) name.x += name.x < mark.x ? -clash : clash;
          }
        for (const names of lines)
          for (let i = 1; i < names.length; i++) {
            const [a, b] = [names[i - 1], names[i]];
            const clash = a.x + a.half - (b.x - b.half);
            if (clash > 0) [a.x, b.x] = [a.x - clash / 2, b.x + clash / 2];
          }
      }
      for (const { label, x } of lines[1])
        label.dataset.crossing = String(
          lines[0].some((name) => Math.abs(name.x - x) < name.half - 3),
        );
      for (const { label, x, half } of placed) {
        // What has no room is hidden and stays at the edge, or the page would become wider than the screen.
        const inside = x - half > 4 && x + half < frame.width - 4;
        label.style.visibility = inside ? 'visible' : 'hidden';
        label.style.transform = `translate(${(inside ? x - half : 0).toFixed(1)}px, ${(foot + 6).toFixed(1)}px)`;
      }
    };

    // ------------------------------------------------------------ The window under the pointer
    let shown: string | null = null;
    const describe = (hit: Hit | null, x = 0, y = 0) => {
      shown = hit && `${hit.slug}:${hit.window}`;
      city?.lift(hit && hit.slug);
      city?.mark(hit && hit.window >= 0 ? hit : null);
      for (const label of page.labels)
        label.dataset.near = String(label.dataset.tower === hit?.slug);
      root.style.cursor = hit ? 'pointer' : '';
      dirty = true;
      if (!hit || !tests) return setTip(null);
      const { api, web } = tests[hit.slug];
      const names = [...api, ...web];
      const { name, arabic, [locale]: copy } = PROJECTS[hit.slug];
      const known = hit.window >= 0;
      const kind = hit.window < api.length ? t.api : t.web;
      setTip({
        x: Math.max(12, Math.min(x + 16, frame.width - 350)),
        y: y > frame.height - 150 ? y - 110 : y + 18,
        text: known ? names[hit.window] : copy.line,
        from: known
          ? `${rtl ? arabic : name} · ${kind} ${hit.window + 1}/${names.length}`
          : rtl
            ? `${arabic} · ${name}`
            : name,
      });
    };

    /** Only where the city can be seen and nothing else wants the pointer. */
    const through = (target: EventTarget | null) =>
      target instanceof Element &&
      !target.closest('a, button, input, p, h1, h2, header, .solid, .sheet, .index') &&
      !(frame.column && target.closest('.tour'));

    const point = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !city) return;
      const label =
        event.target instanceof Element && event.target.closest<HTMLElement>('[data-tower]');
      if (label) {
        if (shown) describe(null);
        shown = 'label';
        city.lift(label.dataset.tower as Slug);
        dirty = true;
        return;
      }
      const hit = through(event.target) ? city.pick(event.clientX, event.clientY) : null;
      if (hit || shown) describe(hit, event.clientX, event.clientY);
    };

    let pressed: [number, number] = [0, 0];
    let away = 0;
    const press = (event: PointerEvent) => (pressed = [event.clientX, event.clientY]);
    const tap = (event: MouseEvent) => {
      if (!city || !through(event.target)) return;
      const moved = Math.hypot(event.clientX - pressed[0], event.clientY - pressed[1]);
      const hit = city.pick(event.clientX, event.clientY);
      if (moved > 8 || !hit) return describe(null);
      // A finger cannot hover: the first touch reads the window, the second one goes on.
      if (matchMedia('(hover: none)').matches && shown !== `${hit.slug}:${hit.window}`) {
        describe(hit, event.clientX - 60, event.clientY);
        clearTimeout(away);
        away = window.setTimeout(() => describe(null), 5000);
        return;
      }
      const place = document.getElementById(hit.slug);
      if (place && hit.slug !== current) place.scrollIntoView();
      else router.push(work(locale, hit.slug));
    };

    // ------------------------------------------------------------ The hour
    const asked = /^(\d{1,2}):(\d{2})$/.exec(query.get('at') ?? '');
    const goal = asked ? Number(asked[1]) * 60 + Number(asked[2]) : null;
    const settle = () => (goal === null ? daylight.now() : daylight.choose(goal));
    let lapse = -1;
    const halt = () => {
      if (lapse < 0) return;
      lapse = -1;
      settle();
    };
    /** On the first visit the last hours pass in a few seconds, so that everybody sees the light change once. */
    const pass = (now: number) => {
      if (lapse < 0) return;
      const k = (now - lapse) / LAPSE;
      if (k >= 1) return halt();
      const target = goal ?? dubaiMinutes(new Date());
      // From the last dawn or the last sunset, whichever was later.
      const start = target < 375 ? -420 : target < 1020 ? 345 : 1010;
      daylight.choose(start + (target - start) * (1 - (1 - Math.max(0, k)) ** 3));
    };

    let request = 0;
    let before = 0;
    const draw = (now: number) => {
      request = requestAnimationFrame(draw);
      const seconds = before ? (now - before) / 1000 : 0.016;
      before = now;
      pass(now);
      if (!city || hidden || (calm && !dirty)) return;
      for (const [slug, since] of started) {
        const share = Math.min(1, Math.max(0, now - since) / RUN);
        city.setRun(slug, share);
        if (share === 1) started.delete(slug);
      }
      dirty = false;
      city.frame(calm ? 0 : seconds);
      placeLabels();
    };

    const fail = (reason: unknown) => {
      console.warn('The city cannot be drawn here:', reason);
      cancelAnimationFrame(request);
      lapse = -1;
      settle();
      gone.abort();
      setTip(null);
      setState('failed');
    };

    const begin = async () => {
      settle();
      measure();
      look();
      const [{ City }] = await Promise.all([
        import('@/scene/city'),
        document.fonts.load(`700 100px ${FONT}`, 'Sakan سكن'),
        document.fonts.load(`600 80px ${FONT}`, 'Your project'),
      ]);
      if (signal.aborted) return;
      city = new City({
        canvas: surface,
        windows,
        rtl,
        family: FONT,
        names: SLUGS.map((slug) => (rtl ? TOWERS[slug].sign.text : PROJECTS[slug].short)),
        board: rtl ? ['مشروعك هنا', 'Your project here'] : ['Your project', 'could stand here'],
        light: matchMedia('(pointer: coarse)').matches,
        sharpness: Number(query.get('sharpness')) || undefined,
        still: calm,
        onLost: () => !signal.aborted && fail('the graphics card has gone'),
      });
      const shine = () => {
        city?.setSun(daylight.get().sun);
        dirty = true;
      };
      signal.addEventListener('abort', daylight.subscribe(shine));
      shine();
      measure();
      city.resize(frame.width, frame.height);
      look(true);
      await city.prepare();
      if (signal.aborted) return;
      setState('running');
      const atTop = page.quay && window.scrollY < frame.height * 0.5;
      if (atTop && !calm && !query.has('still')) lapse = performance.now();
      request = requestAnimationFrame(draw);
      // Thousands of names: they come when the city already stands, and it can stand without them.
      import('@/content/tests.json').then(
        (names) => (tests = names.default as Tests),
        (reason) => console.warn('The names of the tests did not arrive:', reason),
      );
    };

    // ------------------------------------------------------------ What happens on the page
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries)
          if (isIntersecting) (target as HTMLElement).dataset.seen = '';
      },
      { rootMargin: '0px 0px -16% 0px' },
    );
    const watch = () => {
      for (const element of all('.stop .proof')) seen.observe(element);
    };
    watch();
    arrive.current = () => {
      if (signal.aborted) return;
      page = read();
      if (city) city.pace = 2.4;
      describe(null);
      measure();
      look();
      watch();
    };
    const grown = new ResizeObserver(() => look(measure()));
    grown.observe(document.body);
    document.fonts.ready.then(() => !signal.aborted && look(measure()));

    const passive = { passive: true, signal };
    window.addEventListener(
      'scroll',
      () => {
        look();
        if (shown) describe(null);
      },
      passive,
    );
    window.addEventListener('resize', () => look(measure()), passive);
    window.addEventListener('pointermove', point, passive);
    window.addEventListener('pointerdown', press, passive);
    window.addEventListener('click', tap, passive);
    const touched = () => {
      halt();
      if (city) city.pace = 7;
    };
    for (const name of ['wheel', 'keydown', 'touchmove', 'pointerdown'])
      window.addEventListener(name, touched, passive);
    const minute = window.setInterval(() => {
      if (daylight.get().live && lapse < 0) settle();
    }, 20_000);

    begin().catch((error) => !signal.aborted && fail(error));

    return () => {
      gone.abort();
      arrive.current = undefined;
      cancelAnimationFrame(request);
      clearInterval(minute);
      clearTimeout(away);
      seen.disconnect();
      grown.disconnect();
      city?.dispose();
      root.style.cursor = '';
    };
  }, [locale, router, windows]);

  const still = (
    // eslint-disable-next-line @next/next/no-img-element -- one fixed size is enough here
    <img src="/skyline.webp" alt={UI[locale].still} />
  );
  return (
    <>
      <div className="stage" aria-hidden={state !== 'failed'}>
        {state === 'failed' ? (
          still
        ) : (
          <canvas ref={canvas} style={{ opacity: state === 'running' ? 1 : 0 }} />
        )}
        <noscript>{still}</noscript>
      </div>
      {tip && (
        <div
          className="tip"
          dir="auto"
          style={{ transform: `translate(${tip.x}px, ${tip.y}px)` }}
          role="status"
        >
          <b>{tip.text}</b>
          <span>{tip.from}</span>
        </div>
      )}
    </>
  );
}
