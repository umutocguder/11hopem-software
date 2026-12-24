// Created by 11Hopem
import type { Beats } from './motions.ts';
import { fall, type Kit, type Track } from './studio.ts';

const MODES = [240, 2900, 4300, 6100];
const STEPS = 12;
const GAP = 0.045;
const RELEASE = 0.85;

type Hit = { weight?: number; pan?: number; gain?: number; body?: number; release?: number };
function strike(s: Track, at: number, { weight = 1, pan = 0, gain = 1, body = 0.35, release = RELEASE }: Hit = {}) {
  const drift = 1 + 0.05 * s.noise();
  const hit = (start: number, level: number, tune: number) => {
    const modes = MODES.map((f, i) => ({ turn: (2 * Math.PI * f * drift * tune) / weight ** 0.6, rate: (160 * (1 + i * 0.5)) / weight, level: 0.72 ** i }));
    const snap = s.band(2600, 14000);
    const puff = s.band(90, 700);
    s.add(start, 0.3, (t) => level * (body * modes.reduce((sum, m) => sum + m.level * fall(t, m.rate) * Math.sin(m.turn * t), 0) * 0.5
      + 2.4 * fall(t, 420) * snap(t) + 0.7 * body * weight * fall(t, 70) * puff(t)), { pan, room: 0.06 });
  };
  hit(at, gain, 1);
  if (release) hit(at + GAP * weight, gain * release, 1.35);
}

function ratchet(beats: Beats, play: (at: number, index: number) => void) {
  for (let k = 1, t = beats.bend.from; k <= STEPS && t < beats.land; t += 0.002) {
    if (beats.amount(t) >= (k - 0.9) / STEPS) play(t, k++);
  }
}

export const CLICKY: Kit = {
  decay: 0.3,
  key: (s, at, i) => strike(s, at, { pan: i % 2 ? 0.2 : -0.2, weight: 1.15 - (i % 3) * 0.06, gain: 1.1 - (i % 2) * 0.12 }),
  nudge: (s, at, i) => strike(s, at, { pan: 0.35 - i * 0.1, weight: 1 - i * 0.04 }),
  bend: (s, beats) => ratchet(beats, (at, i) => strike(s, at, { release: 0, body: 0.175, pan: 0.4 - (0.6 * i) / STEPS, weight: 0.85 - (0.25 * i) / STEPS, gain: 0.45 })),
  land: (s, at) => strike(s, at, { weight: 1.5, gain: 1.15 }),
  letter: (s, at, i) => strike(s, at, { pan: -0.4 + (i % 6) * 0.16, gain: 0.78 + 0.1 * (i % 3) }),
  finish: (s, at) => strike(s, at, { weight: 1.9, gain: 1.35, pan: 0.15 }),
};
