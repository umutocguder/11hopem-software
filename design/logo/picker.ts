// Created by 11Hopem
import { readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { COLOURS, PAIR } from './colours.ts';
import { logo, STYLES, WORDS } from './letters.ts';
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

const LIKED = ['mould'];
const HINT = 'Yeniden oynatmak için görüntüye dokunun. Telefonda ses gelmiyorsa sessiz modu kapatın.';
const START = { letters: 'mould', motion: 'row', sound: 'clicky' };
const options = (group: string, items: Record<string, { name: string; text: string }>, picture: (id: string) => string = () => '') =>
  Object.entries(items).map(([id, item], i) =>
    `<label>${picture(id)}<span class="line"><input type="radio" name="${group}" value="${id}"><span><b>${i + 1}. ${item.name}</b>${LIKED.includes(id) ? ' <em>seçtiğiniz</em>' : ''}<small>${item.text}</small></span></span></label>`).join('');

writeFileSync(here('picker.html'), `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="author" content="11Hopem">
<title>11Hopem logo: harf, animasyon ve ses seçimi</title>
<style>
@font-face { font-family: Archivo; src: url(data:font/woff2;base64,${base64('../../assets/fonts/archivo-700-latin.woff2')}) format('woff2'); font-weight: 700; }
* { box-sizing: border-box; }
body { margin: 0; background: #fff; color: #14161b; font: 16px/1.45 system-ui, sans-serif; }
main { max-width: 1240px; margin: 0 auto; padding: 0 20px 48px; }
.top { position: sticky; top: 0; z-index: 1; background: #fff; padding: 16px 0 12px; border-bottom: 1px solid #d9dbe0; }
#stage { background: ${PAIR.ground}; display: block; width: 100%; height: min(38vh, 460px, 54vw); padding: 0; border: 0; border-radius: 8px; overflow: hidden; cursor: pointer; }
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
label { display: block; padding: 11px 10px; border-top: 1px solid #e6e7eb; cursor: pointer; }
.line { display: flex; gap: 12px; align-items: baseline; }
label:hover { background: #f4f5f7; }
label:has(:checked) { background: #14161b; color: #fff; }
label:has(:focus-visible), button:focus-visible { outline: 3px solid ${PAIR.deep}; outline-offset: 2px; }
input { flex: none; accent-color: ${PAIR.deep}; }
em { font-size: 13px; font-style: normal; opacity: .8; }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 16px; }
.cards label { padding: 8px 8px 12px; border: 1px solid #d9dbe0; border-radius: 8px; }
.picture { display: grid; place-items: center; height: 104px; margin-bottom: 10px; border-radius: 5px; background: ${PAIR.ground}; }
.picture svg { display: block; width: 72%; height: 56px; }
#uses { display: flex; flex-wrap: wrap; align-items: center; gap: 24px 32px; margin-top: 16px; padding: 20px; border: 1px solid #d9dbe0; border-radius: 8px; }
#uses svg { display: block; height: 60px; max-width: 100%; }
#uses svg:last-child { height: 22px; }
small { display: block; font-size: 14px; opacity: .8; }
@media (max-width: 600px) { #play { display: none; } .bar { gap: 2px; margin-top: 8px; } .top { padding: 10px 0 8px; } }
</style>
</head>
<body>
<main>
<h1>Harfleri, animasyonu ve sesi seçin</h1>
<p>Renk artık sabit: Gece moru ve gümüş. Animasyona ya da sese dokununca ikisi birlikte oynar.</p>
<div class="top">
<button id="stage" type="button" aria-label="Yeniden oynat"></button>
<div class="bar"><p id="choice" aria-live="polite"></p><button id="play" type="button">Yeniden oynat</button><small id="note">${HINT}</small></div>
</div>
<fieldset><legend><h2>Harfler</h2></legend><div class="cards" id="letters">${options('letters', STYLES, (id) => `<span class="picture">${logo(COLOURS.tile, WORDS[id])}</span>`)}</div></fieldset>
<div id="uses" aria-hidden="true"></div>
<fieldset><legend><h2>Animasyon</h2></legend><div class="columns">${options('motion', MOTIONS)}</div></fieldset>
<fieldset><legend><h2>Klavye sesi</h2></legend><div class="columns">${options('sound', SOUNDS)}</div></fieldset>
</main>
<script>
{
${['hop', 'colours', 'letters', 'motions', 'studio', 'sound'].map(module).join('\n')}
let word;
let last = 0;
const { MOTIONS, STAGE } = motions;
const LENGTH = studio.SECONDS;
const FRAME = 1 / 60;
const HINT = ${JSON.stringify(HINT)};
const chosen = ${JSON.stringify(START)};
const GROUPS = { letters: letters.STYLES, motion: MOTIONS, sound: sound.SOUNDS };
const element = (id) => document.getElementById(id);
let ready = {};
let speaker;
let playing;
let run = 0;

const paint = (time) => {
  last = time;
  element('stage').innerHTML = '<svg viewBox="' + STAGE.join(' ') + '" aria-hidden="true">' + MOTIONS[chosen.motion].draw(colours.COLOURS.tile, word, time) + '</svg>';
};
const show = () => {
  const label = (group) => Object.keys(GROUPS[group]).indexOf(chosen[group]) + 1 + ' (' + GROUPS[group][chosen[group]].name + ')';
  for (const group in chosen) document.querySelector('[name=' + group + '][value=' + chosen[group] + ']').checked = true;
  element('choice').textContent = 'Seçiminiz: harf ' + label('letters') + ', animasyon ' + label('motion') + ', ses ' + label('sound');
};
const dress = () => {
  const { tile, light } = colours.COLOURS;
  word = letters.WORDS[chosen.letters];
  element('uses').innerHTML = letters.logo(light, word) + letters.icon(tile, word) + letters.logo(light, word);
  paint(last);
};
const buffer = () => {
  const id = chosen.motion + chosen.sound;
  if (ready.id !== id) {
    const channels = sound.render(sound.SOUNDS[chosen.sound], MOTIONS[chosen.motion].beats);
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
    const ready = buffer();
    playing = speaker.createBufferSource();
    playing.buffer = ready;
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
    const time = speaker.currentTime - start - (speaker.outputLatency || speaker.baseLatency || 0) + FRAME;
    paint(Math.min(LENGTH, Math.max(0, time)));
    if (time < LENGTH) requestAnimationFrame(step);
  };
  step();
};

document.addEventListener('change', (event) => {
  const { name, value } = event.target;
  chosen[name] = value;
  show();
  if (name === 'letters') dress(); else play();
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
