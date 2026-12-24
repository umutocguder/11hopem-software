// Created by 11Hopem
import { execFileSync, spawnSync } from 'node:child_process';
import { pose, TIMES } from './hop.ts';

const RATE = 48000;
const SECONDS = 4.8;
const LENGTH = Math.round(RATE * SECONDS);
const TAU = 2 * Math.PI;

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
      const value = voice(i / RATE) * Math.min(1, (i + 1) / (0.0015 * RATE), (count - i) / release);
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
export const sine = (frequency: number): Voice => (time) => Math.sin(TAU * frequency * time);

export function sweep(frequency: Voice, shape: (phase: number) => number = Math.sin): Voice {
  let phase = 0;
  return (time) => {
    phase += (TAU * frequency(time)) / RATE;
    return shape(phase);
  };
}

export function string(track: Track, frequency: Voice, damping: number, bright = 0.5): Voice {
  const size = 4096;
  const line = new Float64Array(size);
  const start = Math.round(RATE / frequency(0)) + 2;
  const soft = track.lowpass(1500 + bright * 7000);
  for (let i = 0; i < start; i++) line[i] = soft(0);
  let write = start;
  let last = 0;
  return (time) => {
    const at = write - RATE / frequency(time) + 0.5 + size;
    const whole = Math.floor(at);
    const part = at - whole;
    const value = line[whole % size] * (1 - part) + line[(whole + 1) % size] * part;
    line[write % size] = damping * 0.5 * (value + last);
    last = value;
    write++;
    return value;
  };
}

export const bend = {
  start: TIMES.bend.from,
  seconds: TIMES.bend.to - TIMES.bend.from,
  land: TIMES.bend.to - 0.12,
  amount: (time: number) => pose(TIMES.bend.from + time).bend,
  speed: (time: number) =>
    Math.min(1, (pose(TIMES.bend.from + time + 0.004).bend - pose(TIMES.bend.from + time - 0.004).bend) / 0.008 / 4),
};

export const cue = {
  first: TIMES.first + 0.06,
  second: TIMES.second + 0.06,
  letters: TIMES.letters.map((start) => start + 0.03),
  last: TIMES.letters[TIMES.letters.length - 1] + 0.14,
};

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

function loudest(channels: Float64Array[]) {
  const size = Math.round(0.4 * RATE);
  let best = 0;
  for (let start = 0; start + size <= LENGTH; start += size / 4) {
    let sum = 0;
    for (const channel of channels) for (let i = start; i < start + size; i++) sum += channel[i] ** 2;
    best = Math.max(best, sum / (2 * size));
  }
  return Math.sqrt(best);
}

export function mix(track: Track, decay = 0.8) {
  const channels = track.dry.map((dry, side) => {
    const room = reverb(track.wet, side * 23, decay);
    let base = 0;
    return dry.map((value, i) => {
      const sum = value + room[i];
      base += 0.0035 * (sum - base);
      return sum - base;
    });
  });
  const gain = 0.16 / loudest(channels);
  const data = Buffer.alloc(LENGTH * 4);
  for (let i = 0; i < LENGTH; i++) {
    const fade = Math.sin((Math.PI / 2) * Math.min(1, (LENGTH - i) / (1.3 * RATE))) ** 2;
    channels.forEach((channel, side) => {
      const value = channel[i] * gain * fade;
      const size = Math.abs(value);
      const level = size < 0.5 ? value : Math.sign(value) * (0.5 + 0.2 * Math.tanh((size - 0.5) / 0.2));
      data.writeInt16LE(Math.round(level * 32767), i * 4 + side * 2);
    });
  }
  return data;
}

const LOUDNESS = -18;

export function save(data: Buffer, file: string) {
  const raw = ['-f', 's16le', '-ar', String(RATE), '-ac', '2', '-i', '-'];
  const report = spawnSync('ffmpeg', ['-hide_banner', ...raw, '-af', 'ebur128', '-f', 'null', '-'], { input: data }).stderr.toString();
  const found = report.match(/I:\s+(-?[\d.]+) LUFS\s+Threshold/);
  if (!found) throw new Error(`No loudness measured for ${file}`);
  const gain = `volume=${(LOUDNESS - Number(found[1])).toFixed(2)}dB,alimiter=limit=0.8:level=false`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...raw, '-af', gain, '-b:a', '128k', '-map_metadata', '-1', file], { input: data });
}
