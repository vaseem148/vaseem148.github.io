// Takes the two pictures that cannot be drawn live: the preview for links (og.jpg) and the still for browsers
// without WebGL (skyline.webp). Needs the running site: pnpm build && pnpm start, then pnpm pictures.
import { fileURLToPath } from 'node:url';
import { baseUrl, launch, sleep } from './browser.mjs';

const file = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));
const PICTURES = [
  {
    path: file('og.jpg'),
    type: 'jpeg',
    quality: 86,
    size: [1200, 630],
    at: '17:44',
    hide: '.foot, .top nav, .hero .buttons, .hero p',
  },
  {
    path: file('skyline.webp'),
    type: 'webp',
    quality: 82,
    size: [1600, 1000],
    at: '19:05',
    hide: '.hero > *, .top',
  },
];

const browser = await launch();
for (const { size, at, hide, ...picture } of PICTURES) {
  const page = await browser.newPage();
  await page.setViewport({ width: size[0], height: size[1] });
  await page.goto(`${baseUrl()}/?at=${at}&still&sharpness=2`, { waitUntil: 'load' });
  await page.addStyleTag({ content: `${hide}, nextjs-portal { opacity: 0 !important }` });
  await page.waitForSelector('.stage canvas[style*="opacity: 1"]', { timeout: 60_000 });
  await sleep(2500);
  await page.screenshot(picture);
  console.log(picture.path);
}
await browser.close();
