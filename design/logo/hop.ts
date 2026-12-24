// Created by 11Hopem
export type Palette = { stem: string; bend: string; ground: string };

export const PALETTES = {
  current: {
    light: { stem: '#0b1b3a', bend: '#1d4ed8', ground: '#ffffff' },
    dark: { stem: '#ffffff', bend: '#7eabff', ground: '#0b1b3a' },
    tile: { stem: '#ffffff', bend: '#a9c8ff', ground: '#1d4ed8' },
  },
  electric: {
    light: { stem: '#0d0f14', bend: '#2f6bff', ground: '#ffffff' },
    dark: { stem: '#ffffff', bend: '#4d8dff', ground: '#0d0f14' },
    tile: { stem: '#ffffff', bend: '#4d8dff', ground: '#0d0f14' },
  },
  ember: {
    light: { stem: '#14161b', bend: '#ff5a1f', ground: '#ffffff' },
    dark: { stem: '#ffffff', bend: '#ff5a1f', ground: '#14161b' },
    tile: { stem: '#ffffff', bend: '#ff5a1f', ground: '#14161b' },
  },
  coral: {
    light: { stem: '#0b1b3a', bend: '#ff5a4d', ground: '#ffffff' },
    dark: { stem: '#ffffff', bend: '#ff6b5e', ground: '#0b1b3a' },
    tile: { stem: '#ffffff', bend: '#ff6b5e', ground: '#0b1b3a' },
  },
  forest: {
    light: { stem: '#0f2a1f', bend: '#0f9d58', ground: '#ffffff' },
    dark: { stem: '#ffffff', bend: '#b8f04a', ground: '#0f2a1f' },
    tile: { stem: '#ffffff', bend: '#b8f04a', ground: '#0f2a1f' },
  },
  violet: {
    light: { stem: '#17132b', bend: '#6a3df5', ground: '#ffffff' },
    dark: { stem: '#ffffff', bend: '#a58bff', ground: '#17132b' },
    tile: { stem: '#ffffff', bend: '#c9b8ff', ground: '#5b2ee5' },
  },
} satisfies Record<string, Record<'light' | 'dark' | 'tile', Palette>>;

export const WIDTH = 48;
export const HEIGHT = 200;
export const LEG = 156;
const RADIUS = 55;
const ARM = 39;
const FOOT = HEIGHT - ARM - (Math.PI / 2) * RADIUS;

export const CAP = 686;
export const SCALE = CAP / HEIGHT;
const ONE = 'M268 -686V0H104V-480L0 -376V-526L160 -686Z';
const LETTERS = [
  'M313 12Q225.4 12 163.9 -17.9Q102.4 -47.8 70.1 -109Q37.8 -170.2 37.8 -263.4Q37.8 -357.6 70.1 -418.3Q102.4 -479 163.9 -508.9Q225.4 -538.8 313 -538.8Q401.3 -538.8 462.7 -508.9Q524.1 -479 556.4 -418.3Q588.7 -357.6 588.7 -263.4Q588.7 -170.2 556.4 -109Q524.1 -47.8 462.7 -17.9Q401.3 12 313 12ZM313 -102.5Q355.7 -102.5 382.1 -118.9Q408.5 -135.3 420.5 -167.7Q432.6 -200 432.6 -247.3V-279.1Q432.6 -326.4 420.5 -359Q408.5 -391.5 382.1 -407.9Q355.7 -424.4 313 -424.4Q270.4 -424.4 244.2 -407.9Q218 -391.5 206 -359Q193.9 -326.4 193.9 -279.1V-247.3Q193.9 -200 206 -167.7Q218 -135.3 244.2 -118.9Q270.4 -102.5 313 -102.5Z',
  'M681.3 182.9V-526.8H807.5L820.4 -454.8H827.4Q854.3 -498.2 895.8 -518.5Q937.4 -538.8 988.4 -538.8Q1055.5 -538.8 1103.4 -509.2Q1151.4 -479.6 1177.3 -418.4Q1203.2 -357.2 1203.2 -262.4Q1203.2 -169.2 1177 -108.2Q1150.8 -47.2 1103.4 -17.6Q1056.1 12 992.5 12Q959.8 12 931.3 4.8Q902.7 -2.3 880.2 -17.6Q857.6 -32.9 841.6 -55.6H835.2V182.9ZM940.5 -110.3Q979.7 -110.3 1003.1 -126Q1026.5 -141.6 1036.8 -172.3Q1047.1 -202.9 1047.1 -248V-278.1Q1047.1 -323.8 1036.8 -354.7Q1026.5 -385.6 1003.1 -401Q979.7 -416.5 940.5 -416.5Q903.7 -416.5 880 -399.1Q856.4 -381.8 845.4 -349.8Q834.3 -317.9 834.3 -274V-253.3Q834.3 -220.9 840.5 -194.5Q846.7 -168.2 859.5 -149.4Q872.4 -130.7 892.6 -120.5Q912.8 -110.3 940.5 -110.3Z',
  'M1546.3 12Q1457.8 12 1396.2 -17.5Q1334.6 -47 1302.7 -108Q1270.8 -169 1270.8 -263.4Q1270.8 -357.6 1302.5 -418.3Q1334.2 -479 1394.5 -508.9Q1454.9 -538.8 1541.3 -538.8Q1625.2 -538.8 1682.9 -509.9Q1740.6 -481 1770.3 -421.2Q1800 -361.3 1800 -266.9V-231.8H1426.3Q1427.5 -188.1 1439.5 -157.7Q1451.4 -127.3 1477.3 -112.1Q1503.1 -96.8 1545.2 -96.8Q1569.9 -96.8 1589.3 -102.8Q1608.7 -108.8 1622.2 -120.5Q1635.8 -132.2 1642.8 -149.1Q1649.9 -166 1649.9 -187.3H1800Q1800 -138.5 1782.3 -101.1Q1764.6 -63.7 1731.2 -38.7Q1697.9 -13.7 1651.1 -0.8Q1604.4 12 1546.3 12ZM1427.9 -321.1H1642.5Q1642.5 -349.1 1635.6 -369.4Q1628.7 -389.7 1616 -403.3Q1603.3 -416.8 1585.4 -423.1Q1567.4 -429.4 1544.7 -429.4Q1508.1 -429.4 1483.5 -417.3Q1458.8 -405.1 1445.7 -381.2Q1432.5 -357.3 1427.9 -321.1Z',
  'M1892.9 0V-526.8H2020.1L2031.4 -453.1H2038.4Q2056.2 -479.6 2080.7 -498.9Q2105.2 -518.2 2135.7 -528.5Q2166.3 -538.8 2200.7 -538.8Q2252.9 -538.8 2290.5 -518Q2328.2 -497.1 2347.8 -453.1H2354.8Q2372.6 -479.6 2397.5 -498.9Q2422.3 -518.2 2453.6 -528.5Q2484.8 -538.8 2519.4 -538.8Q2572.2 -538.8 2609.8 -519.1Q2647.5 -499.5 2667.9 -458.4Q2688.2 -417.3 2688.2 -353.2V0H2534.4V-328.6Q2534.4 -351.4 2529.3 -367.9Q2524.1 -384.3 2514.6 -394.6Q2505.2 -404.9 2491.1 -410.1Q2477 -415.3 2460.3 -415.3Q2433.3 -415.3 2412.4 -401.2Q2391.5 -387 2379.6 -362.9Q2367.8 -338.9 2367.8 -307.7V0H2214V-328.6Q2214 -351.4 2208.8 -367.9Q2203.6 -384.3 2194.2 -394.6Q2184.7 -404.9 2170.6 -410.1Q2156.6 -415.3 2139.8 -415.3Q2112.9 -415.3 2091.9 -401.2Q2070.8 -387 2058.8 -362.9Q2046.7 -338.9 2046.7 -307.7V0Z'
];
const LETTERS_WIDTH = 2748;
const ONES_X = [0, 346];
export const MARK_X = 724;
export const LETTERS_X = MARK_X + (LEG + WIDTH / 2) * SCALE + 58;
export const WORD_WIDTH = LETTERS_X + LETTERS_WIDTH - 38;
const DESCENT = 200;

export const n = (value: number, digits = 2) => String(Number(value.toFixed(digits)));

export function bendPath(amount: number) {
  const angle = (Math.abs(amount) < 0.0001 ? 0.0001 : amount) * (Math.PI / 2);
  const radius = ((Math.PI / 2) * RADIUS) / angle;
  const [sin, cos] = [Math.sin(angle), Math.cos(angle)];
  const x = LEG - radius * (1 - cos);
  const y = -FOOT - radius * sin;
  const handle = (4 / 3) * Math.tan(angle / 4) * radius;
  return `M${LEG} 0V${n(-FOOT)}C${LEG} ${n(-FOOT - handle)} ${n(x + handle * sin)} ${n(y + handle * cos)} ${n(x)} ${n(y)}L${n(x - ARM * sin)} ${n(y - ARM * cos)}`;
}

export const stem = (fill: string, extra = '') => `<path fill="${fill}" d="M0 0V-${HEIGHT}H${WIDTH}V0Z"${extra}/>`;
export const bend = (stroke: string, amount = 1, extra = '') =>
  `<path fill="none" stroke="${stroke}" stroke-width="${WIDTH}" d="${bendPath(amount)}"${extra}/>`;
const mark = (p: Palette, x: number, y: number, scale: number) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${n(scale, 4)})">${stem(p.stem)}${bend(p.bend)}</g>`;

const svg = (box: number[], body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="11Hopem" viewBox="${box.map((v) => n(v)).join(' ')}"><title>11Hopem</title>${body}</svg>\n`;

export const glyphs = [
  ...ONES_X.map((x) => ({ x, d: ONE })),
  ...LETTERS.map((d) => ({ x: LETTERS_X, d })),
];

export const wordmark = (p: Palette) =>
  svg([0, -CAP - 14, WORD_WIDTH, CAP + DESCENT + 28],
    glyphs.map((g) => `<path fill="${p.stem}" transform="translate(${n(g.x)} 0)" d="${g.d}"/>`).join('') + mark(p, MARK_X, 0, SCALE));

export const icon = (p: Palette, radius = 58) =>
  svg([0, 0, 256, 256], `<rect width="256" height="256" rx="${radius}" fill="${p.ground}"/>${mark(p, 128 - 90 * 0.8, 208, 0.8)}`);

export const symbol = (p: Palette) => svg([0, -HEIGHT, LEG + WIDTH / 2, HEIGHT], mark(p, 0, 0, 1));

export const clamp = (value: number) => Math.min(1, Math.max(0, value));
export const span = (time: number, from: number, to: number) => clamp((time - from) / (to - from));
export const settle = (x: number) => 1 - (1 - x) ** 4;
export const glide = (x: number) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2);

export const INTRO_SECONDS = 3.1;
const START_SCALE = 2.6;
const SLIDE = 34;

export const TIMES = {
  first: 0.1,
  second: 0.32,
  bend: { from: 1.0, to: 1.75 },
  move: { from: 1.8, to: 2.5 },
  letters: glyphs.map((_, i) => 2.12 + i * 0.09),
};

export function pose(time: number) {
  return {
    first: settle(span(time, TIMES.first, TIMES.first + 0.5)),
    second: settle(span(time, TIMES.second, TIMES.second + 0.5)),
    bend: glide(span(time, TIMES.bend.from, TIMES.bend.to)),
    move: glide(span(time, TIMES.move.from, TIMES.move.to)),
    letters: TIMES.letters.map((start) => settle(span(time, start, start + 0.4))),
  };
}

export function place(move: number) {
  const scale = SCALE * (START_SCALE + (1 - START_SCALE) * move);
  const startX = WORD_WIDTH / 2 - ((LEG + WIDTH / 2) / 2) * SCALE * START_SCALE;
  const startY = -CAP / 2 + (CAP * START_SCALE) / 2;
  return { x: startX + (MARK_X - startX) * move, y: startY * (1 - move), scale };
}

export function still(p: Palette, time: number) {
  const s = pose(time);
  const at = place(s.move);
  return `${glyphs.map((g, i) => `<path fill="${p.stem}" opacity="${n(s.letters[i], 3)}" transform="translate(${n(g.x)} ${n(120 * (1 - s.letters[i]))})" d="${g.d}"/>`).join('')}<g transform="translate(${n(at.x)} ${n(at.y)}) scale(${n(at.scale, 4)})">${stem(p.stem, ` opacity="${n(s.first, 3)}" transform="translate(0 ${n(SLIDE * (1 - s.first))})"`)}${bend(p.bend, s.bend, ` opacity="${n(s.second, 3)}" transform="translate(0 ${n(-SLIDE * (1 - s.second))})"`)}</g>`;
}

const INTRO_HEIGHT = (CAP + 2 * SLIDE * SCALE) * START_SCALE;
export const INTRO_BOX = [-20, -CAP / 2 - INTRO_HEIGHT / 2, WORD_WIDTH + 40, INTRO_HEIGHT];

export function intro(p: Palette) {
  const steps = Math.round(INTRO_SECONDS * 30);
  const poses = Array.from({ length: steps + 1 }, (_, i) => pose((i / steps) * INTRO_SECONDS));
  const timing = `dur="${INTRO_SECONDS}s" fill="freeze"`;
  const track = (values: string[]) => {
    const kept = values.map((_, i) => i).filter((i) => i === 0 || i === steps || values[i] !== values[i - 1] || values[i] !== values[i + 1]);
    return `values="${kept.map((i) => values[i]).join(';')}" keyTimes="${kept.map((i) => n(i / steps, 4)).join(';')}"`;
  };
  const animate = (attribute: string, read: (s: ReturnType<typeof pose>) => string) =>
    `<animate attributeName="${attribute}" ${timing} ${track(poses.map(read))}/>`;
  const transform = (type: string, read: (s: ReturnType<typeof pose>) => string) =>
    `<animateTransform attributeName="transform" type="${type}" ${timing} ${track(poses.map(read))}/>`;
  const letters = glyphs.map((g, i) =>
    `<g transform="translate(${n(g.x)} 0)"><path fill="${p.stem}" d="${g.d}">${animate('opacity', (s) => n(s.letters[i], 3))}${transform('translate', (s) => `0 ${n(120 * (1 - s.letters[i]))}`)}</path></g>`);
  const position = (s: ReturnType<typeof pose>) => place(s.move);
  return svg(INTRO_BOX, `${letters.join('')}<g transform="translate(${n(MARK_X)} 0)">${transform('translate', (s) => `${n(position(s).x)} ${n(position(s).y)}`)}<g transform="scale(${n(SCALE, 4)})">${transform('scale', (s) => n(position(s).scale, 4))}<path fill="${p.stem}" d="M0 0V-${HEIGHT}H${WIDTH}V0Z">${animate('opacity', (s) => n(s.first, 3))}${transform('translate', (s) => `0 ${n(SLIDE * (1 - s.first))}`)}</path><path fill="none" stroke="${p.bend}" stroke-width="${WIDTH}" d="${bendPath(1)}">${animate('d', (s) => bendPath(s.bend))}${animate('opacity', (s) => n(s.second, 3))}${transform('translate', (s) => `0 ${n(-SLIDE * (1 - s.second))}`)}</path></g></g>`);
}
