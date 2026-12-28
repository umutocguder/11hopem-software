/** Example home pages that play by themselves while the visitor scrolls. Run: node design/future/build.ts <folder> */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { root } from '../styles/kit.ts';
import { each } from './kit.ts';

const out = process.argv[2];
if (!out) throw new Error('Give the output folder.');
mkdirSync(out, { recursive: true });

const sites: [string, string, string][] = [];
for (const [id, name] of [['morph', 'Dönüşen 11'], ['glass', 'Sıvı cam'], ['gate', 'Işık geçidi']]) {
  if (existsSync(new URL(`${id}.ts`, import.meta.url))) sites.push([id, (await import(`./${id}.ts`))[id], name]);
}
const index = `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>11Hopem gelecek örnekleri</title><style>
*{box-sizing:border-box;margin:0}body{display:flex;flex-direction:column;height:100dvh;font:600 16px/1.3 system-ui,sans-serif;background:#120b26;color:#fff}form{display:flex;gap:8px;padding:8px;overflow-x:auto}label{flex:1 0 auto;padding:11px 16px;border:1.5px solid #ffffff4d;border-radius:22px;text-align:center;cursor:pointer}label:has(:checked){background:#fff;color:#2b2147}label:has(:focus-visible){outline:3px solid #b9b3d0}input{position:absolute;opacity:0}iframe{flex:1;width:100%;border:0}</style></head><body>
<form aria-label="Örnek seçin">${each(sites, ([id, , name], i) => `<label><input type="radio" name="s" value="${id}.html"${i ? '' : ' checked'}>${name}</label>`)}</form><iframe title="Örnek site" src="${sites[0][0]}.html"></iframe>
<script>document.forms[0].addEventListener('change',e=>{document.querySelector('iframe').src=e.target.value})</script></body></html>`;
writeFileSync(`${out}/index.html`, index);
let html = '';
for (const [id, text] of sites) { writeFileSync(`${out}/${id}.html`, text); html += text; }
for (const dir of ['assets/fonts', 'assets/images/clients', 'assets/images/logos', 'assets/images/brand']) {
  for (const name of readdirSync(new URL(`${dir}/`, root))) if (html.includes(name)) copyFileSync(new URL(`${dir}/${name}`, root), `${out}/${name}`);
}
for (const [, name] of html.matchAll(/(?:(?:src|href)="|url\()([\w-]+\.(?:svg|webp|html|woff2))/g)) readFileSync(`${out}/${name}`);
