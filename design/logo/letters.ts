// Created by 11Hopem
import { n, type Palette } from './hop.ts';

export const TALL = 200;
export type Style = {
  name: string; text: string;
  weight: number; thin?: number; x: number; radius: number; gap: number; round?: boolean; duet?: boolean;
  counters: { h: number; o: number; p: number; e: number; m: number }; space: number;
};
type Piece = { long: number; turn: number };
export type Stroke = { x: number; y: number; heading: number; pieces: Piece[]; foot: number; tone: 'stem' | 'bend'; weight: number; letter: number };
export type Word = { style: Style; strokes: Stroke[]; bars: { x: number; high: number }[]; letters: { from: number; to: number }[]; wide: number; cap: number };

const mix = (from: number, to: number, move: number) => from + (to - from) * move;

export function build(style: Style): Word {
  const { weight: w, x: tall, radius, gap, counters, space } = style;
  const second = style.duet ? 'bend' : 'stem';
  const v = style.thin ?? w;
  const cap = style.round ? w / 2 : 0;
  const trim = style.round ? v / 2 : 0;
  const strokes: Stroke[] = [];
  const bars: Word['bars'] = [];
  const letters: Word['letters'] = [];
  let left = 0;
  let letter = 0;
  const line = (long: number): Piece => ({ long, turn: 0 });
  const arc = (r: number, turn: number): Piece => ({ long: (r * Math.PI) / 2, turn });
  const add = (x: number, y: number, heading: number, pieces: Piece[], foot: number, weight = v, tone: Stroke['tone'] = 'stem') =>
    strokes.push({ x: left + x, y, heading, pieces: pieces.filter((piece) => piece.long > 0.01), foot: left + foot, tone, weight, letter });
  const close = (wide: number, after: number) => {
    letters.push({ from: left, to: left + wide });
    left += wide + after;
    letter++;
  };
  const arch = (start: number, leg: number, thick: number, edge: number, top: number, tone: Stroke['tone']) => {
    const r = Math.min(radius, leg - start);
    add(leg, -edge, 90, [line(top - thick / 2 - r - edge), arc(r, 90), line(leg - r - start)], leg, thick, tone);
    return r;
  };

  const apart = 0.75 * w;
  add(w / 2, -cap, 90, [line(TALL - 2 * cap)], w / 2, w);
  close(w, apart);
  add(w / 2, -cap, 90, [line(TALL - 2 * cap)], w / 2, w, 'bend');
  close(w, 1.5 * w);

  add(w / 2, -cap, 90, [line(TALL - 2 * cap)], w / 2, w);
  arch(w + 14 + cap, w * 1.5 + counters.h, w, cap, tall, 'bend');
  close(2 * w + counters.h, space);

  const low = -v / 2;
  const high = tall - v;
  const middle = -tall / 2;
  {
    const wide = 2 * v + counters.o;
    const r = Math.min(radius, high / 2, (wide - v) / 2);
    const [side, top] = [line(high - 2 * r), line(wide - v - 2 * r)];
    add(v / 2, low - r, 90, [side, arc(r, -90), top, arc(r, -90), side, arc(r, -90), top, arc(r, -90), line(0.6)], v / 2);
    close(wide, space);
  }
  {
    const wide = 2 * v + counters.p;
    add(v / 2, TALL - tall - trim, 90, [line(TALL - 2 * trim)], v / 2);
    const start = gap ? v + gap + trim : v / 2;
    const r = Math.min(radius, high / 2, wide - v / 2 - start);
    const reach = line(wide - v / 2 - r - start);
    add(start, low, 0, [reach, arc(r, 90), line(high - 2 * r), arc(r, 90), reach], wide - v / 2, v, second);
    close(wide, space);
  }
  {
    const wide = 2 * v + counters.e;
    const r = Math.min(radius, high / 2, (wide - v) / 2);
    const bar = Math.min(v, (tall - 2 * v) * 0.4);
    add(wide - v * 0.3 - trim, low, 180, [line(wide - v * 0.8 - trim - r), arc(r, -90), line(high - 2 * r), arc(r, -90), line(wide - v - 2 * r), arc(r, -90), line(tall - v / 2 + middle - r + bar / 2 - trim)], v / 2);
    bars.push({ x: left + v / 2, high: bar });
    close(wide, space);
  }
  {
    const wide = 3 * v + 2 * counters.m;
    add(v / 2, -trim, 90, [line(tall - 2 * trim)], v / 2);
    const leg = v * 1.5 + counters.m;
    const last = leg + v + counters.m;
    if (gap) {
      arch(v + gap + trim, leg, v, trim, tall, second);
      arch(leg + v / 2 + gap + trim, last, v, trim, tall, 'stem');
    } else {
      add(leg, -trim, 90, [line(tall - 2 * trim)], leg);
      arch(v / 2, last, v, trim, tall, 'stem');
    }
    close(wide, 0);
  }
  return { style, strokes, bars, letters, wide: left, cap };
}

export type Pose = { amount?: number; foot?: number; lift?: number; high?: number; sway?: number };

export function path(word: Word, i: number, { amount = 1, foot = word.strokes[i].foot, lift = 0, high = 1, sway = 0 }: Pose = {}) {
  const stroke = word.strokes[i];
  const long = stroke.pieces.reduce((sum, piece) => sum + piece.long, 0);
  const grow = mix((TALL * high - 2 * word.cap) / long, 1, amount);
  let x = mix(foot, stroke.x, amount);
  let y = mix(-word.cap, stroke.y, amount) + lift;
  let heading = (mix(90, stroke.heading, amount) * Math.PI) / 180;
  let d = `M${n(x)} ${n(y)}`;
  for (const piece of stroke.pieces) {
    const size = piece.long * grow;
    const turn = ((piece.turn * amount + (sway * (1 - amount) * piece.long) / long) * Math.PI) / 180;
    const chord = Math.abs(turn) < 0.001 ? size : (2 * size * Math.sin(turn / 2)) / turn;
    x += chord * Math.cos(heading + turn / 2);
    y -= chord * Math.sin(heading + turn / 2);
    heading += turn;
    d += Math.abs(turn) < 0.001 ? `L${n(x)} ${n(y)}` : `A${n(Math.abs(size / turn))} ${n(Math.abs(size / turn))} 0 0 ${turn > 0 ? 0 : 1} ${n(x)} ${n(y)}`;
  }
  return d;
}

export function draw(p: Palette, word: Word, i: number, pose: Pose = {}) {
  const stroke = word.strokes[i];
  const { style } = word;
  const { amount = 1, lift = 0 } = pose;
  const line = `<path fill="none" stroke="${p[stroke.tone]}" stroke-width="${n(mix(style.weight, stroke.weight, amount))}"${style.round ? ' stroke-linecap="round"' : ''} d="${path(word, i, pose)}"/>`;
  if (stroke.letter !== 5 || amount < 0.9) return line;
  const [bar] = word.bars;
  const reach = (word.letters[5].to - stroke.weight / 2 - bar.x) * (amount - 0.9) * 10;
  return `${line}<rect x="${n(bar.x)}" y="${n(lift - style.x / 2 - bar.high / 2)}" width="${n(reach)}" height="${n(bar.high)}" fill="${p[stroke.tone]}"/>`;
}

export const logo = (p: Palette, word: Word) =>
  `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="11hopem" viewBox="0 -${TALL} ${n(word.wide)} ${n(2 * TALL - word.style.x)}">${word.strokes.map((_, i) => draw(p, word, i)).join('')}</svg>`;

export function icon(p: Palette, word: Word) {
  const { from, to } = word.letters[2];
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="11hopem" viewBox="0 0 256 256"><rect width="256" height="256" rx="58" fill="${p.ground}"/><g transform="translate(${n(128 - ((from + to) / 2) * 0.8)} 208) scale(0.8)">${draw(p, word, 2)}${draw(p, word, 3)}</g></svg>`;
}

export const STYLES: Record<string, Style> = {
  mould: { name: 'Aynı kalıp', text: 'p ve m tıpkı h gibi: düz bir 1, küçük bir boşluk ve bükülen bir çubuk.', weight: 48, x: 153.6, radius: 55, gap: 14, counters: { h: 84, o: 84, p: 84, e: 84, m: 60 }, space: 30 },
  round: { name: 'Tam yuvarlak', text: 'o, p ve e tam daire. En sade geometri.', weight: 42, x: 160, radius: 59, gap: 0, counters: { h: 84, o: 76, p: 76, e: 76, m: 60 }, space: 28 },
  square: { name: 'Köşeli', text: 'Sıkı köşeler, dik iç boşluklar. 1’lerin düz duruşuna en yakın olan.', weight: 44, x: 156, radius: 26, gap: 0, counters: { h: 74, o: 70, p: 70, e: 70, m: 54 }, space: 30 },
  narrow: { name: 'Dar', text: 'Harfler dar ve dik. Satır, yan yana 1’ler gibi durur.', weight: 42, x: 160, radius: 44, gap: 0, counters: { h: 52, o: 48, p: 48, e: 48, m: 42 }, space: 30 },
  light: { name: 'İnce çizgi', text: '1’ler dahil bütün logo ince. Harflerin içi ferah.', weight: 32, x: 150, radius: 55, gap: 0, counters: { h: 88, o: 92, p: 92, e: 92, m: 72 }, space: 30 },
  contrast: { name: 'Kalın 11h, ince opem', text: '11h kalın kalır, opem incelir. Göz önce işarete gider.', weight: 48, thin: 30, x: 153.6, radius: 55, gap: 0, counters: { h: 84, o: 96, p: 96, e: 96, m: 74 }, space: 34 },
  capsule: { name: 'Yumuşak uç', text: 'Çubukların uçları yuvarlak, daha sıcak bir duruş.', weight: 36, x: 156, radius: 57, gap: 0, round: true, counters: { h: 88, o: 86, p: 86, e: 86, m: 66 }, space: 28 },
  duet: { name: 'İkinci renk sürer', text: 'h’deki ikinci renk p’de ve m’de de devam eder, köşeler daha sıkı.', weight: 44, x: 156, radius: 34, gap: 12, duet: true, counters: { h: 84, o: 82, p: 82, e: 82, m: 60 }, space: 30 },
  low: { name: 'Uzun 1, alçak harf', text: '11 ve h yükselir, kalan harfler alçak ve sakin durur.', weight: 36, x: 128, radius: 46, gap: 0, counters: { h: 74, o: 74, p: 74, e: 74, m: 58 }, space: 28 },
  heavy: { name: 'Blok', text: 'Çok kalın, iç boşluklar ince birer yarık. Uzaktan en güçlü olan.', weight: 58, x: 160, radius: 50, gap: 0, counters: { h: 66, o: 46, p: 46, e: 46, m: 36 }, space: 26 },
};
export const WORDS: Record<string, Word> = Object.fromEntries(Object.entries(STYLES).map(([id, style]) => [id, build(style)]));
