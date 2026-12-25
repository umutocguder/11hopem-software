// Created by 11Hopem
import { execFileSync } from 'node:child_process';
import { MOTIONS } from './motions.ts';
import { render, SOUNDS, strokes } from './sound.ts';
import { RATE } from './studio.ts';

const [motion, sound, file] = process.argv.slice(2);
const [left, right] = render(SOUNDS[sound], strokes(MOTIONS[motion].beats));
const data = new Float32Array(left.length * 2);
left.forEach((value, i) => { data[i * 2] = value; data[i * 2 + 1] = right[i]; });
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'f32le', '-ar', String(RATE), '-ac', '2', '-i', '-', '-b:a', '128k', '-map_metadata', '-1', file], { input: Buffer.from(data.buffer) });
