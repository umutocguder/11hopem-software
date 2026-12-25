// Created by 11Hopem
(() => {
const hop = (() => {
// Created by 11Hopem
                                                                     

const WIDTH = 48;
const HEIGHT = 200;
const LEG = 156;
const RADIUS = 55;
const ARM = 39;
const FOOT = HEIGHT - ARM - (Math.PI / 2) * RADIUS;

const CAP = 686;
const SCALE = CAP / HEIGHT;
const LETTERS = [
  'M313 12Q225.4 12 163.9 -17.9Q102.4 -47.8 70.1 -109Q37.8 -170.2 37.8 -263.4Q37.8 -357.6 70.1 -418.3Q102.4 -479 163.9 -508.9Q225.4 -538.8 313 -538.8Q401.3 -538.8 462.7 -508.9Q524.1 -479 556.4 -418.3Q588.7 -357.6 588.7 -263.4Q588.7 -170.2 556.4 -109Q524.1 -47.8 462.7 -17.9Q401.3 12 313 12ZM313 -102.5Q355.7 -102.5 382.1 -118.9Q408.5 -135.3 420.5 -167.7Q432.6 -200 432.6 -247.3V-279.1Q432.6 -326.4 420.5 -359Q408.5 -391.5 382.1 -407.9Q355.7 -424.4 313 -424.4Q270.4 -424.4 244.2 -407.9Q218 -391.5 206 -359Q193.9 -326.4 193.9 -279.1V-247.3Q193.9 -200 206 -167.7Q218 -135.3 244.2 -118.9Q270.4 -102.5 313 -102.5Z',
  'M681.3 182.9V-526.8H807.5L820.4 -454.8H827.4Q854.3 -498.2 895.8 -518.5Q937.4 -538.8 988.4 -538.8Q1055.5 -538.8 1103.4 -509.2Q1151.4 -479.6 1177.3 -418.4Q1203.2 -357.2 1203.2 -262.4Q1203.2 -169.2 1177 -108.2Q1150.8 -47.2 1103.4 -17.6Q1056.1 12 992.5 12Q959.8 12 931.3 4.8Q902.7 -2.3 880.2 -17.6Q857.6 -32.9 841.6 -55.6H835.2V182.9ZM940.5 -110.3Q979.7 -110.3 1003.1 -126Q1026.5 -141.6 1036.8 -172.3Q1047.1 -202.9 1047.1 -248V-278.1Q1047.1 -323.8 1036.8 -354.7Q1026.5 -385.6 1003.1 -401Q979.7 -416.5 940.5 -416.5Q903.7 -416.5 880 -399.1Q856.4 -381.8 845.4 -349.8Q834.3 -317.9 834.3 -274V-253.3Q834.3 -220.9 840.5 -194.5Q846.7 -168.2 859.5 -149.4Q872.4 -130.7 892.6 -120.5Q912.8 -110.3 940.5 -110.3Z',
  'M1546.3 12Q1457.8 12 1396.2 -17.5Q1334.6 -47 1302.7 -108Q1270.8 -169 1270.8 -263.4Q1270.8 -357.6 1302.5 -418.3Q1334.2 -479 1394.5 -508.9Q1454.9 -538.8 1541.3 -538.8Q1625.2 -538.8 1682.9 -509.9Q1740.6 -481 1770.3 -421.2Q1800 -361.3 1800 -266.9V-231.8H1426.3Q1427.5 -188.1 1439.5 -157.7Q1451.4 -127.3 1477.3 -112.1Q1503.1 -96.8 1545.2 -96.8Q1569.9 -96.8 1589.3 -102.8Q1608.7 -108.8 1622.2 -120.5Q1635.8 -132.2 1642.8 -149.1Q1649.9 -166 1649.9 -187.3H1800Q1800 -138.5 1782.3 -101.1Q1764.6 -63.7 1731.2 -38.7Q1697.9 -13.7 1651.1 -0.8Q1604.4 12 1546.3 12ZM1427.9 -321.1H1642.5Q1642.5 -349.1 1635.6 -369.4Q1628.7 -389.7 1616 -403.3Q1603.3 -416.8 1585.4 -423.1Q1567.4 -429.4 1544.7 -429.4Q1508.1 -429.4 1483.5 -417.3Q1458.8 -405.1 1445.7 -381.2Q1432.5 -357.3 1427.9 -321.1Z',
  'M1892.9 0V-526.8H2020.1L2031.4 -453.1H2038.4Q2056.2 -479.6 2080.7 -498.9Q2105.2 -518.2 2135.7 -528.5Q2166.3 -538.8 2200.7 -538.8Q2252.9 -538.8 2290.5 -518Q2328.2 -497.1 2347.8 -453.1H2354.8Q2372.6 -479.6 2397.5 -498.9Q2422.3 -518.2 2453.6 -528.5Q2484.8 -538.8 2519.4 -538.8Q2572.2 -538.8 2609.8 -519.1Q2647.5 -499.5 2667.9 -458.4Q2688.2 -417.3 2688.2 -353.2V0H2534.4V-328.6Q2534.4 -351.4 2529.3 -367.9Q2524.1 -384.3 2514.6 -394.6Q2505.2 -404.9 2491.1 -410.1Q2477 -415.3 2460.3 -415.3Q2433.3 -415.3 2412.4 -401.2Q2391.5 -387 2379.6 -362.9Q2367.8 -338.9 2367.8 -307.7V0H2214V-328.6Q2214 -351.4 2208.8 -367.9Q2203.6 -384.3 2194.2 -394.6Q2184.7 -404.9 2170.6 -410.1Q2156.6 -415.3 2139.8 -415.3Q2112.9 -415.3 2091.9 -401.2Q2070.8 -387 2058.8 -362.9Q2046.7 -338.9 2046.7 -307.7V0Z'
];
const LETTERS_WIDTH = 2748;
const PITCH = WIDTH + 36;
const ONES_X = [0, PITCH * SCALE];
const MARK_X = ONES_X[1] + (WIDTH + 72) * SCALE;
const LETTERS_X = MARK_X + (LEG + WIDTH / 2) * SCALE + 58;
const WORD_WIDTH = LETTERS_X + LETTERS_WIDTH - 38;
const DESCENT = 200;

const n = (value        , digits = 2) => String(Number(value.toFixed(digits)));

function curve(amount        ) {
  const angle = (Math.abs(amount) < 0.0001 ? 0.0001 : amount) * (Math.PI / 2);
  const radius = ((Math.PI / 2) * RADIUS) / angle;
  const [sin, cos] = [Math.sin(angle), Math.cos(angle)];
  const x = LEG - radius * (1 - cos);
  const y = -FOOT - radius * sin;
  return { angle, radius, sin, cos, x, y };
}

function bendPath(amount        , arm = ARM) {
  const { angle, radius, sin, cos, x, y } = curve(amount);
  const handle = (4 / 3) * Math.tan(angle / 4) * radius;
  return `M${LEG} 0V${n(-FOOT)}C${LEG} ${n(-FOOT - handle)} ${n(x + handle * sin)} ${n(y + handle * cos)} ${n(x)} ${n(y)}L${n(x - arm * sin)} ${n(y - arm * cos)}`;
}

const stem = (fill        , extra = '') => `<path fill="${fill}" d="M0 0V-${HEIGHT}H${WIDTH}V0Z"${extra}/>`;
const bend = (stroke        , amount = 1, extra = '') =>
  `<path fill="none" stroke="${stroke}" stroke-width="${WIDTH}" d="${bendPath(amount)}"${extra}/>`;

const mark = (p         , x        , y        , scale        ) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${n(scale, 4)})">${stem(p.stem)}${bend(p.bend)}</g>`;

const svg = (box          , body        ) =>
  `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="11Hopem" viewBox="${box.map((v) => n(v)).join(' ')}"><title>11Hopem</title>${body}</svg>\n`;

const glyphs = [
  ...ONES_X.map((x, i) => ({ x, d: `M0 0V-${CAP}H${n(WIDTH * SCALE)}V0Z`, tone: (['stem', 'bend']         )[i] })),
  ...LETTERS.map((d) => ({ x: LETTERS_X, d, tone: 'stem'          })),
];

const wordmark = (p         ) =>
  svg([0, -CAP - 14, WORD_WIDTH, CAP + DESCENT + 28],
    glyphs.map((g) => `<path fill="${p[g.tone]}" transform="translate(${n(g.x)} 0)" d="${g.d}"/>`).join('') + mark(p, MARK_X, 0, SCALE));

const icon = (p         , radius = 58) =>
  svg([0, 0, 256, 256], `<rect width="256" height="256" rx="${radius}" fill="${p.ground}"/>${mark(p, 128 - 90 * 0.8, 208, 0.8)}`);

const symbol = (p         ) => svg([0, -HEIGHT, LEG + WIDTH / 2, HEIGHT], mark(p, 0, 0, 1));

const clamp = (value        ) => Math.min(1, Math.max(0, value));
const span = (time        , from        , to        ) => clamp((time - from) / (to - from));
const settle = (x        ) => 1 - (1 - x) ** 4;
const glide = (x        ) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2);

const INTRO_SECONDS = 3.1;
const START_SCALE = 2.6;
const SLIDE = 34;

const TIMES = {
  first: 0.1,
  second: 0.32,
  bend: { from: 1.0, to: 1.75 },
  move: { from: 1.8, to: 2.5 },
  letters: glyphs.map((_, i) => 2.12 + i * 0.09),
};

function pose(time        ) {
  return {
    first: settle(span(time, TIMES.first, TIMES.first + 0.5)),
    second: settle(span(time, TIMES.second, TIMES.second + 0.5)),
    bend: glide(span(time, TIMES.bend.from, TIMES.bend.to)),
    move: glide(span(time, TIMES.move.from, TIMES.move.to)),
    letters: TIMES.letters.map((start) => settle(span(time, start, start + 0.4))),
  };
}

function place(move        ) {
  const scale = SCALE * (START_SCALE + (1 - START_SCALE) * move);
  const startX = WORD_WIDTH / 2 - ((LEG + WIDTH / 2) / 2) * SCALE * START_SCALE;
  const startY = -CAP / 2 + (CAP * START_SCALE) / 2;
  return { x: startX + (MARK_X - startX) * move, y: startY * (1 - move), scale };
}

function still(p         , time        ) {
  const s = pose(time);
  const at = place(s.move);
  return `${glyphs.map((g, i) => `<path fill="${p[g.tone]}" opacity="${n(s.letters[i], 3)}" transform="translate(${n(g.x)} ${n(120 * (1 - s.letters[i]))})" d="${g.d}"/>`).join('')}<g transform="translate(${n(at.x)} ${n(at.y)}) scale(${n(at.scale, 4)})">${stem(p.stem, ` opacity="${n(s.first, 3)}" transform="translate(0 ${n(SLIDE * (1 - s.first))})"`)}${bend(p.bend, s.bend, ` opacity="${n(s.second, 3)}" transform="translate(0 ${n(-SLIDE * (1 - s.second))})"`)}</g>`;
}

const INTRO_HEIGHT = (CAP + 2 * SLIDE * SCALE) * START_SCALE;
const INTRO_BOX = [-20, -CAP / 2 - INTRO_HEIGHT / 2, WORD_WIDTH + 40, INTRO_HEIGHT];

function intro(p         ) {
  const steps = Math.round(INTRO_SECONDS * 30);
  const poses = Array.from({ length: steps + 1 }, (_, i) => pose((i / steps) * INTRO_SECONDS));
  const timing = `dur="${INTRO_SECONDS}s" fill="freeze"`;
  const track = (values          ) => {
    const kept = values.map((_, i) => i).filter((i) => i === 0 || i === steps || values[i] !== values[i - 1] || values[i] !== values[i + 1]);
    return `values="${kept.map((i) => values[i]).join(';')}" keyTimes="${kept.map((i) => n(i / steps, 4)).join(';')}"`;
  };
  const animate = (attribute        , read                                        ) =>
    `<animate attributeName="${attribute}" ${timing} ${track(poses.map(read))}/>`;
  const transform = (type        , read                                        ) =>
    `<animateTransform attributeName="transform" type="${type}" ${timing} ${track(poses.map(read))}/>`;
  const letters = glyphs.map((g, i) =>
    `<g transform="translate(${n(g.x)} 0)"><path fill="${p[g.tone]}" d="${g.d}">${animate('opacity', (s) => n(s.letters[i], 3))}${transform('translate', (s) => `0 ${n(120 * (1 - s.letters[i]))}`)}</path></g>`);
  const position = (s                         ) => place(s.move);
  return svg(INTRO_BOX, `${letters.join('')}<g transform="translate(${n(MARK_X)} 0)">${transform('translate', (s) => `${n(position(s).x)} ${n(position(s).y)}`)}<g transform="scale(${n(SCALE, 4)})">${transform('scale', (s) => n(position(s).scale, 4))}<path fill="${p.stem}" d="M0 0V-${HEIGHT}H${WIDTH}V0Z">${animate('opacity', (s) => n(s.first, 3))}${transform('translate', (s) => `0 ${n(SLIDE * (1 - s.first))}`)}</path><path fill="none" stroke="${p.bend}" stroke-width="${WIDTH}" d="${bendPath(1)}">${animate('d', (s) => bendPath(s.bend))}${animate('opacity', (s) => n(s.second, 3))}${transform('translate', (s) => `0 ${n(-SLIDE * (1 - s.second))}`)}</path></g></g>`);
}

return { WIDTH, HEIGHT, LEG, CAP, SCALE, PITCH, ONES_X, MARK_X, LETTERS_X, WORD_WIDTH, n, bendPath, stem, bend, glyphs, wordmark, icon, symbol, clamp, span, settle, glide, INTRO_SECONDS, TIMES, pose, place, still, INTRO_BOX, intro };
})();
const letters = (() => {
// Created by 11Hopem
const { n,              } = hop;

const TALL = 200;
                                                                                                                                    
                     
                             
                                                                                                                       
                                                                                                               
  
                                            
                                                                                                                                                   
                                                                                                                               

const mix = (from        , to        , move        ) => from + (to - from) * move;

function build(style       )       {
  const { weight: w, x: tall, radius, gap, flat = 1, fold, leaf, open = 0, counters, space, e, pair = 0.75 * w, after = 1.5 * w } = style;
  const strokes           = [];
  const letters                  = [];
  let bar             = [];
  let left = 0;
  const line = (long        )          => [{ long, turn: 0 }];
  const arc = (r        , turn        )          => (fold
    ? [{ long: 0, turn: turn / 2 }, { long: r * Math.SQRT2, turn: 0 }, { long: 0, turn: turn / 2 }]
    : [{ long: (r * Math.PI * Math.abs(turn)) / 180, turn }]);
  const plain = (r        , turn        ) => (leaf ? [{ long: r, turn: 0 }, { long: 0, turn }, { long: r, turn: 0 }] : arc(r, turn));
  const add = (x        , y        , heading        , pieces           , foot        , tone                 = 'stem', squash = flat) =>
    strokes.push({ x: left + x, y, heading, pieces: pieces.flat().filter((piece) => piece.long > 0.01 || piece.turn), foot: left + foot, tone, letter: letters.length, flat: squash });
  const one = (x        , long        , from = 0, tone                 = 'stem') => add(x, from, 90, [line(long)], x, tone, 1);
  const close = (wide        , after        ) => {
    letters.push({ from: left, to: left + wide });
    left += wide + after;
  };
  const high = tall / flat - w;
  const arch = (start        , leg        , tone                 = 'stem') => {
    const r = Math.min(radius, leg - start);
    add(leg, 0, 90, [line(high + w / 2 - r), arc(r, 90), line(leg - r - start)], leg, tone);
  };

  one(w / 2, TALL);
  close(w, pair);
  one(w / 2, TALL, 0, 'bend');
  close(w, after);

  one(w / 2, TALL);
  arch(w + gap, w * 1.5 + counters.h, 'bend');
  close(2 * w + counters.h, space);
  {
    const wide = 2 * w + counters.o;
    const r = Math.min(radius, high / 2, (wide - w) / 2);
    const [side, top] = [line(high - 2 * r), line(wide - w - 2 * r)];
    add(w / 2, -w / 2 - r, 90, [side, plain(r, -90), top, arc(r, -90), side, plain(r, -90), top, arc(r, -90), line(0.6)], w / 2);
    close(wide, space);
  }
  {
    const wide = 2 * w + counters.p;
    one(w / 2, TALL, TALL - tall);
    const start = w + gap;
    const r = Math.min(radius, high / 2, wide - w / 2 - start);
    const reach = wide - w / 2 - r - start;
    add(start + open, -w / 2, 0, [line(reach - open), plain(r, 90), line(high - 2 * r), arc(r, 90), line(reach)], wide - w / 2);
    close(wide, space);
  }
  {
    const { wide: counter = counters.o, flat: squash = flat, bar: thick = 0.5 * w, at = 0.47, curl = 0, tilt = 0, whole, apart = 0 } = e;
    const wide = 2 * w + counter;
    const rise = tall / squash - w;
    const r = Math.min(radius, rise / 2, (wide - w) / 2);
    const middle = tall * at;
    const turn = (curl * Math.PI) / 180;
    const lean = (-tilt * Math.PI) / 180;
    const spin = (x        , y        ) => {
      const [dx, dy] = [x - wide / 2, y + tall / 2];
      return [wide / 2 + dx * Math.cos(lean) - dy * Math.sin(lean), dx * Math.sin(lean) + dy * Math.cos(lean) - tall / 2];
    };
    const [x, y] = spin(wide - w / 2 - r + r * Math.sin(turn) + (curl ? 0 : 0.2 * w), -w / 2 - r + r * Math.cos(turn));
    const small = Math.min(0.62 * w, r);
    add(x, y, 180 + curl + tilt, [
      curl ? arc(r, -curl) : line(0.2 * w), line(wide - w - 2 * r), arc(r, -90), line(rise - 2 * r), plain(r, -90), line(wide - w - 2 * r), arc(r, -90),
      ...(whole ? [line(rise + w / 2 - r - middle / squash - small), arc(small, -90), line(wide - w - small)] : [line(rise + w / 2 - r - (middle - thick / 2) / squash)]),
    ], w / 2, 'stem', squash);
    if (!whole) {
      const from = apart ? w + apart : w / 2;
      bar = [[from, -thick / 2], [wide - w + 1, -thick / 2], [wide - w + 1, thick / 2], [from, thick / 2]].map(([px, py]) => spin(px, py - middle)).map(([px, py]) => [left + px, py]);
    }
    close(wide, space);
  }
  {
    const leg = w * 1.5 + counters.m;
    const last = leg + w + counters.m;
    one(w / 2, tall);
    arch(w + gap, leg);
    arch(leg + w / 2 + gap, last);
    close(last + w / 2, 0);
  }
  return { style, strokes, bar, letters, wide: left };
}

                                                                                                   

function path(word      , i        , { amount = 1, foot = word.strokes[i].foot, lift = 0, high = 1, sway = 0 }       = {}) {
  const stroke = word.strokes[i];
  const long = stroke.pieces.reduce((sum, piece) => sum + piece.long, 0);
  const grow = mix((TALL * high) / long, 1, amount);
  let x = mix(foot, stroke.x, amount);
  let y = mix(0, stroke.y, amount) + lift;
  let heading = (mix(90, stroke.heading, amount) * Math.PI) / 180;
  let d = `M${n(x)} ${n(y)}`;
  for (const piece of stroke.pieces) {
    const size = piece.long * grow;
    const turn = ((piece.turn * amount + (sway * (1 - amount) * piece.long) / long) * Math.PI) / 180;
    if (size) {
      const chord = Math.abs(turn) < 0.001 ? size : (2 * size * Math.sin(turn / 2)) / turn;
      x += chord * Math.cos(heading + turn / 2);
      y -= chord * Math.sin(heading + turn / 2);
      d += Math.abs(turn) < 0.001 ? `L${n(x)} ${n(y)}` : `A${n(Math.abs(size / turn))} ${n(Math.abs(size / turn))} 0 0 ${turn > 0 ? 0 : 1} ${n(x)} ${n(y)}`;
    }
    heading += turn;
  }
  return d;
}

function draw(p         , word      , i        , pose       = {}) {
  const stroke = word.strokes[i];
  const { amount = 1, lift = 0 } = pose;
  const flat = mix(1, stroke.flat, amount);
  const line = `<path fill="none" stroke="${p[stroke.tone]}" stroke-width="${n(word.style.weight)}"${flat === 1 ? '' : ` transform="scale(1 ${n(flat, 4)})"`} d="${path(word, i, { ...pose, lift: lift / flat })}"/>`;
  if (stroke.letter !== 5 || amount < 0.7 || !word.bar.length) return line;
  const grow = (amount - 0.7) / 0.3;
  const [near] = word.bar;
  const points = word.bar.map(([x, y]) => `${n(near[0] + (x - near[0]) * grow)} ${n(y + lift)}`).join(' ');
  return `${line}<polygon points="${points}" fill="${p[stroke.tone]}"/>`;
}

const logo = (p         , word      ) =>
  `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="11hopem" viewBox="0 -${TALL} ${n(word.wide)} ${n(2 * TALL - word.style.x)}">${word.strokes.map((_, i) => draw(p, word, i)).join('')}</svg>`;

function icon(p         , word      ) {
  const { from, to } = word.letters[2];
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="11hopem" viewBox="0 0 256 256"><rect width="256" height="256" rx="58" fill="${p.ground}"/><g transform="translate(${n(128 - ((from + to) / 2) * 0.8)} 208) scale(0.8)">${draw(p, word, 2)}${draw(p, word, 3)}</g></svg>`;
}

const U = 40;
const FINAL        = {
  name: 'Tek ölçü', text: 'Her ölçü 1’in genişliğinden çıkar.', weight: U, x: 4 * U, radius: 1.5 * U, gap: 0.35 * U,
  counters: { h: 2 * U, o: 2 * U, p: 2 * U, m: 1.5 * U }, space: 0.65 * U, pair: U / 2, after: 2 * U, e: { bar: 0.75 * U, at: 0.5, curl: 42 },
};

const STYLES                        = {
  mould: { name: 'Aynı kalıp', text: 'Sevdiğiniz tarz. Yalnız e yeniden çizildi: gözü büyüdü, altı açıldı.', weight: 48, x: 153.6, radius: 55, gap: 14, counters: { h: 84, o: 84, p: 84, m: 60 }, space: 30, e: { wide: 66, flat: 0.68, bar: 19, at: 0.49, curl: 36 } },
  tall: { name: 'Uzun boy', text: 'Küçük harfler neredeyse 1 kadar uzun. Bütün gözler ferah.', weight: 40, x: 176, radius: 56, gap: 12, counters: { h: 72, o: 72, p: 72, m: 54 }, space: 28, e: { bar: 32, at: 0.48, curl: 40, flat: 0.9 } },
  circle: { name: 'Tam daire', text: 'o, p ve e gerçek daire, h ve m yarım daire.', weight: 34, x: 164, radius: 70, gap: 11, counters: { h: 96, o: 96, p: 96, m: 74 }, space: 24, e: { bar: 26, at: 0.48, curl: 48 } },
  single: { name: 'Tek hamle', text: 'e tek bir 1’in kıvrılmasıyla çizilir, ek parça yok.', weight: 32, x: 170, radius: 60, gap: 10, counters: { h: 86, o: 86, p: 86, m: 68 }, space: 30, e: { whole: true, at: 0.5, curl: 30 } },
  fold: { name: 'Katlanmış', text: '1’ler kâğıt şerit gibi köşeden katlanır.', weight: 38, x: 164, radius: 38, gap: 12, fold: true, counters: { h: 80, o: 80, p: 80, m: 60 }, space: 28, e: { bar: 26, at: 0.48 } },
  contrast: { name: 'Dik kalın, yatay ince', text: '1’ler kalın durur, kıvrımların tepesi incelir.', weight: 48, x: 168, radius: 62, gap: 12, flat: 0.56, counters: { h: 76, o: 76, p: 76, m: 56 }, space: 28, e: { bar: 26, at: 0.48, curl: 40 } },
  smile: { name: 'Eğik e', text: 'e’nin çizgisi yukarı bakar, yazıya sıcaklık verir.', weight: 38, x: 164, radius: 63, gap: 12, counters: { h: 88, o: 88, p: 88, m: 66 }, space: 26, e: { bar: 26, at: 0.47, curl: 44, tilt: 16 } },
  stencil: { name: 'Geniş aralık', text: 'Parçaların arası açık, her 1 ayrı ayrı sayılır.', weight: 40, x: 168, radius: 54, gap: 22, counters: { h: 88, o: 80, p: 88, m: 66 }, space: 32, e: { bar: 30, at: 0.48, apart: 12, flat: 0.9 } },
  leaf: { name: 'Yaprak köşe', text: 'Köşelerin yarısı yuvarlak, yarısı dümdüz. 1’in dik duruşu harflere geçer.', weight: 38, x: 168, radius: 62, gap: 12, leaf: true, counters: { h: 84, o: 84, p: 84, m: 62 }, space: 28, e: { bar: 28, at: 0.48 } },
  hook: { name: 'Açık kanca', text: 'p de h gibi alttan açık kalır, e kısa kesilir. En hafif duran.', weight: 40, x: 166, radius: 60, gap: 12, open: 22, counters: { h: 84, o: 84, p: 84, m: 62 }, space: 28, e: { bar: 30, at: 0.47, flat: 0.86 } },
};
const WORDS                       = Object.fromEntries(Object.entries(STYLES).map(([id, style]) => [id, build(style)]));

return { TALL, build, draw, logo, icon, FINAL, STYLES, WORDS };
})();
const motions = (() => {
// Created by 11Hopem
const { glide, n, settle, span,              } = hop;
const { draw, TALL,           } = letters;

const STAGE = [-1000, -562.5, 2000, 1125];
                                                             
                                                                     
                                                                                                                   
                                                                                                                                                

const ORDER = [[8, 9, 10], [7], [5, 6], [4], [2, 3], [0, 1]];
const PULSE = 0.24;
const ROLL = 0.07;
const TURN = 0.26;
const CLOSE = 1.3;

const mix = (from        , to        , move        ) => from + (to - from) * move;
const channels = (hex        ) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const blend = (from        , to        , move        ) => `#${channels(from).map((value, i) => Math.round(mix(value, channels(to)[i], move)).toString(16).padStart(2, '0')).join('')}`;
const run = (start        , step        , count        ) => Array.from({ length: count }, (_, i) => start + i * step);
const slam = (move        ) => move ** 2.4;
const arrive = (time        , at        , seconds = TURN) => slam(span(time, at - seconds, at));
const dip = (time        , at        , size = 12) => (time < at ? 0 : size * (1 - settle(span(time, at, at + 0.18))));

const KEYS = run(0.3, 0.1, 11);
const lockAt = (first        , back = false) => ORDER.flatMap((bars, k) =>
  bars.map((bar, j)                   => [back ? bars[bars.length - 1 - j] : bar, first + k * PULSE - (bars.length - 1 - j) * (k === 5 ? 0.12 : ROLL)])).sort(([a], [b]) => a - b).map(([, at]) => at);
const beats = (first        , hits                            , keys = KEYS, back = false)        => ({ keys, hits: hits.map(([at, bar, power]) => ({ at, bar, power })), locks: lockAt(first, back) });
const row = (word      , i        , pitch = 1.75) => word.wide / 2 + (i - 5) * pitch * word.style.weight;

function scene(p         , word      , { keys, locks }       , time        , zoom        , pose                    , focus = word.wide / 2, drop = 70) {
  const bars = keys.map((key, i) => {
    if (time < key - 0.07) return '';
    const { x = row(word, i), wide = 1, lift = 0, lean = 0, pivot = [0, 0], amount = arrive(time, locks[i]), ...rest } = pose(i);
    const foot = mix(x, word.strokes[i].foot, wide);
    const fallen = drop * (slam(span(time, key - 0.07, key)) - 1);
    const body = draw({ ...p, bend: blend(p.stem, p.bend, amount) }, word, i, { ...rest, foot, amount, lift: lift + fallen + dip(time, key) + dip(time, locks[i]) });
    const shown = span(time, key - 0.07, key - 0.04);
    const seen = shown < 1 ? `<g opacity="${n(shown)}">${body}</g>` : body;
    return Math.abs(lean) > 0.01 ? `<g transform="rotate(${n(lean)} ${n(foot + pivot[0])} ${n(pivot[1])})">${seen}</g>` : seen;
  }).join('');
  const [left, top, wide, high] = STAGE;
  return `<rect x="${left}" y="${top}" width="${wide}" height="${high}" fill="${p.ground}"/><g transform="scale(${n((1200 / word.wide) * zoom, 4)}) translate(${n(-focus)} ${TALL / 2})">${bars}</g>`;
}

const line = beats(2.06, [[1.7, 5, 1.1]]);
const accordion = beats(2.3, [[1.56, 5, 1.1], [1.98, 5, 0.8]]);
const jump = beats(2.1, [[1.54, 5, 1]]);

const tip = (i        ) => 1.42 + i * 0.06;
const domino = beats(2.62, [...run(0, 1, 11).map((i)                           => [tip(i), i, 0.55]), [tip(10) + 0.13, 10, 1.1]]);

const fan = beats(2.06, [[1.7, 5, 1.1]]);
const deal = beats(1.88, [], KEYS, true);
const cradle = beats(2.56, [[1.74, 0, 1], [2.08, 10, 1]]);

const BOUNCE = run(1.44, 0.12, 5);
const levels = beats(2.36, BOUNCE.map((at, k) => [at, 5, 0.85 + 0.1 * (k % 2)]));

const gust = (i        ) => 1.42 + i * 0.05;
const wind = beats(2.4, KEYS.map((_, i) => [gust(i), i, 0.45]));

const SIDES = [5, 4, 6, 3, 7, 2, 8, 1, 9, 0, 10];
const curtain = beats(2.08, [[1.72, 5, 1.1]], KEYS.map((_, i) => KEYS[SIDES.indexOf(i)]));

const MOTIONS                         = {
  row: {
    name: 'On bir tane 1',
    text: 'Satır açılır, sonra her 1 olduğu yerde bükülür.',
    beats: line,
    draw(p, word, t) {
      const wide = arrive(t, 1.7);
      return scene(p, word, line, t, mix(CLOSE, 1, wide), () => ({ wide }));
    },
  },
  accordion: {
    name: 'Akordeon',
    text: '1’ler ortada sıkışıp birbirine vurur, sonra açılıp harfe döner.',
    beats: accordion,
    draw(p, word, t) {
      const wide = arrive(t, 1.98, 0.32);
      return scene(p, word, accordion, t, mix(CLOSE, 1, wide), (i) => ({ wide, x: row(word, i, mix(1.75, 1.12, arrive(t, 1.56, 0.2))) }));
    },
  },
  hop: {
    name: 'Zıpla',
    text: '1’ler çömelir, sırası gelen zıplar. Yere indiğinde harf olmuştur.',
    beats: jump,
    draw(p, word, t) {
      const wide = glide(span(t, 1.56, 1.84));
      return scene(p, word, jump, t, mix(CLOSE, 1, wide), (i) => {
        const air = span(t, jump.locks[i] - 0.36, jump.locks[i]);
        return { wide, high: 1 - 0.24 * arrive(t, 1.54, 0.16) * (1 - settle(span(air, 0, 0.35))), lift: -520 * air * (1 - air), amount: glide(span(air, 0.25, 1)) };
      });
    },
  },
  domino: {
    name: 'Domino',
    text: 'İlk 1 devrilir, hepsi birbirini devirir. Sonra kalkan harfe döner.',
    beats: domino,
    draw(p, word, t) {
      const wide = glide(span(t, 2.16, 2.42));
      return scene(p, word, domino, t, mix(CLOSE, 1, wide), (i) => ({
        wide, lean: 42 * span(t, tip(i), tip(i) + 0.13) ** 2 * (1 - arrive(t, domino.locks[i])), pivot: [word.style.weight / 2, 0],
      }));
    },
  },
  fan: {
    name: 'Yelpaze',
    text: 'On bir 1 yelpaze gibi dizilir, yelpaze kapanınca satır olur.',
    beats: fan,
    draw(p, word, t) {
      const wide = arrive(t, 1.7, 0.3);
      return scene(p, word, fan, t, mix(1.2, 1, wide), (i) => ({ x: word.wide / 2, wide, lean: (i - 5) * 13 * (1 - wide), pivot: [0, 220] }));
    },
  },
  deal: {
    name: 'Deste',
    text: '1’ler solda deste olur, sağdan başlayarak tek tek yerine dağıtılır.',
    beats: deal,
    draw(p, word, t) {
      const { weight } = word.style;
      const out = glide(span(t, 1.36, 2.0));
      return scene(p, word, deal, t, mix(1.5, 1, out), (i) => ({ x: weight * (0.5 + 1.15 * i), wide: arrive(t, deal.locks[i], 0.32) }), mix(weight * 6.25, word.wide / 2, out));
    },
  },
  cradle: {
    name: 'Sarkaç',
    text: 'Baştaki 1 salınıp sıraya vurur, sondaki fırlar ve dönüp vurur.',
    beats: cradle,
    draw(p, word, t) {
      const swing = (from        , to        , shape        ) => {
        const move = span(t, from, to);
        return move < 1 ? 26 * Math.sin(Math.PI * move ** shape) : 0;
      };
      const wide = glide(span(t, 2.1, 2.4));
      return scene(p, word, cradle, t, mix(CLOSE, 1, wide), (i) => ({
        x: row(word, i, 1.12), wide, pivot: [0, -620], lean: i === 0 ? swing(1.4, 1.74, 1.4) : i === 10 ? -swing(1.74, 2.08, 1) : 0,
      }));
    },
  },
  levels: {
    name: 'Ses çubukları',
    text: 'Her vuruşta 1’ler ses göstergesi gibi uzayıp kısalır, sonra harfe döner.',
    beats: levels,
    draw(p, word, t) {
      const wide = glide(span(t, 1.94, 2.2));
      return scene(p, word, levels, t, mix(CLOSE, 1, wide), (i) => {
        const high = BOUNCE.reduce((from, at, k) => mix(from, 0.68 + 0.46 * Math.sin(i * 1.9 + k * 2.3), settle(span(t, at, at + 0.12))), 1);
        return { wide, high: mix(high, 1, arrive(t, levels.locks[i])) };
      });
    },
  },
  wind: {
    name: 'Rüzgâr',
    text: 'Rüzgâr 1’leri sırayla eğer, her biri doğrulunca harf olur.',
    beats: wind,
    draw(p, word, t) {
      const wide = glide(span(t, 1.94, 2.24));
      return scene(p, word, wind, t, mix(CLOSE, 1, wide), (i) => ({
        wide, sway: -(46 + 9 * Math.sin(t * 13 - i * 0.6)) * settle(span(t, gust(i), gust(i) + 0.3)) * (1 - arrive(t, wind.locks[i])),
      }));
    },
  },
  curtain: {
    name: 'Perde',
    text: '1’ler iki yandan gelip ortada kapanır, perde açılınca harfler kurulur.',
    beats: curtain,
    draw(p, word, t) {
      const wide = arrive(t, 1.72, 0.3);
      return scene(p, word, curtain, t, mix(CLOSE, 1, wide), (i) => {
        const far = (1 - slam(span(t, curtain.keys[i] - 0.07, curtain.keys[i]))) * word.wide * 0.3;
        return { wide, x: row(word, i, 1.12) + (i < 5 ? -far : far) };
      }, undefined, 0);
    },
  },
};

const SHORT = { keys: [0.12, 0.28], lock: 0.68, end: 1 };
function short(p         , word      , time        ) {
  const stem = word.strokes[2].x;
  const amount = arrive(time, SHORT.lock, 0.3);
  const leg = word.strokes[3].x;
  const step = mix(stem + 60, leg, 1 - (1 - amount) ** 3);
  const bars = [2, 3].map((i, k) => {
    if (time < SHORT.keys[k] - 0.07) return '';
    const fallen = 70 * (slam(span(time, SHORT.keys[k] - 0.07, SHORT.keys[k])) - 1);
    const shown = span(time, SHORT.keys[k] - 0.07, SHORT.keys[k] - 0.04);
    return `<g opacity="${n(shown)}">${draw({ ...p, bend: blend(p.stem, p.bend, amount) }, word, i, { amount: k ? amount : 1, foot: k && amount < 1 ? (step - leg * amount) / (1 - amount) : stem, lift: fallen + dip(time, SHORT.keys[k]) + (k ? dip(time, SHORT.lock) : 0) })}</g>`;
  }).join('');
  const { from, to } = word.letters[2];
  return `<rect width="256" height="256" rx="58" fill="${p.ground}"/><g transform="translate(${n(128 - 0.8 * mix(stem + 30, (from + to) / 2, amount))} 208) scale(0.8)">${bars}</g>`;
}

return { STAGE, ORDER, MOTIONS, SHORT, short };
})();
const colours = (() => {
// Created by 11Hopem
                                        

const PAIR = { ground: '#2b2147', second: '#b9b3d0', deep: '#6f6695' };
const COLOURS                                    = {
  tile: { stem: '#ffffff', bend: PAIR.second, ground: PAIR.ground },
  light: { stem: PAIR.ground, bend: PAIR.deep, ground: '#ffffff' },
};

return { PAIR, COLOURS };
})();
// Created by 11Hopem
// The build puts the logo drawing code (hop, letters, motions, colours) in front of this file.
const film = document.querySelector('.mark svg');
if (film) {
  const { MOTIONS } = motions;
  const word = letters.build(letters.FINAL);
  const END = 3.9;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const paint = (time) => { film.innerHTML = MOTIONS.row.draw(colours.COLOURS.tile, word, time); };
  const wait = (seconds) => new Promise((_, fail) => setTimeout(fail, seconds * 1000));
  let speaker;
  let sound;
  let playing;
  let run = 0;

  const load = () => (sound ??= fetch(film.dataset.sound)
    .then((answer) => answer.arrayBuffer())
    .then((data) => speaker.decodeAudioData(data))
    .catch((error) => { sound = undefined; throw error; }));

  const play = async (loud) => {
    const mine = ++run;
    playing?.stop();
    playing = undefined;
    let clock;
    if (loud) {
      try {
        speaker ??= new AudioContext();
        const [buffer] = await Promise.race([Promise.all([load(), speaker.resume()]), wait(2)]);
        if (mine !== run) return;
        playing = speaker.createBufferSource();
        playing.buffer = buffer;
        playing.connect(speaker.destination);
        const start = speaker.currentTime + 0.05;
        playing.start(start);
        clock = () => speaker.currentTime - (speaker.outputLatency || 0) - start;
      } catch { /* The picture still plays when the sound is blocked. */ }
      if (mine !== run) return;
    }
    if (still.matches) return;
    let first;
    const step = (now) => {
      if (mine !== run) return;
      first ??= now;
      film.classList.add('ready');
      // A phone call can freeze the sound clock, so the wall clock takes over after the end.
      const wall = (now - first) / 1000;
      const time = clock && wall < END + 1 ? clock() : wall;
      paint(Math.min(END, Math.max(0, time)));
      if (time < END) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  film.closest('.mark').addEventListener('click', () => play(true));
  play(false);
}
})();
