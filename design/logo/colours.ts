// Created by 11Hopem
import type { Palette } from './hop.ts';

type Pair = { name: string; text: string; ground: string; second: string; deep: string };
export const PAIRS: Record<string, Pair> = {
  lilac: { name: 'Mor ve lila', text: 'Tek renk ailesi. En sakin ve en kolay kullanılan.', ground: '#48307f', second: '#bfafe2', deep: '#8a75c0' },
  silver: { name: 'Gece moru ve gümüş', text: 'Koyu, ciddi ve kurumsal.', ground: '#2b2147', second: '#b9b3d0', deep: '#8178a6' },
  sky: { name: 'Menekşe ve buz mavisi', text: 'Serin ve teknolojik, yine de yumuşak.', ground: '#43368f', second: '#a6c0e2', deep: '#5f8bc2' },
  sage: { name: 'Dumanlı mor ve adaçayı', text: 'Doğal ve dinlendirici.', ground: '#463a66', second: '#a9c1a8', deep: '#6b9270' },
  sand: { name: 'Patlıcan ve kum', text: 'Sıcak, olgun ve ağırbaşlı.', ground: '#3d2145', second: '#d3b78e', deep: '#a9824c' },
  cream: { name: 'Lavanta moru ve krem', text: 'Açık ve ferah, kâğıt gibi.', ground: '#574382', second: '#dcc393', deep: '#a88646' },
  rose: { name: 'Üzüm ve gül kurusu', text: 'Yumuşak ve sıcak.', ground: '#532d63', second: '#dcb0bd', deep: '#b56f84' },
  powder: { name: 'Mürdüm ve pudra', text: 'Koyu ve zarif.', ground: '#4a1f45', second: '#ddb1aa', deep: '#b5756c' },
};
export const colours = ({ ground, second, deep }: Pair): Record<'tile' | 'light', Palette> => ({
  tile: { stem: '#ffffff', bend: second, ground },
  light: { stem: ground, bend: deep, ground: '#ffffff' },
});
