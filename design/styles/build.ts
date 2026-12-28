/** Four example home pages, each following one large software company closely. Run: node design/styles/build.ts <folder> */
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { glow } from './glow.ts';
import { each, root } from './kit.ts';
import { panels } from './panels.ts';
import { studio } from './studio.ts';
import { trails } from './trails.ts';

const out = process.argv[2];
if (!out) throw new Error('Give the output folder.');
mkdirSync(out, { recursive: true });

const sites = [
  ['trails', trails, 'İzler', 'Endava'],
  ['panels', panels, 'Paneller', 'Thoughtworks'],
  ['glow', glow, 'Işık', 'Softtech'],
  ['studio', studio, 'Stüdyo', 'ikas'],
] as const;

const index = `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>11Hopem örnek siteler</title><style>
*{box-sizing:border-box;margin:0}body{display:flex;flex-direction:column;height:100dvh;font:500 16px/1.3 system-ui,sans-serif;background:#2b2147;color:#fff}form{display:flex;gap:8px;padding:10px;overflow-x:auto}label{flex:1 0 auto;padding:9px 16px;border:1.5px solid #ffffff4d;border-radius:8px;text-align:center;cursor:pointer}label small{display:block;font-size:14px;color:#cfc9e0}label:has(:checked){background:#fff;color:#2b2147}label:has(:checked) small{color:#575070}label:has(:focus-visible){outline:3px solid #b9b3d0}input{position:absolute;opacity:0}iframe{flex:1;width:100%;border:0;background:#fff}</style></head><body>
<form aria-label="Örnek seçin">${each(sites, ([id, , name, from], i) => `<label><input type="radio" name="s" value="${id}.html"${i ? '' : ' checked'}>${name}<small>${from} çizgisinde</small></label>`)}</form><iframe title="Örnek site" src="${sites[0][0]}.html"></iframe>
<script>document.forms[0].addEventListener('change',e=>{document.querySelector('iframe').src=e.target.value})</script></body></html>`;

const pages = [['index', index], ...sites] as const;
const html = pages.map(([id, text]) => { writeFileSync(`${out}/${id}.html`, text); return text; }).join('');
for (const dir of ['assets/fonts', 'assets/images/clients', 'assets/images/logos', 'assets/images/brand']) {
  for (const name of readdirSync(new URL(`${dir}/`, root))) if (html.includes(name)) copyFileSync(new URL(`${dir}/${name}`, root), `${out}/${name}`);
}
if (!html.includes('.woff2')) throw new Error('The brand font is missing.');
for (const [, name] of html.matchAll(/(?:(?:src|href)="|url\()([\w-]+\.(?:svg|webp|html|woff2))/g)) readFileSync(`${out}/${name}`);
