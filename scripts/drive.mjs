// Walks through the finished site in a real browser and checks what unit tests cannot see.
// pnpm build && pnpm start, then in another terminal: pnpm drive
// The parts do not need each other: pnpm drive city, pnpm drive pages, pnpm drive screens
import { readFileSync } from 'node:fs';
import { baseUrl, launch, sleep, watch } from './browser.mjs';

const base = baseUrl();
const chosen = process.argv.slice(2).filter((word) => ['city', 'pages', 'screens'].includes(word));
const part = (name) => !chosen.length || chosen.includes(name);
const tests = JSON.parse(readFileSync(new URL('../src/content/tests.json', import.meta.url)));
const SLUGS = Object.keys(tests);
let failed = 0;
let passed = 0;

function check(what, ok, detail = '') {
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${ok ? '' : ` ${JSON.stringify(detail)}`}`);
}

const ready = (page) =>
  page.waitForSelector('.stage canvas[style*="opacity: 1"]', { timeout: 60_000 });

async function open(browser, path, [width, height], { phone = false, still = false } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, isMobile: phone, hasTouch: phone });
  if (still) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  const problems = watch(page);
  await page.goto(base + path, { waitUntil: 'load' });
  return { page, problems };
}

const goTo = (page, id) =>
  page.evaluate((id) => {
    document.documentElement.style.scrollBehavior = 'auto';
    document.getElementById(id).scrollIntoView();
  }, id);
const text = (page, selector) => page.$eval(selector, (e) => e.textContent);

/** The letters of the names below the towers, without the room around them. */
const labels = (page) =>
  page.$$eval('.quay a', (all) =>
    all
      .filter((a) => a.style.visibility !== 'hidden')
      .map((a) => {
        const range = document.createRange();
        range.selectNodeContents(a);
        const { left, right, top, bottom } = range.getBoundingClientRect();
        return { name: a.textContent, left, right, top, bottom };
      }),
  );
const covered = (names) =>
  names.flatMap((a, i) =>
    names
      .slice(i + 1)
      .filter((b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)
      .map((b) => `${a.name} and ${b.name}`),
  );

const browser = await launch();
try {
  // ------------------------------------------------------------ The skyline
  if (part('city')) {
    const { page, problems } = await open(browser, '/?at=19:05&still', [1440, 900]);
    await ready(page);
    await sleep(600);
    const sky = () => page.evaluate(() => document.documentElement.dataset.sky);
    check('five past seven in the evening is dark', (await sky()) === 'night');
    const names = await labels(page);
    check(
      'all towers have a name, and no name covers another',
      names.length === SLUGS.length && !covered(names).length,
      covered(names),
    );

    const arabic = await page.evaluate(() => {
      const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const found = [];
      while (texts.nextNode()) {
        const { textContent, parentElement } = texts.currentNode;
        if (/[\u0600-\u06ff]/.test(textContent) && !parentElement.closest('script, a[lang=ar]'))
          found.push(textContent);
      }
      return found;
    });
    check('the English page is English, up to the way to the Arabic one', !arabic.length, arabic);

    await page.focus('.hour input');
    await page.$eval('.hour input', (input) => {
      const { set } = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
      set.call(input, '660');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    check('the slider brings the day', (await sky()) === 'day', await sky());
    check('and the clock says so', (await text(page, '.hour b')) === '11:00');
    await page.click('.hour button');
    check(
      '"Now" goes back to the present',
      await page.$eval('.hour button', (button) => button.hidden),
    );

    // Kashif is the dark tower with the searchlight. Its middle is full of windows.
    const kashif = await page.$eval('.quay a[data-tower=kashif]', (a) => {
      const { left, width } = a.getBoundingClientRect();
      return left + width / 2;
    });
    let read = null;
    for (const [dx, y] of [
      [4, 520],
      [8, 560],
      [-6, 600],
      [2, 640],
    ]) {
      await page.mouse.move(kashif + dx, y);
      await sleep(150);
      if (await page.$('.tip')) read = [await text(page, '.tip b'), await text(page, '.tip span')];
      if (read && tests.kashif.api.concat(tests.kashif.web).includes(read[0])) break;
    }
    const known = [...tests.kashif.api, ...tests.kashif.web];
    check('a window tells the name of its test', read && known.includes(read[0]), read);
    await page.mouse.click(kashif + 4, 560);
    await sleep(2500);
    const near = () =>
      page.$eval('.index a[aria-current]', (a) => a.hash.slice(1)).catch(() => null);
    check('a click on a tower goes to it', (await near()) === 'kashif', await near());

    const wrong = [];
    for (const slug of SLUGS) {
      await goTo(page, slug);
      await sleep(900);
      // Between the two houses of a tower there is only air.
      const x = ['qanat', 'safha', 'daftar'].includes(slug) ? 1130 : 1070;
      await page.mouse.move(x, 600);
      await page.mouse.move(x + 2, 620);
      await sleep(120);
      const tip = (await page.$('.tip')) ? await text(page, '.tip') : '';
      const name = await text(page, `#${slug}-name span[lang=en]`);
      if ((await near()) !== slug || !tip.includes(name)) wrong.push([slug, await near(), tip]);
    }
    check('every tower stands beside its text', wrong.length === 0, wrong);
    check('the page has no errors', problems.length === 0, problems);
    await page.close();
  }

  // ------------------------------------------------------------ From page to page
  if (part('pages')) {
    const { page, problems } = await open(browser, '/work/radar/', [1280, 800]);
    await ready(page);
    await page.evaluate(() => (document.querySelector('.stage canvas').marked = true));
    await page.evaluate(() => document.querySelector('.onward').click());
    await page.waitForFunction(() => location.pathname === '/work/nisba/', { timeout: 15_000 });
    await sleep(800);
    check(
      'the city stays when the page changes',
      await page.evaluate(() => document.querySelector('.stage canvas').marked === true),
    );
    check('the next tower has its own page', (await text(page, 'h1')).includes('Nisba'));
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = 'auto';
      document.querySelector('.front').scrollIntoView();
    });
    await sleep(500);
    const front = await page.$eval('.front svg', (svg) => {
      const { left, top, width, height } = svg.getBoundingClientRect();
      return [left + width / 2, top + height * 0.7];
    });
    await page.mouse.move(...front);
    const chosen = await page.$eval('.front .chosen', (pane) => Number(pane.dataset.n));
    const expected = [...tests.nisba.api, ...tests.nisba.web][chosen];
    const said = await text(page, '.said');
    check('the unrolled front reads its tests', chosen > 0 && said.startsWith(expected), [
      chosen,
      said,
      expected,
    ]);
    check('no errors on the way', problems.length === 0, problems);
    await page.close();
  }

  // ------------------------------------------------------------ Arabic, phones, and people who want it calm
  if (part('pages')) {
    const { page, problems } = await open(browser, '/ar/?at=11:00&still', [1440, 900]);
    await ready(page);
    await sleep(500);
    const [dir, first, last] = await page.evaluate(() => {
      const x = (slug) =>
        document.querySelector(`[data-tower=${slug}]`).getBoundingClientRect().left;
      const slugs = [...document.querySelectorAll('[data-tower]')].map((a) => a.dataset.tower);
      return [document.documentElement.dir, x(slugs[0]), x(slugs.at(-1))];
    });
    check('in Arabic the city runs from right to left', dir === 'rtl' && first > last, [
      first,
      last,
    ]);
    const names = await labels(page);
    check('the Arabic names have room too', !covered(names).length, covered(names));
    check('Arabic without errors', problems.length === 0, problems);
    await page.close();
  }
  if (part('pages')) {
    const crowded = [];
    for (const [width, height] of [
      [360, 640],
      [390, 844],
      [820, 1180],
      [1024, 768],
      [1920, 1080],
    ]) {
      const { page } = await open(browser, '/?at=19:05&still', [width, height], {
        phone: width < 900,
      });
      await ready(page);
      await sleep(400);
      const names = await labels(page);
      if (names.length < 6 || covered(names).length)
        crowded.push([width, names.length, covered(names)]);
      await page.close();
    }
    check('no name covers another on five more screens', !crowded.length, crowded);
  }
  const paths = ['', 'ar/', ...SLUGS.flatMap((s) => [`work/${s}/`, `ar/work/${s}/`])];
  const sizes = [
    [390, 844],
    [700, 900],
    [1024, 768],
  ];
  for (const [width, height] of part('screens') ? sizes : []) {
    const { page, problems } = await open(browser, '/robots.txt', [width, height], {
      phone: width < 700,
    });
    const wide = [];
    for (const path of paths) {
      await page.goto(`${base}/${path}`, { waitUntil: 'load' });
      const [inner, whole] = await page.evaluate(() => [
        document.documentElement.clientWidth,
        document.documentElement.scrollWidth,
      ]);
      if (whole > inner || inner > width) wide.push([path, inner, whole]);
    }
    check(`${paths.length} pages fit into ${width} pixels`, wide.length === 0, wide);
    check(`and have no errors at ${width}`, problems.length === 0, problems);
    await page.close();
  }
  if (part('screens')) {
    const { page, problems } = await open(browser, '/?at=19:05', [1280, 800], { still: true });
    await ready(page);
    await sleep(400);
    const shot = () => page.screenshot({ encoding: 'base64' });
    const before = await shot();
    await sleep(900);
    check('nothing moves for people who asked for that', before === (await shot()));
    check('calm without errors', problems.length === 0, problems);
    await page.close();
  }
  if (part('screens')) {
    const { page } = await open(browser, '/nothing-here/', [1280, 800]);
    check(
      'a wrong address gets a friendly page',
      (await text(page, 'h1')).includes('Nothing stands'),
    );
    await page.close();
  }
  // ------------------------------------------------------------ A browser that cannot draw the city
  if (part('screens')) {
    const page = await browser.newPage();
    await page.evaluateOnNewDocument(() => {
      HTMLCanvasElement.prototype.getContext = () => null;
    });
    await page.goto(base, { waitUntil: 'load' });
    await page.waitForSelector('.stage img', { timeout: 15_000 });
    await sleep(500);
    check(
      'without WebGL there is a picture',
      await page.$eval('.stage img', (img) => img.naturalWidth > 1000),
    );
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
