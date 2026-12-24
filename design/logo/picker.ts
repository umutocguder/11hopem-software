// Created by 11Hopem
import { readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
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

const LIKED = ['four', 'arrow', 'enter', 'jump', 'laser', 'laptop', 'thock'];
const numbered = (group: string, items: Record<string, { name: string; text: string }>) =>
  Object.entries(items).map(([id, item], i) =>
    `<label><input type="radio" name="${group}" value="${id}"><span><b>${i + 1}. ${item.name}</b> <em>${LIKED.includes(id) ? 'seçtiğiniz' : 'yeni'}</em><small>${item.text}</small></span></label>`).join('');

writeFileSync(here('picker.html'), `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="author" content="11Hopem">
<title>11Hopem logo: animasyon ve ses seçimi</title>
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
label:has(:focus-visible), button:focus-visible { outline: 3px solid #6d2bff; outline-offset: 2px; }
input { accent-color: #6d2bff; }
em { font-size: 13px; font-style: normal; opacity: .8; }
small { display: block; font-size: 14px; opacity: .8; }
@media (max-width: 600px) { #play { display: none; } .bar { gap: 2px; margin-top: 8px; } .top { padding: 10px 0 8px; } }
</style>
</head>
<body>
<main>
<h1>Animasyonu ve sesi seçin</h1>
<p>Bir animasyona dokununca kendi sesiyle oynar. Sonra başka bir sese dokunun: ses, seçtiğiniz animasyonun vuruşlarına kendini uydurur.</p>
<div class="top">
<button id="stage" type="button" aria-label="Yeniden oynat"></button>
<div class="bar"><p id="choice" aria-live="polite"></p><button id="play" type="button">Yeniden oynat</button><small id="note">Yeniden oynatmak için görüntüye dokunun. Telefonda ses gelmiyorsa sessiz modu kapatın.</small></div>
</div>
<div class="columns">
<fieldset><legend><h2>Animasyon</h2></legend>${numbered('motion', MOTIONS)}</fieldset>
<fieldset><legend><h2>Ses</h2></legend>${numbered('sound', SOUNDS)}</fieldset>
</div>
</main>
<script>
{
${['hop', 'motions', 'studio', 'sound'].map(module).join('\n')}
const palette = hop.PALETTES.violet.tile;
const { MOTIONS, STAGE } = motions;
const { SOUNDS } = sound;
const LENGTH = studio.SECONDS;
const HINT = 'Yeniden oynatmak için görüntüye dokunun. Telefonda ses gelmiyorsa sessiz modu kapatın.';
const chosen = { motion: 'four', sound: MOTIONS.four.sound };
const element = (id) => document.getElementById(id);
let ready = {};
let speaker;
let playing;
let run = 0;

const paint = (time) => {
  element('stage').innerHTML = '<svg viewBox="' + STAGE.join(' ') + '" aria-hidden="true">' + MOTIONS[chosen.motion].draw(palette, time) + '</svg>';
};
const show = () => {
  for (const group in chosen) document.querySelector('[name=' + group + '][value=' + chosen[group] + ']').checked = true;
  const place = (items, id) => Object.keys(items).indexOf(id) + 1;
  element('choice').textContent = 'Seçiminiz: animasyon ' + place(MOTIONS, chosen.motion) + ' (' + MOTIONS[chosen.motion].name + '), ses ' + place(SOUNDS, chosen.sound) + ' (' + SOUNDS[chosen.sound].name + ')';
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
  if (name === 'motion') chosen.sound = MOTIONS[value].sound;
  show();
  play();
});
document.addEventListener('click', (event) => {
  if (event.target.closest('#stage, #play') || (event.target.matches('input:checked') && event.detail)) play();
});
element('stage').style.background = palette.ground;
show();
paint(LENGTH);
}
</script>
</body>
</html>
`);
