// Created by 11Hopem
// Writes the approved "On bir tane 1" motion as one self-playing SVG per ground, for the footers and READMEs of other projects.
// Run: node design/logo/signature.ts
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { COLOURS } from './colours.ts';
import { MOTIONS } from './motions.ts';
import { build, draw, FINAL, TALL } from './letters.ts';

const START = 0.2;
const END = 3.5;
const RATE = 30;
const FRAMES = Math.round((END - START) * RATE);
const word = build(FINAL);

type Shape = { d: string; stroke: string; points: string; shown: string };
const round = (value: number) => String(Math.round(value * 10) / 10);

// Lines and arcs both become cubics, so a bar has the same path commands in every frame and can be tweened.
function cubics(d: string) {
  let x = 0;
  let y = 0;
  let out = '';
  for (const [, kind, rest] of d.matchAll(/([MLA])([^MLA]*)/g)) {
    const values = rest.trim().split(/[\s,]+/).map(Number);
    const [endX, endY] = values.slice(-2);
    if (kind === 'M') out += `M${round(endX)} ${round(endY)}`;
    else {
      let ax = (endX - x) / 3;
      let ay = (endY - y) / 3;
      let bx = ax;
      let by = ay;
      if (kind === 'A') {
        const half = Math.asin(Math.min(1, Math.hypot(endX - x, endY - y) / (2 * values[0]))) * (values[4] ? 1 : -1);
        const reach = (4 / 3) * Math.tan(Math.abs(half) / 2) * values[0];
        const along = Math.atan2(endY - y, endX - x);
        ax = Math.cos(along - half) * reach;
        ay = Math.sin(along - half) * reach;
        bx = Math.cos(along + half) * reach;
        by = Math.sin(along + half) * reach;
      }
      out += `C${[x + ax, y + ay, endX - bx, endY - by, endX, endY].map(round).join(' ')}`;
    }
    [x, y] = [endX, endY];
  }
  return out;
}

const read = (markup: string): Shape[] =>
  [...markup.matchAll(/(?:<g opacity="([^"]+)">)?<path [^>]*stroke="([^"]+)"[^>]* d="([^"]+)"\/>(?:<polygon points="([^"]+)")?/g)]
    .map(([, shown = '1', stroke, d, points = '']) => ({ d: cubics(d), stroke, points, shown }));

function animate(name: string, values: string[]) {
  if (values.every((value) => value === values[0])) return '';
  const keep = values.map((value, i) => i === 0 || i === FRAMES || value !== values[i - 1] || value !== values[i + 1]);
  const list = values.filter((_, i) => keep[i]).join(';');
  const times = values.flatMap((_, i) => (keep[i] ? [String(Math.round((i / FRAMES) * 1000) / 1000)] : [])).join(';');
  return `<animate attributeName="${name}" dur="${round(END - START)}s" fill="freeze" values="${list}" keyTimes="${times}"/>`;
}

const [near] = word.bar;
const shut = word.bar.map(([, y]) => `${near[0]} ${y}`).join(' ');

for (const [ground, palette] of [['dark', COLOURS.tile], ['light', COLOURS.light]] as const) {
  const last = read(word.strokes.map((_, i) => draw(palette, word, i)).join(''));
  const frames = Array.from({ length: FRAMES + 1 }, (_, f) => read(MOTIONS.row.draw(palette, word, START + f / RATE)));
  frames[FRAMES] = last;
  const shape = ({ d, stroke, points }: Shape, move = ['', '']) =>
    `<path stroke="${stroke}" d="${d}">${move[0]}</path>${points && `<polygon fill="${stroke}" stroke="none" points="${points}">${move[1]}</polygon>`}`;
  const bars = last.map((end, i) => {
    const first = frames.find((frame) => frame[i])![i];
    const track = frames.map((frame) => frame[i] ?? { ...first, shown: '0' });
    if (new Set(track.map(({ d }) => d.replace(/[^MC]/g, ''))).size > 1) throw new Error(`Bar ${i} changes its path commands`);
    return shape(end, [
      animate('d', track.map(({ d }) => d)) + animate('stroke', track.map(({ stroke }) => stroke)) + animate('opacity', track.map(({ shown }) => shown)),
      animate('points', track.map(({ points }) => points || shut)),
    ]);
  });
  writeFileSync(
    fileURLToPath(new URL(`brand/signature-on-${ground}.svg`, import.meta.url)),
    `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="11Hopem" viewBox="0 -${TALL} ${word.wide} ${2 * TALL - word.style.x}"><style>.still{display:none}@media (prefers-reduced-motion:reduce){.still{display:inline}.motion{display:none}}</style><g fill="none" stroke-width="${word.style.weight}"><g class="motion">${bars.join('')}</g><g class="still">${last.map((end) => shape(end)).join('')}</g></g></svg>\n`,
  );
}
