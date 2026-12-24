// Created by 11Hopem
import { readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { MOTIONS } from './motions.ts';
import { SOUNDS } from './sound.ts';

const here = (file: string) => new URL(file, import.meta.url);
const script = (file: string) => stripTypeScriptTypes(readFileSync(here(file), 'utf8')).replace(/^import .*$/gm, '').replace(/^export (?=const|function|type)/gm, '');
const base64 = (file: string) => readFileSync(here(file)).toString('base64');
const audio = Object.fromEntries(Object.keys(SOUNDS).map((id) => [id, base64(`sounds/${id}.mp3`)]));
const names = Object.fromEntries(Object.entries(SOUNDS).map(([id, sound]) => [id, sound.name]));
const COLOURS = { current: 'Bugünkü mavi', ember: 'Siyah, turuncu (önerim)', electric: 'Canlı mavi', coral: 'Lacivert, mercan', forest: 'Yeşil', violet: 'Mor' };

const option = (group: string, id: string, title: string, text = '') =>
  `<label><input type="radio" name="${group}" value="${id}"><span><b>${title}</b>${text && `<small>${text}</small>`}</span></label>`;
const numbered = (group: string, items: Record<string, { name: string; text: string }>) =>
  Object.entries(items).map(([id, item], i) => option(group, id, `${i + 1}. ${item.name}`, item.text)).join('');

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
label:has(:focus-visible), button:focus-visible { outline: 3px solid #ff5a1f; outline-offset: 2px; }
input { accent-color: #ff5a1f; }
small { display: block; font-size: 14px; opacity: .8; }
.colours { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); }
</style>
</head>
<body>
<main>
<h1>Animasyonu, sesi ve rengi seçin</h1>
<p>Bir animasyona dokununca kendi sesiyle oynar. Sonra başka bir sese dokunup ikisini karıştırabilirsiniz.</p>
<div class="top">
<button id="stage" type="button" aria-label="Yeniden oynat"></button>
<div class="bar"><p id="choice" aria-live="polite"></p><button id="play" type="button">Yeniden oynat</button></div>
</div>
<div class="columns">
<fieldset><legend><h2>Animasyon</h2></legend>${numbered('motion', MOTIONS)}</fieldset>
<fieldset><legend><h2>Ses</h2></legend>${numbered('sound', SOUNDS)}</fieldset>
</div>
<fieldset><legend><h2>Renk</h2></legend><div class="colours">${Object.entries(COLOURS).map(([id, name]) => option('colour', id, name)).join('')}</div></fieldset>
</main>
<script>
{
${script('hop.ts')}
${script('motions.ts')}
const AUDIO = ${JSON.stringify(audio)};
const SOUND_NAMES = ${JSON.stringify(names)};
const COLOURS = ${JSON.stringify(COLOURS)};
const LENGTH = 4.8;
const chosen = { motion: 'slide', sound: MOTIONS.slide.sound, colour: 'current' };
const element = (id) => document.getElementById(id);
const player = new Audio();
let run = 0;

const paint = (time) => {
  element('stage').innerHTML = '<svg viewBox="' + STAGE.join(' ') + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + MOTIONS[chosen.motion].draw(PALETTES[chosen.colour], time) + '</svg>';
};
const show = () => {
  for (const group in chosen) document.querySelector('[name=' + group + '][value=' + chosen[group] + ']').checked = true;
  const place = (items, id) => Object.keys(items).indexOf(id) + 1;
  element('choice').textContent = 'Seçiminiz: animasyon ' + place(MOTIONS, chosen.motion) + ' (' + MOTIONS[chosen.motion].name + '), ses ' + place(SOUND_NAMES, chosen.sound) + ' (' + SOUND_NAMES[chosen.sound] + '), renk ' + COLOURS[chosen.colour].replace(' (önerim)', '');
};
const play = async () => {
  const mine = ++run;
  player.pause();
  player.src = 'data:audio/mpeg;base64,' + AUDIO[chosen.sound];
  paint(0);
  let heard = true;
  try { await player.play(); } catch { heard = false; }
  if (mine !== run) return;
  const start = performance.now();
  const step = () => {
    if (mine !== run) return;
    const time = heard ? player.currentTime : (performance.now() - start) / 1000;
    const over = time >= LENGTH - 0.05 || (heard && player.ended);
    paint(over ? LENGTH : time);
    if (!over) requestAnimationFrame(step);
  };
  step();
};

document.addEventListener('change', (event) => {
  const { name, value } = event.target;
  chosen[name] = value;
  if (name === 'motion') chosen.sound = MOTIONS[value].sound;
  show();
  if (name === 'colour') { run++; player.pause(); paint(LENGTH); } else play();
});
document.addEventListener('click', (event) => {
  if (event.target.closest('#stage, #play') || (event.target.matches('input:checked') && event.detail)) play();
});
show();
paint(LENGTH);
}
</script>
</body>
</html>
`);
