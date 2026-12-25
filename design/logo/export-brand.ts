// Created by 11Hopem
import { execFileSync } from 'node:child_process';
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MOTIONS } from './motions.ts';
import { render, shortStrokes, SOUNDS, strokes } from './sound.ts';
import { RATE } from './studio.ts';

const at = (name: string) => fileURLToPath(new URL(`brand/${name}`, import.meta.url));
const png = (from: string, wide: number, name = from) => execFileSync('rsvg-convert', ['-w', String(wide), at(`${from}.svg`), '-o', at(`${name}.png`)]);

for (const name of ['wordmark-on-dark', 'wordmark-on-light', 'wordmark-black', 'wordmark-white']) {
  png(name, 2400);
  execFileSync('rsvg-convert', ['-f', 'pdf', at(`${name}.svg`), '-o', at(`${name}.pdf`)]);
}
png('icon', 512);
png('icon-square', 1024);
const sizes = [16, 32, 48];
const images = sizes.map((size) => execFileSync('rsvg-convert', ['-w', String(size), at('icon-small.svg')]));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
sizes.forEach((size, i) => {
  const entry = 6 + 16 * i;
  head.writeUInt8(size, entry);
  head.writeUInt8(size, entry + 1);
  head.writeUInt16LE(1, entry + 4);
  head.writeUInt16LE(32, entry + 6);
  head.writeUInt32LE(images[i].length, entry + 8);
  head.writeUInt32LE(head.length + images.slice(0, i).reduce((sum, image) => sum + image.length, 0), entry + 12);
});
writeFileSync(at('favicon.ico'), Buffer.concat([head, ...images]));

for (const [name, list, seconds] of [['sound-film', strokes(MOTIONS.row.beats), 4.3], ['sound-mark', shortStrokes(), 1.6]] as const) {
  const [left, right] = render(SOUNDS.clicky, list);
  const count = Math.round(seconds * RATE);
  const data = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const fade = 0.89 * Math.min(1, (count - i) / (0.3 * RATE));
    data[i * 2] = left[i] * fade;
    data[i * 2 + 1] = right[i] * fade;
  }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'f32le', '-ar', String(RATE), '-ac', '2', '-i', '-', '-b:a', '192k', '-map_metadata', '-1', at(`${name}.mp3`)], { input: Buffer.from(data.buffer) });
}

const site = (name: string) => fileURLToPath(new URL(`../../${name}`, import.meta.url));
const COPIES: Record<string, string[]> = {
  'wordmark-on-dark.svg': ['assets/images/brand/logo-dark.svg'],
  'wordmark-on-light.svg': ['assets/images/brand/logo-light.svg'],
  'wordmark-black.svg': ['assets/images/brand/logo-mono.svg'],
  'mark-on-dark.svg': ['assets/images/brand/mark-dark.svg'],
  'mark-on-light.svg': ['assets/images/brand/mark-light.svg'],
  'mark-black.svg': ['assets/images/brand/mark-mono.svg'],
  'icon.svg': ['assets/images/brand/icon.svg', 'assets/images/logos/11hopem.svg', 'assets/logo.svg', 'logo.svg'],
  'icon-small.svg': ['assets/images/brand/icon-small.svg', 'favicon.svg'],
  'favicon.ico': ['favicon.ico'],
  'sound-film.mp3': ['assets/audio/logo-intro.mp3'],
};
for (const [from, targets] of Object.entries(COPIES)) for (const target of targets) copyFileSync(at(from), site(target));
const draw = (from: string, wide: number, to: string) => execFileSync('rsvg-convert', ['-w', String(wide), from, '-o', site(to)]);
draw(at('wordmark-on-dark.svg'), 2400, 'assets/images/brand/logo-dark.png');
draw(at('wordmark-on-light.svg'), 2400, 'assets/images/brand/logo-light.png');
draw(at('icon.svg'), 1024, 'assets/images/brand/icon-1024.png');
draw(at('icon.svg'), 512, 'logo.png');
draw(at('icon-square.svg'), 180, 'apple-touch-icon.png');
draw(at('icon-small.svg'), 48, 'favicon-48x48.png');
for (const size of [96, 144]) draw(at('icon.svg'), size, `favicon-${size}x${size}.png`);
for (const size of [192, 512]) draw(at('icon-square.svg'), size, `favicon-${size}x${size}.png`);

const share = readFileSync(site('og-image.svg'), 'utf8');
const lines = share.slice(share.indexOf('<path', share.lastIndexOf('</g>')), share.lastIndexOf('</svg>')).replace('#dbe7ff', '#b9b3d0');
const letters = readFileSync(at('wordmark-on-dark.svg'), 'utf8').replace(/<\/?svg[^>]*>/g, '').trim();
writeFileSync(site('og-image.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#2b2147"/><g transform="translate(100 300) scale(.8)">${letters}</g>${lines}</svg>\n`);
draw(site('og-image.svg'), 1200, 'og-image.png');
