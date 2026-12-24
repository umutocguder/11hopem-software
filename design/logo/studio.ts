// Created by 11Hopem
import type { Beats } from './motions.ts';

export const RATE = 48000;
export const SECONDS = 4.8;
const LENGTH = Math.round(RATE * SECONDS);
const TAU = 2 * Math.PI;
const LOUDNESS = -20;

export type Voice = (time: number) => number;
export const pitch = (note: number) => 440 * 2 ** ((note - 69) / 12);

export class Track {
  readonly dry = [new Float64Array(LENGTH), new Float64Array(LENGTH)];
  readonly wet = new Float64Array(LENGTH);
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  noise = () => {
    this.seed = (this.seed * 48271) % 2147483647;
    return (this.seed / 2147483647) * 2 - 1;
  };

  add(start: number, seconds: number, voice: Voice, { pan = 0, room = 0.2 } = {}) {
    const first = Math.round(start * RATE);
    const count = Math.round(seconds * RATE);
    const release = Math.min(count, Math.round(0.012 * RATE));
    for (let i = 0; i < count && first + i < LENGTH; i++) {
      const value = voice(i / RATE) * Math.min(1, (i + 1) / (0.001 * RATE), (count - i) / release);
      this.dry[0][first + i] += value * Math.sqrt((1 - pan) / 2);
      this.dry[1][first + i] += value * Math.sqrt((1 + pan) / 2);
      this.wet[first + i] += value * room;
    }
  }

  lowpass(cutoff: number, source: Voice = this.noise): Voice {
    const step = 1 - Math.exp((-TAU * cutoff) / RATE);
    let held = 0;
    return (time) => (held += step * (source(time) - held));
  }

  band(low: number, high: number): Voice {
    const wide = this.lowpass(high);
    const step = 1 - Math.exp((-TAU * low) / RATE);
    let base = 0;
    return (time) => {
      const value = wide(time);
      base += step * (value - base);
      return value - base;
    };
  }
}

export const attack = (time: number, seconds: number) => Math.min(1, time / seconds);
export const fall = (time: number, rate: number) => Math.exp(-time * rate);

export function sweep(frequency: Voice, shape: (phase: number) => number = Math.sin): Voice {
  let phase = 0;
  return (time) => {
    const step = (TAU * frequency(time)) / RATE / 8;
    let sum = 0;
    for (let i = 0; i < 8; i++) sum += shape((phase += step));
    return sum / 8;
  };
}

function reverb(input: Float64Array, spread: number, decay: number) {
  const out = new Float64Array(LENGTH);
  for (const base of [1557, 1617, 1491, 1422, 1277, 1356]) {
    const line = new Float64Array(base + spread);
    let held = 0;
    for (let i = 0; i < LENGTH; i++) {
      const at = i % line.length;
      const value = line[at];
      held = value * 0.7 + held * 0.3;
      line[at] = input[i] + held * decay;
      out[i] += value / 6;
    }
  }
  for (const base of [225, 556, 441]) {
    const line = new Float64Array(base + spread);
    for (let i = 0; i < LENGTH; i++) {
      const at = i % line.length;
      const value = line[at];
      line[at] = out[i] + value * 0.5;
      out[i] = value - out[i] * 0.5;
    }
  }
  return out;
}

const biquad = ([b0, b1, b2, a1, a2]: number[], input: Float64Array) => {
  let [x1, x2, y1, y2] = [0, 0, 0, 0];
  return input.map((x) => {
    const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    [x2, x1, y2, y1] = [x1, x, y1, y];
    return y;
  });
};

function loudness(channels: Float64Array[]) {
  const weighted = channels.map((channel) =>
    biquad([1, -2, 1, -1.99004745483398, 0.99007225036621], biquad([1.53512485958697, -2.69169618940638, 1.19839281085285, -1.69065929318241, 0.73248077421585], channel)));
  const size = 0.4 * RATE;
  const blocks: number[] = [];
  for (let start = 0; start + size <= LENGTH; start += size / 4) {
    let sum = 0;
    for (const channel of weighted) for (let i = start; i < start + size; i++) sum += channel[i] ** 2;
    blocks.push(sum / size);
  }
  const level = (powers: number[]) => -0.691 + 10 * Math.log10(powers.reduce((a, b) => a + b, 0) / powers.length);
  const heard = blocks.filter((power) => level([power]) > -70);
  const gate = level(heard) - 10;
  return level(heard.filter((power) => level([power]) > gate));
}

function mix(track: Track, decay: number) {
  const channels = track.dry.map((dry, side) => {
    const room = reverb(track.wet, side * 23, decay);
    let base = 0;
    return dry.map((value, i) => {
      const sum = value + room[i];
      base += 0.0035 * (sum - base);
      return (sum - base) * Math.sin((Math.PI / 2) * Math.min(1, (LENGTH - i) / (0.7 * RATE))) ** 2;
    });
  });
  const gain = 10 ** ((LOUDNESS - loudness(channels)) / 20);
  return channels.map((channel) => channel.map((value) => {
    const size = Math.abs(value * gain);
    return size < 0.45 ? value * gain : Math.sign(value) * (0.45 + 0.25 * Math.tanh((size - 0.45) / 0.25));
  }));
}

export type Kit = {
  name: string;
  text: string;
  decay: number;
  key: (s: Track, at: number, index: number) => void;
  bend: (s: Track, beats: Beats) => void;
  nudge: (s: Track, at: number, index: number) => void;
  land: (s: Track, at: number) => void;
  letter: (s: Track, at: number, index: number) => void;
  finish: (s: Track, at: number) => void;
};

export function render(kit: Kit, beats: Beats) {
  const track = new Track(1109);
  const nudges = beats.nudges ?? [];
  beats.keys.forEach((at, i) => kit.key(track, at, i));
  nudges.forEach((at, i) => kit.nudge(track, at, i));
  if (!(nudges[0] >= beats.bend.from)) kit.bend(track, beats);
  kit.land(track, beats.land);
  beats.letters.filter((at) => !beats.keys.includes(at)).sort((a, b) => a - b).forEach((at, i) => kit.letter(track, at, i));
  kit.finish(track, beats.finish);
  return mix(track, kit.decay);
}
