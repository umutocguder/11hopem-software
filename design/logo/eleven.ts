// Created by 11Hopem
import { writeFileSync } from 'node:fs';
import { projects } from '../../site/projects.ts';
import { PAIR } from './colours.ts';

const W = 40;
const X = 176;
const LEG = 132;
const WIDE = 152;
const arch = (from: number, leg: number) => `<path d="M${from} -156H${leg - 56}a56 56 0 0 1 56 56V0"/>`;
const bar = (x: number, top: number, foot = 0) => `<path d="M${x} ${foot}V${top}"/>`;
const bowl = '<path d="M52 -156H76a56 56 0 0 1 56 56V-76a56 56 0 0 1 -56 56H52"/>';
const left = `<g transform="translate(${WIDE} 0) scale(-1 1)">${bowl}</g>`;
const m = bar(20, -X) + arch(52, 114) + arch(146, 208);
const GLYPHS: Record<string, [string, number]> = {
  h: [bar(20, -200) + arch(52, LEG), WIDE],
  n: [bar(20, -X) + arch(52, LEG), WIDE],
  m: [m, 228],
  w: [`<g transform="translate(228 -${X}) scale(-1 -1)">${m}</g>`, 228],
  o: ['<rect x="20" y="-156" width="112" height="136" rx="56"/>', WIDE],
  p: [bar(20, -X, 24) + bowl, WIDE],
  d: [left + bar(LEG, -200), WIDE],
  a: [left + bar(LEG, -X), WIDE],
  g: [left + `<path d="M${LEG} -${X}V8a36 36 0 0 1 -36 36H30"/>`, WIDE],
  e: [`<path d="M119 -38A56 56 0 0 1 76 -20A56 56 0 0 1 20 -76V-100a56 56 0 0 1 112 0V-68"/><path stroke-width="32" d="M20 -84H${LEG}"/>`, WIDE],
  c: ['<path d="M119 -38A56 56 0 0 1 76 -20A56 56 0 0 1 20 -76V-100A56 56 0 0 1 119 -138"/>', 128],
  t: ['<path d="M20 -210V-68a48 48 0 0 0 48 48H104M52 -156H104"/>', 104],
  i: [`${bar(20, -X)}<path d="M20 -190V-218"/>`, W],
  ı: [bar(20, -X), W],
  l: [bar(20, -200), W],
  v: ['<path stroke="none" fill="#fff" d="M0 -176H44L76 -58L108 -176H152L98 0H54Z"/>', WIDE],
  y: [`<path d="M20 -${X}V-76a56 56 0 0 0 56 56H100"/>${bar(LEG, -X)}<path d="M${LEG} -40V8a36 36 0 0 1 -36 36H30"/>`, WIDE],
  s: ['<path d="M116 -156H56a34 34 0 0 0 0 68H84a34 34 0 0 1 0 68H20"/>', 136],
  u: [`<path d="M20 -${X}V-76a56 56 0 0 0 56 56H100"/>${bar(LEG, -X)}`, WIDE],
  b: [bar(20, -200) + bowl, WIDE],
  z: ['<path d="M12 -156H124M12 -20H124"/><path stroke="none" fill="#fff" d="M74 -140H124V-132L62 -36H12V-44Z"/>', 136],
  f: ['<path d="M40 0V-132a48 48 0 0 1 48 -48H112M0 -120H100"/>', 112],
  r: [`${bar(20, -X)}<path d="M52 -156H108"/>`, 108],
  k: [`${bar(20, -200)}<path stroke="none" fill="#fff" d="M52 -104L98 -176H146L94 -92L152 0H102L52 -80Z"/>`, WIDE],
};
const dots = (x: number) => `<path d="M${x - 30} -190V-222M${x + 30} -190V-222"/>`;
const tail = (x: number) => `<path stroke-width="28" d="M${x} 0V38"/>`;
GLYPHS.ö = [GLYPHS.o[0] + dots(76), WIDE];
GLYPHS.ü = [GLYPHS.u[0] + dots(76), WIDE];
GLYPHS.ç = [GLYPHS.c[0] + tail(76), GLYPHS.c[1]];
const word = (text: string, x: number) => {
  let at = x;
  return [[...text].map((letter) => {
    const [body, wide] = GLYPHS[letter];
    const placed = `<g transform="translate(${at} 0)">${body}</g>`;
    at += wide + 28;
    return placed;
  }).join(''), at - 28] as const;
};

const HOP = 44;
const ones = (x: number, hop: number, pitch = 70) => `${bar(x + 20, -200)}<g stroke="${PAIR.second}">${bar(x + 20 + pitch, -200 - hop, -hop)}</g>`;
const tile = (body: string) => `<rect width="256" height="256" rx="58" fill="${PAIR.ground}" stroke="none"/>${body}`;
const badge = tile(`<g stroke-width="44"><path d="M92 256V72"/><path stroke="${PAIR.second}" d="M164 184V0"/></g>`);
const bent = tile(`<g transform="translate(${128 - 76 * 0.8} 208) scale(.8)">${bar(20, -200)}<g stroke="${PAIR.second}">${arch(52, LEG)}</g></g>`);
const hopping = tile(`<g transform="translate(83 193) scale(.82)">${bar(20, -160)}<g stroke="${PAIR.second}">${bar(90, -160 - HOP, -HOP)}</g></g>`);

const ROWS: [string, string, string, (text: string) => [string, number]][] = [
  ['1  Zıplayan 11', 'İkinci 1 havalanır: 11 + hop. Önerim bu.', hopping, (text) => { const [body, wide] = word(text, 170); return [ones(0, HOP) + body, wide]; }],
  ['2  Bükülen 11', 'Bugünkü çizim: 11 düz durur, simge h olur.', bent, (text) => { const [body, wide] = word(text, 170); return [ones(0, 0) + body, wide]; }],
  ['3  Rozet 11', '11 hep kendi karesinde, adın önünde durur.', '', (text) => { const [body, wide] = word(text, 290); return [`<g transform="translate(0 -228)">${badge.replace(PAIR.ground, PAIR.deep)}</g>${body}`, wide]; }],
];
ROWS[2][2] = badge;

const NAMES = ['hopem', 'wedding', 'kargo'];
const label = (x: number, y: number, size: number, text: string, fill = '#fff', weight = 700) => `<text x="${x}" y="${y}" font-family="Helvetica Neue, Arial" font-size="${size}" font-weight="${weight}" fill="${fill}" stroke="none">${text}</text>`;
const rows = ROWS.map(([name, text, icon, build], k) => {
  const top = 40 + k * 420;
  const size = 0.4;
  let x = 420;
  const words = NAMES.map((item) => {
    const [body, wide] = build(item);
    const placed = `<g transform="translate(${x} ${top + 262}) scale(${size})">${body}</g>`;
    x += wide * size + 64;
    return placed;
  }).join('');
  return `<rect x="380" y="${top}" width="1780" height="390" rx="16" fill="${PAIR.ground}" stroke="none"/>
<g transform="translate(40 ${top}) scale(1.17)">${icon}</g><g transform="translate(40 ${top + 326}) scale(.25)">${icon}</g><g transform="translate(120 ${top + 342}) scale(.125)">${icon}</g>
${label(420, top + 58, 32, name)}${label(420, top + 94, 24, text, PAIR.second, 400)}${words}`;
}).join('');
writeFileSync(new URL('eleven.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="2200" height="1290" viewBox="0 0 2200 1290" fill="none" stroke="#fff" stroke-width="${W}"><rect width="2200" height="1290" fill="#fff" stroke="none"/>${rows}</svg>\n`);

const box = (x: number, y: number, w: number, h: number, fill: string, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="none"${more}/>`;
const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}" stroke="none"/>`;
const S = PAIR.second;
const SIGNS: [string, string, string][] = [
  ['Zıplayan', 'İkinci 1 havada', hopping],
  ['Basamak', 'İkinci 1 kısa, yere iner', tile(box(82, 48, 38, 160, '#fff') + box(144, 92, 38, 116, S))],
  ['Kesik uç', 'Üst köşe eğik kesilir', tile(box(80, 48, 40, 160, '#fff') + shape('M142 48H158L182 72V208H142Z', S))],
  ['Omuz omuza', 'İkinci 1 birinciye yaslanır', tile(box(78, 48, 38, 160, '#fff') + shape('M122 56L159 48L194 200L157 208Z', S))],
  ['Büyük ve ince', 'Kalın 1 siz, ince 1 biz', tile(box(72, 48, 64, 160, '#fff') + box(156, 48, 24, 160, S))],
  ['Öne eğik', 'İki 1 birlikte koşar', tile(shape('M92 48H132L98 208H58Z', '#fff') + shape('M158 48H198L164 208H124Z', S))],
];
const signs = SIGNS.map(([name, text, icon], k) => {
  const x = 40 + k * 356;
  return `<g transform="translate(${x} 40) scale(1.1)">${icon}</g><g transform="translate(${x} 420) scale(.1875)">${icon}</g><g transform="translate(${x + 64} 436) scale(.125)">${icon}</g><g transform="translate(${x + 112} 452) scale(.0625)">${icon}</g>
${label(x, 358, 28, `${k + 1}  ${name}`, PAIR.ground)}${label(x, 392, 21, text, '#5b5470', 400)}`;
}).join('');
writeFileSync(new URL('signs.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="2200" height="510" viewBox="0 0 2200 510" fill="none" stroke="#fff" stroke-width="${W}">${box(0, 0, 2200, 510, '#fff')}${signs}</svg>\n`);

const NEW_NAMES: Record<string, [string, string]> = {
  '11AICreate': ['takes', '11 film çekimi'],
  'Kargo Kapımda': ['doors', '11 kapı: kapında dene'],
  'Sigorta Takip': ['renewals', '11 poliçe yenilemesi'],
  '11Wedding': ['vows', '11 evlilik sözü'],
  'Social Studio': ['posts', '11 paylaşım'],
  '11Hopem Finansör': ['payoffs', '11 borç kapatma; emeğin karşılığı'],
  '11AI Academy': ['prompts', '11 yapay zekâ komutu'],
  'Growth Academy': ['users', 'İlk 11 kullanıcınız'],
  'Çöpçatan AI': ['replies', '11 cevap'],
};
const cells = projects.filter((item) => item.own).map((item, k) => {
  const x = 40 + (k % 3) * 710;
  const y = 40 + Math.floor(k / 3) * 310;
  const [name, meaning] = NEW_NAMES[item.name];
  const [body] = word(name, 170);
  return `${box(x, y, 690, 290, PAIR.ground, ' rx="16"')}<g transform="translate(${x + 44} ${y + 152}) scale(.38)">${ones(0, HOP)}${body}</g>${label(x + 44, y + 226, 24, meaning)}${label(x + 44, y + 258, 21, `Bugünkü adı: ${item.name}`, S, 400)}`;
}).join('');
writeFileSync(new URL('names.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="2200" height="990" viewBox="0 0 2200 990" fill="none" stroke="#fff" stroke-width="${W}">${box(0, 0, 2200, 990, '#fff')}${cells}</svg>\n`);
