// Created by 11Hopem
import { bend, CAP, glide, glyphs, HEIGHT, LEG, LETTERS_X, MARK_X, n, ONES_X, PITCH, place, SCALE, settle, span, stem, WIDTH, WORD_WIDTH, type Palette } from './hop.ts';

export const STAGE = [WORD_WIDTH / 2 - 3400, -CAP / 2 - 1912.5, 6800, 3825];
export type Beats = { keys: number[]; bend: { from: number; to: number }; amount: (time: number) => number; nudges?: number[]; land: number; letters: number[]; finish: number };
type Motion = { name: string; text: string; sound: string; beats: Beats; draw: (p: Palette, time: number) => string };

const [LEFT, TOP, WIDE, HIGH] = STAGE;
const REST = LEG - WIDTH / 2;
const LETTER_RIGHT = [...ONES_X.map((x) => x + WIDTH * SCALE), LETTERS_X + 589, LETTERS_X + 1203, LETTERS_X + 1800, LETTERS_X + 2688];

const sheet = (p: Palette) => `<rect x="${n(LEFT)}" y="${n(TOP)}" width="${WIDE}" height="${HIGH}" fill="${p.ground}"/>`;
const at = (x: number, y: number, body: string, more = '') => `<g transform="translate(${n(x)} ${n(y)})${more}">${body}</g>`;
const box = (x: number, y: number, wide: number, high: number, fill: string, more = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(wide)}" height="${n(high)}" fill="${fill}"${more}/>`;
const zoom = (value: number, x: number, body: string, y = -CAP / 2) =>
  `<g transform="translate(${n(WORD_WIDTH / 2)} ${-CAP / 2}) scale(${n(value, 4)}) translate(${n(-x)} ${n(-y)})">${body}</g>`;
const letter = (p: Palette, i: number) => `<path fill="${p[glyphs[i].tone]}" d="${glyphs[i].d}"/>`;
const blink = (time: number, since: number) => (time - since) % 0.56 < 0.34;
const press = (time: number, start: number) => 26 * (1 - settle(span(time, start, start + 0.16)));
const gap = (amount: number) => PITCH + (REST - PITCH) * (amount < 1 ? 1 - (1 - Math.max(0, amount)) ** 2 : amount);

function pair(p: Palette, beats: Beats, time: number, { first = '', second = '' } = {}) {
  const amount = beats.amount(time);
  const keys = beats.keys.slice(-2);
  const down = keys.map((start) => press(time, start) / SCALE);
  return (time >= keys[0] ? stem(p.stem, ` transform="translate(0 ${n(down[0])})${first}"`) : '')
    + (time >= keys[1] ? bend(p.bend, amount, ` transform="translate(${n(gap(amount) - REST)} ${n(down[1])})${second}"`) : '');
}
const mark = (x: number, y: number, scale: number, body: string) => at(x, y, body, ` scale(${n(scale, 4)})`);
const word = (p: Palette, beats: Beats, time: number) =>
  glyphs.map((g, i) => (time >= beats.letters[i] ? at(g.x, press(time, beats.letters[i]), letter(p, i)) : '')).join('');
const home = (time: number, beats: Beats) => place(glide(span(time, beats.land + 0.1, beats.letters.reduce((a, b) => Math.min(a, b)) + 0.12)));

function caret(p: Palette, beats: Beats, time: number) {
  const last = [...beats.keys, ...beats.letters].filter((start) => start <= time).reduce((a, b) => Math.max(a, b), 0);
  return (x: number, high: number, wide: number) => (time < beats.keys[0] || time - last < 0.3 || blink(time, last) ? box(x, -high, wide, high, p.bend) : '');
}
function markCaret(p: Palette, beats: Beats, time: number) {
  const count = beats.keys.filter((start) => time >= start).length;
  return caret(p, beats, time)([0, WIDTH, gap(beats.amount(time)) + WIDTH][count] + (count ? 22 : 0), HEIGHT, 18);
}
function wordCaret(p: Palette, beats: Beats, time: number) {
  const latest = beats.letters.map((start, i) => ({ start, i })).filter(({ start }) => start <= time).sort((a, b) => b.start - a.start)[0];
  return latest && time < beats.finish + 0.9 ? caret(p, beats, time)(LETTER_RIGHT[latest.i] + (latest.i ? 70 : 36), CAP, latest.i ? 62 : 50) : '';
}

const smooth = (from: number, to: number) => (time: number) => glide(span(time, from, to));
const run = (start: number, step: number) => Array.from({ length: 6 }, (_, i) => start + i * step);
function beat(keys: number[], from: number, to: number, letters: number[], more: Partial<Beats> = {}): Beats {
  const amount = more.amount ?? smooth(from, to);
  return { keys, bend: { from, to }, amount, land: to - 0.08, letters, finish: Math.max(...letters) + 0.22, ...more };
}

const spring = (from: number, slack = 8.5, speed = 19) => (time: number) =>
  (time < from ? 0 : 1 - Math.exp(-(time - from) * slack) * Math.cos((time - from) * speed));
const mix = (from: number, to: number, move: number) => from + (to - from) * move;
const STEP = PITCH * SCALE;
const THICK = WIDTH * SCALE;
const MIDDLE = WORD_WIDTH / 2;
const digit = (p: Palette, i: number, x: number, y: number) => box(x, y - CAP, THICK, CAP, i % 2 ? p.bend : p.stem);

const NUDGES = [1.2, 1.42, 1.62, 1.8];
const four = beat([0.35, 0.53, 0.83, 1.01], 1.5, 2.07, [0.35, 0.53, 2.45, 2.58, 2.7, 2.82]);
const arrow = beat([0.4, 0.72], 1.2, 1.94, run(2.4, 0.09), {
  nudges: NUDGES, land: 1.86, amount: (time) => NUDGES.reduce((sum, start) => sum + settle(span(time, start, start + 0.14)) / 4, 0),
});
const enter = beat([0.5, 0.82], 1.42, 1.95, run(2.38, 0.07), { land: 1.5, amount: spring(1.42) });
const jump = beat([0.45, 0.78], 1.3, 1.8, run(2.36, 0.1), { land: 1.8, amount: (time) => glide(span(time, 1.36, 1.8)) });
const row = beat([0.3, 0.41, 0.52, 0.63, 0.74, 0.85, 0.96, 1.07], 1.6, 2.15, [0.3, 0.41, 2.4, 2.52, 2.64, 2.76]);
const copy = beat([0.4, 0.7], 1.85, 2.4, [0.4, 0.7, 2.68, 2.78, 2.88, 2.98], { nudges: [1.12, 1.38] });
const lines = beat([0.35, 0.58, 1.22, 1.45], 1.85, 2.4, [0.35, 0.58, 2.62, 2.73, 2.84, 2.95], { nudges: [0.92], finish: 3.62 });
const brake = beat([0.42, 0.74], 1.62, 2.1, run(2.44, 0.08), { nudges: [1.22], land: 1.7, amount: spring(1.62, 7, 17) });
const drop = beat([0.45, 0.78], 1.35, 1.95, run(2.42, 0.1));
const fling = beat([0.42, 0.74], 1.72, 2.1, [2.47, 2.38, 2.29, 2.2, 2.11, 2.02], {
  nudges: [1.1], land: 1.78, finish: 2.76, amount: (time) => (time < 1.72 ? -0.34 * glide(span(time, 1.1, 1.6)) : 1 - 1.34 * Math.exp(-(time - 1.72) * 9) * Math.cos((time - 1.72) * 20)),
});

export const MOTIONS: Record<string, Motion> = {
  four: {
    name: 'Dört tane 1',
    text: 'Dört tane 1 yazılır, yalnız sonuncusu bükülür. İlk ikisi 11 kalır, son ikisi h olur, opem yazılır.',
    sound: 'laser',
    beats: four,
    draw(p, t) {
      const amount = four.amount(t);
      const move = glide(span(t, 2.05, 2.55));
      const left = mix(2 * STEP, MARK_X, glide(span(t, 1.5, 2.07)));
      const middle = (left + (gap(amount) + WIDTH) * SCALE) / 2;
      const count = four.keys.filter((start) => t >= start).length;
      const spot = count < 4 ? (count ? count * STEP - 36 * SCALE + 45 : 0) : left + (gap(amount) + WIDTH) * SCALE + 60;
      return sheet(p) + zoom(mix(2.05, 1, move), mix(middle, MIDDLE, move), word(p, four, t) + mark(left, 0, SCALE, pair(p, four, t))
        + (t < four.land ? caret(p, four, t)(spot, CAP, 44) : t > four.letters[2] ? wordCaret(p, four, t) : ''));
    },
  },
  arrow: {
    name: 'Sol ok tuşu',
    text: 'Sol ok tuşuna dört kez basılır, ikinci 1 her basışta bir adım daha bükülür.',
    sound: 'laptop',
    beats: arrow,
    draw(p, t) {
      const h = home(t, arrow);
      const pushed = NUDGES.reduce((most, start) => Math.max(most, t >= start ? 1 - span(t, start + 0.05, start + 0.2) : 0), 0);
      const sign = span(t, 0.95, 1.1) * (1 - span(t, 2, 2.15));
      const chevron = `<path d="M34 -42L0 0L34 42M0 0H92" fill="none" stroke="${p.bend}" stroke-width="16"/>`;
      return sheet(p) + word(p, arrow, t)
        + mark(h.x, h.y, h.scale, pair(p, arrow, t) + (t < 0.98 ? markCaret(p, arrow, t) : '') + `<g opacity="${n(sign, 3)}">${at(216 - 12 * pushed, -HEIGHT / 2, chevron)}</g>`)
        + wordCaret(p, arrow, t);
    },
  },
  enter: {
    name: 'Enter',
    text: 'Sert bir Enter: ikinci 1 bir anda bükülür, yay gibi titrer, kalan harfler hızla dökülür.',
    sound: 'thock',
    beats: enter,
    draw(p, t) {
      const h = home(t, enter);
      const since = t - 1.44;
      const kick = since > 0 ? 9 * Math.exp(-since * 10) * Math.cos(since * 34) : 0;
      return sheet(p) + word(p, enter, t)
        + mark(h.x, h.y, h.scale, pair(p, enter, t, { first: ` translate(${n(-kick)} 0)` }) + (t < 1.42 ? markCaret(p, enter, t) : '')) + wordCaret(p, enter, t);
    },
  },
  jump: {
    name: 'Hop',
    text: 'İkinci 1 çömelip zıplar, havada bükülür ve h olarak yere iner. Harfler de zıplayarak gelir.',
    sound: 'combo',
    beats: jump,
    draw(p, t) {
      const h = home(t, jump);
      const crouch = Math.sin(Math.PI * span(t, 1.12, 1.36));
      const air = span(t, 1.3, 1.8);
      const after = t - 1.8;
      const squash = 1 - 0.16 * crouch * (air > 0.1 ? 0 : 1) - (after > 0 ? 0.13 * Math.exp(-after * 12) * Math.cos(after * 26) : 0);
      const shake = after > 0 ? 1 - 0.035 * Math.exp(-after * 12) * Math.cos(after * 26) : 1;
      const high = -92 * 4 * air * (1 - air);
      const hop = glyphs.map((g, i) => {
        const u = span(t, jump.letters[i] - 0.16, jump.letters[i] + 0.06);
        return u > 0 ? at(g.x, 420 * (1 - u) - 4 * 300 * u * (1 - u), letter(p, i), '').replace('<g ', `<g opacity="${n(Math.min(1, u * 3), 3)}" `) : '';
      }).join('');
      return sheet(p) + hop + mark(h.x, h.y, h.scale, pair(p, jump, t, { first: ` scale(1 ${n(shake, 4)})`, second: ` translate(0 ${n(high)}) scale(1 ${n(squash, 4)})` })
        + (t < 1.12 ? markCaret(p, jump, t) : ''));
    },
  },
  row: {
    name: 'Sekiz tane 1',
    text: 'Bütün satır 1 ile dolar. Dördüncüsü bükülüp h olur, sağdakiler sırayla dönüp opem harflerine çevrilir.',
    sound: 'chip',
    beats: row,
    draw(p, t) {
      const wide = glide(span(t, 1.6, 2.2));
      const count = row.keys.filter((start) => t >= start).length;
      const left = mix(2 * STEP, MARK_X, wide);
      const centres = [313, 942, 1535, 2290];
      const ones = row.keys.map((start, i) => {
        if (t < start || i === 2 || i === 3) return '';
        const y = press(t, start);
        if (i < 2) return digit(p, i, i * STEP, y);
        const x = mix(i * STEP + THICK / 2, LETTERS_X + centres[i - 4], wide);
        const turn = row.letters[i - 2];
        const thin = 1 - span(t, turn - 0.08, turn);
        const full = settle(span(t, turn, turn + 0.2));
        return t < turn ? at(x, y, digit(p, 0, -THICK / 2, 0), ` scale(${n(Math.max(0.04, thin), 3)} 1)`)
          : at(x, 0, at(-centres[i - 4], 0, letter(p, i - 2)), ` scale(${n(Math.max(0.04, full), 3)} 1)`);
      }).join('');
      const held = t >= row.keys[2] ? digit(p, 0, left, press(t, row.keys[2])) : '';
      const bent = t >= row.keys[3] ? mark(left + (gap(row.amount(t)) - REST) * SCALE, press(t, row.keys[3]), SCALE, bend(p.bend, row.amount(t))) : '';
      return sheet(p) + zoom(mix(1.3, 1, wide), mix(4 * STEP - 62, MIDDLE, wide), ones + held + bent
        + (t < 1.6 ? caret(p, row, t)(count ? count * STEP - 80 : 0, CAP, 50) : ''));
    },
  },
  copy: {
    name: 'Kopyala, yapıştır',
    text: '11 yazılır, seçilir ve yanına bir eşi daha yapıştırılır. Eşinin ikinci 1’i bükülüp h olur, opem yazılır.',
    sound: 'deep',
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
  lines: {
    name: 'İki satır',
    text: 'Üst satıra 11 yazılır, Enter’a basılır. Alt satırda ikinci 11 h olur, hopem yazılır, üstteki 11 inip başa geçer.',
    sound: 'spark',
    beats: lines,
    draw(p, t) {
      const across = glide(span(t, 3.12, 3.45));
      const down = glide(span(t, 3.3, 3.62));
      const wide = glide(span(t, 2.35, 2.8));
      const near = mix(mix(1.75, 1.2, wide), 1, down);
      const lone = MARK_X + ((gap(lines.amount(t)) + WIDTH) * SCALE) / 2;
      const middle = mix(mix(lone, MARK_X + (WORD_WIDTH - MARK_X) / 2, wide), MIDDLE, down);
      const upper = lines.keys.slice(0, 2).map((start, i) => (t >= start ? digit(p, i, MARK_X * (1 - across) + i * STEP, press(t, start) - 960 * (1 - down)) : '')).join('');
      const lower = glyphs.map((g, i) => (i > 1 && t >= lines.letters[i] ? at(g.x, press(t, lines.letters[i]), letter(p, i)) : '')).join('');
      const count = lines.keys.filter((start) => t >= start).length;
      const pen = caret(p, lines, t);
      const spot = MARK_X + [0, THICK + 40, STEP + THICK + 60][count > 2 ? count - 2 : t < 0.92 ? count : 0];
      const hand = t < 0.92 ? `<g transform="translate(0 -960)">${pen(spot, CAP, 46)}</g>` : t < lines.bend.from ? pen(spot, CAP, 46) : t > lines.letters[2] && t < 3.1 ? wordCaret(p, lines, t) : '';
      return sheet(p) + zoom(near, middle, upper + lower + mark(MARK_X, 0, SCALE, pair(p, lines, t)) + hand, -CAP / 2 - 480 * (1 - down));
    },
  },
  brake: {
    name: 'Ani fren',
    text: 'İkinci 1 geri çekilip hızla gelir ve birden durur. Altı durur, başı duramaz ve sola yatar.',
    sound: 'ray',
    beats: brake,
    draw(p, t) {
      const h = home(t, brake);
      const away = 95 * (glide(span(t, 1.16, 1.48)) - span(t, 1.48, 1.62) ** 2);
      const hit = t > 1.62 ? 8 * Math.exp(-(t - 1.62) * 10) * Math.sin((t - 1.62) * 34) : 0;
      return sheet(p) + word(p, brake, t)
        + mark(h.x, h.y, h.scale, pair(p, brake, t, { first: ` translate(${n(-hit)} 0)`, second: ` translate(${n(away)} 0)` }) + (t < 1.1 ? markCaret(p, brake, t) : '')) + wordCaret(p, brake, t);
    },
  },
  drop: {
    name: 'Düşen harfler',
    text: '1 ve 1 yukarıdan düşüp yere oturur. İkincisinin başı ağır gelir ve sola yatar, kalan harfler de düşer.',
    sound: 'spring',
    beats: drop,
    draw(p, t) {
      const h = home(t, drop);
      const fall = (start: number) => {
        const early = span(t, start - 0.2, start);
        const after = t - start;
        return { seen: early > 0, y: 1 - early ** 2, flat: after > 0 ? 1 - 0.12 * Math.exp(-after * 14) * Math.cos(after * 24) : 1 };
      };
      const [a, b] = drop.keys.map(fall);
      const placed = (k: ReturnType<typeof fall>, high: number) => ` translate(0 ${n(-high * k.y)}) scale(1 ${n(k.flat, 4)})`;
      const amount = drop.amount(t);
      const falling = glyphs.map((g, i) => {
        const k = fall(drop.letters[i]);
        return k.seen ? at(g.x, 0, letter(p, i), placed(k, 2300)) : '';
      }).join('');
      return sheet(p) + falling + mark(h.x, h.y, h.scale, (a.seen ? stem(p.stem, ` transform="${placed(a, 330)}"`) : '')
        + (b.seen ? bend(p.bend, amount, ` transform="translate(${n(gap(amount) - REST)} 0)${placed(b, 330)}"`) : ''));
    },
  },
  fling: {
    name: 'Mancınık',
    text: 'İkinci 1 önce sağa gerilir, bırakılınca sola çarpıp h olur ve kalan harfleri yerlerine fırlatır.',
    sound: 'power',
    beats: fling,
    draw(p, t) {
      const move = glide(span(t, 1.76, 2.04));
      const h = place(move);
      const shake = t < 1.72 ? 2.2 * span(t, 1.5, 1.72) * Math.sin(t * 95) : 0;
      const thrown = glyphs.map((g, i) => {
        const u = span(t, fling.letters[i], fling.letters[i] + 0.3);
        const out = settle(u);
        const start = i < 2 ? ONES_X[1] - g.x : [0, -644, -1233, -1856][i - 2];
        return u > 0 ? `<g opacity="${n(Math.min(1, u * 8), 3)}">${at(g.x + start * (1 - out), -620 * out * (1 - out), letter(p, i))}</g>` : '';
      }).join('');
      return sheet(p) + thrown + mark(h.x, h.y, h.scale, pair(p, fling, t, { second: ` translate(${n(shake)} 0)` }) + (t < 1.08 ? markCaret(p, fling, t) : ''));
    },
  },
};
