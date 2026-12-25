// Created by 11Hopem
import { mkdirSync, writeFileSync } from 'node:fs';
import { base64, here, module } from './bundle.ts';
import { COLOURS, PAIR } from './colours.ts';
import { n, type Palette } from './hop.ts';
import { build, FINAL, TALL } from './letters.ts';
import { outline, outlines } from './outline.ts';

const word = build(FINAL);
const U = FINAL.weight;
const DOWN = TALL - FINAL.x;
const small = build({ ...FINAL, weight: 48, x: 156, radius: 54, gap: 18, counters: { ...FINAL.counters, h: 72 } });
const { tile, light } = COLOURS;
const flat = (colour: string): Palette => ({ stem: colour, bend: colour, ground: 'none' });
const NAME = 'xmlns="http://www.w3.org/2000/svg" role="img" aria-label="11Hopem"';

const letters = (p: Palette) => outlines(word).map(({ tone, parts }) => parts.map((d) => `<path fill="${p[tone]}" fill-rule="evenodd" d="${d}"/>`).join('')).join('');
const wordmark = (p: Palette) => `<svg ${NAME} viewBox="0 -${TALL} ${n(word.wide)} ${TALL + DOWN}">${letters(p)}</svg>`;
const h = (p: Palette, from = word) => [2, 3].map((i) => `<path fill="${p[from.strokes[i].tone]}" d="${outline(from.strokes[i], from.style.weight)}"/>`).join('');
const mark = (p: Palette) => {
  const { from, to } = word.letters[2];
  return `<svg ${NAME} viewBox="${from} -${TALL} ${to - from} ${TALL}">${h(p)}</svg>`;
};
const icon = (p: Palette, from = word, radius = 58) => {
  const { from: left, to } = from.letters[2];
  return `<svg ${NAME} viewBox="0 0 256 256"><rect width="256" height="256" rx="${radius}" fill="${p.ground}"/><g transform="translate(${n(128 - 0.4 * (left + to))} 208) scale(.8)">${h(p, from)}</g></svg>`;
};

const FILES: Record<string, string> = {
  'wordmark-on-dark': wordmark(tile), 'wordmark-on-light': wordmark(light), 'wordmark-black': wordmark(flat('#000000')), 'wordmark-white': wordmark(flat('#ffffff')),
  'mark-on-dark': mark(tile), 'mark-on-light': mark(light), 'mark-black': mark(flat('#000000')), 'mark-white': mark(flat('#ffffff')),
  icon: icon(tile), 'icon-square': icon(tile, word, 0), 'icon-small': icon(tile, small),
};
mkdirSync(here('brand/'), { recursive: true });
for (const [name, body] of Object.entries(FILES)) writeFileSync(here(`brand/${name}.svg`), `${body}\n`);

const grid = (() => {
  const squares = (x: number, top: number, count: number) => Array.from({ length: count }, (_, i) => `<rect x="${x}" y="${top + i * U}" width="${U}" height="${U}"/>`).join('');
  const rule = (y: number) => `<path d="M-60 ${y}H${word.wide + 60}"/>`;
  const o = word.letters[3];
  return `<svg viewBox="-70 -250 ${word.wide + 140} 350" role="img" aria-label="Yazının ölçü çizimi">${letters({ stem: '#ddd9e8', bend: '#ddd9e8', ground: 'none' })}
<g fill="none" stroke="${PAIR.ground}" stroke-width="2">${squares(0, -TALL, 5)}${squares(o.from, -FINAL.x, 4)}${squares(o.from + U, -FINAL.x, 1)}${squares(o.from + 2 * U, -FINAL.x, 1)}${squares(o.from + 3 * U, -FINAL.x, 1)}<g stroke-dasharray="6 6">${rule(-TALL)}${rule(-FINAL.x)}${rule(0)}${rule(DOWN)}</g></g></svg>`;
})();
const room = 100;
const clear = `<svg viewBox="-${room + 10} -${TALL + room + 10} ${word.wide + 2 * room + 20} ${TALL + DOWN + 2 * room + 20}" role="img" aria-label="Logonun çevresindeki boşluk"><rect x="-${room}" y="-${TALL + room}" width="${word.wide + 2 * room}" height="${TALL + DOWN + 2 * room}" fill="none" stroke="${PAIR.deep}" stroke-width="3" stroke-dasharray="10 8"/><g opacity=".28">${[[-room, 0], [word.wide, 0]].map(([x]) => `<g transform="translate(${x} 0)"><path fill="${PAIR.deep}" d="M0 0V-${TALL}H${U}V0ZM60 0V-${TALL}H100V0Z"/></g>`).join('')}</g>${letters(light)}</svg>`;

const wrong = (body: string, text: string) => `<figure><div>${body}</div><figcaption>${text}</figcaption></figure>`;
const flagged = wordmark(light).replace('</svg>', `<path fill="${PAIR.ground}" d="M0 -${TALL}L-46 -150V-108L0 -146Z"/></svg>`).replace(`viewBox="0 -${TALL} ${n(word.wide)}`, `viewBox="-46 -${TALL} ${n(word.wide + 46)}`);
const swatch = (colour: string, name: string, use: string, dark: boolean) => {
  const rgb = [1, 3, 5].map((at) => parseInt(colour.slice(at, at + 2), 16)).join(', ');
  return `<div style="background:${colour};color:${dark ? '#fff' : PAIR.ground}"><b>${name}</b><span>${colour.toUpperCase()}</span><span>RGB ${rgb}</span><p>${use}</p></div>`;
};
const face = (weight: number, set: string, range: string) => `@font-face{font-family:Archivo;font-weight:${weight};src:url(data:font/woff2;base64,${base64(`../../assets/fonts/archivo-${weight}-${set}.woff2`)}) format('woff2');unicode-range:${range}}`;
const LATIN = 'U+0000-00FF,U+0131,U+2000-206F,U+20AC';
const TURKISH = 'U+0100-0130,U+0132-02BA';

writeFileSync(here('identity.html'), `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="author" content="11Hopem">
<meta name="robots" content="noindex">
<title>11Hopem marka kimliği</title>
<style>
${[400, 700].flatMap((weight) => [face(weight, 'latin', LATIN), face(weight, 'latin-ext', TURKISH)]).join('\n')}
:root { --night: ${PAIR.ground}; --silver: ${PAIR.second}; --deep: ${PAIR.deep}; --mist: #f1eff6; --text: #5b5470; }
* { box-sizing: border-box; }
body { margin: 0; background: #fff; color: var(--night); font: 400 18px/1.55 Archivo, system-ui, sans-serif; }
svg { display: block; width: 100%; height: auto; }
h1, h2, h3 { margin: 0; line-height: 1.08; letter-spacing: -.02em; text-wrap: balance; }
h1 { font-size: clamp(34px, 5vw, 60px); }
h2 { font-size: clamp(28px, 3.6vw, 44px); }
h3 { font-size: 20px; letter-spacing: -.01em; }
p { margin: 0; max-width: 62ch; text-wrap: pretty; }
section { padding: clamp(56px, 8vw, 112px) max(20px, calc((100vw - 1160px) / 2)); }
section > h2 + p { margin-top: 14px; color: var(--text); }
.night { background: var(--night); color: #fff; }
.night > h2 + p { color: var(--silver); }
.mist { background: var(--mist); }
.wide { margin-top: 44px; }
button { min-height: 48px; padding: 0 22px; border: 0; border-radius: 8px; background: #fff; color: var(--night); font: 700 16px/1 Archivo, sans-serif; cursor: pointer; }
button:hover { background: var(--silver); }
:focus-visible { outline: 3px solid var(--deep); outline-offset: 3px; }
.night :focus-visible { outline-color: var(--silver); }
.film { padding-block: 0 40px; }
#film { width: 100%; height: min(72vh, 56vw); }
.film-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px; }
.film-row p { color: var(--silver); }
input[type=range] { width: 100%; height: 44px; margin: 20px 0 0; accent-color: var(--night); cursor: pointer; }
.two { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 40px 64px; align-items: center; }
.sizes { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 28px; }
.sizes figure, .wrong figure, .grounds figure { margin: 0; }
figcaption { margin-top: 12px; font-size: 15px; color: var(--text); }
.night figcaption { color: var(--silver); }
#short { width: min(100%, 300px); padding: 0; background: none; height: auto; border-radius: 22%; }
.grounds { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: 24px; }
.grounds figure > div { padding: 56px 48px; border-radius: 12px; }
.colours { display: grid; grid-template-columns: 5fr 3fr 2fr 2fr; border-radius: 12px; overflow: hidden; border: 1px solid #dcd8e6; }
.colours div { display: flex; flex-direction: column; min-height: 300px; padding: 24px; font-size: 15px; }
.colours b { font-size: 20px; }
.colours p { margin-top: auto; }
.type { display: grid; gap: 28px; }
.type strong { font-size: clamp(40px, 8vw, 104px); line-height: 1; letter-spacing: -.03em; overflow-wrap: anywhere; }
.wrong { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 32px; }
.wrong figure > div { display: grid; align-items: center; height: 130px; padding: 0 20px; background: #fff; border-radius: 12px; overflow: hidden; }
.uses { display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px; }
.uses > div { border-radius: 14px; overflow: hidden; }
.browser { grid-column: span 8; background: #fff; border: 1px solid #dcd8e6; }
.browser header { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 18px 28px; background: var(--night); color: #fff; font-size: 15px; }
.browser header svg { width: 150px; }
.browser header span { display: flex; gap: 22px; }
.browser main { padding: 56px 28px 64px; }
.browser main strong { display: block; max-width: 13ch; font-size: clamp(30px, 4.2vw, 52px); line-height: 1.04; letter-spacing: -.02em; }
.phone { grid-column: span 4; display: grid; place-content: center; justify-items: center; gap: 10px; padding: 32px; background: linear-gradient(160deg, #cfcadf, #8d84b0); font-size: 14px; }
.phone svg { width: 116px; }
.card { grid-column: span 6; display: grid; align-content: space-between; aspect-ratio: 85 / 55; padding: 9%; background: var(--night); color: var(--silver); font-size: 15px; }
.card svg { width: 62%; }
.card.back { background: #fff; color: var(--night); }
.card.back svg { width: 13%; }
.card.back b { display: block; font-size: 21px; }
.files { columns: 2 320px; padding: 0; margin: 32px 0 0; list-style: none; font-size: 16px; }
.files li { padding: 8px 0; break-inside: avoid; }
.files b { display: block; }
@media (max-width: 760px) {
  .colours { grid-template-columns: 1fr; } .colours div { min-height: 170px; }
  .browser, .phone, .card { grid-column: 1 / -1; } .browser header span { display: none; }
  #film { height: 62vw; }
}
</style>
</head>
<body>
<section class="night film">
<div id="film" role="img" aria-label="On bir çubuk dizilir ve 11hopem yazısına dönüşür"></div>
<div class="film-row"><h1>On bir çubuk, bir ad.</h1><button id="play" type="button">Sesli oynat</button></div>
</section>

<section>
<h2>Adın tamamı on bir tane 1’den oluşuyor</h2>
<p>İki çubuk 11 olarak kalır. İkisi h, biri o, ikisi p, biri e, üçü m olur. Aşağıdaki kaydırıcıyla kendiniz bükün.</p>
<div class="wide"><div id="bend"></div><input id="amount" type="range" min="0" max="1000" value="1000" aria-label="Çubuktan yazıya"></div>
</section>

<section class="night">
<div class="two">
<div><h2>Bir siz, bir biz.</h2><p style="margin-top:20px;color:var(--silver)">Yan yana iki 1, on bir eder. İlk 1 hiç değişmez. İkincisi her simgede yapılan işe göre biçim alır: 11Hopem’de bükülüp h olur, öbür ürünlerde o ürünün işine dönüşecek.</p></div>
<div><button id="short" type="button" aria-label="Simge animasyonunu sesli oynat"></button><p style="margin-top:16px;color:var(--silver)">Kısa animasyon bir saniye sürer. Uygulama açılışı ve video sonu için. Dokununca oynar.</p></div>
</div>
</section>

<section>
<h2>Tek ölçü: çubuğun eni</h2>
<p>1’in boyu beş çubuk eni, küçük harfler dört. o tam bir dairedir ve içindeki boşluk iki çubuk eni kadardır. Yalnız e’nin yatay çizgisi biraz incedir, yoksa gözü kapanır.</p>
<div class="wide">${grid}</div>
</section>

<section class="mist">
<h2>Simge</h2>
<p>Uygulama, sekme ve profil resminde h tek başına durur. 32 piksel ve altında kalın çizilmiş küçük boy kullanılır.</p>
<div class="wide sizes">${[[180, 0], [96, 0], [64, 0], [32, 1], [24, 1], [16, 1]].map(([size, cut]) => `<figure><div style="width:${size}px">${cut ? FILES['icon-small'] : FILES.icon}</div><figcaption>${size}</figcaption></figure>`).join('')}</div>
</section>

<section>
<div class="two"><div><h2>Çevresinde boşluk</h2><p style="margin-top:14px;color:var(--text)">Her yanda en az 11’in eni kadar yer açık kalır. Yazı ekranda 96 pikselden, baskıda 24 milimetreden dar kullanılmaz. Daha küçük yerde simge kullanılır.</p></div><div>${clear}</div></div>
<div class="wide grounds">
${[[PAIR.ground, 'wordmark-on-dark', 'Koyu zemin. Birinci tercih.'], ['#ffffff', 'wordmark-on-light', 'Açık zemin.'], ['#ffffff', 'wordmark-black', 'Tek renk: kaşe, fatura.'], ['#000000', 'wordmark-white', 'Tek renk: kazıma, koyu kumaş.']].map(([ground, file, text]) => `<figure><div style="background:${ground};box-shadow:inset 0 0 0 1px #dcd8e6">${FILES[file]}</div><figcaption>${text}</figcaption></figure>`).join('\n')}
</div>
</section>

<section class="mist">
<h2>Gece moru ve gümüş</h2>
<p>Gece moru alanı kaplar, gümüş yalnız ikinci 1’i ve vurguyu taşır. Gri mor, gümüşün beyaz zemindeki karşılığıdır.</p>
<div class="wide colours">${swatch(PAIR.ground, 'Gece moru', 'Zemin ve yazı. Beyazla karşıtlığı 14,9.', true)}${swatch('#ffffff', 'Beyaz', 'Zemin ve ilk 1.', false)}${swatch(PAIR.second, 'Gümüş', 'Koyu zeminde ikinci 1. Karşıtlığı 7,4.', false)}${swatch(PAIR.deep, 'Gri mor', 'Açık zeminde ikinci 1.', true)}</div>
</section>

<section>
<h2>Metin yazısı: Archivo</h2>
<p>Logo çizimdir, yazı tipiyle yazılmaz. Başlık ve metinler Archivo ile yazılır; Türkçe harfleri tamdır ve ticari kullanımı ücretsizdir.</p>
<div class="wide type"><strong>İş, ölçüsüne göre yapılır.</strong><p>Metin içinde ad gerçek rakamla ve büyük H ile yazılır: 11Hopem. Logodaki küçük harfli çizim yalnız logoda kalır.</p></div>
</section>

<section class="mist">
<h2>Kullanımda</h2>
<div class="wide uses">
<div class="browser"><header>${FILES['wordmark-on-dark']}<span><i style="font-style:normal">Hizmetler</i><i style="font-style:normal">Projeler</i><i style="font-style:normal">İletişim</i></span></header><main><strong>Bir siz, bir biz.</strong><p style="margin-top:18px;color:var(--text)">Web sitesi, mobil uygulama ve işletme yazılımı.</p></main></div>
<div class="phone">${FILES.icon}<span>11Hopem</span></div>
<div class="card">${FILES['wordmark-on-dark']}<span>Bir siz, bir biz.</span></div>
<div class="card back">${FILES['mark-on-light']}<span><b>Umut Öçgüder</b>11Hopem<br>11hopem.com</span></div>
</div>
</section>

<section class="mist" style="padding-top:0">
<h2>Yapılmaz</h2>
<div class="wide wrong">
${wrong(flagged, '1’e çıkıntı eklenmez.')}
${wrong(wordmark({ stem: '#1d4ed8', bend: '#c8ff4d', ground: 'none' }), 'Başka renk kullanılmaz.')}
${wrong(`<div style="transform:scale(1,1.9)">${FILES['wordmark-on-light']}</div>`, 'Esnetilmez.')}
${wrong(`<div style="display:flex;align-items:center;gap:12px"><b style="font-size:34px">11</b>${FILES['wordmark-on-light']}</div>`, 'Yanına ikinci bir 11 konmaz.')}
</div>
</section>

<section>
<h2>Ses: yalnız klavye</h2>
<p>Her ses bir çubuğun yerine oturduğu anda çalar. Melodi yoktur, tıkırtılı bir klavye duyulur. En kalın vuruş 11’in yerine oturduğu andır.</p>
<div id="wave" class="wide" role="img" aria-label="Uzun animasyonun ses dalgası"></div>
</section>
<script>
{
${['hop', 'colours', 'letters', 'motions', 'studio', 'sound'].map(module).join('\n')}
const { MOTIONS, STAGE, SHORT } = motions;
const { TALL, FINAL } = letters;
const word = letters.build(FINAL);
const { tile, light } = colours.COLOURS;
const FULL = 3.9;
const element = (id) => document.getElementById(id);
const film = (time) => { element('film').innerHTML = '<svg style="height:100%" viewBox="' + STAGE.join(' ') + '" aria-hidden="true">' + MOTIONS.row.draw(tile, word, time) + '</svg>'; };
const spark = (time) => { element('short').innerHTML = '<svg viewBox="0 0 256 256" aria-hidden="true">' + motions.short(tile, word, time) + '</svg>'; };
const bend = (amount) => {
  const at = (i) => { const row = word.wide / 2 + (i - 5) * 1.75 * FINAL.weight; return row + (word.strokes[i].foot - row) * amount; };
  element('bend').innerHTML = '<svg viewBox="-10 -210 ' + (word.wide + 20) + ' 310" role="img" aria-label="11hopem">' + word.strokes.map((_, i) =>
    letters.draw(light, word, i, { amount, foot: at(i) }) + '<text x="' + at(i) + '" y="82" text-anchor="middle" font-size="24" font-weight="700" fill="${PAIR.deep}">' + (i + 1) + '</text>').join('') + '</svg>';
};
const strokes = { film: () => sound.strokes(MOTIONS.row.beats), short: sound.shortStrokes };
const made = {};
const audio = (id) => (made[id] ??= sound.render(sound.SOUNDS.clicky, strokes[id]()));
let speaker;
let playing;
let run = 0;
const play = async (id, paint, seconds) => {
  const mine = ++run;
  playing?.stop();
  playing = undefined;
  film(FULL); spark(SHORT.end);
  let start = performance.now() / 1000;
  let clock = () => performance.now() / 1000;
  try {
    speaker ??= new AudioContext();
    await Promise.race([speaker.resume(), new Promise((_, fail) => setTimeout(fail, 400))]);
    await new Promise((done) => setTimeout(done, 20));
    const channels = audio(id);
    if (mine !== run) return;
    const buffer = speaker.createBuffer(2, channels[0].length, studio.RATE);
    channels.forEach((channel, side) => buffer.copyToChannel(Float32Array.from(channel), side));
    playing = speaker.createBufferSource();
    playing.buffer = buffer;
    playing.connect(speaker.destination);
    start = speaker.currentTime + 0.05;
    playing.start(start);
    const late = speaker.outputLatency || 0;
    clock = () => speaker.currentTime - late;
  } catch { start = clock(); }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const step = () => {
    if (mine !== run) return;
    const time = clock() - start;
    paint(Math.min(seconds, Math.max(0, time)));
    if (time < seconds) requestAnimationFrame(step);
  };
  step();
};
element('play').onclick = () => play('film', film, FULL);
element('film').onclick = element('play').onclick;
element('short').onclick = () => play('short', spark, SHORT.end);
element('amount').oninput = (event) => bend(event.target.value / 1000);
film(FULL); spark(SHORT.end); bend(1);
setTimeout(() => {
  const [left] = audio('film');
  const parts = 380;
  const size = Math.floor((FULL * studio.RATE) / parts);
  const bars = Array.from({ length: parts }, (_, i) => { let top = 0; for (let k = i * size; k < (i + 1) * size; k++) top = Math.max(top, Math.abs(left[k])); return top; });
  element('wave').innerHTML = '<svg viewBox="0 0 1140 200">' + bars.map((value, i) => '<rect x="' + i * 3 + '" y="' + (100 - Math.max(1, value * 98)) + '" width="2" height="' + Math.max(2, value * 196) + '" fill="${PAIR.ground}"/>').join('') + '</svg>';
  setTimeout(() => audio('short'), 50);
}, 200);
}
</script>
</body>
</html>
`);
