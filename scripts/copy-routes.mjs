// GitHub Pages only serves files that exist. Give every page its own copy of
// index.html so a direct visit to /contact (or a refresh there) loads with a
// normal 200 instead of going through the 404 fallback. The copies leave out
// the preload of the home page's hero photo, which they do not show.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8').replace(/\s*<link rel="preload" as="image"[^>]*>/g, '');

for (const route of ['explore', 'contact']) {
  mkdirSync(`dist/${route}`, { recursive: true });
  writeFileSync(`dist/${route}/index.html`, html);
}
