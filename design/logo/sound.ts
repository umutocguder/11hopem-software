// Created by 11Hopem
import type { Beats } from './motions.ts';
import { attack, fall, pitch, sweep, type Kit, type Track, type Voice } from './studio.ts';

const spread = (i: number) => -0.4 + (i % 6) * 0.16;
const pulse = (duty: number) => (phase: number): number => ((phase / (2 * Math.PI)) % 1 < duty ? 1 : -1);
const triangle = (phase: number) => (2 / Math.PI) * Math.asin(Math.sin(phase));

type Switch = { modes: number[]; ring: number; body: number; click: number; bright: number; up: number; gap: number; room: number };
const SWITCHES = {
  thock: { modes: [128, 262, 455, 880, 1450], ring: 58, body: 1.5, click: 0.4, bright: 3000, up: 0.28, gap: 0.085, room: 0.2 },
  laptop: { modes: [420, 980, 1850, 2700, 3600], ring: 210, body: 0.5, click: 0.9, bright: 5200, up: 0.4, gap: 0.06, room: 0.08 },
  spring: { modes: [190, 1240, 2310, 3680, 5200], ring: 30, body: 0.8, click: 1.7, bright: 9000, up: 0.5, gap: 0.1, room: 0.16 },
} satisfies Record<string, Switch>;

function strike(s: Track, at: number, k: Switch, { weight = 1, pan = 0, gain = 1 } = {}) {
  const drift = 1 + 0.05 * s.noise();
  const hit = (start: number, level: number, tune: number) => {
    const modes = k.modes.map((f, i) => ({ tone: sweep(() => (f * drift * tune) / weight ** 0.6), rate: (k.ring * (1 + i * 0.5)) / weight, level: 0.72 ** i }));
    const snap = s.band(900, k.bright);
    const puff = s.band(90, 700);
    s.add(start, 0.3, (t) => level * (k.body * modes.reduce((sum, m) => sum + m.level * fall(t, m.rate) * m.tone(t), 0) * 0.5
      + k.click * fall(t, 330) * snap(t) + 1.4 * k.body * weight * fall(t, 70) * puff(t)), { pan, room: k.room });
  };
  hit(at, gain, 1);
  if (k.up) hit(at + k.gap * weight, gain * k.up, 1.35);
}

function ratchet(beats: Beats, steps: number, play: (at: number, index: number) => void) {
  for (let k = 1, t = beats.bend.from; k <= steps && t < beats.land; t += 0.002) {
    if (beats.amount(t) >= (k - 0.9) / steps) play(t, k++);
  }
}

const board = (id: keyof typeof SWITCHES, name: string, text: string, decay: number, more: Partial<Kit> = {}): Kit => {
  const k = SWITCHES[id];
  return {
    name, text, decay,
    key: (s, at, i) => strike(s, at, k, { pan: i % 2 ? 0.2 : -0.2, weight: 1.15, gain: 1.1 }),
    nudge: (s, at, i) => strike(s, at, k, { pan: 0.35 - i * 0.1, weight: 1 - i * 0.05 }),
    bend: (s, beats) => ratchet(beats, 9, (at, i) => strike(s, at, { ...k, up: 0, body: k.body * 0.4 }, { pan: 0.4 - i * 0.06, weight: 0.8 - i * 0.03, gain: 0.42 })),
    land: (s, at) => strike(s, at, k, { weight: 1.5, gain: 1.15 }),
    letter: (s, at, i) => strike(s, at, k, { pan: spread(i), gain: 0.72 + 0.1 * (i % 3) }),
    finish: (s, at) => strike(s, at, k, { weight: 1.9, gain: 1.35, pan: 0.15 }),
    ...more,
  };
};

function beep(s: Track, at: number, note: number, seconds: number, gain: number, { duty = 0.5, pan = 0, tone = 4200, room = 0.06, slide = 0 } = {}) {
  const voice = s.lowpass(tone, sweep((t) => pitch(note + slide * (t / seconds)), pulse(duty)));
  s.add(at, seconds, (t) => gain * attack(t, 0.003) * (1 - 0.75 * (t / seconds)) * voice(t), { pan, room });
}
function soft(s: Track, at: number, note: number, seconds: number, gain: number, slide = 0) {
  const voice = sweep((t) => pitch(note + slide * (t / seconds)), triangle);
  s.add(at, seconds, (t) => gain * attack(t, 0.003) * fall(t, 2 / seconds) * voice(t), { room: 0.05 });
}
function crunch(s: Track, at: number, seconds: number, gain: number, hold: number) {
  let value = 0;
  let count = 0;
  s.add(at, seconds, (t) => {
    if (count++ % hold === 0) value = Math.sign(s.noise());
    return gain * fall(t, 5 / seconds) * value;
  }, { room: 0.06 });
}
function chirp(s: Track, beats: Beats, low: number, high: number, gain: number, { shape = pulse(0.5), steps = 0 } = {}) {
  const height: Voice = (t) => {
    const amount = Math.max(0, beats.amount(beats.bend.from + t));
    return low + (high - low) * (steps ? Math.round(amount * steps) / steps : amount);
  };
  const voice = s.lowpass(3800, sweep((t) => pitch(height(t)), shape));
  s.add(beats.bend.from, beats.bend.to - beats.bend.from, (t) => gain * attack(t, 0.03) * voice(t), { room: 0.06 });
}
const tune = (s: Track, at: number, notes: number[], step: number, last: number, gain: number, duty = 0.5) =>
  notes.forEach((note, i) => beep(s, at + i * step, note, i === notes.length - 1 ? last : step * 1.05, gain, { duty, room: 0.1 }));

function shot(s: Track, at: number, note: number, gain: number, { slide = -30, seconds = 0.17, pan = 0 } = {}) {
  beep(s, at, note, seconds, gain, { slide, pan, room: 0.15 });
}
const chord = (s: Track, at: number, notes: number[], seconds: number, gain: number, pan = 0) => {
  const voice = s.lowpass(4200, sweep((t) => pitch(notes[Math.floor(t * 45) % notes.length]), pulse(0.25)));
  s.add(at, seconds, (t) => gain * attack(t, 0.003) * (1 - 0.8 * (t / seconds)) * voice(t), { pan, room: 0.08 });
};
const hybrid = (id: keyof typeof SWITCHES, name: string, text: string, decay: number, lower: number): Kit => {
  const k = SWITCHES[id];
  return {
    name, text, decay,
    key(s, at, i) { strike(s, at, k, { gain: 1.8, weight: 1.1, pan: i % 2 ? 0.2 : -0.2 }); shot(s, at, 86 + (i % 2) * 3 - lower, 0.12, { pan: i % 2 ? 0.3 : -0.3 }); },
    nudge(s, at, i) { strike(s, at, k, { gain: 1.6, pan: 0.3 }); shot(s, at, 76 + (i % 4) * 4 - lower, 0.12, { slide: -20 }); },
    bend: (s, beats) => { chirp(s, beats, 50 - lower, 79 - lower, 0.12); ratchet(beats, 7, (at) => strike(s, at, { ...k, up: 0 }, { gain: 0.55, weight: 0.8 })); },
    land(s, at) { strike(s, at, k, { weight: 1.5, gain: 1.7 }); soft(s, at, 57 - lower / 2, 0.32, 0.8, -20); },
    letter(s, at, i) { strike(s, at, k, { gain: 1.2, pan: spread(i) }); shot(s, at, 92 - (i % 6) - lower, 0.08, { slide: -16, seconds: 0.08, pan: spread(i) }); },
    finish(s, at) { strike(s, at, k, { weight: 1.8, gain: 1.9 }); tune(s, at, [74, 81, 86].map((note) => note - (lower > 6 ? 12 : 0)), 0.06, 0.6, 0.16); soft(s, at, 38, 0.7, 0.6); },
  };
};

export const SOUNDS: Record<string, Kit> = {
  laser: {
    name: 'Uzay oyunu',
    text: 'Kısa lazer atışları, güç toplayan bükülme ve küçük bir patlama.',
    decay: 0.6,
    key(s, at, i) { beep(s, at, 88 + (i % 2) * 3, 0.17, 0.34, { slide: -34, pan: i % 2 ? 0.3 : -0.3, room: 0.15 }); crunch(s, at, 0.05, 0.12, 4); },
    nudge: (s, at, i) => beep(s, at, 76 + i * 4, 0.14, 0.32, { slide: -20, room: 0.15 }),
    bend(s, beats) { chirp(s, beats, 38, 74, 0.18, { shape: pulse(0.3) }); chirp(s, beats, 38.2, 74.2, 0.18); },
    land(s, at) { crunch(s, at, 0.32, 0.3, 11); soft(s, at, 57, 0.35, 1, -24); },
    letter: (s, at, i) => beep(s, at, 93 - i, 0.08, 0.25, { slide: -17, pan: spread(i), room: 0.15 }),
    finish(s, at) { tune(s, at, [74, 81, 86], 0.06, 0.7, 0.24); soft(s, at, 38, 0.8, 0.8); },
  },
  laptop: board('laptop', 'Dizüstü klavye', 'Kısa ve kuru tuşlar. Bükülme, basılı tutulan tuşun hızlı tekrarı gibi.', 0.35, {
    bend(s, beats) {
      for (let at = beats.bend.from; at < beats.land - 0.03; at += 0.052) strike(s, at, { ...SWITCHES.laptop, up: 0 }, { gain: 0.45, weight: 0.85, pan: 0.2 });
    },
  }),
  thock: board('thock', 'Tok klavye', 'Kalın, dolgun ve yumuşak tuş sesi.', 0.6, {
    bend: (s, beats) => chirp(s, beats, 42, 57, 0.4, { shape: triangle }),
  }),
  spark: hybrid('laptop', 'Dizüstü ve lazer', 'Kuru dizüstü tuşları, her basışta ince bir lazer atışı.', 0.45, 0),
  deep: hybrid('thock', 'Tok tuş ve lazer', 'Dolgun tuş sesi, altında kalın bir lazer.', 0.6, 9),
  ray: {
    name: 'Derin lazer',
    text: 'Kalın ve ağır lazer. Bükülürken alçaktan yükselir, uzun bir vuruşla biter.',
    decay: 0.65,
    key(s, at, i) { shot(s, at, 74 + (i % 2) * 3, 0.24, { slide: -38, seconds: 0.26 }); shot(s, at, 74.15 + (i % 2) * 3, 0.24, { slide: -38, seconds: 0.26 }); },
    nudge: (s, at, i) => shot(s, at, 62 + (i % 4) * 4, 0.34, { slide: 14, seconds: 0.18 }),
    bend(s, beats) { chirp(s, beats, 28, 62, 0.22, { shape: pulse(0.35) }); chirp(s, beats, 28.15, 62.15, 0.22, { shape: triangle }); },
    land(s, at) { crunch(s, at, 0.4, 0.26, 18); soft(s, at, 50, 0.45, 1.1, -26); },
    letter: (s, at, i) => shot(s, at, 80 - (i % 6), 0.25, { slide: -24, seconds: 0.1, pan: spread(i) }),
    finish(s, at) { [38, 50, 57, 62].forEach((note) => beep(s, at, note, 0.9, 0.13, { tone: 2600, room: 0.2 })); soft(s, at, 38, 0.9, 0.8); },
  },
  chip: {
    name: 'Hızlı nota',
    text: 'Eski oyun müziği gibi: her vuruş, üç notanın hızla dönen titreşimi.',
    decay: 0.4,
    key: (s, at, i) => chord(s, at, [[57, 64, 69], [60, 67, 72]][i % 2], 0.12, 0.34, i % 2 ? 0.2 : -0.2),
    nudge: (s, at, i) => chord(s, at, [[62, 65, 69], [64, 67, 72], [65, 69, 74], [67, 72, 76]][i % 4], 0.14, 0.32),
    bend: (s, beats) => chirp(s, beats, 45, 76, 0.24, { shape: pulse(0.25), steps: 10 }),
    land(s, at) { chord(s, at, [69, 76, 81], 0.24, 0.36); soft(s, at, 45, 0.25, 0.8); },
    letter: (s, at, i) => chord(s, at, [57, 64, 69].map((note) => note + [3, 5, 7, 8, 10, 12][i % 6]), 0.09, 0.3, spread(i)),
    finish(s, at) { chord(s, at, [69, 73, 76, 81], 0.9, 0.36); soft(s, at, 45, 0.8, 0.8); },
  },
  combo: {
    name: 'Kombo',
    text: 'Her vuruşta ses bir basamak yükselir, sonunda en tepeye ulaşır.',
    decay: 0.4,
    key(s, at, i) { beep(s, at, 58 + (i % 8) * 2, 0.11, 0.34, { duty: 0.25, slide: 1 }); soft(s, at, 46, 0.1, 0.5); },
    nudge: (s, at, i) => beep(s, at, 63 + (i % 4) * 3, 0.11, 0.33, { duty: 0.25, slide: 3 }),
    bend: (s, beats) => chirp(s, beats, 58, 77, 0.24, { shape: pulse(0.25), steps: 7 }),
    land(s, at) { beep(s, at, 77, 0.16, 0.34); soft(s, at, 46, 0.2, 1, -8); crunch(s, at, 0.08, 0.14, 12); },
    letter: (s, at, i) => beep(s, at, [70, 72, 74, 77, 79, 82][i % 6], 0.1, 0.3, { duty: 0.25, slide: 1, pan: spread(i) }),
    finish(s, at) { tune(s, at, [82, 86, 89, 94], 0.055, 0.5, 0.24, 0.25); soft(s, at, 46, 0.7, 0.8); },
  },
  power: {
    name: 'Güç toplama',
    text: 'Pat pat vuruşlar, gerilerek yükselen bir ses ve büyük bir patlama.',
    decay: 0.55,
    key(s, at) { crunch(s, at, 0.09, 0.3, 10); soft(s, at, 52, 0.14, 1, -16); },
    nudge(s, at, i) { crunch(s, at, 0.06, 0.18, 7); beep(s, at, 50 + (i % 4) * 5, 0.16, 0.3, { slide: 5 }); },
    bend: (s, beats) => { chirp(s, beats, 40, 74, 0.2, { steps: 16 }); chirp(s, beats, 47, 81, 0.12, { shape: pulse(0.25), steps: 16 }); },
    land(s, at) { crunch(s, at, 0.5, 0.36, 14); soft(s, at, 55, 0.5, 1.2, -30); },
    letter(s, at, i) { crunch(s, at, 0.05, 0.16, 5 + (i % 6)); beep(s, at, [62, 65, 69, 74, 77, 81][i % 6], 0.07, 0.22, { pan: spread(i) }); },
    finish(s, at) { tune(s, at, [74, 78, 81], 0.05, 0.7, 0.22); soft(s, at, 38, 0.8, 0.9); },
  },
  spring: board('spring', 'Yaylı tuş', 'Eski ofis klavyesi: sert basış ve arkasından ince bir yay çınlaması.', 0.55),
};
