// Created by 11Hopem
import { ORDER, SHORT, type Beats } from './motions.ts';
import { fall, mix, Track } from './studio.ts';

export type Switch = { name: string; text: string; decay: number; modes: number[]; ring: number; body: number; click: number; low: number; bright: number; snap: number; puff: number; up: number; gap: number; room: number };
export const SOUNDS: Record<string, Switch> = {
  clicky: { name: 'Tıkırtılı klavye', text: 'İnce ve keskin. Basış ve bırakış ayrı duyulur.', decay: 0.3, modes: [240, 2900, 4300, 6100], ring: 160, body: 0.35, click: 2.4, low: 2600, bright: 14000, snap: 420, puff: 0.7, up: 0.85, gap: 0.045, room: 0.06 },
  laptop: { name: 'Dizüstü klavye', text: 'Kısa ve kuru. İnce tuşlu dizüstü bilgisayar.', decay: 0.35, modes: [420, 980, 1850, 2700, 3600], ring: 210, body: 0.5, click: 0.9, low: 900, bright: 5200, snap: 330, puff: 1.4, up: 0.4, gap: 0.06, room: 0.08 },
  thock: { name: 'Tok klavye', text: 'Kalın, dolgun ve yumuşak.', decay: 0.6, modes: [128, 262, 455, 880, 1450], ring: 58, body: 1.5, click: 0.4, low: 900, bright: 3000, snap: 330, puff: 1.4, up: 0.28, gap: 0.085, room: 0.2 },
  cream: { name: 'Kremsi klavye', text: 'Yuvarlak ve pürüzsüz, yağlanmış tuş gibi.', decay: 0.45, modes: [330, 610, 1120], ring: 95, body: 1.4, click: 0.12, low: 500, bright: 2200, snap: 260, puff: 0.5, up: 0.35, gap: 0.075, room: 0.12 },
  spring: { name: 'Yaylı klavye', text: 'Eski ofis klavyesi, vuruşun ardından yay çınlar.', decay: 0.55, modes: [190, 1240, 2310, 3680, 5200], ring: 30, body: 0.8, click: 1.7, low: 900, bright: 9000, snap: 330, puff: 1.4, up: 0.5, gap: 0.1, room: 0.16 },
  metal: { name: 'Metal kasa', text: 'Tuş metal gövdeye vurur, ses uzayarak söner.', decay: 0.65, modes: [540, 1730, 3140, 4870], ring: 42, body: 0.55, click: 0.8, low: 1500, bright: 8000, snap: 300, puff: 1.1, up: 0.3, gap: 0.08, room: 0.2 },
  wood: { name: 'Ahşap masa', text: 'Klavye ahşap masada, her vuruşta masa da tınlar.', decay: 0.55, modes: [205, 398, 690, 1010], ring: 40, body: 1.7, click: 0.3, low: 700, bright: 2600, snap: 200, puff: 2.2, up: 0.2, gap: 0.09, room: 0.28 },
  felt: { name: 'Sessiz klavye', text: 'Boğuk ve alçak sesli, gece çalışır gibi.', decay: 0.25, modes: [150, 300], ring: 120, body: 0.7, click: 0.5, low: 150, bright: 500, snap: 90, puff: 2.6, up: 0.22, gap: 0.09, room: 0.05 },
  space: { name: 'Boşluk çubuğu', text: 'Hep en büyük tuş: ağır iniş, belirgin geri dönüş.', decay: 0.5, modes: [96, 740, 1650], ring: 62, body: 1.2, click: 1.5, low: 1500, bright: 6000, snap: 240, puff: 1.6, up: 0.6, gap: 0.14, room: 0.2 },
  glass: { name: 'Telefon klavyesi', text: 'Ekran klavyesinde yazmak gibi: kısa, ince ve temiz.', decay: 0.4, modes: [1480, 3900], ring: 300, body: 0.7, click: 0.25, low: 1800, bright: 7000, snap: 500, puff: 0.9, up: 0, gap: 0.05, room: 0.1 },
};

type Stroke = { at: number; bar: number; power: number; weight: number; up: number };
const QUIET = 0.3;

export function strokes({ keys, hits, locks }: Beats): Stroke[] {
  return [
    ...keys.map((at, bar) => ({ at, bar, power: 0.72 + 0.1 * (bar % 2), weight: 1.06 - (bar % 3) * 0.06, up: QUIET })),
    ...hits.map(({ at, bar, power }) => ({ at, bar, power: power * 0.9, weight: 0.9 + power * 0.5, up: QUIET })),
    ...ORDER.flatMap((bars, letter) => {
      const last = Math.max(...bars.map((bar) => locks[bar]));
      return bars.map((bar) => {
        const closing = locks[bar] === last;
        if (letter === ORDER.length - 1) return { at: locks[bar], bar, power: closing ? 1.35 : 0.95, weight: closing ? 1.8 : 1.3, up: closing ? 1 : 0 };
        return { at: locks[bar], bar, power: closing ? 1 : 0.62, weight: closing ? 1.25 : 0.88, up: closing ? QUIET : 0 };
      });
    }),
  ].sort((a, b) => a.at - b.at);
}

export function render(kit: Switch, list: Stroke[]) {
  const track = new Track(1109);
  for (const { at, bar, power, weight, up } of list) {
    const drift = 1 + 0.04 * track.noise();
    const hit = (start: number, level: number, tune: number) => {
      const modes = kit.modes.map((f, i) => ({ turn: (2 * Math.PI * f * drift * tune) / weight ** 0.6, rate: (kit.ring * (1 + i * 0.5)) / weight, level: 0.72 ** i }));
      const snap = track.band(kit.low, kit.bright);
      const puff = track.band(90, 700);
      track.add(start, 0.3, (t) => level * (kit.body * modes.reduce((sum, m) => sum + m.level * fall(t, m.rate) * Math.sin(m.turn * t), 0) * 0.5
        + kit.click * fall(t, kit.snap) * snap(t) + kit.puff * kit.body * weight * fall(t, 70) * puff(t)), { pan: (bar - 5) * 0.1, room: kit.room });
    };
    hit(at, power, 1);
    if (up && kit.up) hit(at + kit.gap * weight, power * kit.up * up, 1.35);
  }
  return mix(track, kit.decay);
}

export const shortStrokes = (): Stroke[] => [
  ...SHORT.keys.map((at, k) => ({ at, bar: 4 + 2 * k, power: 0.8, weight: 1.05 - 0.1 * k, up: QUIET })),
  { at: SHORT.lock, bar: 5, power: 1.35, weight: 1.8, up: 1 },
];
