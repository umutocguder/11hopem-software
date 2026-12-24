// Created by 11Hopem
import type { Palette } from './hop.ts';

export const TONES = {
  vivid: { name: 'Canlı mor', ground: '#5a1fe0', ink: '#1b0a4a' },
  indigo: { name: 'Maviye yakın mor', ground: '#4527c9', ink: '#150b45' },
  royal: { name: 'Koyu mor', ground: '#3d1296', ink: '#1a0840' },
  night: { name: 'Gece moru', ground: '#230b52', ink: '#170736' },
  orchid: { name: 'Pembeye yakın mor', ground: '#7a1fc2', ink: '#2a0a47' },
  plum: { name: 'Mürdüm', ground: '#5b1470', ink: '#270930' },
};
export const ACCENTS = {
  lime: { name: 'Limon yeşili', colour: '#c8ff4d' },
  yellow: { name: 'Güneş sarısı', colour: '#ffd83d' },
  mint: { name: 'Nane', colour: '#6dffbe' },
  aqua: { name: 'Turkuaz', colour: '#4be8f5' },
  peach: { name: 'Kayısı', colour: '#ffb066' },
  pink: { name: 'Pembe', colour: '#ff9bd6' },
  coral: { name: 'Mercan', colour: '#ff8f80' },
  lilac: { name: 'Lila', colour: '#c4a3ff' },
};
export const colours = (tone: keyof typeof TONES, accent: keyof typeof ACCENTS): Record<'tile' | 'light', Palette> => ({
  tile: { stem: '#ffffff', bend: ACCENTS[accent].colour, ground: TONES[tone].ground },
  light: { stem: TONES[tone].ink, bend: TONES[tone].ground, ground: '#ffffff' },
});
