// Created by 11Hopem
import { mkdirSync, writeFileSync } from 'node:fs';

const HOPEM = 'M75.6 0V-686.4H225.3V-413.5H528.6V-686.4H678.4V0H528.6V-287.6H225.3V0ZM1038.4 12Q951.5 12 891.7 -17.7Q831.8 -47.4 801.1 -108.5Q770.3 -169.7 770.3 -263.2Q770.3 -357.8 801.1 -418.4Q831.8 -479 891.7 -508.7Q951.5 -538.4 1038.4 -538.4Q1126 -538.4 1185.6 -508.7Q1245.2 -479 1275.9 -418.4Q1306.7 -357.8 1306.7 -263.2Q1306.7 -169.7 1275.9 -108.5Q1245.2 -47.4 1185.6 -17.7Q1126 12 1038.4 12ZM1038.4 -95.6Q1083.6 -95.6 1111.4 -113Q1139.3 -130.4 1152 -165.2Q1164.8 -200 1164.8 -251.4V-274.8Q1164.8 -326.2 1152 -361.1Q1139.3 -396 1111.4 -413.4Q1083.6 -430.8 1038.4 -430.8Q993.2 -430.8 965.5 -413.4Q937.7 -396 925 -361.1Q912.2 -326.2 912.2 -274.8V-251.4Q912.2 -200 925 -165.2Q937.7 -130.4 965.5 -113Q993.2 -95.6 1038.4 -95.6ZM1387.1 178.2V-526.4H1501.4L1512.9 -455.3H1519.9Q1546.3 -497.7 1588.1 -518Q1629.9 -538.4 1680.9 -538.4Q1747 -538.4 1794.3 -509.1Q1841.5 -479.8 1867.2 -418.7Q1893 -357.6 1893 -262.2Q1893 -168.7 1866.8 -107.7Q1840.7 -46.7 1794.3 -17.3Q1747.8 12 1686.4 12Q1652.1 12 1622.9 4.4Q1593.7 -3.1 1570.9 -19Q1548.1 -34.8 1532.1 -58.2H1525.9V178.2ZM1637.7 -102.1Q1679.7 -102.1 1704.5 -118.7Q1729.4 -135.2 1740.2 -168.3Q1751.1 -201.5 1751.1 -251.3V-273.8Q1751.1 -324.3 1740.2 -357.9Q1729.4 -391.5 1704.5 -407.9Q1679.7 -424.3 1637.7 -424.3Q1598.9 -424.3 1573.9 -406.2Q1548.9 -388 1537.2 -353.9Q1525.4 -319.8 1525.4 -271.6V-255Q1525.4 -219.5 1532 -191.2Q1538.6 -162.9 1552.2 -143.1Q1565.8 -123.3 1587.1 -112.7Q1608.4 -102.1 1637.7 -102.1ZM2211.7 12Q2125.3 12 2066.4 -17.5Q2007.5 -47 1977.4 -108Q1947.3 -169 1947.3 -263.2Q1947.3 -357.8 1977.3 -418.4Q2007.3 -479 2065.5 -508.7Q2123.8 -538.4 2209.1 -538.4Q2289.3 -538.4 2344 -509.7Q2398.8 -481 2426.7 -421.6Q2454.7 -362.1 2454.7 -267.9V-232.3H2088.4Q2090 -186.2 2102.5 -154.3Q2114.9 -122.4 2141.5 -106.6Q2168.2 -90.7 2211.7 -90.7Q2235.5 -90.7 2255.2 -96.7Q2274.9 -102.7 2289.1 -114.8Q2303.3 -126.9 2311.1 -144.8Q2318.8 -162.7 2318.8 -185.7H2454.7Q2454.7 -136.4 2437.1 -99.2Q2419.5 -62 2387 -37.4Q2354.5 -12.9 2310 -0.4Q2265.5 12 2211.7 12ZM2090.2 -320.1H2311.6Q2311.6 -350.5 2304.4 -372.1Q2297.3 -393.7 2284.2 -407.9Q2271.1 -422.1 2252.7 -428.5Q2234.2 -434.9 2210.9 -434.9Q2173.2 -434.9 2147.7 -422.3Q2122.1 -409.8 2108.6 -384.4Q2095 -359 2090.2 -320.1ZM2534.9 0V-526.4H2650.2L2660.8 -454.5H2667.8Q2685.3 -479.8 2708.6 -498.7Q2731.9 -517.7 2761.5 -528Q2791 -538.4 2825.3 -538.4Q2874.5 -538.4 2911.4 -518.5Q2948.3 -498.5 2968 -454.5H2975Q2992.5 -479.8 3016.5 -498.7Q3040.4 -517.7 3071.1 -528Q3101.7 -538.4 3136.5 -538.4Q3186.6 -538.4 3223.4 -520Q3260.3 -501.6 3281 -461.5Q3301.7 -421.4 3301.7 -356.9V0H3162.9V-332.1Q3162.9 -356.9 3157.3 -374.3Q3151.8 -391.7 3141.8 -402.1Q3131.9 -412.5 3117.1 -417.6Q3102.4 -422.7 3085 -422.7Q3057.1 -422.7 3035.2 -407.7Q3013.3 -392.7 3000.7 -366.8Q2988 -340.8 2988 -306.9V0H2849.3V-332.1Q2849.3 -356.9 2843.7 -374.3Q2838.2 -391.7 2828.2 -402.1Q2818.3 -412.5 2803.5 -417.6Q2788.8 -422.7 2771.4 -422.7Q2743.5 -422.7 2721.3 -407.7Q2699.1 -392.7 2686.4 -366.8Q2673.7 -340.8 2673.7 -306.9V0Z';
const HOPEM_WIDTH = 3362;
const BLUE = '#1d4ed8';
const NAVY = '#0b1b3a';
const SKY = '#a9c8ff';
const SKY_DARK = '#7eabff';
const NIGHT = '#0b0f19';

type Mark = { svg: string; width: number };
type Option = {
  id: string;
  name: string;
  idea: string;
  good: string;
  bad: string;
  mark: (ink: string, accent: string) => Mark;
  word: (ink: string, accent: string, ground: string) => Mark;
  icon?: string;
  span?: number;
  featured?: boolean;
};

const n = (v: number): string => String(Number(v.toFixed(2)));
const rect = (x: number, y: number, w: number, h: number, fill: string): string =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}"/>`;

const one = (x: number, top: number, width = 150, thick = 150, reach = 118): string => {
  const cut = width * 0.28;
  const shoulder = top + cut + reach;
  return `M${n(x + width)} ${n(top)}V0H${n(x)}V${n(shoulder + thick - reach)}L${n(x - reach)} ${n(shoulder + thick)}V${n(shoulder)}L${n(x + cut)} ${n(top)}Z`;
};

const hopem = (x: number, ink: string): string => `<path fill="${ink}" transform="translate(${n(x)} 0)" d="${HOPEM}"/>`;

const plain = (ink: string): Mark => ({ svg: `<path fill="${ink}" d="${one(118, -686)}${one(456, -686)}"/>`, width: 606 });
const cursor = (ink: string, accent: string): Mark => ({ svg: plain(ink).svg + rect(676, -120, 300, 120, accent), width: 976 });
const step = (ink: string, accent: string): Mark => ({
  svg: `<path fill="${ink}" d="${one(118, -480)}"/><path fill="${accent}" d="${one(456, -686)}"/>`,
  width: 606,
});
const dash = (ink: string, accent: string): Mark => ({
  svg: `<g transform="translate(-100 -771.75) scale(7.14583)"><path fill="${ink}" d="M14 29 31 12H38V108H14ZM82 29 99 12H106V108H82Z"/><path fill="${accent}" d="M46 57H74V69H46Z"/></g>`,
  width: 657,
});
const withName = (mark: Mark, ink: string, gap = 52): Mark => ({
  svg: mark.svg + hopem(mark.width + gap, ink),
  width: mark.width + gap + HOPEM_WIDTH,
});
const path = (fill: string, d: string): string => `<path fill="${fill}" d="${d}"/>`;

const arrow = (ink: string, accent: string): Mark => ({
  svg: path(ink, one(118, -686)) + `<g transform="translate(576 0) scale(-1 1)">${path(accent, one(118, -686))}</g>`,
  width: 576,
});
const fold = (ink: string, accent: string): Mark => ({
  svg: [130, 450].map((x) => path(ink, `M${x + 150} -686V0H${x}V-536Z`) + path(accent, `M${x + 150} -686L${x} -536H${x - 130}L${x + 20} -686Z`)).join(''),
  width: 600,
});
const bar = (x: number, width = 171.5): string => `M${n(x)} -564.5L${n(x + width * 0.708)} -686H${n(x + width)}V0H${n(x)}Z`;
const open = (ink: string, gap = 314.4): Mark => ({ svg: path(ink, bar(0) + bar(171.5 + gap)), width: 343 + gap });
const pairs = (ink: string, accent: string): Mark => ({
  svg: path(accent, bar(0, 150) + bar(206, 150)) + path(ink, bar(506, 150) + bar(886, 150)) + rect(676, -400, 190, 110, accent),
  width: 1036,
});
const OPEM_START = 770.3;
const OPEM = HOPEM.slice(HOPEM.indexOf('Z') + 1);
const badge = (tile: string, ones: string): Mark => ({
  svg: `<rect y="-686" width="686" height="686" rx="154" fill="${tile}"/>${path(ones, one(200, -520, 120, 120, 92) + one(446, -520, 120, 120, 92))}`,
  width: 686,
});

const hop = (ink: string, accent: string): string =>
  path(ink, 'M40 28H88V228H40Z') + path(accent, 'M102 102H142A78 78 0 0 1 220 180V228H172V180A32 32 0 0 0 140 148H102Z');
const hidden = (ink: string): string =>
  path(ink, 'M36 36H100L76 60V92L100 68V112H152V36H220V220H156L180 196V164L156 188V144H104V220H36Z');
const columns = (ink: string, accent: string): string =>
  path(accent, 'M36 62 62 36H66V220H36ZM80 62 106 36H110V220H80Z') + path(ink, 'M136 36H166V115H190V36H220V220H190V142H166V220H136Z');
const tile = (mark: string): string =>
  `<g transform="translate(0 -686) scale(2.67969)"><rect width="256" height="256" rx="58" fill="${BLUE}"/><g transform="translate(25.6 23.6) scale(.8)">${mark}</g></g>`;
const beside = (mark: string, scale: number, bottom: number, right: number, left: number, ink: string): Mark => {
  const at = (right - left) * scale + 190;
  const name = withName(plain(ink), ink);
  return {
    svg: `<g transform="translate(${n(-left * scale)} ${n(-bottom * scale)}) scale(${scale})">${mark}</g><g transform="translate(${n(at)} 0)">${name.svg}</g>`,
    width: at + name.width,
  };
};
const columnsWord = (ink: string, accent: string): Mark => ({
  svg: path(accent, 'M0 -576 110 -686H140V0H0ZM200 -576 310 -686H340V0H200Z') +
    path(ink, 'M420 -686H560V-398H750V-686H890V0H750V-290H560V0H420Z') +
    `<g transform="translate(${n(942 - OPEM_START)} 0)">${path(ink, OPEM)}</g>`,
  width: 942 - OPEM_START + HOPEM_WIDTH,
});

const options: Option[] = [
  {
    id: 'hop', name: '1. Hop', idea: 'İlk 1 dik duruyor, ikinci 1 ona doğru eğiliyor. İkisi birlikte Hopem’in h’si oluyor.',
    good: 'En sade ve en sıcak olanı, 16 pikselde bile net.', bad: 'Küçük h harfini kullanan başka markalar da var.',
    featured: true, mark: plain, icon: tile(hop('#fff', SKY)),
    word: (ink, accent) => beside(hop(ink, accent), 4.08, 228, 220, 40, ink),
  },
  {
    id: 'hidden', name: '2. Saklı 11', idea: 'Dolu bir H. İçindeki iki boşluğun her biri bir 1.',
    good: 'Fark edince akılda kalıyor, tek renkte eksiksiz çalışıyor.', bad: 'İçindeki 11 söylenmeden hemen görülmeyebilir.',
    featured: true, mark: plain, icon: tile(hidden('#fff')),
    word: (ink) => beside(hidden(ink), 3.73, 220, 220, 36, ink),
  },
  {
    id: 'columns', name: '3. Dört sütun', idea: 'Sizin iki çift fikriniz: iki 1, yanında arası çizgili iki 1. Yani 11H.',
    good: 'Logo adın kendisi, 11 bir kere geçiyor.', bad: '16 pikselde sütunlar birbirine yaklaşıyor.',
    featured: true, mark: plain, icon: tile(columns('#fff', SKY)), word: columnsWord,
  },
  {
    id: 'current', name: 'Yayındaki', idea: 'İki 1, arasında çizgi. Yanında bir daha 11Hopem.',
    good: 'Sitede, filmde ve sunumda zaten var.', bad: '11 iki kere geçiyor, simge H ya da 1-1 diye okunabiliyor.',
    mark: dash,
    word: (ink, accent) => {
      const mark = dash(ink, accent);
      const name = withName(plain(ink), ink);
      return { svg: `${mark.svg}<g transform="translate(887 0)">${name.svg}</g>`, width: 887 + name.width };
    },
  },
  {
    id: 'open', name: 'G. Çizgisiz', idea: 'Yayındaki logonun aynısı, yalnız aradaki çizgi yok.',
    good: 'Çok sade, yayındaki logoya en yakın olanı.', bad: 'Ortası boş kalınca 11 yerine iki ayrı çubuk gibi duruyor.',
    mark: (ink) => open(ink), word: (ink) => withName(open(ink, 70), ink, 40),
  },
  {
    id: 'pairs', name: 'H. İki çift', idea: 'Önce iki 1, yanında arası çizgili iki 1. İkisi birlikte 11H okunuyor.',
    good: 'Adın başını taşıyor, yazıda H harfinin yerine geçiyor.', bad: 'Dört çubuk var, 16 pikselde birbirine karışıyor.',
    mark: pairs, span: 82,
    word: (ink, accent) => {
      const mark = pairs(ink, accent);
      return { svg: `${mark.svg}<g transform="translate(${n(mark.width - OPEM_START + 56)} 0)">${path(ink, OPEM)}</g>`, width: mark.width - OPEM_START + 56 + HOPEM_WIDTH };
    },
  },
  {
    id: 'arrow', name: 'D. Ok', idea: 'İki 1 sırt sırta verince yukarı bakan bir ok oluyor.',
    good: 'İçinde gizli bir fikir var, akılda kalıyor. Tek renkte de çalışır.', bad: 'Uzaktan önce ok, sonra 11 okunuyor.',
    mark: arrow, word: (ink, accent) => withName(arrow(ink, accent), ink, 70),
  },
  {
    id: 'fold', name: 'E. Katlama', idea: 'Her 1, ucu katlanmış tek bir şerit.',
    good: 'İlk bakışta 11 okunuyor, derinliği var.', bad: 'Küçük boyda ve tek renkte kat yeri seçilmiyor.',
    mark: fold, word: (ink, accent) => withName(fold(ink, accent), ink),
  },
  {
    id: 'badge', name: 'F. Rozet', idea: 'Simge adın içine giriyor: kutunun içindeki 11, sonra Hopem.',
    good: 'Simge ile ad tek parça, ayrı logo gerekmiyor.', bad: 'Yazının başı ağır, tek renk baskıda kutu şart.',
    mark: () => badge('#fff', BLUE), icon: badge(BLUE, '#fff').svg,
    word: (ink, _accent, ground) => withName(ground === BLUE ? badge('#fff', BLUE) : badge(BLUE, '#fff'), ink, 80),
  },
  {
    id: 'plain', name: 'A. Düz 11', idea: 'Logo doğrudan adın başı.',
    good: 'En temiz ve en kolay okunan. Küçük boyda da net.', bad: 'Tek başına 11 başka markalarda da görülebilir.',
    mark: plain, word: (ink) => withName(plain(ink), ink),
  },
  {
    id: 'cursor', name: 'B. İmleç', idea: 'Çizgi alta iniyor, yazı imleci oluyor.',
    good: 'Yazılım işi yaptığımızı anlatıyor.', bad: 'Simgede 11 küçülüyor, küçük boyda çizgi kayboluyor.',
    mark: cursor,
    word: (ink, accent) => {
      const name = withName(plain(ink), ink);
      return { svg: name.svg + rect(name.width + 10, -120, 300, 120, accent), width: name.width + 310 };
    },
  },
  {
    id: 'step', name: 'C. Basamak', idea: 'İlk 1 kısa, ikincisi uzun: büyüme.',
    good: 'Hareketli, akılda kalıyor.', bad: 'Küçük boyda grafik simgesine benziyor.',
    mark: step, word: (ink, accent) => withName(step(ink, accent), ink),
  },
];

const earlier: [string, string][] = [
  ['Köprü', '<path fill="#fff" d="M47 12V108H29V36.04L13 52.04V33.04L34.04 12ZM105 12V108H87V36.04L71 52.04V33.04L92.04 12Z"/><path fill="#a9c8ff" d="M47 62H87V74H47Z"/>'],
  ['Monolit', '<path fill="#fff" d="M12 32 32 12H47V53H73V32L93 12H108V108H73V69H47V108H12Z"/>'],
  ['Yükselen', '<path fill="#fff" d="M45 12V108H26V37.32L10 53.32V33.32L31.32 12ZM108 12V108H89V41.3L45 85.3V56.3L89.3 12Z"/>'],
  ['Kemer', '<path fill="#fff" d="M11 29 28 12H40V45H80V29L97 12H109V108H80V84A20 20 0 0 0 40 84V108H11Z"/>'],
  ['Mühür', '<path fill="#fff" d="M35.00 14.40A52 52 0 0 0 35.00 105.60ZM85.00 14.40A52 52 0 0 1 85.00 105.60ZM46.00 54.50V9.92A52 52 0 0 1 74.00 9.92V54.50ZM46.00 65.50V110.08A52 52 0 0 0 74.00 110.08V65.50Z"/>'],
];

const svg = (viewBox: string, body: string, label: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" viewBox="${viewBox}">${body}</svg>\n`;

const icon = (mark: Mark, span = 67.2): string => {
  const scale = span / Math.max(mark.width, 686);
  return svg('0 0 120 120', `<rect width="120" height="120" rx="27" fill="${BLUE}"/><g transform="translate(${n(60 - (mark.width * scale) / 2)} ${n(60 + 343 * scale)}) scale(${scale.toFixed(5)})">${mark.svg}</g>`, '11Hopem');
};
const wordmark = (mark: Mark): string => svg(`0 -700 ${n(mark.width)} 900`, mark.svg, '11Hopem');

const here = (path: string): URL => new URL(path, import.meta.url);

const rows = options.map((option) => {
  mkdirSync(here(`${option.id}/`), { recursive: true });
  const files = {
    icon: option.icon ? svg('0 -686 686 686', option.icon, '11Hopem') : icon(option.mark('#fff', SKY), option.span),
    light: wordmark(option.word(NAVY, BLUE, '#fff')),
    dark: wordmark(option.word('#fff', SKY_DARK, NIGHT)),
    blue: wordmark(option.word('#fff', SKY, BLUE)),
  };
  for (const [name, body] of Object.entries(files)) writeFileSync(here(`${option.id}/${name}.svg`), body);
  const sizes = [120, 48, 32, 16].map((s) => `<span style="width:${s}px">${files.icon}</span>`).join('');
  return `<section id="${option.id}">
<header><h2>${option.name}</h2><p>${option.idea}</p><p><b>Artısı</b> ${option.good}</p><p><b>Eksisi</b> ${option.bad}</p></header>
<div class="icons">${sizes}</div>
<div class="words"><div class="word">${files.light}</div><div class="word" style="background:${NIGHT}">${files.dark}</div><div class="word" style="background:${BLUE}">${files.blue}</div></div>${option.featured ? `
<div class="use"><div class="nav">${files.light}<i></i><i></i><i></i><em>Teklif alın</em></div><div class="card">${files.dark}<p>Web siteleri, uygulamalar, paneller<br>11hopem.com</p></div><div class="card" style="background:#fff;color:${NAVY};border:1px solid #d5dbe6">${files.light}<p>Web siteleri, uygulamalar, paneller<br>11hopem.com</p></div></div>` : ''}
</section>`;
}).join('\n');

const old = earlier.map(([name, body]) =>
  `<figure><svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="27" fill="${BLUE}"/><g transform="translate(20.4 20.4) scale(.66)">${body}</g></svg><figcaption>${name}</figcaption></figure>`).join('');

writeFileSync(here('index.html'), `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>11Hopem logo çalışması</title><style>
@font-face{font-family:Archivo;src:url(../../assets/fonts/archivo-700-latin.woff2);font-weight:100 900}
*{box-sizing:border-box;margin:0}body{font:16px/1.5 Archivo,system-ui,sans-serif;font-weight:400;color:${NAVY};background:#fff;padding:32px clamp(16px,4vw,56px)}
h1{font-size:28px;line-height:1.2;margin-bottom:24px}h2{font-size:20px;line-height:1.3;margin-bottom:8px}b{font-weight:700}svg{display:block;width:100%;height:auto}
section{display:grid;grid-template-columns:260px 270px 1fr;gap:32px;align-items:center;padding:28px 0;border-top:1px solid #d5dbe6}
header p{font-size:14px;margin-top:4px}.icons{display:flex;align-items:flex-end;gap:14px}.icons span{flex:none}
.words{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid #d5dbe6}.word{display:grid;place-items:center;height:150px;padding:0 24px}.word svg{height:64px;width:auto;max-width:100%}
.use{grid-column:1/-1;display:grid;grid-template-columns:2fr 1fr 1fr;gap:24px;align-items:center;background:#eef2f8;padding:28px}.nav{display:flex;align-items:center;gap:28px;background:#fff;padding:18px 24px}.nav svg{height:42px;width:auto;margin-right:auto}.nav i{width:52px;height:8px;background:#d5dbe6}.nav em{font-style:normal;white-space:nowrap;font-size:14px;font-weight:600;color:#fff;background:#1d4ed8;padding:9px 16px}.card{background:#0b1b3a;color:#fff;aspect-ratio:1.7;padding:24px;display:flex;flex-direction:column;justify-content:space-between}.card svg{height:44px;width:auto;margin-right:auto}.card p{font-size:13px}
.old{display:flex;flex-wrap:wrap;gap:24px;padding-top:16px}figure{width:88px}figcaption{font-size:14px;margin-top:8px;text-align:center}
@media(max-width:1100px){section{grid-template-columns:1fr;gap:20px}}@media(max-width:640px){.words,.use{grid-template-columns:1fr}.nav i{display:none}}
</style></head><body><main><h1>11Hopem logo çalışması</h1>
${rows}
<section style="display:block"><h2>İlk turdaki diğer fikirler</h2><div class="old">${old}</div></section>
</main></body></html>
`);
