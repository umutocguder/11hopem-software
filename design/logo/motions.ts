// Created by 11Hopem
import { bend, CAP, glide, glyphs, LEG, LETTERS_X, MARK_X, n, ONES_X, PITCH, SCALE, settle, span, stem, WIDTH, WORD_WIDTH, type Palette } from './hop.ts';

export const STAGE = [WORD_WIDTH / 2 - 3400, -CAP / 2 - 1912.5, 6800, 3825];
export type Beats = { keys: number[]; bend: { from: number; to: number }; amount: (time: number) => number; nudges: number[]; land: number; letters: number[]; finish: number };
type Motion = { name: string; text: string; sound: string; beats: Beats; draw: (p: Palette, time: number) => string };

const [LEFT, TOP, WIDE, HIGH] = STAGE;
const REST = LEG - WIDTH / 2;
const STEP = PITCH * SCALE;
const THICK = WIDTH * SCALE;
const MIDDLE = WORD_WIDTH / 2;
const TIGHT = 3.5 * STEP + THICK / 2;
const CENTRES = [313, 942, 1535, 2290];
const WIDTHS = [551, 522, 530, 796];
const HOME = [0, STEP, MARK_X, MARK_X + STEP, ...CENTRES.map((x) => LETTERS_X + x - THICK / 2)];
const EIGHT = [7, 6, 5, 4, 3, 2, 1, 0];
const LETTER_RIGHT = [...ONES_X.map((x) => x + THICK), LETTERS_X + 589, LETTERS_X + 1203, LETTERS_X + 1800, LETTERS_X + 2688];

const sheet = (p: Palette) => `<rect x="${n(LEFT)}" y="${n(TOP)}" width="${WIDE}" height="${HIGH}" fill="${p.ground}"/>`;
const at = (x: number, y: number, body: string, more = '') => `<g transform="translate(${n(x)} ${n(y)})${more}">${body}</g>`;
const box = (x: number, y: number, wide: number, high: number, fill: string, more = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(wide)}" height="${n(high)}" fill="${fill}"${more}/>`;
const zoom = (value: number, x: number, body: string) =>
  `<g transform="translate(${n(MIDDLE)} ${-CAP / 2}) scale(${n(value, 4)}) translate(${n(-x)} ${CAP / 2})">${body}</g>`;
const letter = (p: Palette, i: number) => `<path fill="${p[glyphs[i].tone]}" d="${glyphs[i].d}"/>`;
const mark = (x: number, y: number, scale: number, body: string) => at(x, y, body, ` scale(${n(scale, 4)})`);
const digit = (p: Palette, i: number, x: number, y: number) => box(x, y - CAP, THICK, CAP, i === 1 || i === 3 ? p.bend : p.stem);
const picked = (p: Palette, from: number, to: number, shown: number, bottom = 60, y = 0) =>
  (shown > 0 ? box(from - 60, y - CAP - 60, to - from + 120, CAP + 60 + bottom, p.bend, ` opacity="${n(0.28 * shown, 3)}"`) : '');

const mix = (from: number, to: number, move: number) => from + (to - from) * move;
const blink = (time: number, since: number) => (time - since) % 0.56 < 0.34;
const press = (time: number, start: number) => 26 * (1 - settle(span(time, start, start + 0.16)));
const gap = (amount: number) => PITCH + (REST - PITCH) * (1 - (1 - amount) ** 2);
const run = (start: number, step: number, count: number) => Array.from({ length: count }, (_, i) => start + i * step);
const passed = (time: number, starts: number[]) => starts.filter((start) => time >= start).length;

function beat(keys: number[], nudges: number[], from: number, to: number, turns: number[], finish = Math.max(...turns) + 0.22): Beats {
  return { keys, nudges, bend: { from, to }, amount: (time) => glide(span(time, from, to)), land: to - 0.08, letters: [keys[0], keys[1] ?? keys[0], ...turns], finish };
}

const word = (p: Palette, beats: Beats, time: number) =>
  glyphs.map((g, i) => (time >= beats.letters[i] ? at(g.x, press(time, beats.letters[i]), letter(p, i)) : '')).join('');
function caret(p: Palette, beats: Beats, time: number) {
  const last = [...beats.keys, ...beats.nudges, ...beats.letters].filter((start) => start <= time).reduce((a, b) => Math.max(a, b), 0);
  return (x: number, high: number, wide: number) => (time < beats.keys[0] || time - last < 0.3 || blink(time, last) ? box(x, -high, wide, high, p.bend) : '');
}
function wordCaret(p: Palette, beats: Beats, time: number) {
  const latest = beats.letters.map((start, i) => ({ start, i })).filter(({ start }) => start <= time).sort((a, b) => b.start - a.start)[0];
  return latest && time < beats.finish + 0.9 ? caret(p, beats, time)(LETTER_RIGHT[latest.i] + (latest.i ? 70 : 36), CAP, latest.i ? 62 : 50) : '';
}
const lineCaret = (p: Palette, beats: Beats, time: number, count: number) => caret(p, beats, time)(count ? count * STEP - 80 : 0, CAP, 50);

type Line = { wide: (i: number) => number; x?: (i: number) => number; born?: (i: number) => number };
const place = ({ wide, x = (i) => i * STEP }: Line, i: number) => mix(x(i), HOME[i], wide(i));
function strip(p: Palette, beats: Beats, time: number, line: Line) {
  const { born = (i) => beats.keys[i] } = line;
  const amount = beats.amount(time);
  return EIGHT.map((i) => {
    if (time < born(i)) return '';
    const x = place(line, i);
    const y = press(time, born(i));
    if (i === 3) return mark(x + (gap(amount) - PITCH - REST) * SCALE, y, SCALE, bend(p.bend, amount));
    if (i < 4) return digit(p, i, x, y);
    const turn = beats.letters[i - 2];
    const thin = time < turn ? 1 - span(time, turn - 0.08, turn) : settle(span(time, turn, turn + 0.2));
    return at(x + THICK / 2, y, time < turn ? digit(p, i, -THICK / 2, 0) : at(-CENTRES[i - 4], 0, letter(p, i - 2)), ` scale(${n(Math.max(0.04, thin), 3)} 1)`);
  }).join('');
}

const row = beat(run(0.3, 0.11, 8), [], 1.6, 2.15, [2.4, 2.52, 2.64, 2.76]);
const copy = beat([0.4, 0.7], [1.12, 1.38], 1.85, 2.4, [2.68, 2.78, 2.88, 2.98]);
const grid = beat(run(0.3, 0.075, 8), [1.05, 1.27, 1.49, 1.8, 1.95], 2.08, 2.6, [2.76, 2.87, 2.98, 3.09]);
const fill = beat([0.4, 0.66], [1.02, ...run(1.34, 0.09, 6)], 2.08, 2.6, [2.76, 2.87, 2.98, 3.09]);
const replace = beat(run(0.3, 0.08, 8), [1.15], 1.4, 1.92, [2.24, 2.46, 2.68, 2.9]);
const sweep = beat(run(0.3, 0.08, 8), [1.2, 1.78, 1.86, 1.95], 2.02, 2.5, [2.24, 2.42, 2.58, 2.77], 3.08);
const cursors = beat(run(0.3, 0.08, 8), [1.25], 1.98, 2.46, [1.98, 2.0, 2.02, 2.04], 2.7);
const hold = beat([0.3, ...run(0.72, 0.045, 13)], run(1.52, 0.07, 6), 2.1, 2.62, [2.78, 2.89, 3.0, 3.11]);
const split = beat([0.35], [0.75, 1.12, 1.49], 1.9, 2.42, [2.6, 2.71, 2.82, 2.93]);
const accordion = beat(run(0.3, 0.08, 8), [1.22, 1.62], 2.1, 2.62, [2.3, 2.17, 2.04, 1.91], 2.86);

const LINES = 960;

export const MOTIONS: Record<string, Motion> = {
  row: {
    name: 'Sekiz tane 1',
    text: 'Bütün satır 1 ile dolar. Dördüncüsü bükülüp h olur, sağdakiler sırayla dönüp opem harflerine çevrilir.',
    sound: 'laptop',
    beats: row,
    draw(p, t) {
      const wide = glide(span(t, 1.6, 2.2));
      return sheet(p) + zoom(mix(1.3, 1, wide), mix(TIGHT, MIDDLE, wide), strip(p, row, t, { wide: () => wide }) + (t < 1.6 ? lineCaret(p, row, t, passed(t, row.keys)) : ''));
    },
  },
  copy: {
    name: 'Kopyala, yapıştır',
    text: '11 yazılır, seçilir ve yanına bir eşi daha yapıştırılır. Eşinin ikinci 1’i bükülüp h olur, opem yazılır.',
    sound: 'thock',
    beats: copy,
    draw(p, t) {
      const slide = settle(span(t, 1.38, 1.7));
      const move = glide(span(t, 2.3, 2.72));
      const picked = settle(span(t, 1.12, 1.28));
      const middle = (mix(0, MARK_X, slide) + (gap(copy.amount(t)) + WIDTH) * SCALE) / 2;
      const around = (x: number, shown: number) => box(x - 60, -CAP - 60, (STEP + THICK + 120) * picked, CAP + 120, p.bend, ` opacity="${n(0.28 * shown, 3)}"`);
      const twin = t >= 1.38 ? mark(MARK_X, press(t, 1.38), SCALE, stem(p.stem) + bend(p.bend, copy.amount(t), ` transform="translate(${n(gap(copy.amount(t)) - REST)} 0)"`)) : '';
      return sheet(p) + zoom(mix(2.3, 1, move), mix(middle, MIDDLE, move), (t >= 1.12 ? around(0, 1 - span(t, 1.38, 1.5)) + (t >= 1.38 ? around(MARK_X, 1 - span(t, 1.6, 1.8)) : '') : '')
        + twin + word(p, copy, t)
        + (t < 1.12 ? caret(p, copy, t)([0, THICK + 40, STEP + THICK + 60][copy.keys.filter((start) => t >= start).length], CAP, 44) : t > copy.letters[2] ? wordCaret(p, copy, t) : ''));
    },
  },
  grid: {
    name: 'Üç satır 1',
    text: 'Satır 1 ile dolar, seçilip üstüne ve altına yapıştırılır. Üstteki ve alttaki çekilir, ortadaki 11hopem olur.',
    sound: 'cream',
    beats: grid,
    draw(p, t) {
      const wide = glide(span(t, 2.08, 2.6));
      const extra = [-LINES, LINES].map((y, r) => {
        const born = grid.nudges[r + 1];
        if (t < born) return '';
        return picked(p, 0, 7 * STEP + THICK, 1 - span(t, born + 0.18, born + 0.4), 60, y) + EIGHT.map((i) => {
          const high = CAP * (1 - glide(span(t, 1.8 + i * 0.035, 2.12 + i * 0.035)));
          return high > 0.5 ? box(i * STEP, y + press(t, born) - (r ? high : CAP), THICK, high, i === 1 || i === 3 ? p.bend : p.stem) : '';
        }).join('');
      }).join('');
      const held = settle(span(t, 1.05, 1.2));
      return sheet(p) + zoom(mix(1.3, 1, wide), mix(TIGHT, MIDDLE, wide), (t >= 1.05 ? picked(p, 0, (7 * STEP + THICK) * held, 1 - span(t, 1.67, 1.85)) : '') + extra
        + strip(p, grid, t, { wide: () => wide }) + (t < 1.05 ? lineCaret(p, grid, t, passed(t, grid.keys)) : ''));
    },
  },
  fill: {
    name: 'Çekerek çoğalt',
    text: '11 yazılıp seçilir. Köşesinden sağa çekilir, tablodaki gibi yeni 1’ler dolar. Sonra h bükülür, 1’ler harfe döner.',
    sound: 'clicky',
    beats: fill,
    draw(p, t) {
      const wide = glide(span(t, 2.08, 2.6));
      const pull = glide(span(t, 1.2, 1.85));
      const reach = fill.nudges.slice(1).reduce((sum, start) => sum + settle(span(t, start - 0.03, start + 0.05)), 2);
      const right = reach * STEP - STEP + THICK;
      const shown = span(t, 1.02, 1.18) - span(t, 1.92, 2.08);
      const grip = shown > 0 ? `<g opacity="${n(shown, 3)}">${box(right + 60 - 62, -2, 124, 124, p.ground)}${box(right + 60 - 42, 18, 84, 84, p.bend)}</g>` : '';
      return sheet(p) + zoom(mix(mix(2.2, 1.3, pull), 1, wide), mix(mix((STEP + THICK) / 2, TIGHT, pull), MIDDLE, wide), picked(p, 0, right, shown)
        + strip(p, fill, t, { wide: () => wide, born: (i) => (i < 2 ? fill.keys[i] : fill.nudges[i - 1]) }) + grip
        + (t < 1.02 ? caret(p, fill, t)([0, THICK + 40, STEP + THICK + 60][passed(t, fill.keys)], CAP, 44) : ''));
    },
  },
  replace: {
    name: 'Bul ve değiştir',
    text: 'Satır 1 ile dolar. Seçim kutusu 1’den 1’e geçer, üstüne geldiği her 1 kendi harfine dönüşür.',
    sound: 'metal',
    beats: replace,
    draw(p, t) {
      const wide = glide(span(t, 1.4, 1.92));
      const line: Line = { wide: () => wide };
      const cells = [3, 4, 5, 6, 7].map((i) => {
        const full = i > 3 ? settle(span(t, replace.letters[i - 2], replace.letters[i - 2] + 0.2)) : 0;
        const bent = i > 3 ? 0 : replace.amount(t);
        const half = (i > 3 ? mix(THICK, WIDTHS[i - 4], full) : THICK) / 2;
        const middle = place(line, i) + THICK / 2;
        return { from: middle - half - bent * 60, to: middle + half + bent * (REST - PITCH) * SCALE, bottom: mix(60, 200, full) };
      });
      const spot = cells.slice(1).reduce((from, next, k) => {
        const move = glide(span(t, replace.letters[k + 2] - 0.17, replace.letters[k + 2] - 0.05));
        return { from: mix(from.from, next.from, move), to: mix(from.to, next.to, move), bottom: mix(from.bottom, next.bottom, move) };
      }, cells[0]);
      return sheet(p) + zoom(mix(1.3, 1, wide), mix(TIGHT, MIDDLE, wide), picked(p, spot.from, spot.to, span(t, 1.13, 1.17) * (1 - span(t, 3.15, 3.35)), spot.bottom)
        + strip(p, replace, t, line) + (t < 1.13 ? lineCaret(p, replace, t, passed(t, replace.keys)) : ''));
    },
  },
  sweep: {
    name: 'Seçerek çevir',
    text: '1’ler aralanır. Soldan sağa bir seçim sürüklenir, üzerinden geçtiği her 1 harfe dönüşür.',
    sound: 'felt',
    beats: sweep,
    draw(p, t) {
      const wide = glide(span(t, 1.2, 1.7));
      const head = span(t, 1.75, 2.9) * WORD_WIDTH;
      const tail = glide(span(t, 2.7, 3.15)) * WORD_WIDTH;
      return sheet(p) + zoom(mix(1.3, 1, wide), mix(TIGHT, MIDDLE, wide), (t > 1.75 && t < 3.15 ? picked(p, tail, head, 1 - span(t, 2.95, 3.15), 200) : '')
        + strip(p, sweep, t, { wide: () => wide }) + (t < 1.2 ? lineCaret(p, sweep, t, passed(t, sweep.keys)) : ''));
    },
  },
  cursors: {
    name: 'Çoklu imleç',
    text: 'Değişecek her 1’in yanında ayrı bir imleç yanıp söner. Tek tuşa basılır, hepsi aynı anda 11hopem olur.',
    sound: 'space',
    beats: cursors,
    draw(p, t) {
      const wide = glide(span(t, 1.0, 1.5));
      const line: Line = { wide: () => wide };
      const many = t >= 1.25 && t < 1.98 && (t < 1.5 || blink(t, 1.5)) ? [3, 4, 5, 6, 7].map((i) => box(place(line, i) + THICK + 46, -CAP, 46, CAP, p.bend)).join('') : '';
      return sheet(p) + zoom(mix(1.3, 1, wide), mix(TIGHT, MIDDLE, wide), strip(p, cursors, t, line) + many + (t < 1 ? lineCaret(p, cursors, t, passed(t, cursors.keys)) : ''));
    },
  },
  hold: {
    name: 'Basılı tut',
    text: '1 tuşu basılı kalır, satır taşar. Fazlası tek tek silinir, kalan sekiz 1 11hopem olur.',
    sound: 'glass',
    beats: hold,
    draw(p, t) {
      const wide = glide(span(t, 2.1, 2.65));
      const back = glide(span(t, 1.25, 2.1));
      const gone = passed(t, hold.nudges);
      const extra = run(8, 1, 6).map((i) => (t >= hold.keys[i] && i < 14 - gone ? digit(p, i, i * STEP, press(t, hold.keys[i])) : '')).join('');
      return sheet(p) + zoom(mix(1.3, 1, wide), mix(mix(6.5 * STEP + THICK / 2, TIGHT, back), MIDDLE, wide), strip(p, hold, t, { wide: () => wide }) + extra
        + (t < 2.1 ? lineCaret(p, hold, t, passed(t, hold.keys) - gone) : ''));
    },
  },
  split: {
    name: 'İkiye bölün',
    text: 'Tek bir 1 ikiye, sonra dörde, sonra sekize bölünür. Ortadakiler h olur, sağdakiler harfe döner.',
    sound: 'wood',
    beats: split,
    draw(p, t) {
      const wide = glide(span(t, 1.9, 2.45));
      const slot = (i: number, parts: number) => 3.5 + Math.floor((i * parts) / 8) - (parts - 1) / 2;
      const x = (i: number) => STEP * split.nudges.reduce((from, start, k) => mix(from, slot(i, 2 ** (k + 1)), settle(span(t, start, start + 0.3))), slot(i, 1));
      const near = mix(2.3, 1.3, glide(span(t, 0.75, 1.75)));
      return sheet(p) + zoom(mix(near, 1, wide), mix(TIGHT, MIDDLE, wide), strip(p, split, t, { wide: () => wide, x, born: () => 0.35 })
        + (t < 0.35 ? box(TIGHT - 25, -CAP, 50, CAP, p.bend) : ''));
    },
  },
  accordion: {
    name: 'Akordeon',
    text: 'Sekiz tane 1 sıkışır, bırakılınca sağdan başlayarak açılır. Açılan her 1 harfe döner, en son h bükülür.',
    sound: 'spring',
    beats: accordion,
    draw(p, t) {
      const tight = settle(span(t, 1.22, 1.45));
      const move = glide(span(t, 1.42, 1.95));
      const line: Line = {
        wide: (i) => settle(span(t, 1.62 + Math.min(5, 7 - i) * 0.09, 2.07 + Math.min(5, 7 - i) * 0.09)),
        x: (i) => mix(i, 3.5 + (i - 3.5) * 0.68, tight) * STEP,
      };
      return sheet(p) + zoom(mix(1.3, 1, move), mix(TIGHT, MIDDLE, move), strip(p, accordion, t, line) + (t < 1.22 ? lineCaret(p, accordion, t, passed(t, accordion.keys)) : ''));
    },
  },
};
