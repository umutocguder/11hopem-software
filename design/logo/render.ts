// Created by 11Hopem
import { mkdirSync, writeFileSync } from 'node:fs';
import { icon, intro, still, symbol, wordmark, type Palette } from './hop.ts';

const PALETTES = {
  current: {
    light: { stem: '#0b1b3a', bend: '#1d4ed8', ground: '#ffffff' },
    dark: { stem: '#ffffff', bend: '#7eabff', ground: '#0b1b3a' },
    tile: { stem: '#ffffff', bend: '#a9c8ff', ground: '#1d4ed8' },
  },
} satisfies Record<string, Record<'light' | 'dark' | 'tile', Palette>>;

if (process.argv[2] === 'frames') {
  const [fps, seconds, name] = [Number(process.argv[3]), Number(process.argv[4]), process.argv[5] as keyof typeof PALETTES];
  for (let i = 0; i < Math.round(fps * seconds); i++) process.stdout.write(`${still(PALETTES[name].tile, i / fps)}\n`);
} else {
  // The approved logo comes from identity.ts and export-brand.ts; this older study never writes into the site.
  const out = new URL('hop-final/', import.meta.url);
  for (const [name, set] of Object.entries(PALETTES)) {
    const folder = new URL(`${name}/`, out);
    mkdirSync(folder, { recursive: true });
    const files = { light: wordmark(set.light), dark: wordmark(set.dark), icon: icon(set.tile), 'on-tile': wordmark(set.tile), symbol: symbol(set.light), intro: intro(set.tile) };
    for (const [file, body] of Object.entries(files)) writeFileSync(new URL(`${file}.svg`, folder), body);
  }
}
