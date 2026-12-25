// Created by 11Hopem
import type { Palette } from './hop.ts';

export const PAIR = { ground: '#2b2147', second: '#b9b3d0', deep: '#6f6695' };
export const COLOURS: Record<'tile' | 'light', Palette> = {
  tile: { stem: '#ffffff', bend: PAIR.second, ground: PAIR.ground },
  light: { stem: PAIR.ground, bend: PAIR.deep, ground: '#ffffff' },
};
