// Created by 11Hopem
import { bend, bendPath, CAP, glide, glyphs, HEIGHT, LEG, LETTERS_X, MARK_X, n, place, pose, SCALE, settle, span, stem, still, TIMES, WIDTH, WORD_WIDTH, type Palette } from './hop.ts';

export const STAGE = [WORD_WIDTH / 2 - 3400, -CAP / 2 - 1912.5, 6800, 3825];
export type Look = { tile: Palette; light: Palette };
type Motion = { name: string; text: string; sound: string; draw: (look: Look, time: number) => string };

const LAND = TIMES.bend.to - 0.12;
const MIDDLE = (LEG + WIDTH / 2) / 2;
const sheet = (fill: string) => `<rect x="${n(STAGE[0])}" y="${n(STAGE[1])}" width="${STAGE[2]}" height="${STAGE[3]}" fill="${fill}"/>`;
const move = (x: number, y: number, body: string, more = '') => `<g transform="translate(${n(x)} ${n(y)})${more}">${body}</g>`;
const held = (time: number, body: (at: ReturnType<typeof place>) => string, amount = glide(span(time, TIMES.move.from, TIMES.move.to))) => {
  const at = place(amount);
  return `<g transform="translate(${n(at.x)} ${n(at.y)}) scale(${n(at.scale, 4)})">${body(at)}</g>`;
};
const letters = (p: Palette, draw: (path: string, index: number) => string) =>
  glyphs.map((g, i) => draw(`<path fill="${p.stem}" d="${g.d}"/>`, i)).join('');
const fade = (value: number) => ` opacity="${n(value, 3)}"`;
const bounce = (time: number, rate: number, speed: number) => (time <= 0 ? 0 : 1 - Math.exp(-time * rate) * Math.cos(time * speed));
const LETTER_LEFT = [0, 346, LETTERS_X + 40, LETTERS_X + 690, LETTERS_X + 1275, LETTERS_X + 1900];
const LETTER_WIDE = [268, 268, 560, 560, 560, 820];

export const MOTIONS: Record<string, Motion> = {
  slide: {
    name: 'Yalın',
    text: 'Çizgiler alttan ve üstten kayıp gelir, ikincisi yumuşakça bükülür.',
    sound: 'marimba',
    draw: ({ tile }, t) => sheet(tile.ground) + still(tile, t),
  },
  cursor: {
    name: 'İmleç',
    text: 'Çizgiler ekrandaki imleç gibi yanıp söner, isim tuş tuş yazılır.',
    sound: 'keyboard',
    draw({ tile }, t) {
      const typed = TIMES.letters.filter((start) => t >= start).length;
      const blink = t > 0.6 && t < 0.78 ? 0 : 1;
      const caret = typed > 2 ? LETTER_LEFT[typed - 1] + LETTER_WIDE[typed - 1] + 90 : 0;
      const on = t < 2.8 || (t > 3.05 && t < 3.35) || (t > 3.6 && t < 3.9);
      return sheet(tile.ground)
        + letters(tile, (path, i) => (i < typed ? move(glyphs[i].x, 0, path) : ''))
        + (caret && on ? `<rect x="${n(caret)}" y="-${CAP}" width="70" height="${CAP}" fill="${tile.bend}"/>` : '')
        + held(t, () => (t >= TIMES.first ? stem(tile.stem) : '') + (t >= TIMES.second ? bend(tile.bend, pose(t).bend, fade(blink)) : ''));
    },
  },
  drop: {
    name: 'Düşen',
    text: 'Çizgiler gökten düşüp yere çarpar, h çarpınca ekran sarsılır, harfler de düşer.',
    sound: 'darbuka',
    draw({ tile }, t) {
      const land = (hit: number, body: string, far: number, x = 0) => {
        const fall = span(t, hit - 0.16, hit) ** 2;
        const after = t - hit;
        const squash = after > 0 ? 1 - 0.13 * Math.exp(-after * 13) * Math.cos(after * 34) : 1.12;
        return t < hit - 0.16 ? '' : `<g transform="translate(${n(x)} ${n(-far * (1 - fall))}) scale(${n(2 - squash, 4)} ${n(squash, 4)})">${body}</g>`;
      };
      const since = t - LAND;
      const shake = since > 0 ? 60 * Math.exp(-since * 11) * Math.cos(since * 60) : 0;
      const amount = span(t, 1.12, LAND) ** 3;
      const settleBack = since > 0 ? 0.05 * Math.exp(-since * 12) * Math.sin(since * 40) : 0;
      return sheet(tile.ground) + move(0, shake,
        letters(tile, (path, i) => land(TIMES.letters[i] + 0.03, path, 2600, glyphs[i].x))
        + held(t, () => land(TIMES.first + 0.06, stem(tile.stem), 420) + land(TIMES.second + 0.06, bend(tile.bend, amount - settleBack), 420)));
    },
  },
  draw: {
    name: 'Çizilen',
    text: 'Çizgiler kalemle çekilir gibi uzar, isim soldan sağa yazılır.',
    sound: 'piano',
    draw({ tile }, t) {
      const first = glide(span(t, 0.05, 0.6));
      const second = glide(span(t, 0.28, 0.9));
      const line = (d: string, colour: string, amount: number) =>
        amount > 0 ? `<path fill="none" stroke="${colour}" stroke-width="${WIDTH}" stroke-dasharray="${n(HEIGHT * amount)} 999" d="${d}"/>` : '';
      return sheet(tile.ground)
        + letters(tile, (path, i) => {
          const amount = settle(span(t, TIMES.letters[i] - 0.02, TIMES.letters[i] + 0.36));
          return `<clipPath id="w${i}"><rect x="${LETTER_LEFT[i] - 40}" y="-800" width="${n((LETTER_WIDE[i] + 80) * amount)}" height="1200"/></clipPath><g clip-path="url(#w${i})">${move(glyphs[i].x, 0, path)}</g>`;
        })
        + held(t, () => line(`M${WIDTH / 2} 0V-${HEIGHT}`, tile.stem, first) + line(bendPath(pose(t).bend), tile.bend, second));
    },
  },
  spring: {
    name: 'Yaylanan',
    text: 'İkinci çizgi önce geri çekilir, sonra cetvel gibi yaylanıp h olur.',
    sound: 'ruler',
    draw({ tile }, t) {
      const pop = (start: number) => bounce(t - start, 9, 17);
      const pull = -0.13 * glide(span(t, 0.92, 1.2));
      const free = t - 1.2;
      const amount = free <= 0 ? pull : 1 - 1.13 * Math.exp(-free * 6.2) * Math.cos(free * 13.5);
      return sheet(tile.ground)
        + letters(tile, (path, i) => {
          const size = pop(TIMES.letters[i]);
          const centre = LETTER_WIDE[i] / 2 + LETTER_LEFT[i];
          return size <= 0 ? '' : `<g transform="translate(${n(centre)} 0) scale(${n(size, 4)}) translate(${n(glyphs[i].x - centre)} 0)">${path}</g>`;
        })
        + held(t, () => `<g transform="scale(1 ${n(Math.max(0, pop(TIMES.first - 0.04)), 4)})">${stem(tile.stem)}</g><g transform="scale(1 ${n(Math.max(0, pop(TIMES.second - 0.04)), 4)})">${bend(tile.bend, amount)}</g>`);
    },
  },
  camera: {
    name: 'Uzaklaşan',
    text: 'Ekranı dolduran iki dev şeritle başlar, kamera geri çekildikçe h ve isim görünür.',
    sound: 'cinema',
    draw({ tile }, t) {
      const p = pose(t);
      const near = 8.4 + (3 - 8.4) * glide(span(t, 0.95, 1.75));
      const scale = near + (1 - near) * p.move;
      const centre = MARK_X + MIDDLE * SCALE;
      const x = centre + (WORD_WIDTH / 2 - centre) * p.move;
      const wide = (value: number, sign: number) => n(sign * HEIGHT * 1.3 * (1 - value));
      return sheet(tile.ground)
        + `<g transform="translate(${n(WORD_WIDTH / 2)} ${n(-CAP / 2)}) scale(${n(scale, 4)}) translate(${n(-x)} ${n(CAP / 2)})">`
        + letters(tile, (path, i) => `<g${fade(p.letters[i])}>${move(glyphs[i].x, 0, path)}</g>`)
        + `<g transform="translate(${MARK_X} 0) scale(${n(SCALE, 4)})">${stem(tile.stem, ` transform="translate(0 ${wide(p.first, 1)})"`)}${bend(tile.bend, p.bend, ` transform="translate(0 ${wide(p.second, -1)})"`)}</g></g>`;
    },
  },
  split: {
    name: 'Bölünen',
    text: 'Tek çizgi gelir, içinden ikincisi çıkar. Harfler de h’den iki yana doğru açılır.',
    sound: 'signature',
    draw({ tile }, t) {
      const p = pose(t);
      const apart = settle(span(t, TIMES.second, TIMES.second + 0.5));
      const near = (LEG - WIDTH / 2) / 2;
      return sheet(tile.ground)
        + letters(tile, (path, i) => {
          const start = [2.34, 2.26, 2.34, 2.42, 2.5, 2.58][i];
          const open = settle(span(t, start, start + 0.38));
          const wide = LETTER_WIDE[i] + 60;
          const from = (i < 2 ? 1 : -1) * wide * (1 - open);
          if (open <= 0 || open >= 1) return open <= 0 ? '' : move(glyphs[i].x, 0, path);
          return `<clipPath id="s${i}"><rect x="${LETTER_LEFT[i] - 30}" y="-800" width="${wide}" height="1200"/></clipPath><g clip-path="url(#s${i})">${move(glyphs[i].x + from, 0, path)}</g>`;
        })
        + held(t, () => (t < TIMES.second ? '' : bend(tile.bend, p.bend, ` transform="translate(${n(-near * (1 - apart))} 0)"`))
          + stem(tile.stem, `${fade(p.first)} transform="translate(${n(near * (1 - apart))} ${n(34 * (1 - p.first))})"`));
    },
  },
  equals: {
    name: 'Eşittir',
    text: 'İki yatay çizgi önce “=” işareti olur, dönüp 11’e, sonra h’ye dönüşür.',
    sound: 'guitar',
    draw({ tile }, t) {
      const p = pose(t);
      const turn = -90 * (1 - glide(span(t, 0.58, 1.02)));
      return sheet(tile.ground)
        + letters(tile, (path, i) => {
          const amount = p.letters[i];
          const base = LETTER_LEFT[i];
          return `<g${fade(Math.min(1, amount * 1.6))} transform="translate(${n(base)} 0) rotate(${n(-80 * (1 - amount))}) translate(${n(glyphs[i].x - base)} 0)">${path}</g>`;
        })
        + held(t, () => `<g transform="rotate(${n(turn)} ${n(MIDDLE)} ${-HEIGHT / 2})">${stem(tile.stem, `${fade(p.first)} transform="translate(0 ${n(-150 * (1 - p.first))})"`)}${bend(tile.bend, p.bend, `${fade(p.second)} transform="translate(0 ${n(150 * (1 - p.second))})"`)}</g>`);
    },
  },
  blocks: {
    name: 'Bloklar',
    text: 'Çizgiler blok blok dizilir, adım adım bükülür, sonra bloklar kaynaşır.',
    sound: 'arcade',
    draw({ tile }, t) {
      const gap = 13 * (1 - glide(span(t, 1.72, 1.98)));
      const size = (HEIGHT - gap * 4) / 5;
      const steps = Math.round(pose(t).bend * 8) / 8;
      const pile = (d: string, colour: string, start: number) => gap === 0 ? `<path fill="none" stroke="${colour}" stroke-width="${WIDTH}" d="${d}"/>` : [0, 1, 2, 3, 4].map((k) =>
        t < start + k * 0.05 ? '' : `<path fill="none" stroke="${colour}" stroke-width="${WIDTH}" stroke-dasharray="0 ${n(k * (size + gap))} ${n(size)} 999" d="${d}"/>`).join('');
      return sheet(tile.ground)
        + letters(tile, (path, i) => {
          const level = Math.min(4, Math.max(0, Math.ceil((t - TIMES.letters[i]) / 0.045)));
          return level === 0 ? '' : `<clipPath id="b${i}"><rect x="${LETTER_LEFT[i] - 60}" y="${n(210 - level * 230)}" width="${LETTER_WIDE[i] + 120}" height="1200"/></clipPath><g clip-path="url(#b${i})">${move(glyphs[i].x, 0, path)}</g>`;
        })
        + held(t, () => pile(`M${WIDTH / 2} 0V-${HEIGHT}`, tile.stem, 0.06) + pile(bendPath(steps), tile.bend, 0.32));
    },
  },
  ground: {
    name: 'Renk açılan',
    text: 'Beyaz zeminde başlar. h tamamlanınca renk içinden dalga gibi bütün ekrana yayılır.',
    sound: 'glass',
    draw({ tile, light }, t) {
      const wave = settle(span(t, LAND, LAND + 0.75));
      const at = place(pose(LAND).move);
      const cx = at.x + (LEG - 39 - 55 / 2) * at.scale;
      const cy = at.y - 130 * at.scale;
      return sheet('#ffffff') + still(light, t)
        + (wave > 0 ? `<clipPath id="g"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(4600 * wave)}"/></clipPath><g clip-path="url(#g)">${sheet(tile.ground)}${still(tile, t)}</g>` : '');
    },
  },
};
