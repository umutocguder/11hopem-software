import { readFileSync } from 'node:fs';
import { tr } from '../../site/content/tr.ts';
import { OFFICES, officeMap } from '../../site/offices.ts';
import { projects } from '../../site/projects.ts';

export const root = new URL('../../', import.meta.url);
export { tr, OFFICES };
export const CITIES = ['Ankara', 'İstanbul', 'Konya'];
export const map = officeMap(CITIES);
export const clients = projects.filter((p) => !p.own);
export const products = projects.filter((p) => p.own);
export const live = products.filter((p) => p.url && !p.status);
export const areas = tr.services.groups.flatMap((g) => g.items);
export const file = (p: (typeof projects)[number]) => (p.own ? `${p.logo}.svg` : `${p.logo}.webp`);
export const each = <T>(list: readonly T[], render: (item: T, i: number) => string) => list.map(render).join('');
export const WA = 'https://wa.me/905074902605';
export const PHONE = '+90 507 490 26 05';
export const NEW = 'target="_blank" rel="noopener noreferrer"';
export const pick = (...names: string[]) => names.map((n) => products.find((p) => p.name === n)!);

const paths: Record<string, string> = {
  ai: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9ZM18.5 16v5M16 18.5h5',
  web: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 9h18',
  phone: 'M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2',
  box: 'M12 3l8 4.5v9L12 21l-8-4.5v-9ZM4 7.5l8 4.5 8-4.5M12 12v9',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  chat: 'M4 5h16v11H9l-5 4Z',
  way: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.5 8.5l-2 5-5 2 2-5Z',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
  arrow: 'M4 12h16M14 6l6 6-6 6',
  back: 'M20 12H4M10 6l-6 6 6 6',
  out: 'M7 17L17 7M9 7h8v8',
};
export const icon = (name: string) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
export const ICONS = ['ai', 'web', 'phone', 'box', 'link', 'chat', 'way', 'code'];

/** A row that slides without a seam. The second copy is hidden from keyboards and screen readers. */
export const slide = (items: string[], cls = '') => `<div class="slide ${cls}"><ul>${each([0, 1], (copy) => each(items, (item) => `<li${copy ? ' aria-hidden="true"' : ''}>${copy ? item.replaceAll('<a ', '<a tabindex="-1" ') : item}</li>`))}</ul></div>`;
export const controls = (count = '') => `<div class="controls"><button type="button" data-do="stop" aria-pressed="false">Durdur</button>${count}<button type="button" data-do="prev" aria-label="Önceki">${icon('back')}</button><button type="button" data-do="next" aria-label="Sonraki">${icon('arrow')}</button></div>`;

export const fonts = [...readFileSync(new URL('assets/css/fonts.css', root), 'utf8').matchAll(/@font-face\s*{[^}]+}/g)].map((m) => m[0].replace(/url\((["']?)[^)]*\/([^/)"']+)["']?\)/g, 'url($2)')).join('');

const base = `${fonts}
:root{--night:#2b2147;--silver:#b9b3d0;--deep:#6f6695;--tint:#f1eff6;--p:1}
*,::before,::after{box-sizing:border-box;margin:0}html{scroll-behavior:smooth;scroll-padding-top:110px;-webkit-text-size-adjust:100%}
html,body{overflow-x:clip}body{font:400 17px/1.55 Archivo,system-ui,sans-serif}ul,ol{list-style:none;padding:0}a{color:inherit}img,svg{display:block;max-width:100%}
button,input{font:inherit;color:inherit}button{cursor:pointer}h1,h2,h3{text-wrap:balance}:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.i{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.slide{overflow:hidden}.slide ul{display:flex;width:max-content;align-items:center;animation:run var(--time,60s) linear infinite}.slide li{flex:none}.slide.rev ul{animation-direction:reverse}
.slide:is(:hover,:focus-within) ul,.stopped .slide ul{animation-play-state:paused}@keyframes run{to{transform:translateX(-50%)}}
.track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.track::-webkit-scrollbar{display:none}.track>*{flex:none;scroll-snap-align:start}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,::before,::after{animation:none!important;transition:none!important}.slide{overflow-x:auto}.slide [aria-hidden]{display:none}}`;

const script = `document.documentElement.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,moving=[...document.querySelectorAll('[data-p]')];
const tick=()=>{const v=innerHeight;for(const e of moving){const r=e.getBoundingClientRect(),p=e.dataset.p==='pin'?-r.top/(r.height-v||1):(v-r.top)/(v+r.height);e.style.setProperty('--p',Math.max(0,Math.min(1,p)).toFixed(4))}};
if(!calm){document.documentElement.classList.add('moves');addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick()}
for(const s of document.querySelectorAll('[data-slider]')){const t=s.querySelector('.track'),c=s.querySelector('.count'),n=t?.children.length??0;let stop=calm;
const step=()=>t.children[1].offsetLeft-t.children[0].offsetLeft,at=()=>Math.round(t.scrollLeft/step());
const go=k=>{const end=t.scrollLeft+t.clientWidth>=t.scrollWidth-4;t.scrollTo({left:k>at()&&end?0:k<0?t.scrollWidth:k*step(),behavior:calm?'auto':'smooth'})};
if(t){t.addEventListener('scroll',()=>{if(c)c.textContent=at()+1+' / '+n;s.style.setProperty('--at',(at()+1)/n)},{passive:true});s.style.setProperty('--at',1/n);
if('auto' in s.dataset)setInterval(()=>{if(!stop&&!s.matches(':hover,:focus-within')&&!document.hidden)go(at()+1)},6000)}
s.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(!b)return;const d=b.dataset.do;if(d==='stop'){stop=!stop;s.classList.toggle('stopped',stop);b.setAttribute('aria-pressed',stop);b.textContent=stop?'Oynat':'Durdur'}else if(t)go(at()+(d==='next'?1:-1));else{const a=s.querySelector('ul').getAnimations()[0];if(a)a.currentTime=(a.currentTime+(d==='next'?5000:-5000)+600000)%60000+60000}})}`;

export const page = (title: string, css: string, body: string, js = '') => `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><style>${base}
${css}</style></head><body>${body}<script>${script}
${js}</script></body></html>`;
