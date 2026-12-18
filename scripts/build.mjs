import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const files = [
  'index.html', 'about.html', 'features.html', 'faq.html', 'download.html', '404.html',
  'robots.txt', 'sitemap.xml', '_headers',
];
for (const f of files) {
  const src = join(root, f);
  if (existsSync(src)) cpSync(src, join(dist, f));
}

for (const d of ['assets', 'apk', 'ios']) {
  const src = join(root, d);
  if (existsSync(src)) cpSync(src, join(dist, d), { recursive: true });
}

for (const f of ['styles/main.css', 'styles/loader-about.css', 'styles/tailwind.css', 'scripts/main.js']) {
  const src = join(root, f);
  if (!existsSync(src)) continue;
  mkdirSync(join(dist, dirname(f)), { recursive: true });
  cpSync(src, join(dist, f));
}

console.log('Production site built in dist/');
