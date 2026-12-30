// Created by 11Hopem
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import nodePath from 'node:path';
import { module } from '../design/logo/bundle.ts';
import { BARS, CITIES } from './offices.ts';
import { path, renderLegal, renderNotFound, renderPage, SITE, versioned } from './pages.ts';
import { renderPaymentPage, renderTasksPage } from './portals.ts';
import { LANGS, PAGES, type Page } from './types.ts';

const root = nodePath.join(import.meta.dirname, '..');
const out = nodePath.join(root, 'public');
const COPIED = [
  'assets', 'experience.html',
  'favicon.ico', 'favicon.svg', 'favicon-48x48.png', 'favicon-96x96.png', 'favicon-144x144.png', 'favicon-192x192.png',
  'favicon-512x512.png', 'apple-touch-icon.png', 'logo.png', 'logo.svg', 'og-image.png', 'site.webmanifest', 'manifest.json',
  'robots.txt', '_headers',
];

const write = (file: string, text: string) => {
  const target = nodePath.join(out, file);
  fs.mkdirSync(nodePath.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
};

fs.rmSync(out, { recursive: true, force: true });
for (const item of COPIED) fs.cpSync(nodePath.join(root, item), nodePath.join(out, item), { recursive: true });

const introJs = `// Created by 11Hopem\n(() => {\n${['hop', 'letters', 'motions', 'colours'].map(module).join('\n')}\n${fs.readFileSync(nodePath.join(import.meta.dirname, 'intro.js'), 'utf-8')}})();\n`;
write('assets/js/intro.js', introJs);
const homeJs = `// Created by 11Hopem\n(() => {\nconst BARS = ${JSON.stringify(BARS)};\nconst CITIES = ${JSON.stringify(CITIES)};\n${fs.readFileSync(nodePath.join(import.meta.dirname, 'home.js'), 'utf-8')}})();\n`;
write('assets/js/home.js', homeJs);
const hashed = (file: string, text: string) => `/${file}?v=${createHash('sha256').update(text).digest('hex').slice(0, 8)}`;
fs.cpSync(nodePath.join(root, 'design/logo/identity.html'), nodePath.join(out, 'brand.html'));

const assets = {
  intro: hashed('assets/js/intro.js', introJs),
  homeJs: hashed('assets/js/home.js', homeJs),
  homeCss: versioned('assets/css/home.css'),
  css: versioned('assets/css/site.css'),
  js: versioned('assets/js/site.js'),
  portalJs: versioned('assets/js/portal.js'),
  boardJs: versioned('assets/js/board.js'),
  boardCss: versioned('assets/css/board.css'),
};
const pages = Object.keys(PAGES) as Page[];
for (const lang of LANGS) {
  for (const page of pages) write(path(lang, page).replace(/\/$/, '/index.html'), renderPage(lang, page, assets));
}

write('tasks.html', renderTasksPage(assets));
write('payment.html', renderPaymentPage(assets));

const legalDir = nodePath.join(import.meta.dirname, 'legal');
const legal = fs.readdirSync(legalDir);
for (const file of legal) write(`legal/${file}`, renderLegal(file, fs.readFileSync(nodePath.join(legalDir, file), 'utf-8'), assets));
write('404.html', renderNotFound(assets));

const localized = pages.flatMap((page) => {
  const alternates = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${path(l, page)}"/>`).join('');
  return LANGS.map((lang) => `<url><loc>${SITE}${path(lang, page)}</loc>${alternates}</url>`);
});
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...localized, ...legal.map((file) => `legal/${file}`).map((file) => `<url><loc>${SITE}/${file}</loc></url>`)].join('\n')}
</urlset>
`);
console.log(`Built ${LANGS.length * pages.length} pages and ${legal.length} legal documents into public/`);
