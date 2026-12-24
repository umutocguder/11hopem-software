// Created by 11Hopem
import type { Beats } from './motions.ts';
import { fall, type Kit, type Track } from './studio.ts';

const spread = (i: number) => -0.4 + (i % 6) * 0.16;

type Switch = { modes: number[]; ring: number; body: number; click: number; low: number; bright: number; snap: number; puff: number; up: number; gap: number; room: number };
const SWITCHES = {
  laptop: { modes: [420, 980, 1850, 2700, 3600], ring: 210, body: 0.5, click: 0.9, low: 900, bright: 5200, snap: 330, puff: 1.4, up: 0.4, gap: 0.06, room: 0.08 },
  thock: { modes: [128, 262, 455, 880, 1450], ring: 58, body: 1.5, click: 0.4, low: 900, bright: 3000, snap: 330, puff: 1.4, up: 0.28, gap: 0.085, room: 0.2 },
  cream: { modes: [330, 610, 1120], ring: 95, body: 1.4, click: 0.12, low: 500, bright: 2200, snap: 260, puff: 0.5, up: 0.35, gap: 0.075, room: 0.12 },
  clicky: { modes: [240, 2900, 4300, 6100], ring: 160, body: 0.35, click: 2.4, low: 2600, bright: 14000, snap: 420, puff: 0.7, up: 0.85, gap: 0.045, room: 0.06 },
  spring: { modes: [190, 1240, 2310, 3680, 5200], ring: 30, body: 0.8, click: 1.7, low: 900, bright: 9000, snap: 330, puff: 1.4, up: 0.5, gap: 0.1, room: 0.16 },
  metal: { modes: [540, 1730, 3140, 4870], ring: 42, body: 0.55, click: 0.8, low: 1500, bright: 8000, snap: 300, puff: 1.1, up: 0.3, gap: 0.08, room: 0.2 },
  wood: { modes: [205, 398, 690, 1010], ring: 40, body: 1.7, click: 0.3, low: 700, bright: 2600, snap: 200, puff: 2.2, up: 0.2, gap: 0.09, room: 0.28 },
  felt: { modes: [150, 300], ring: 120, body: 0.7, click: 0.5, low: 150, bright: 500, snap: 90, puff: 2.6, up: 0.22, gap: 0.09, room: 0.05 },
  space: { modes: [96, 740, 1650], ring: 62, body: 1.2, click: 1.5, low: 1500, bright: 6000, snap: 240, puff: 1.6, up: 0.6, gap: 0.14, room: 0.2 },
  glass: { modes: [1480, 3900], ring: 300, body: 0.7, click: 0.25, low: 1800, bright: 7000, snap: 500, puff: 0.9, up: 0, gap: 0.05, room: 0.1 },
} satisfies Record<string, Switch>;

function strike(s: Track, at: number, k: Switch, { weight = 1, pan = 0, gain = 1 } = {}) {
  const drift = 1 + 0.05 * s.noise();
  const hit = (start: number, level: number, tune: number) => {
    const modes = k.modes.map((f, i) => ({ turn: (2 * Math.PI * f * drift * tune) / weight ** 0.6, rate: (k.ring * (1 + i * 0.5)) / weight, level: 0.72 ** i }));
    const snap = s.band(k.low, k.bright);
    const puff = s.band(90, 700);
    s.add(start, 0.3, (t) => level * (k.body * modes.reduce((sum, m) => sum + m.level * fall(t, m.rate) * Math.sin(m.turn * t), 0) * 0.5
      + k.click * fall(t, k.snap) * snap(t) + k.puff * k.body * weight * fall(t, 70) * puff(t)), { pan, room: k.room });
  };
  hit(at, gain, 1);
  if (k.up) hit(at + k.gap * weight, gain * k.up, 1.35);
}

function ratchet(beats: Beats, steps: number, play: (at: number, index: number) => void) {
  for (let k = 1, t = beats.bend.from; k <= steps && t < beats.land; t += 0.002) {
    if (beats.amount(t) >= (k - 0.9) / steps) play(t, k++);
  }
}

const board = (id: keyof typeof SWITCHES, name: string, text: string, decay: number, steps: number): Kit => {
  const k = SWITCHES[id];
  return {
    name, text, decay,
    key: (s, at, i) => strike(s, at, k, { pan: i % 2 ? 0.2 : -0.2, weight: 1.15 - (i % 3) * 0.06, gain: 1.1 - (i % 2) * 0.12 }),
    nudge: (s, at, i) => strike(s, at, k, { pan: 0.35 - i * 0.1, weight: 1 - i * 0.04 }),
    bend: (s, beats) => ratchet(beats, steps, (at, i) => strike(s, at, { ...k, up: 0, body: k.body * 0.5 }, { pan: 0.4 - (0.6 * i) / steps, weight: 0.85 - (0.25 * i) / steps, gain: 0.45 })),
    land: (s, at) => strike(s, at, k, { weight: 1.5, gain: 1.15 }),
    letter: (s, at, i) => strike(s, at, k, { pan: spread(i), gain: 0.78 + 0.1 * (i % 3) }),
    finish: (s, at) => strike(s, at, k, { weight: 1.9, gain: 1.35, pan: 0.15 }),
  };
};

export const SOUNDS: Record<string, Kit> = {
  laptop: board('laptop', 'Dizüstü klavye', 'Kısa ve kuru. İnce tuşlu dizüstü bilgisayar.', 0.35, 9),
  thock: board('thock', 'Tok klavye', 'Kalın, dolgun ve yumuşak.', 0.6, 6),
  cream: board('cream', 'Kremsi klavye', 'Yuvarlak ve pürüzsüz, yağlanmış tuş gibi.', 0.45, 7),
  clicky: board('clicky', 'Tıkırtılı klavye', 'İnce ve keskin. Basarken ve bırakırken ayrı ayrı tıklar.', 0.3, 12),
  spring: board('spring', 'Yaylı klavye', 'Eski ofis klavyesi, vuruşun ardından yay çınlar.', 0.55, 8),
  metal: board('metal', 'Metal kasa', 'Tuş metal gövdeye vurur, ses uzayarak söner.', 0.65, 5),
  wood: board('wood', 'Ahşap masa', 'Klavye ahşap masada, her vuruşta masa da tınlar.', 0.55, 5),
  felt: board('felt', 'Sessiz klavye', 'Boğuk ve alçak sesli, gece çalışır gibi.', 0.25, 8),
  space: board('space', 'Boşluk çubuğu', 'Hep en büyük tuş: ağır iniş, belirgin geri dönüş.', 0.5, 4),
  glass: board('glass', 'Telefon klavyesi', 'Ekran klavyesinde yazmak gibi: kısa, ince ve temiz.', 0.4, 10),
};
