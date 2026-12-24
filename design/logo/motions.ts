// Created by 11Hopem
import { glide, n, settle, span, type Palette } from './hop.ts';
import { draw, TALL, type Word } from './letters.ts';

export const STAGE = [-1000, -562.5, 2000, 1125];
export type Beats = { keys: number[]; bend: { from: number; to: number }; amount: (time: number) => number; nudges: number[]; land: number; letters: number[]; finish: number };
type Motion = { name: string; text: string; beats: Beats; draw: (p: Palette, word: Word, time: number) => string };
type Bar = { wide?: number; x?: number; lift?: number; high?: number; sway?: number; amount?: number; lean?: number; pivot?: [number, number] };

const ELEVEN = Array.from({ length: 11 }, (_, i) => i);
const LETTER = [0, 1, 2, 2, 3, 4, 4, 5, 6, 6, 6];
const PART = [0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 2];
const CLOSE = 1.3;

const mix = (from: number, to: number, move: number) => from + (to - from) * move;
const run = (start: number, step: number, count: number) => Array.from({ length: count }, (_, i) => start + i * step);
const press = (time: number, start: number) => 8 * (1 - settle(span(time, start, start + 0.16)));

function beat(keys: number[], nudges: number[], from: number, to: number, turns: number[], finish = Math.max(...turns, to) + 0.3): Beats {
  return { keys, nudges, bend: { from, to }, amount: (time) => glide(span(time, from, to)), land: to - 0.08, letters: [keys[0], keys[1] ?? keys[0], ...turns], finish };
}
function turned(beats: Beats, i: number, time: number) {
  if (i < 3) return 0;
  if (i === 3) return beats.amount(time);
  const start = beats.letters[LETTER[i] - 1] + PART[i] * 0.05;
  return settle(span(time, start, start + 0.42));
}
const row = (word: Word, i: number, pitch = 1.75) => word.wide / 2 + (i - 5) * pitch * word.style.weight;

function scene(p: Palette, word: Word, beats: Beats, time: number, zoom: number, bar: (i: number) => Bar | null, focus = word.wide / 2, more = '') {
  const bars = ELEVEN.map((i) => {
    const pose = bar(i);
    if (!pose) return '';
    const { wide = 1, x = row(word, i), amount = turned(beats, i, time), lean = 0, pivot = [0, 0], ...rest } = pose;
    const foot = mix(x, word.strokes[i].foot, wide);
    const body = draw(p, word, i, { ...rest, foot, amount });
    return Math.abs(lean) > 0.01 ? `<g transform="rotate(${n(lean)} ${n(foot + pivot[0])} ${n(pivot[1])})">${body}</g>` : body;
  }).join('');
  const scale = (1200 / word.wide) * zoom;
  const [left, top, wide, high] = STAGE;
  return `<rect x="${left}" y="${top}" width="${wide}" height="${high}" fill="${p.ground}"/><g transform="scale(${n(scale, 4)}) translate(${n(-focus)} ${TALL / 2})">${bars}${more}</g>`;
}
function caret(p: Palette, word: Word, beats: Beats, time: number, until: number) {
  const count = beats.keys.filter((start) => start <= time).length;
  const since = time - (beats.keys[count - 1] ?? 0);
  if (time >= until || (count && since > 0.3 && (since - 0.3) % 0.56 > 0.34)) return '';
  const { weight } = word.style;
  const x = count ? row(word, count - 1) + weight * 0.85 : row(word, 0) - weight / 2;
  return `<rect x="${n(x)}" y="-${TALL}" width="${n(weight * 0.3)}" height="${TALL}" fill="${p.bend}"/>`;
}
const typed = (beats: Beats, i: number, time: number, pose: Bar) => (time < beats.keys[i] ? null : { lift: press(time, beats.keys[i]), ...pose });

const line = beat(run(0.3, 0.085, 11), [], 1.42, 1.97, [2.15, 2.28, 2.41, 2.54]);
const accordion = beat(run(0.3, 0.075, 11), [1.22, 1.62], 2.1, 2.62, [2.3, 2.17, 2.04, 1.91]);

const leap = (letter: number) => 1.5 + letter * 0.14;
const jump = beat(run(0.3, 0.075, 11), [1.22, leap(0), ...[0, 1].map((l) => leap(l) + 0.38)], leap(2) + 0.06, leap(2) + 0.46, [3, 4, 5, 6].map((l) => leap(l) + 0.38));

const rise = (i: number) => 2.05 + (10 - i) * 0.07;
const domino = beat(run(0.3, 0.07, 11), run(1.28, 0.11, 7), 2.54, 3.0, [2.47, 2.38, 2.26, 2.12]);

const shut = (i: number) => 1.5 + i * 0.075;
const fan = beat([0.35], [...run(0.7, 0.1, 6), 1.5, 1.66], 1.77, 2.25, [1.93, 2.08, 2.21, 2.35]);

const drop = (i: number) => 0.62 + i * 0.17;
const deal = beat([0.35], [1, 2, 5, 8, 9].map(drop), drop(3), drop(3) + 0.45, [4, 6, 7, 10].map(drop));

const cradle = beat(run(0.3, 0.06, 11), [1.06, 1.5, 1.94], 2.14, 2.6, [2.24, 2.35, 2.46, 2.58]);
const levels = beat(run(0.3, 0.07, 11), run(1.15, 0.14, 6), 2.12, 2.62, [2.42, 2.54, 2.66, 2.78]);
const wind = beat(run(0.3, 0.07, 11), run(1.2, 0.12, 6), 2.12, 2.6, [2.2, 2.33, 2.46, 2.59]);

const ORDER = [5, 4, 6, 3, 7, 2, 8, 1, 9, 0, 10];
const curtain = beat(run(0.36, 0.085, 11), [1.36, 1.66], 2.0, 2.48, [2.24, 2.36, 2.1, 1.94]);

export const MOTIONS: Record<string, Motion> = {
  row: {
    name: 'On bir tane 1',
    text: 'Satır 1 ile dolar. Dördüncüsü bükülüp h olur, sağdakiler sırayla bükülüp opem harflerini kurar.',
    beats: line,
    draw(p, word, t) {
      const wide = glide(span(t, 1.42, 2.02));
      return scene(p, word, line, t, mix(CLOSE, 1, wide), (i) => typed(line, i, t, { wide }), undefined, caret(p, word, line, t, 1.42));
    },
  },
  accordion: {
    name: 'Akordeon',
    text: '1’ler sıkışır, bırakılınca sağdan başlayarak açılır. Açılan her 1 bir harfe döner, en son h bükülür.',
    beats: accordion,
    draw(p, word, t) {
      const pitch = mix(1.75, 1.16, settle(span(t, 1.22, 1.45)));
      return scene(p, word, accordion, t, mix(CLOSE, 1, glide(span(t, 1.42, 1.95))), (i) => {
        const start = 1.62 + (10 - i) * 0.05;
        return typed(accordion, i, t, { x: row(word, i, pitch), wide: settle(span(t, start, start + 0.45)) });
      }, undefined, caret(p, word, accordion, t, 1.22));
    },
  },
  hop: {
    name: 'Zıpla',
    text: '1’ler çömelir, soldan sağa sırayla zıplar. Yere inen her 1 harf olmuştur. Adınızdaki hop.',
    beats: jump,
    draw(p, word, t) {
      const crouch = settle(span(t, 1.22, 1.4));
      return scene(p, word, jump, t, mix(CLOSE, 1, glide(span(t, 1.45, 2.1))), (i) => {
        const start = leap(LETTER[i]) + PART[i] * 0.03;
        const air = span(t, start, start + 0.4);
        const pose = { wide: Math.max(glide(air), glide(span(t, 1.65, 2.15))), high: 1 - 0.24 * crouch * (1 - span(air, 0, 0.3)), ...(i > 3 && { amount: glide(span(air, 0.1, 1)) }) };
        return typed(jump, i, t, air > 0 ? { ...pose, lift: -480 * air * (1 - air) } : pose);
      }, undefined, caret(p, word, jump, t, 1.22));
    },
  },
  domino: {
    name: 'Domino',
    text: 'İlk 1 devrilir, hepsi yan yana yatar. Sonra sağdan sola kalkarlar, ayağa kalkan harfe döner.',
    beats: domino,
    draw(p, word, t) {
      return scene(p, word, domino, t, mix(CLOSE, 1, glide(span(t, 1.9, 2.4))), (i) => {
        const up = settle(span(t, rise(i), rise(i) + 0.45));
        const down = span(t, 1.2 + i * 0.055, 1.56 + i * 0.055) ** 2;
        return typed(domino, i, t, { wide: glide(span(t, 1.95, 2.35)), lean: 42 * down * (1 - up), pivot: [word.style.weight / 2, 0] });
      }, undefined, caret(p, word, domino, t, 1.2));
    },
  },
  fan: {
    name: 'Yelpaze',
    text: 'Tek bir 1 yelpaze gibi açılıp on bir olur. Yelpaze soldan sağa kapanırken 11hopem yazılır.',
    beats: fan,
    draw(p, word, t) {
      const open = glide(span(t, 0.62, 1.3));
      return scene(p, word, fan, t, mix(mix(1.7, 1.2, open), 1, glide(span(t, 1.55, 2.15))), (i) => {
        const wide = glide(span(t, shut(i), shut(i) + 0.55));
        return t < 0.35 ? null : { lift: press(t, 0.35), x: word.wide * (0.5 + 0.42 * glide(span(t, 1.5, 2.35))), wide, lean: (i - 5) * 13 * open * (1 - wide), pivot: [0, 220] };
      });
    },
  },
  deal: {
    name: 'Deste',
    text: 'On bir 1 üst üste durur, tek görünür. Deste sağa kayarken her yere bir 1 bırakır, bırakılan harfe döner.',
    beats: deal,
    draw(p, word, t) {
      const step = Math.min(9, Math.max(0, Math.floor((t - drop(0)) / 0.17)));
      const deck = mix(word.strokes[step].foot, word.strokes[step + 1].foot, glide(span(t, drop(step), drop(step + 1))));
      const out = glide(span(t, 0.62, 2.17));
      return scene(p, word, deal, t, mix(1.7, 1, out), (i) => {
        const foot = Math.min(deck, word.strokes[i].foot);
        return t < 0.35 ? null : { lift: press(t, 0.35), x: foot, wide: 0, ...(i > 3 && { amount: settle(span(t, drop(i), drop(i) + 0.42)) }) };
      }, mix(word.strokes[0].foot, word.wide / 2, out));
    },
  },
  cradle: {
    name: 'Sarkaç',
    text: 'Baştaki 1 salınıp sıraya vurur, sondaki fırlar. O da dönüp vurunca sıra açılır ve harfler oluşur.',
    beats: cradle,
    draw(p, word, t) {
      const swing = (from: number, to: number) => {
        const s = span(t, from, to);
        return s < 1 ? 24 * Math.sin(Math.PI * s) : 0;
      };
      return scene(p, word, cradle, t, mix(CLOSE, 1, glide(span(t, 1.94, 2.5))), (i) => typed(cradle, i, t, {
        x: row(word, i, 1.2), wide: settle(span(t, 1.94 + i * 0.045, 2.4 + i * 0.045)), pivot: [0, -620], lean: i === 0 ? swing(1.06, 1.5) : i === 10 ? -swing(1.5, 1.94) : 0,
      }));
    },
  },
  levels: {
    name: 'Ses çubukları',
    text: 'Her tuş sesinde 1’ler ses göstergesi gibi uzayıp kısalır. Ses durunca boyları eşitlenir, harfler kurulur.',
    beats: levels,
    draw(p, word, t) {
      const wide = glide(span(t, 1.98, 2.5));
      const high = (i: number) => levels.nudges.reduce((from, start, k) => mix(from, 0.62 + 0.5 * Math.sin(i * 1.9 + k * 2.3), settle(span(t, start, start + 0.16))), 1);
      return scene(p, word, levels, t, mix(CLOSE, 1, wide), (i) => typed(levels, i, t, { wide, high: mix(high(i), 1, settle(span(t, 1.99, 2.25))) }), undefined, caret(p, word, levels, t, 1.12));
    },
  },
  wind: {
    name: 'Rüzgâr',
    text: 'Bir rüzgâr eser, bütün 1’ler sağa eğilir. Rüzgâr dinince doğrulur ve harfe dönerler, h sola bükülür.',
    beats: wind,
    draw(p, word, t) {
      return scene(p, word, wind, t, mix(CLOSE, 1, glide(span(t, 1.95, 2.5))), (i) => {
        const up = span(t, 1.95 + i * 0.045, 2.35 + i * 0.045);
        const blow = glide(span(t, 1.12 + i * 0.03, 1.5 + i * 0.03)) * (1 - glide(up));
        return typed(wind, i, t, { wide: glide(up), sway: -(46 + 9 * Math.sin(t * 13 - i * 0.6)) * blow });
      }, undefined, caret(p, word, wind, t, 1.12));
    },
  },
  curtain: {
    name: 'Perde',
    text: '1’ler iki yandan gelip ortada toplanır. Perde iki yana açılır, harfler dıştan ortaya doğru kurulur.',
    beats: curtain,
    draw(p, word, t) {
      const pitch = mix(1.75, 1.16, settle(span(t, 1.36, 1.55)));
      return scene(p, word, curtain, t, mix(CLOSE, 1, glide(span(t, 1.6, 2.15))), (i) => {
        const start = curtain.keys[ORDER.indexOf(i)] - 0.12;
        const far = (1 - settle(span(t, start, start + 0.3))) * word.wide;
        const go = 1.66 + (5 - Math.abs(i - 5)) * 0.06;
        return t < start ? null : { x: row(word, i, pitch) + (i < 5 ? -far : far), wide: settle(span(t, go, go + 0.45)) };
      });
    },
  },
};
