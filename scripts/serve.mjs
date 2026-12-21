// Serves the finished site from out/ the way GitHub Pages does: folders have an index.html, the rest is 404.html.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../out', import.meta.url));
const port = Number(process.env.PORT ?? 3011);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

if (!existsSync(join(root, 'index.html'))) {
  console.error('There is no out/index.html yet. Run "pnpm build" first.');
  process.exit(1);
}

const isFile = (path) => existsSync(path) && statSync(path).isFile();

createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  let path = normalize(join(root, decodeURIComponent(pathname)));
  if (!path.startsWith(root)) return res.writeHead(403).end();
  if (existsSync(path) && statSync(path).isDirectory()) {
    if (!pathname.endsWith('/')) return res.writeHead(301, { location: `${pathname}/` }).end();
    path = join(path, 'index.html');
  }
  // On Windows "next build" writes __next.a.b.txt as __next.a/b.txt. On GitHub, where the site is built, it does not.
  if (!isFile(path))
    path = path.replace(
      /__next\.(.+)\.txt$/,
      (_, name) => `__next.${name.replaceAll('.', '/')}.txt`,
    );
  const found = isFile(path);
  if (!found) path = join(root, '404.html');
  res.writeHead(found ? 200 : 404, {
    'content-type': TYPES[extname(path)] ?? 'application/octet-stream',
  });
  createReadStream(path).pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}`));
