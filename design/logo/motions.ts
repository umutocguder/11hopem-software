// Created by 11Hopem
import { glide, n, settle, span, type Palette } from './hop.ts';
import { draw, TALL, type Word } from './letters.ts';

export const STAGE = [-1000, -562.5, 2000, 1125];
export type Hit = { at: number; bar: number; power: number };
export type Beats = { keys: number[]; hits: Hit[]; locks: number[] };
type Motion = { name: string; text: string; beats: Beats; draw: (p: Palette, word: Word, time: number) => string };
type Bar = { x?: number; wide?: number; lift?: number; high?: number; sway?: number; amount?: number; lean?: number; pivot?: [number, number] };

export const ORDER = [[8, 9, 10], [7], [5, 6], [4], [2, 3], [0, 1]];
const PULSE = 0.24;
const ROLL = 0.07;
const TURN = 0.26;
const CLOSE = 1.3;

const mix = (from: number, to: number, move: number) => from + (to - from) * move;
const channels = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const blend = (from: string, to: string, move: number) => `#${channels(from).map((value, i) => Math.round(mix(value, channels(to)[i], move)).toString(16).padStart(2, '0')).join('')}`;
const run = (start: number, step: number, count: number) => Array.from({ length: count }, (_, i) => start + i * step);
const slam = (move: number) => move ** 2.4;
const arrive = (time: number, at: number, seconds = TURN) => slam(span(time, at - seconds, at));
const dip = (time: number, at: number, size = 12) => (time < at ? 0 : size * (1 - settle(span(time, at, at + 0.18))));

const KEYS = run(0.3, 0.1, 11);
const lockAt = (first: number, back = false) => ORDER.flatMap((bars, k) =>
  bars.map((bar, j): [number, number] => [back ? bars[bars.length - 1 - j] : bar, first + k * PULSE - (bars.length - 1 - j) * (k === 5 ? 0.12 : ROLL)])).sort(([a], [b]) => a - b).map(([, at]) => at);
const beats = (first: number, hits: [number, number, number][], keys = KEYS, back = false): Beats => ({ keys, hits: hits.map(([at, bar, power]) => ({ at, bar, power })), locks: lockAt(first, back) });
const row = (word: Word, i: number, pitch = 1.75) => word.wide / 2 + (i - 5) * pitch * word.style.weight;

function scene(p: Palette, word: Word, { keys, locks }: Beats, time: number, zoom: number, pose: (i: number) => Bar, focus = word.wide / 2, drop = 70) {
  const bars = keys.map((key, i) => {
    if (time < key - 0.07) return '';
    const { x = row(word, i), wide = 1, lift = 0, lean = 0, pivot = [0, 0], amount = arrive(time, locks[i]), ...rest } = pose(i);
    const foot = mix(x, word.strokes[i].foot, wide);
    const fallen = drop * (slam(span(time, key - 0.07, key)) - 1);
    const body = draw({ ...p, bend: blend(p.stem, p.bend, amount) }, word, i, { ...rest, foot, amount, lift: lift + fallen + dip(time, key) + dip(time, locks[i]) });
    const shown = span(time, key - 0.07, key - 0.04);
    const seen = shown < 1 ? `<g opacity="${n(shown)}">${body}</g>` : body;
    return Math.abs(lean) > 0.01 ? `<g transform="rotate(${n(lean)} ${n(foot + pivot[0])} ${n(pivot[1])})">${seen}</g>` : seen;
  }).join('');
  const [left, top, wide, high] = STAGE;
  return `<rect x="${left}" y="${top}" width="${wide}" height="${high}" fill="${p.ground}"/><g transform="scale(${n((1200 / word.wide) * zoom, 4)}) translate(${n(-focus)} ${TALL / 2})">${bars}</g>`;
}

const line = beats(2.06, [[1.7, 5, 1.1]]);
const accordion = beats(2.3, [[1.56, 5, 1.1], [1.98, 5, 0.8]]);
const jump = beats(2.1, [[1.54, 5, 1]]);

const tip = (i: number) => 1.42 + i * 0.06;
const domino = beats(2.62, [...run(0, 1, 11).map((i): [number, number, number] => [tip(i), i, 0.55]), [tip(10) + 0.13, 10, 1.1]]);

const fan = beats(2.06, [[1.7, 5, 1.1]]);
const deal = beats(1.88, [], KEYS, true);
const cradle = beats(2.56, [[1.74, 0, 1], [2.08, 10, 1]]);

const BOUNCE = run(1.44, 0.12, 5);
const levels = beats(2.36, BOUNCE.map((at, k) => [at, 5, 0.85 + 0.1 * (k % 2)]));

const gust = (i: number) => 1.42 + i * 0.05;
const wind = beats(2.4, KEYS.map((_, i) => [gust(i), i, 0.45]));

const SIDES = [5, 4, 6, 3, 7, 2, 8, 1, 9, 0, 10];
const curtain = beats(2.08, [[1.72, 5, 1.1]], KEYS.map((_, i) => KEYS[SIDES.indexOf(i)]));

export const MOTIONS: Record<string, Motion> = {
  row: {
    name: 'On bir tane 1',
    text: 'Satır açılır, sonra her 1 olduğu yerde bükülür.',
    beats: line,
    draw(p, word, t) {
      const wide = arrive(t, 1.7);
      return scene(p, word, line, t, mix(CLOSE, 1, wide), () => ({ wide }));
    },
  },
  accordion: {
    name: 'Akordeon',
    text: '1’ler ortada sıkışıp birbirine vurur, sonra açılıp harfe döner.',
    beats: accordion,
    draw(p, word, t) {
      const wide = arrive(t, 1.98, 0.32);
      return scene(p, word, accordion, t, mix(CLOSE, 1, wide), (i) => ({ wide, x: row(word, i, mix(1.75, 1.12, arrive(t, 1.56, 0.2))) }));
    },
  },
  hop: {
    name: 'Zıpla',
    text: '1’ler çömelir, sırası gelen zıplar. Yere indiğinde harf olmuştur.',
    beats: jump,
    draw(p, word, t) {
      const wide = glide(span(t, 1.56, 1.84));
      return scene(p, word, jump, t, mix(CLOSE, 1, wide), (i) => {
        const air = span(t, jump.locks[i] - 0.36, jump.locks[i]);
        return { wide, high: 1 - 0.24 * arrive(t, 1.54, 0.16) * (1 - settle(span(air, 0, 0.35))), lift: -520 * air * (1 - air), amount: glide(span(air, 0.25, 1)) };
      });
    },
  },
  domino: {
    name: 'Domino',
    text: 'İlk 1 devrilir, hepsi birbirini devirir. Sonra kalkan harfe döner.',
    beats: domino,
    draw(p, word, t) {
      const wide = glide(span(t, 2.16, 2.42));
      return scene(p, word, domino, t, mix(CLOSE, 1, wide), (i) => ({
        wide, lean: 42 * span(t, tip(i), tip(i) + 0.13) ** 2 * (1 - arrive(t, domino.locks[i])), pivot: [word.style.weight / 2, 0],
      }));
    },
  },
  fan: {
    name: 'Yelpaze',
    text: 'On bir 1 yelpaze gibi dizilir, yelpaze kapanınca satır olur.',
    beats: fan,
    draw(p, word, t) {
      const wide = arrive(t, 1.7, 0.3);
      return scene(p, word, fan, t, mix(1.2, 1, wide), (i) => ({ x: word.wide / 2, wide, lean: (i - 5) * 13 * (1 - wide), pivot: [0, 220] }));
    },
  },
  deal: {
    name: 'Deste',
    text: '1’ler solda deste olur, sağdan başlayarak tek tek yerine dağıtılır.',
    beats: deal,
    draw(p, word, t) {
      const { weight } = word.style;
      const out = glide(span(t, 1.36, 2.0));
      return scene(p, word, deal, t, mix(1.5, 1, out), (i) => ({ x: weight * (0.5 + 1.15 * i), wide: arrive(t, deal.locks[i], 0.32) }), mix(weight * 6.25, word.wide / 2, out));
    },
  },
  cradle: {
    name: 'Sarkaç',
    text: 'Baştaki 1 salınıp sıraya vurur, sondaki fırlar ve dönüp vurur.',
    beats: cradle,
    draw(p, word, t) {
      const swing = (from: number, to: number, shape: number) => {
        const move = span(t, from, to);
        return move < 1 ? 26 * Math.sin(Math.PI * move ** shape) : 0;
      };
      const wide = glide(span(t, 2.1, 2.4));
      return scene(p, word, cradle, t, mix(CLOSE, 1, wide), (i) => ({
        x: row(word, i, 1.12), wide, pivot: [0, -620], lean: i === 0 ? swing(1.4, 1.74, 1.4) : i === 10 ? -swing(1.74, 2.08, 1) : 0,
      }));
    },
  },
  levels: {
    name: 'Ses çubukları',
    text: 'Her vuruşta 1’ler ses göstergesi gibi uzayıp kısalır, sonra harfe döner.',
    beats: levels,
    draw(p, word, t) {
      const wide = glide(span(t, 1.94, 2.2));
      return scene(p, word, levels, t, mix(CLOSE, 1, wide), (i) => {
        const high = BOUNCE.reduce((from, at, k) => mix(from, 0.68 + 0.46 * Math.sin(i * 1.9 + k * 2.3), settle(span(t, at, at + 0.12))), 1);
        return { wide, high: mix(high, 1, arrive(t, levels.locks[i])) };
      });
    },
  },
  wind: {
    name: 'Rüzgâr',
    text: 'Rüzgâr 1’leri sırayla eğer, her biri doğrulunca harf olur.',
    beats: wind,
    draw(p, word, t) {
      const wide = glide(span(t, 1.94, 2.24));
      return scene(p, word, wind, t, mix(CLOSE, 1, wide), (i) => ({
        wide, sway: -(46 + 9 * Math.sin(t * 13 - i * 0.6)) * settle(span(t, gust(i), gust(i) + 0.3)) * (1 - arrive(t, wind.locks[i])),
      }));
    },
  },
  curtain: {
    name: 'Perde',
    text: '1’ler iki yandan gelip ortada kapanır, perde açılınca harfler kurulur.',
    beats: curtain,
    draw(p, word, t) {
      const wide = arrive(t, 1.72, 0.3);
      return scene(p, word, curtain, t, mix(CLOSE, 1, wide), (i) => {
        const far = (1 - slam(span(t, curtain.keys[i] - 0.07, curtain.keys[i]))) * word.wide * 0.3;
        return { wide, x: row(word, i, 1.12) + (i < 5 ? -far : far) };
      }, undefined, 0);
    },
  },
};

export const SHORT = { keys: [0.12, 0.28], lock: 0.68, end: 1 };
export function short(p: Palette, word: Word, time: number) {
  const stem = word.strokes[2].x;
  const amount = arrive(time, SHORT.lock, 0.3);
  const leg = word.strokes[3].x;
  const step = mix(stem + 60, leg, 1 - (1 - amount) ** 3);
  const bars = [2, 3].map((i, k) => {
    if (time < SHORT.keys[k] - 0.07) return '';
    const fallen = 70 * (slam(span(time, SHORT.keys[k] - 0.07, SHORT.keys[k])) - 1);
    const shown = span(time, SHORT.keys[k] - 0.07, SHORT.keys[k] - 0.04);
    return `<g opacity="${n(shown)}">${draw({ ...p, bend: blend(p.stem, p.bend, amount) }, word, i, { amount: k ? amount : 1, foot: k && amount < 1 ? (step - leg * amount) / (1 - amount) : stem, lift: fallen + dip(time, SHORT.keys[k]) + (k ? dip(time, SHORT.lock) : 0) })}</g>`;
  }).join('');
  const { from, to } = word.letters[2];
  return `<rect width="256" height="256" rx="58" fill="${p.ground}"/><g transform="translate(${n(128 - 0.8 * mix(stem + 30, (from + to) / 2, amount))} 208) scale(0.8)">${bars}</g>`;
}
