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
  ['11Hearings', 'hâkim tokmağı olur', `<g transform="translate(46 104) rotate(-45)">${fill('M-20 -38H20V38H-20Z')}${fill('M19 -9H70V9H19Z')}</g>${fill(`M0 186H100V${FOOT}H0Z`)}`, 102],
  ['11Muselum', 'madde işareti olur', `${line('M78 82C78 60 62 57 48 57C30 57 18 66 18 82C18 114 78 108 78 140M18 174C18 196 34 199 48 199C66 199 78 190 78 174C78 142 18 148 18 116', 18)}<path d="M78 140C78 148 75 152 68.6 155.9M18 116C18 108 21 104 27.4 100.1" fill="none" stroke="${S}" stroke-width="18" stroke-linecap="round"/>`, 96],
  ['11Interviews', 'mikrofon olur', `${fill('M20 72A24 24 0 0 1 68 72V116A24 24 0 0 1 20 116Z')}${line('M8 108V116A36 36 0 0 0 80 116V108', 16)}${fill(`M36 146H52V190H72V${FOOT}H16V190H36Z`)}`, 88],
  ['11Clinics', 'pati olur', `${fill('M52 122C76 122 98 158 90 178C82 198 66 186 52 186C38 186 22 198 14 178C6 158 28 122 52 122Z')}${[[12, 118, 12, 17], [36, 84, 13, 19], [68, 84, 13, 19], [92, 118, 12, 17]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${S}"/>`).join('')}`, 104],
  ['11Hama', 'etiket işareti olur', fill(`M18 ${TOP}H40V${FOOT}H18ZM64 ${TOP}H86V${FOOT}H64ZM0 88H104V110H0ZM0 146H104V168H0Z`), 104],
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
writeFileSync(new URL('family.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="2100" height="1520" viewBox="0 0 2100 1520"><rect width="2100" height="1520" fill="#fff"/>${cells}</svg>\n`);

// The site and each product take their icon from here.
for (const [name, , body, wide] of FAMILY.slice(1)) {
  writeFileSync(new URL(`../../assets/images/logos/${name.toLowerCase()}.svg`, import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">${tile(body, wide)}</svg>\n`);
}
