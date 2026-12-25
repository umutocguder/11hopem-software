// Created by 11Hopem
import { n, type Palette } from './hop.ts';

export const TALL = 200;
type E = { wide?: number; flat?: number; bar?: number; at?: number; curl?: number; tilt?: number; whole?: boolean; apart?: number };
export type Style = {
  name: string; text: string;
  weight: number; x: number; radius: number; gap: number; flat?: number; fold?: boolean; leaf?: boolean; open?: number;
  counters: { h: number; o: number; p: number; m: number }; space: number; e: E; pair?: number; after?: number;
};
type Piece = { long: number; turn: number };
export type Stroke = { x: number; y: number; heading: number; pieces: Piece[]; foot: number; tone: 'stem' | 'bend'; letter: number; flat: number };
export type Word = { style: Style; strokes: Stroke[]; bar: number[][]; letters: { from: number; to: number }[]; wide: number };

const mix = (from: number, to: number, move: number) => from + (to - from) * move;

export function build(style: Style): Word {
  const { weight: w, x: tall, radius, gap, flat = 1, fold, leaf, open = 0, counters, space, e, pair = 0.75 * w, after = 1.5 * w } = style;
  const strokes: Stroke[] = [];
  const letters: Word['letters'] = [];
  let bar: number[][] = [];
  let left = 0;
  const line = (long: number): Piece[] => [{ long, turn: 0 }];
  const arc = (r: number, turn: number): Piece[] => (fold
    ? [{ long: 0, turn: turn / 2 }, { long: r * Math.SQRT2, turn: 0 }, { long: 0, turn: turn / 2 }]
    : [{ long: (r * Math.PI * Math.abs(turn)) / 180, turn }]);
  const plain = (r: number, turn: number) => (leaf ? [{ long: r, turn: 0 }, { long: 0, turn }, { long: r, turn: 0 }] : arc(r, turn));
  const add = (x: number, y: number, heading: number, pieces: Piece[][], foot: number, tone: Stroke['tone'] = 'stem', squash = flat) =>
    strokes.push({ x: left + x, y, heading, pieces: pieces.flat().filter((piece) => piece.long > 0.01 || piece.turn), foot: left + foot, tone, letter: letters.length, flat: squash });
  const one = (x: number, long: number, from = 0, tone: Stroke['tone'] = 'stem') => add(x, from, 90, [line(long)], x, tone, 1);
  const close = (wide: number, after: number) => {
    letters.push({ from: left, to: left + wide });
    left += wide + after;
  };
  const high = tall / flat - w;
  const arch = (start: number, leg: number, tone: Stroke['tone'] = 'stem') => {
    const r = Math.min(radius, leg - start);
    add(leg, 0, 90, [line(high + w / 2 - r), arc(r, 90), line(leg - r - start)], leg, tone);
  };

  one(w / 2, TALL);
  close(w, pair);
  one(w / 2, TALL, 0, 'bend');
  close(w, after);

  one(w / 2, TALL);
  arch(w + gap, w * 1.5 + counters.h, 'bend');
  close(2 * w + counters.h, space);
  {
    const wide = 2 * w + counters.o;
    const r = Math.min(radius, high / 2, (wide - w) / 2);
    const [side, top] = [line(high - 2 * r), line(wide - w - 2 * r)];
    add(w / 2, -w / 2 - r, 90, [side, plain(r, -90), top, arc(r, -90), side, plain(r, -90), top, arc(r, -90), line(0.6)], w / 2);
    close(wide, space);
  }
  {
    const wide = 2 * w + counters.p;
    one(w / 2, TALL, TALL - tall);
    const start = w + gap;
    const r = Math.min(radius, high / 2, wide - w / 2 - start);
    const reach = wide - w / 2 - r - start;
    add(start + open, -w / 2, 0, [line(reach - open), plain(r, 90), line(high - 2 * r), arc(r, 90), line(reach)], wide - w / 2);
    close(wide, space);
  }
  {
    const { wide: counter = counters.o, flat: squash = flat, bar: thick = 0.5 * w, at = 0.47, curl = 0, tilt = 0, whole, apart = 0 } = e;
    const wide = 2 * w + counter;
    const rise = tall / squash - w;
    const r = Math.min(radius, rise / 2, (wide - w) / 2);
    const middle = tall * at;
    const turn = (curl * Math.PI) / 180;
    const lean = (-tilt * Math.PI) / 180;
    const spin = (x: number, y: number) => {
      const [dx, dy] = [x - wide / 2, y + tall / 2];
      return [wide / 2 + dx * Math.cos(lean) - dy * Math.sin(lean), dx * Math.sin(lean) + dy * Math.cos(lean) - tall / 2];
    };
    const [x, y] = spin(wide - w / 2 - r + r * Math.sin(turn) + (curl ? 0 : 0.2 * w), -w / 2 - r + r * Math.cos(turn));
    const small = Math.min(0.62 * w, r);
    add(x, y, 180 + curl + tilt, [
      curl ? arc(r, -curl) : line(0.2 * w), line(wide - w - 2 * r), arc(r, -90), line(rise - 2 * r), plain(r, -90), line(wide - w - 2 * r), arc(r, -90),
      ...(whole ? [line(rise + w / 2 - r - middle / squash - small), arc(small, -90), line(wide - w - small)] : [line(rise + w / 2 - r - (middle - thick / 2) / squash)]),
    ], w / 2, 'stem', squash);
    if (!whole) {
      const from = apart ? w + apart : w / 2;
      bar = [[from, -thick / 2], [wide - w + 1, -thick / 2], [wide - w + 1, thick / 2], [from, thick / 2]].map(([px, py]) => spin(px, py - middle)).map(([px, py]) => [left + px, py]);
    }
    close(wide, space);
  }
  {
    const leg = w * 1.5 + counters.m;
    const last = leg + w + counters.m;
    one(w / 2, tall);
    arch(w + gap, leg);
    arch(leg + w / 2 + gap, last);
    close(last + w / 2, 0);
  }
  return { style, strokes, bar, letters, wide: left };
}

export type Pose = { amount?: number; foot?: number; lift?: number; high?: number; sway?: number };

function path(word: Word, i: number, { amount = 1, foot = word.strokes[i].foot, lift = 0, high = 1, sway = 0 }: Pose = {}) {
  const stroke = word.strokes[i];
  const long = stroke.pieces.reduce((sum, piece) => sum + piece.long, 0);
  const grow = mix((TALL * high) / long, 1, amount);
  let x = mix(foot, stroke.x, amount);
  let y = mix(0, stroke.y, amount) + lift;
  let heading = (mix(90, stroke.heading, amount) * Math.PI) / 180;
  let d = `M${n(x)} ${n(y)}`;
  for (const piece of stroke.pieces) {
    const size = piece.long * grow;
    const turn = ((piece.turn * amount + (sway * (1 - amount) * piece.long) / long) * Math.PI) / 180;
    if (size) {
      const chord = Math.abs(turn) < 0.001 ? size : (2 * size * Math.sin(turn / 2)) / turn;
      x += chord * Math.cos(heading + turn / 2);
      y -= chord * Math.sin(heading + turn / 2);
      d += Math.abs(turn) < 0.001 ? `L${n(x)} ${n(y)}` : `A${n(Math.abs(size / turn))} ${n(Math.abs(size / turn))} 0 0 ${turn > 0 ? 0 : 1} ${n(x)} ${n(y)}`;
    }
    heading += turn;
  }
  return d;
}

export function draw(p: Palette, word: Word, i: number, pose: Pose = {}) {
  const stroke = word.strokes[i];
  const { amount = 1, lift = 0 } = pose;
  const flat = mix(1, stroke.flat, amount);
  const line = `<path fill="none" stroke="${p[stroke.tone]}" stroke-width="${n(word.style.weight)}"${flat === 1 ? '' : ` transform="scale(1 ${n(flat, 4)})"`} d="${path(word, i, { ...pose, lift: lift / flat })}"/>`;
  if (stroke.letter !== 5 || amount < 0.7 || !word.bar.length) return line;
  const grow = (amount - 0.7) / 0.3;
  const [near] = word.bar;
  const points = word.bar.map(([x, y]) => `${n(near[0] + (x - near[0]) * grow)} ${n(y + lift)}`).join(' ');
  return `${line}<polygon points="${points}" fill="${p[stroke.tone]}"/>`;
}

export const logo = (p: Palette, word: Word) =>
  `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="11hopem" viewBox="0 -${TALL} ${n(word.wide)} ${n(2 * TALL - word.style.x)}">${word.strokes.map((_, i) => draw(p, word, i)).join('')}</svg>`;

export function icon(p: Palette, word: Word) {
  const { from, to } = word.letters[2];
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="11hopem" viewBox="0 0 256 256"><rect width="256" height="256" rx="58" fill="${p.ground}"/><g transform="translate(${n(128 - ((from + to) / 2) * 0.8)} 208) scale(0.8)">${draw(p, word, 2)}${draw(p, word, 3)}</g></svg>`;
}

const U = 40;
export const FINAL: Style = {
  name: 'Tek ölçü', text: 'Her ölçü 1’in genişliğinden çıkar.', weight: U, x: 4 * U, radius: 1.5 * U, gap: 0.35 * U,
  counters: { h: 2 * U, o: 2 * U, p: 2 * U, m: 1.5 * U }, space: 0.65 * U, pair: U / 2, after: 2 * U, e: { bar: 0.75 * U, at: 0.5, curl: 42 },
};

export const STYLES: Record<string, Style> = {
  mould: { name: 'Aynı kalıp', text: 'Sevdiğiniz tarz. Yalnız e yeniden çizildi: gözü büyüdü, altı açıldı.', weight: 48, x: 153.6, radius: 55, gap: 14, counters: { h: 84, o: 84, p: 84, m: 60 }, space: 30, e: { wide: 66, flat: 0.68, bar: 19, at: 0.49, curl: 36 } },
  tall: { name: 'Uzun boy', text: 'Küçük harfler neredeyse 1 kadar uzun. Bütün gözler ferah.', weight: 40, x: 176, radius: 56, gap: 12, counters: { h: 72, o: 72, p: 72, m: 54 }, space: 28, e: { bar: 32, at: 0.48, curl: 40, flat: 0.9 } },
  circle: { name: 'Tam daire', text: 'o, p ve e gerçek daire, h ve m yarım daire.', weight: 34, x: 164, radius: 70, gap: 11, counters: { h: 96, o: 96, p: 96, m: 74 }, space: 24, e: { bar: 26, at: 0.48, curl: 48 } },
  single: { name: 'Tek hamle', text: 'e tek bir 1’in kıvrılmasıyla çizilir, ek parça yok.', weight: 32, x: 170, radius: 60, gap: 10, counters: { h: 86, o: 86, p: 86, m: 68 }, space: 30, e: { whole: true, at: 0.5, curl: 30 } },
  fold: { name: 'Katlanmış', text: '1’ler kâğıt şerit gibi köşeden katlanır.', weight: 38, x: 164, radius: 38, gap: 12, fold: true, counters: { h: 80, o: 80, p: 80, m: 60 }, space: 28, e: { bar: 26, at: 0.48 } },
  contrast: { name: 'Dik kalın, yatay ince', text: '1’ler kalın durur, kıvrımların tepesi incelir.', weight: 48, x: 168, radius: 62, gap: 12, flat: 0.56, counters: { h: 76, o: 76, p: 76, m: 56 }, space: 28, e: { bar: 26, at: 0.48, curl: 40 } },
  smile: { name: 'Eğik e', text: 'e’nin çizgisi yukarı bakar, yazıya sıcaklık verir.', weight: 38, x: 164, radius: 63, gap: 12, counters: { h: 88, o: 88, p: 88, m: 66 }, space: 26, e: { bar: 26, at: 0.47, curl: 44, tilt: 16 } },
  stencil: { name: 'Geniş aralık', text: 'Parçaların arası açık, her 1 ayrı ayrı sayılır.', weight: 40, x: 168, radius: 54, gap: 22, counters: { h: 88, o: 80, p: 88, m: 66 }, space: 32, e: { bar: 30, at: 0.48, apart: 12, flat: 0.9 } },
  leaf: { name: 'Yaprak köşe', text: 'Köşelerin yarısı yuvarlak, yarısı dümdüz. 1’in dik duruşu harflere geçer.', weight: 38, x: 168, radius: 62, gap: 12, leaf: true, counters: { h: 84, o: 84, p: 84, m: 62 }, space: 28, e: { bar: 28, at: 0.48 } },
  hook: { name: 'Açık kanca', text: 'p de h gibi alttan açık kalır, e kısa kesilir. En hafif duran.', weight: 40, x: 166, radius: 60, gap: 12, open: 22, counters: { h: 84, o: 84, p: 84, m: 62 }, space: 28, e: { bar: 30, at: 0.47, flat: 0.86 } },
};
export const WORDS: Record<string, Word> = Object.fromEntries(Object.entries(STYLES).map(([id, style]) => [id, build(style)]));
