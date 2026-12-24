// Created by 11Hopem
import { mkdirSync, writeFileSync } from 'node:fs';
import { icon, intro, PALETTES, still, symbol, wordmark } from './hop.ts';

if (process.argv[2] === 'frames') {
  const [fps, seconds, name] = [Number(process.argv[3]), Number(process.argv[4]), process.argv[5] as keyof typeof PALETTES];
  for (let i = 0; i < Math.round(fps * seconds); i++) process.stdout.write(`${still(PALETTES[name].tile, i / fps)}\n`);
} else {
  const brand = new URL('../../assets/images/brand/', import.meta.url);
  const live = PALETTES.current;
  writeFileSync(new URL('logo-on-blue.svg', brand), wordmark(live.tile));
  writeFileSync(new URL('logo-dark.svg', brand), wordmark(live.dark));
  writeFileSync(new URL('logo-intro.svg', brand), intro(live.tile));

  const out = new URL('hop-final/', import.meta.url);
  for (const [name, set] of Object.entries(PALETTES)) {
    const folder = new URL(`${name}/`, out);
    mkdirSync(folder, { recursive: true });
    const files = { light: wordmark(set.light), dark: wordmark(set.dark), icon: icon(set.tile), 'on-tile': wordmark(set.tile), symbol: symbol(set.light), intro: intro(set.tile) };
    for (const [file, body] of Object.entries(files)) writeFileSync(new URL(`${file}.svg`, folder), body);
  }
}
