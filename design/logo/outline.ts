// Created by 11Hopem
import { n } from './hop.ts';
import type { Stroke, Word } from './letters.ts';

type Point = [number, number];

// Print shops need filled shapes: a stroke changes its weight when it is scaled.
export function outline(stroke: Stroke, weight: number) {
  const half = weight / 2;
  let [x, y, heading] = [stroke.x, stroke.y, (stroke.heading * Math.PI) / 180];
  const side = (way: number): Point => [x - way * half * Math.sin(heading), y - way * half * Math.cos(heading)];
  const sides = [1, -1].map((way) => ({ way, points: [side(way)], arcs: [] as [number, number][] }));
  const pieces = stroke.pieces.filter((piece) => piece.long > 1);
  const total = pieces.reduce((sum, piece) => sum + piece.turn, 0);
  for (const { long, turn } of pieces) {
    const angle = (turn * Math.PI) / 180;
    const chord = angle ? (2 * long * Math.sin(angle / 2)) / angle : long;
    x += chord * Math.cos(heading + angle / 2);
    y -= chord * Math.sin(heading + angle / 2);
    heading += angle;
    for (const { way, points, arcs } of sides) {
      points.push(side(way));
      arcs.push([angle ? Math.abs(long / angle) - way * Math.sign(angle) * half : 0, angle > 0 ? 0 : 1]);
    }
  }
  const to = ([px, py]: Point, r: number, sweep: number) => (r > 0.01 ? `A${n(r)} ${n(r)} 0 0 ${sweep} ${n(px)} ${n(py)}` : `L${n(px)} ${n(py)}`);
  const [left, right] = sides;
  const forward = ({ points, arcs }: typeof left) => `M${points[0].map((value) => n(value)).join(' ')}${arcs.map(([r, sweep], i) => to(points[i + 1], r, sweep)).join('')}`;
  if (Math.abs(total) === 360) return `${forward(left)}Z${forward(right)}Z`;
  const back = right.arcs.map(([r, sweep], i) => to(right.points[i], r, 1 - sweep)).reverse().join('');
  return `${forward(left)}L${right.points.at(-1)!.map((value) => n(value)).join(' ')}${back}Z`;
}

export const outlines = (word: Word) => word.strokes.map((stroke) => {
  const bar = stroke.letter === 5 && word.bar.length ? `M${word.bar.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z` : '';
  return { tone: stroke.tone, parts: [outline(stroke, word.style.weight), bar].filter(Boolean) };
});
