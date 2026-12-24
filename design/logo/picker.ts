// Created by 11Hopem
import { readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { ACCENTS, TONES } from './colours.ts';
import { MOTIONS } from './motions.ts';
import { SOUNDS } from './sound.ts';

const here = (file: string) => new URL(file, import.meta.url);
const base64 = (file: string) => readFileSync(here(file)).toString('base64');
const module = (name: string) => {
  const source = readFileSync(here(`${name}.ts`), 'utf8');
  const names = [...source.matchAll(/^export (?:const|function|class) (\w+)/gm)].map((match) => match[1]);
  const body = stripTypeScriptTypes(source).replace(/^import (\{.*\}) from '\.\/(\w+)\.ts';$/gm, 'const $1 = $2;').replace(/^export (?=const|function|class)/gm, '');
  return `const ${name} = (() => {\n${body}\nreturn { ${names.join(', ')} };\n})();`;
};

const LIKED = ['row', 'copy'];
const numbered = (group: string, items: Record<string, { name: string; text: string }>) =>
  Object.entries(items).map(([id, item], i) =>
    `<label><input type="radio" name="${group}" value="${id}"><span><b>${i + 1}. ${item.name}</b>${LIKED.includes(id) ? ' <em>seçtiğiniz</em>' : ''}<small>${item.text}</small></span></label>`).join('');
const swatches = (group: string, items: [string, string, string][]) =>
  items.map(([id, name, colour], i) => `<label><input type="radio" name="${group}" value="${id}"><i style="background:${colour}"></i><b>${i + 1}. ${name}</b></label>`).join('');

writeFileSync(here('picker.html'), `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="author" content="11Hopem">
<title>11Hopem logo: animasyon, ses ve renk seçimi</title>
<style>
@font-face { font-family: Archivo; src: url(data:font/woff2;base64,${base64('../../assets/fonts/archivo-700-latin.woff2')}) format('woff2'); font-weight: 700; }
* { box-sizing: border-box; }
body { margin: 0; background: #fff; color: #14161b; font: 16px/1.45 system-ui, sans-serif; }
main { max-width: 1240px; margin: 0 auto; padding: 0 20px 48px; }
.top { position: sticky; top: 0; z-index: 1; background: #fff; padding: 16px 0 12px; border-bottom: 1px solid #d9dbe0; }
#stage { display: block; width: 100%; height: min(46vh, 520px, 54vw); padding: 0; border: 0; border-radius: 8px; overflow: hidden; cursor: pointer; }
#stage svg { display: block; width: 100%; height: 100%; }
.bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 20px; margin-top: 12px; }
.bar p { margin: 0; font-weight: 600; }
.bar button { min-height: 44px; padding: 0 20px; border: 0; border-radius: 6px; background: #14161b; color: #fff; font: inherit; font-weight: 600; cursor: pointer; }
h1, h2 { font-family: Archivo, system-ui, sans-serif; letter-spacing: -.02em; line-height: 1.15; }
h1 { font-size: 26px; margin: 24px 0 4px; }
h2 { font-size: 20px; margin: 0 0 10px; }
fieldset { min-width: 0; margin: 28px 0 0; padding: 0; border: 0; }
legend { padding: 0; }
.columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: 0 40px; }
label { display: flex; gap: 12px; align-items: baseline; padding: 11px 10px; border-top: 1px solid #e6e7eb; cursor: pointer; }
label:hover { background: #f4f5f7; }
label:has(:checked) { background: #14161b; color: #fff; }
label:has(:focus-visible), button:focus-visible { outline: 3px solid #5a1fe0; outline-offset: 2px; }
input { accent-color: #7c4dff; }
em { font-size: 13px; font-style: normal; opacity: .8; }
.swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); gap: 0 12px; }
.swatches label { align-items: center; padding: 8px 10px; }
.swatches i { flex: none; width: 28px; height: 28px; border-radius: 50%; border: 1px solid #00000022; }
.swatches b { font-weight: 600; }
#uses { display: flex; align-items: center; gap: 28px; margin-top: 20px; padding: 20px; border: 1px solid #d9dbe0; border-radius: 8px; }
#uses svg { display: block; height: 64px; max-width: 70%; }
small { display: block; font-size: 14px; opacity: .8; }
@media (max-width: 600px) { #play { display: none; } .bar { gap: 2px; margin-top: 8px; } .top { padding: 10px 0 8px; } }
</style>
</head>
<body>
<main>
<h1>Animasyonu, sesi ve rengi seçin</h1>
<p>Bir animasyona dokunun, sesiyle oynar. Bir ses seçerseniz bütün animasyonlar onunla oynar. Renk değişince görüntü hemen boyanır.</p>
<div class="top">
<button id="stage" type="button" aria-label="Yeniden oynat"></button>
<div class="bar"><p id="choice" aria-live="polite"></p><button id="play" type="button">Yeniden oynat</button><small id="note">Yeniden oynatmak için görüntüye dokunun. Telefonda ses gelmiyorsa sessiz modu kapatın.</small></div>
</div>
<div class="columns colours">
<fieldset><legend><h2>Mor tonu</h2></legend><div class="swatches">${swatches('tone', Object.entries(TONES).map(([id, tone]) => [id, tone.name, tone.ground]))}</div></fieldset>
<fieldset><legend><h2>İkinci renk</h2></legend><div class="swatches">${swatches('accent', Object.entries(ACCENTS).map(([id, accent]) => [id, accent.name, accent.colour]))}</div></fieldset>
</div>
<div id="uses" aria-hidden="true"></div>
<div class="columns">
<fieldset><legend><h2>Animasyon</h2></legend>${numbered('motion', MOTIONS)}</fieldset>
<fieldset><legend><h2>Ses</h2></legend>${numbered('sound', SOUNDS)}</fieldset>
</div>
</main>
<script>
{
${['hop', 'colours', 'motions', 'studio', 'sound'].map(module).join('\n')}
let palette;
let last = 0;
let own = true;
const { MOTIONS, STAGE } = motions;
const { SOUNDS } = sound;
const LENGTH = studio.SECONDS;
const HINT = 'Yeniden oynatmak için görüntüye dokunun. Telefonda ses gelmiyorsa sessiz modu kapatın.';
const chosen = { motion: 'row', sound: MOTIONS.row.sound, tone: 'vivid', accent: 'lime' };
const GROUPS = { motion: MOTIONS, sound: SOUNDS, tone: colours.TONES, accent: colours.ACCENTS };
const element = (id) => document.getElementById(id);
let ready = {};
let speaker;
let playing;
let run = 0;

const paint = (time) => {
  last = time;
  element('stage').innerHTML = '<svg viewBox="' + STAGE.join(' ') + '" aria-hidden="true">' + MOTIONS[chosen.motion].draw(palette, time) + '</svg>';
};
const show = () => {
  const label = (group) => Object.keys(GROUPS[group]).indexOf(chosen[group]) + 1 + ' (' + GROUPS[group][chosen[group]].name + ')';
  for (const group in chosen) document.querySelector('[name=' + group + '][value=' + chosen[group] + ']').checked = true;
  element('choice').textContent = 'Seçiminiz: animasyon ' + label('motion') + ', ses ' + label('sound') + ', mor ' + label('tone') + ', ikinci renk ' + label('accent');
};
const dress = () => {
  const { tile, light } = colours.colours(chosen.tone, chosen.accent);
  palette = tile;
  element('stage').style.background = tile.ground;
  element('uses').innerHTML = hop.wordmark(light) + hop.icon(tile);
  paint(last);
};
const buffer = () => {
  const id = chosen.motion + ' ' + chosen.sound;
  if (ready.id !== id) {
    const channels = studio.render(SOUNDS[chosen.sound], MOTIONS[chosen.motion].beats);
    ready = { id, sound: speaker.createBuffer(2, channels[0].length, studio.RATE) };
    channels.forEach((channel, side) => ready.sound.copyToChannel(Float32Array.from(channel), side));
  }
  return ready.sound;
};
const hush = () => { playing?.stop(); playing = undefined; };
const play = async () => {
  const mine = ++run;
  hush();
  paint(0);
  element('note').textContent = 'Ses hazırlanıyor…';
  try {
    speaker ??= new AudioContext();
    await speaker.resume();
    await new Promise((done) => setTimeout(done, 30));
    if (mine !== run) return;
    playing = speaker.createBufferSource();
    playing.buffer = buffer();
  } catch {
    element('note').textContent = 'Ses açılamadı. Sayfayı yenileyip yeniden deneyin.';
    return paint(LENGTH);
  }
  element('note').textContent = HINT;
  playing.connect(speaker.destination);
  const start = speaker.currentTime + 0.08;
  playing.start(start);
  const step = () => {
    if (mine !== run) return;
    const time = speaker.currentTime - start - (speaker.outputLatency || 0);
    paint(Math.min(LENGTH, Math.max(0, time)));
    if (time < LENGTH) requestAnimationFrame(step);
  };
  step();
};

document.addEventListener('change', (event) => {
  const { name, value } = event.target;
  chosen[name] = value;
  if (name === 'sound') own = false;
  if (name === 'motion' && own) chosen.sound = MOTIONS[value].sound;
  show();
  if (name === 'motion' || name === 'sound') play(); else dress();
});
document.addEventListener('click', (event) => {
  if (event.target.closest('#stage, #play') || (event.target.matches('[name=motion]:checked, [name=sound]:checked') && event.detail)) play();
});
show();
last = LENGTH;
dress();
}
</script>
</body>
</html>
`);
