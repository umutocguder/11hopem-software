// Created by 11Hopem
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { attack, bend, cue, fall, mix, pitch, save, sine, string, sweep, Track, type Voice } from './studio.ts';

export const CHOSEN = 'marimba';

const spread = (i: number) => -0.5 + i * 0.2;
const square = (phase: number) => (Math.sin(phase) > 0 ? 1 : -1);
const triangle = (phase: number) => (2 / Math.PI) * Math.asin(Math.sin(phase));

const thump = (from: number, to: number, rate: number): Voice => {
  const body = sweep((t) => to + (from - to) * fall(t, 38));
  return (t) => attack(t, 0.002) * fall(t, rate) * body(t);
};
const mallet = (note: number, rate: number): Voice => {
  const [a, b, c] = [sine(pitch(note)), sine(pitch(note) * 3.93), sine(pitch(note) * 9.2)];
  return (t) => attack(t, 0.002) * (fall(t, rate) * a(t) + 0.3 * fall(t, rate * 3.2) * b(t) + 0.1 * fall(t, rate * 8) * c(t));
};
const bell = (note: number, rate: number, ratio = 3.5, depth = 2.2): Voice => {
  const f = pitch(note);
  return (t) => attack(t, 0.003) * fall(t, rate) * Math.sin(2 * Math.PI * f * t + depth * fall(t, rate * 2.2) * Math.sin(2 * Math.PI * f * ratio * t));
};
const piano = (note: number, rate: number): Voice => {
  const f = pitch(note);
  const parts = [1, 2, 3, 4, 5, 6].map((k) => sine(f * k * Math.sqrt(1 + 0.0004 * k * k)));
  return (t) => attack(t, 0.006) * parts.reduce((sum, part, k) => sum + part(t) * fall(t, rate * (1 + k * 0.55)) * 0.62 ** k, 0);
};
const tick = (track: Track, low: number, high: number, rate: number): Voice => {
  const hiss = track.band(low, high);
  return (t) => attack(t, 0.0006) * fall(t, rate) * hiss(t);
};
const plus = (...voices: [Voice, number][]): Voice => (t) => voices.reduce((sum, [voice, gain]) => sum + gain * voice(t), 0);
const times = (voice: Voice, level: Voice): Voice => (t) => voice(t) * level(t);

type Recipe = { name: string; text: string; decay?: number; play: (track: Track) => void };

export const SOUNDS: Record<string, Recipe> = {
  marimba: {
    name: 'Marimba',
    text: 'İki ahşap vuruş, yükselen kayış, harflerde tırmanan notalar, sıcak bir akor.',
    play(s) {
      s.add(cue.first, 0.9, plus([mallet(55, 7), 0.6], [thump(120, 62, 22), 0.6]), { pan: -0.35 });
      s.add(cue.second, 0.9, plus([mallet(59, 7), 0.6], [thump(130, 66, 22), 0.6]), { pan: 0.35 });
      s.add(bend.start, bend.seconds, times(sweep((t) => pitch(55 + 12 * bend.amount(t))), (t) => 0.5 * bend.speed(t)), { pan: 0.2 });
      s.add(bend.land, 0.9, plus([mallet(67, 6), 0.7], [thump(140, 70, 20), 0.4]));
      cue.letters.forEach((at, i) => s.add(at, 0.5, mallet([72, 74, 76, 79, 81, 84][i], 11), { pan: spread(i) }));
      [43, 55, 62, 67, 71, 79].forEach((note, i) => s.add(cue.last + i * 0.012, 2, times(mallet(note, 2.6), () => 0.4), { pan: i % 2 ? 0.3 : -0.3, room: 0.35 }));
    },
  },
  keyboard: {
    name: 'Klavye',
    text: 'Melodi yok. Mekanik klavye: iki tuş, yay sesi, hızlı yazım ve Enter.',
    decay: 0.45,
    play(s) {
      const press = (at: number, weight: number, pan: number) => {
        s.add(at, 0.12, plus([tick(s, 1800, 9000, 210), 1.5], [thump(330 / weight, 190 / weight, 60), 0.8 * weight]), { pan, room: 0.12 });
        s.add(at + 0.055, 0.06, tick(s, 2600, 11000, 330), { pan, room: 0.12 });
      };
      press(cue.first, 1.5, -0.4);
      press(cue.second, 1.5, 0.4);
      for (let k = 1; k <= 11; k++) {
        let t = 0;
        while (bend.amount(t) < k / 12) t += 0.002;
        s.add(bend.start + t, 0.04, times(tick(s, 1200 + k * 260, 6000 + k * 500, 260), () => 0.9), { pan: 0.3 - k * 0.04, room: 0.1 });
      }
      press(bend.land, 1.8, 0);
      cue.letters.forEach((at, i) => press(at, 0.9 + (i % 3) * 0.12, spread(i)));
      press(cue.last + 0.14, 2.3, 0.2);
    },
  },
  glass: {
    name: 'Cam',
    text: 'İnce cam çanlar, parlayan bir kayış, uzun ve havadar bitiş.',
    decay: 0.93,
    play(s) {
      s.add(cue.first, 1.6, times(bell(76, 4), () => 0.5), { pan: -0.4, room: 0.5 });
      s.add(cue.second, 1.6, times(bell(83, 4), () => 0.45), { pan: 0.4, room: 0.5 });
      for (const [offset, gain] of [[0, 0.3], [7.03, 0.17], [12.05, 0.12]]) {
        s.add(bend.start, bend.seconds, times(sweep((t) => pitch(71 + offset + 12 * bend.amount(t)) * (1 + 0.004 * Math.sin(38 * t))), (t) => gain * bend.speed(t)), { room: 0.6 });
      }
      s.add(bend.land, 2, times(bell(88, 3), () => 0.55), { room: 0.6 });
      cue.letters.forEach((at, i) => s.add(at, 0.8, times(bell([88, 90, 92, 95, 97, 100][i], 9, 2.76, 1.2), () => 0.24), { pan: spread(i), room: 0.5 }));
      [64, 71, 76, 80, 83, 92].forEach((note, i) => s.add(cue.last + i * 0.05, 2, times(bell(note, 1.9), () => 0.26), { pan: i % 2 ? 0.5 : -0.5, room: 0.6 }));
    },
  },
  cinema: {
    name: 'Sinema',
    text: 'Fragman havası: derin iki vuruş, gerilim ve h olunca büyük darbe.',
    decay: 0.94,
    play(s) {
      s.add(cue.first, 1.1, plus([thump(150, 44, 5), 1.1], [tick(s, 120, 900, 30), 0.7]), { pan: -0.2, room: 0.3 });
      s.add(cue.second, 1.1, plus([thump(165, 49, 5), 1.1], [tick(s, 120, 900, 30), 0.7]), { pan: 0.2, room: 0.3 });
      const air = s.band(400, 5200);
      const rise = bend.land - bend.start;
      s.add(bend.start, rise, (t) => 0.75 * (t / rise) ** 3 * air(t), { room: 0.4 });
      s.add(bend.start, rise, times(sweep((t) => pitch(38 + 12 * bend.amount(t)), triangle), (t) => 0.5 * (t / rise) ** 2), { room: 0.3 });
      s.add(bend.land, 3, plus([thump(210, 36, 1.7), 1.5], [tick(s, 90, 2600, 13), 1.4]), { room: 0.5 });
      [38, 45, 50, 57].forEach((note, i) => s.add(bend.land, 3, times(s.lowpass(900, sweep(() => pitch(note) * (1 + 0.002 * i), (p) => triangle(p) + 0.4 * square(p))), (t) => 0.13 * attack(t, 0.03) * fall(t, 1.1)), { pan: i % 2 ? 0.6 : -0.6, room: 0.5 }));
      cue.letters.forEach((at, i) => s.add(at, 0.1, times(tick(s, 900, 6000, 60), () => 0.35), { pan: spread(i), room: 0.5 }));
      s.add(cue.last, 1.6, times(bell(74, 2.6), () => 0.22), { room: 0.7 });
    },
  },
  ruler: {
    name: 'Cetvel',
    text: 'Masaya basılıp bırakılan cetvel gibi titreyen bükülme. Oyunbaz.',
    decay: 0.5,
    play(s) {
      const knock = (at: number, f: number, pan: number) =>
        s.add(at, 0.3, plus([thump(f * 1.5, f, 34), 1], [tick(s, 700, 4200, 95), 1.1]), { pan, room: 0.2 });
      knock(cue.first, 210, -0.35);
      knock(cue.second, 262, 0.35);
      const flap = sweep((t) => 26 + 70 * bend.amount(t));
      const wood = sweep((t) => pitch(43 + 19 * bend.amount(t)), (p) => triangle(p) + 0.35 * Math.sin(3 * p));
      s.add(bend.start, bend.seconds + 0.1, (t) => 0.8 * Math.min(1, bend.speed(t) * 1.4 + 0.12) * (0.25 + 0.75 * Math.max(0, flap(t))) * wood(t), { pan: 0.15, room: 0.15 });
      knock(bend.land, 330, 0);
      cue.letters.forEach((at, i) => knock(at, [392, 440, 494, 587, 659, 784][i], spread(i)));
      knock(cue.last + 0.14, 196, -0.1);
      knock(cue.last + 0.26, 392, 0.1);
    },
  },
  guitar: {
    name: 'Gitar',
    text: 'İki tel, gitaristin teli bükmesi gibi yükselen nota, sonda açık akor.',
    decay: 0.86,
    play(s) {
      s.add(cue.first, 1.2, times(string(s, () => pitch(52), 0.996, 0.4), () => 2.4), { pan: -0.35, room: 0.25 });
      s.add(cue.second, 0.75, times(string(s, () => pitch(59), 0.997, 0.4), () => 2.4), { pan: 0.35, room: 0.25 });
      s.add(bend.start - 0.02, 1.25, times(string(s, (t) => pitch(62 + 2 * bend.amount(Math.max(0, t - 0.02))) * (1 + 0.004 * Math.sin(36 * t) * attack(t, 1.2)), 0.9985, 0.7), () => 2.8), { room: 0.35 });
      cue.letters.forEach((at, i) => s.add(at, 0.5, times(string(s, () => pitch([64, 67, 71, 74, 76, 79][i]), 0.992, 0.6), () => 1.5), { pan: spread(i), room: 0.25 }));
      [40, 47, 52, 56, 59, 64].forEach((note, i) => s.add(cue.last + i * 0.022, 2, times(string(s, () => pitch(note), 0.9975, 0.45), () => 1.7), { pan: spread(i), room: 0.35 }));
    },
  },
  arcade: {
    name: 'Atari',
    text: 'Sekiz bitlik oyun sesleri: iki bip, zıplama, puan toplama, bölüm sonu.',
    decay: 0.4,
    play(s) {
      const bip = (at: number, note: number, seconds: number, gain: number, pan = 0) =>
        s.add(at, seconds, times(s.lowpass(3200, sweep(() => pitch(note), square)), (t) => gain * (1 - 0.7 * (t / seconds))), { pan, room: 0.08 });
      bip(cue.first, 60, 0.11, 0.34, -0.3);
      bip(cue.second, 67, 0.11, 0.34, 0.3);
      s.add(bend.start + 0.12, bend.land - bend.start - 0.12, times(s.lowpass(3200, sweep((t) => pitch(55 + 24 * bend.amount(t + 0.12)), square)), (t) => 0.26 * attack(t, 0.02)), { room: 0.08 });
      bip(bend.land, 79, 0.07, 0.34);
      bip(bend.land + 0.07, 84, 0.2, 0.34);
      cue.letters.forEach((at, i) => bip(at, [72, 76, 79, 84, 88, 91][i], 0.07, 0.26, spread(i)));
      [84, 88, 91, 96].forEach((note, i) => bip(cue.last + i * 0.075, note, i === 3 ? 0.7 : 0.075, 0.3));
      s.add(cue.last, 0.9, times(sweep(() => pitch(48), triangle), (t) => 0.6 * fall(t, 2)), { room: 0.05 });
    },
  },
  piano: {
    name: 'Piyano',
    text: 'Yumuşak piyano, salon yankısı, sakin ve kurumsal bir kapanış.',
    decay: 0.92,
    play(s) {
      s.add(cue.first, 2, times(piano(57, 2.2), () => 0.42), { pan: -0.25, room: 0.35 });
      s.add(cue.second, 2, times(piano(64, 2.2), () => 0.42), { pan: 0.25, room: 0.35 });
      [66, 68, 69].forEach((note, i) => s.add(bend.start + 0.24 + i * 0.12, 1, times(piano(note, 4), () => 0.24 + i * 0.04), { room: 0.35 }));
      s.add(bend.land, 2, times(piano(73, 1.8), () => 0.46), { room: 0.4 });
      cue.letters.forEach((at, i) => s.add(at, 0.8, times(piano([69, 71, 73, 76, 78, 81][i], 5), () => 0.17), { pan: spread(i), room: 0.35 }));
      [38, 50, 57, 61, 66, 76].forEach((note, i) => s.add(cue.last + i * 0.018, 2, times(piano(note, 1.3), () => 0.3), { pan: spread(i) * 0.6, room: 0.4 }));
    },
  },
  signature: {
    name: 'Kısa imza',
    text: 'Yalnız dört vuruş: bir, bir, hop ve isim. Akılda en kolay kalan bu.',
    decay: 0.88,
    play(s) {
      const hit = (at: number, note: number, gain: number, rate: number, room: number) =>
        s.add(at, 2, plus([mallet(note, rate), gain], [mallet(note + 12, rate * 1.4), gain * 0.35], [thump(180, 70, 26), gain * 0.7]), { room });
      hit(cue.first, 60, 0.6, 9, 0.12);
      hit(cue.second, 60, 0.6, 9, 0.12);
      hit(bend.land, 67, 0.75, 4, 0.3);
      hit(cue.letters[2], 72, 0.7, 2, 0.4);
      [48, 64, 67].forEach((note) => s.add(cue.letters[2], 2.2, times(mallet(note, 1.8), () => 0.34), { room: 0.4 }));
    },
  },
  darbuka: {
    name: 'Darbuka',
    text: 'Bizden bir ritim: düm, tek, elle kaydırılan deri ve hızlı bir velvele.',
    decay: 0.6,
    play(s) {
      const dum = (at: number, gain: number, pan = 0) =>
        s.add(at, 0.8, plus([thump(190, 86, 9), 1.2 * gain], [tick(s, 200, 1600, 70), 0.6 * gain]), { pan, room: 0.22 });
      const tek = (at: number, gain: number, pan = 0) =>
        s.add(at, 0.25, plus([tick(s, 1500, 8500, 75), 1.6 * gain], [mallet(76, 38), 0.6 * gain], [thump(620, 430, 45), 0.5 * gain]), { pan, room: 0.22 });
      dum(cue.first, 1, -0.2);
      tek(cue.second, 1, 0.3);
      const skin = s.band(250, 1900);
      const press = sweep((t) => 88 + 150 * bend.amount(t));
      s.add(bend.start, bend.seconds, (t) => bend.speed(t) * (0.75 * press(t) + 0.4 * skin(t)), { room: 0.2 });
      dum(bend.land, 1.1);
      cue.letters.forEach((at, i) => {
        tek(at, i % 2 ? 0.5 : 0.8, spread(i));
        tek(at + 0.045, 0.3, -spread(i));
      });
      dum(cue.last, 1.2, -0.1);
      tek(cue.last + 0.2, 0.9, 0.2);
      dum(cue.last + 0.4, 1.2);
    },
  },
};

if (import.meta.main) {
  const samples = new URL('sounds/', import.meta.url);
  const live = new URL('../../assets/audio/', import.meta.url);
  mkdirSync(samples, { recursive: true });
  mkdirSync(live, { recursive: true });
  Object.entries(SOUNDS).forEach(([id, recipe], i) => {
    const track = new Track(1100 + i * 111);
    recipe.play(track);
    const data = mix(track, recipe.decay);
    save(data, fileURLToPath(new URL(`${id}.mp3`, samples)));
    if (id === CHOSEN) save(data, fileURLToPath(new URL('logo-intro.mp3', live)));
  });
}
