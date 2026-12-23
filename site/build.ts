// Created by 11Hopem
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import nodePath from 'node:path';
import { footer, header, path, renderLegal, renderNotFound, renderPage, SITE } from './pages.ts';
import { LANGS, PAGES, type Page } from './types.ts';

const root = nodePath.join(import.meta.dirname, '..');
const out = nodePath.join(root, 'public');
const COPIED = [
  'assets', 'src', 'ops-console.html', 'status.html', 'experience.html', 'brand.html',
  'favicon.ico', 'favicon.svg', 'favicon-48x48.png', 'favicon-96x96.png', 'favicon-144x144.png', 'favicon-192x192.png',
  'favicon-512x512.png', 'apple-touch-icon.png', 'logo.png', 'logo.svg', 'og-image.png', 'site.webmanifest', 'manifest.json',
  'robots.txt', '_headers',
];

const write = (file: string, text: string) => {
  const target = nodePath.join(out, file);
  fs.mkdirSync(nodePath.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
};
const versioned = (file: string) =>
  `/${file}?v=${createHash('sha256').update(fs.readFileSync(nodePath.join(root, file))).digest('hex').slice(0, 8)}`;

fs.rmSync(out, { recursive: true, force: true });
for (const item of COPIED) fs.cpSync(nodePath.join(root, item), nodePath.join(out, item), { recursive: true });

const assets = { css: versioned('assets/css/site.css'), js: versioned('assets/js/site.js') };
const pages = Object.keys(PAGES) as Page[];
for (const lang of LANGS) {
  for (const page of pages) write(path(lang, page).replace(/\/$/, '/index.html'), renderPage(lang, page, assets));
}

const legalDir = nodePath.join(import.meta.dirname, 'legal');
const legal = fs.readdirSync(legalDir);
for (const file of legal) write(`legal/${file}`, renderLegal(file, fs.readFileSync(nodePath.join(legalDir, file), 'utf-8'), assets));
for (const file of ['tasks.html', 'payment.html']) {
  const page = fs.readFileSync(nodePath.join(root, file), 'utf-8');
  write(file, page.replace('<!--site-header-->', header('tr')).replace('<!--site-footer-->', footer('tr'))
    .replace('/assets/css/site.css', assets.css).replace('/assets/js/site.js', assets.js));
}
write('404.html', renderNotFound(assets));

const localized = pages.flatMap((page) => {
  const alternates = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${path(l, page)}"/>`).join('');
  return LANGS.map((lang) => `<url><loc>${SITE}${path(lang, page)}</loc>${alternates}</url>`);
});
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...localized, ...['tasks.html', 'payment.html', 'ops-console.html', ...legal.map((file) => `legal/${file}`)].map((file) => `<url><loc>${SITE}/${file}</loc></url>`)].join('\n')}
</urlset>
`);
console.log(`Built ${LANGS.length * pages.length} pages and ${legal.length} legal documents into public/`);
