// Created by 11Hopem
import { writeFileSync } from 'node:fs';
import { PAIR } from './colours.ts';

const TOP = 48;
const FOOT = 208;
const BAR = 38;
const GAP = 16;
const S = PAIR.second;
const fill = (d: string) => `<path d="${d}" fill="${S}"/>`;
const line = (d: string, width: number) => `<path d="${d}" fill="none" stroke="${S}" stroke-width="${width}"/>`;

// The second 1 starts at x = 0; the number is its width.
const FAMILY: [string, string, string, number][] = [
  ['11Hopem', 'bükülür, h olur', line(`M0 107H18A48 48 0 0 1 66 155V${FOOT}`, BAR), 85],
  ['11Takes', 'oynat düğmesi olur', fill(`M0 ${TOP}L84 128L0 ${FOOT}Z`), 84],
  ['11Doors', 'aralanan kapı olur', `${fill(`M0 ${TOP}L66 74V182L0 ${FOOT}Z`)}<circle cx="48" cy="128" r="8" fill="${PAIR.ground}"/>`, 66],
  ['11Renewals', 'başa döner', `${line('M88.1 96.9A44 44 0 1 0 101 128', 28)}${fill('M110 62V112H60Z')}`, 114],
  ['11Vows', 'kalp olur', `<g transform="translate(-6 -45) scale(1.28)">${fill('M48 176L8 134A28 28 0 0 1 48 95A28 28 0 0 1 88 134Z')}</g>`, 111],
  ['11Posts', 'resim ve altyazı olur', fill(`M0 ${TOP}H84V142H0ZM0 158H84V174H0ZM0 192H52V${FOOT}H0Z`), 84],
  ['11Payoffs', 'azalıp biten borç olur', fill(`M0 ${TOP}H28V101H56V154H84V${FOOT}H0Z`), 84],
  ['11Prompts', 'yazı imleci olur', fill(`M0 ${FOOT - BAR}H80V${FOOT}H0Z`), 80],
  ['11Users', 'insan olur', `<circle cx="34" cy="74" r="26" fill="${S}"/>${fill(`M0 ${FOOT}V146A34 34 0 0 1 68 146V${FOOT}Z`)}`, 68],
  ['11Replies', 'konuşma balonu olur', fill('M0 68H88V164H40L0 204Z'), 88],
];
const tile = (body: string, wide: number) => {
  const x = (256 - BAR - GAP - wide) / 2;
  return `<rect width="256" height="256" rx="58" fill="${PAIR.ground}"/><path d="M${x} ${TOP}h${BAR}V${FOOT}h-${BAR}Z" fill="#fff"/><g transform="translate(${x + BAR + GAP} 0)">${body}</g>`;
};
const label = (x: number, y: number, size: number, weight: number, colour: string, text: string) => `<text x="${x}" y="${y}" font-family="Helvetica Neue, Arial" font-size="${size}" font-weight="${weight}" fill="${colour}">${text}</text>`;
const cells = FAMILY.map(([name, text, body, wide], k) => {
  const x = 40 + (k % 5) * 430;
  const y = 40 + Math.floor(k / 5) * 500;
  const icon = tile(body, wide);
  const small = [[0, 0.1875], [64, 0.125], [112, 0.0625]].map(([dx, size]) => `<g transform="translate(${x + dx} ${y + 448 - 256 * size}) scale(${size})">${icon}</g>`).join('');
  return `<g transform="translate(${x} ${y}) scale(1.17)">${icon}</g>${label(x, y + 346, 32, 700, PAIR.ground, name)}${label(x, y + 378, 22, 400, '#5b5470', text)}${small}`;
}).join('');
writeFileSync(new URL('family.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="2100" height="1020" viewBox="0 0 2100 1020"><rect width="2100" height="1020" fill="#fff"/>${cells}</svg>\n`);
