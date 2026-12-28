// Created by 11Hopem
// Three home page styles to choose from, with the real work and texts. Run: node design/styles/build.ts <folder>
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { projects } from '../../site/projects.ts';

const root = new URL('../../', import.meta.url).pathname;
const out = process.argv[2];
if (!out) throw new Error('Give the output folder');
mkdirSync(out, { recursive: true });

export const SLOGANS = ['Yan yana on bir ederiz.', 'Bir siz, bir biz.', 'Siz anlatın, biz yapalım.', 'Fikir sizden, yazılım bizden.', 'İşinizin yazılım tarafı biziz.', 'Aklınızdaki işi çalışır hâle getiririz.'];
const INTRO = 'Web sitesi, uygulama, mağaza, yapay zekâ ya da başka bir yazılım. Sosyal medyanızı da yönetiriz, yeni bir işe başlıyorsanız yol da gösteririz.';
const STAGES: [string, string, string[]][] = [
  ['Başlarken', 'Fikrinizi birlikte tartar, ilk ne yapılacağını belirleriz.', ['Girişimcilere yol gösterme', 'İlk sürümün kapsamı', 'Teknik plan ve bütçe sırası', 'Danışmanlık']],
  ['Yaparken', 'Hazır bir ürüne sığmayan işi sıfırdan yazarız.', ['Özel yazılım', 'Web sitesi ve e-ticaret', 'iPhone ve Android uygulaması', 'Yapay zekâ', 'Ödeme sistemleri', 'Cihaz ve sensör']],
  ['Büyürken', 'Yayından sonra da yanınızda dururuz.', ['Sosyal medya yönetimi', 'Bakım ve destek', 'Kod ve güvenlik denetimi', 'Yeni özellikler']],
];
const POSTERS: [string, string, string, string][] = [
  ['Yazılımınızı yaparız', 'Web sitesi, mobil uygulama, mağaza, işletme programı ya da yapay zekâ. Hazır bir ürüne sığmayan işi sıfırdan yazarız.', '11specs', 'night'],
  ['Sosyal medyanızı yönetiriz', 'Ne paylaşılacağını planlar, görselini ve metnini hazırlar, hesabınızı düzenli tutarız.', '11posts', 'silver'],
  ['Girişimcilere yol gösteririz', 'Fikrinizi birlikte tartarız: ilk ne yapılmalı, ne bekleyebilir, para nereye gitmeli.', '11cohorts', 'deep'],
  ['Danışmanlık verir, kodunu da yazarız', 'Elinizdeki yazılımı ya da planı inceler, neyin değişmesi gerektiğini söyleriz. İsterseniz değişikliği biz yaparız.', '11audits', 'white'],
];
const OFFICES = 'Ankara, İstanbul, Konya';
const WHATSAPP = 'https://wa.me/905074902605';

const clients = projects.filter((p) => !p.own);
const own = projects.filter((p) => p.own);
/** An icon without its tile, in the colours of the page: the first 1 stays, the second takes the shape of the work. */
const icon = (logo: string) => readFileSync(`${root}assets/images/logos/${logo}.svg`, 'utf8')
  .replace(/^[\s\S]*?<rect width="256" height="256"[^>]*\/>/, '').replace(/<\/svg>\s*$/, '')
  .replace(/#b9b3d0/gi, 'currentColor').replace(/#fff(fff)?\b/gi, 'var(--one)').replace(/#2b2147/gi, 'var(--cut)');
const pair = (logo: string) => `<svg viewBox="34 44 188 168" aria-hidden="true">${icon(logo)}</svg>`;
/** Same place for the first 1 in every step, so only the second one changes. */
const steady = (logo: string) => {
  const content = icon(logo);
  const x = Number(content.match(/M([\d.]+) 48h38V208h-38Z/)?.[1]);
  if (!x) throw new Error(`${logo} has no plain first bar`);
  return `<g transform="translate(${59 - x} 0)">${content}</g>`;
};
const link = (p: (typeof projects)[number], inside: string) => (p.url ? `<a href="${p.url}" target="_blank" rel="noopener">${inside}</a>` : `<span>${inside}</span>`);
const logo = (p: (typeof projects)[number]) => `<img src="${p.logo}.webp" alt="${p.name}" loading="lazy">`;
const state = (p: (typeof projects)[number]) => (p.url ? 'Siteyi aç' : p.status === 'building' ? 'Hazırlanıyor' : p.status === 'offline' ? 'Yayında değil' : 'App Store’da');

const BASE = `@font-face{font-family:Archivo;font-weight:400;src:url(archivo-400-latin-ext.woff2) format("woff2");unicode-range:U+0100-02FF,U+1E00-1EFF}
@font-face{font-family:Archivo;font-weight:400;src:url(archivo-400-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+2000-206F}
@font-face{font-family:Archivo;font-weight:700;src:url(archivo-700-latin-ext.woff2) format("woff2");unicode-range:U+0100-02FF,U+1E00-1EFF}
@font-face{font-family:Archivo;font-weight:700;src:url(archivo-700-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+2000-206F}
:root{--night:#2b2147;--silver:#b9b3d0;--deep:#6f6695;--one:#fff;--cut:var(--night);--g:clamp(18px,4.4vw,72px);color-scheme:only light}
*{box-sizing:border-box;margin:0;min-width:0}body{font:400 1.0625rem/1.55 Archivo,system-ui,sans-serif;overflow-x:clip}
ul{list-style:none;padding:0}a{color:inherit;text-underline-offset:.22em}a:focus-visible,button:focus-visible{outline:3px solid var(--deep);outline-offset:4px}
img{max-width:100%;display:block}h1,h2,h3{font-weight:700;line-height:1.04;letter-spacing:-.03em;text-wrap:balance}svg{display:block}
.go{display:inline-block;padding:16px 28px;font-weight:700;text-decoration:none}.top{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px var(--g)}
.top nav{display:flex;gap:28px}.top nav a{text-decoration:none}.top nav a:hover{text-decoration:underline}.word{font-weight:700;font-size:1.5rem;letter-spacing:-.03em;text-decoration:none}@media(max-width:640px){.top nav a:not(:last-child){display:none}}`;
const TOP = `<header class="top"><a class="word" href="#top">11Hopem</a><nav aria-label="Ana menü"><a href="#work">İşler</a><a href="#services">Hizmetler</a><a href="#products">Ürünlerimiz</a><a href="#contact">İletişim</a></nav></header>`;
const page = (title: string, css: string, body: string) => `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><title>${title}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="claude:search" content="${title}: a home page draft for the software company 11Hopem, in night purple and silver."><style>${BASE}${css}</style></head>
<body id="top">${body}
<script>const S=${JSON.stringify(SLOGANS)},say=()=>{document.querySelector('h1').textContent=S[+location.hash.slice(2)]||S[+document.body.dataset.s||0]};if(/^#s\\d$/.test(location.hash))say();addEventListener('message',e=>{if(typeof e.data==='number'&&S[e.data])document.querySelector('h1').textContent=S[e.data]})</script></body></html>`;

/* 1. Night: one dark field, a slogan as large as the screen, the second 1 changing shape. */
const cycle = ['11takes', '11posts', '11interviews', '11payoffs', '11replies', '11hama', '11muselum', '11users'];
const night = page('Gece', `body{background:var(--night);color:#fff}.top{position:absolute;inset:0 0 auto;z-index:2}
.hero{min-height:min(100svh,940px);display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:end;gap:var(--g);padding:120px var(--g) clamp(36px,5vw,72px);overflow:hidden}
.hero h1{font-size:clamp(3.1rem,8.6vw,9rem);line-height:.94;letter-spacing:-.045em}.hero p{max-width:44ch;margin:32px 0;font-size:1.1875rem;color:#dcd8ea}.go{background:#fff;color:var(--night)}
.stage{align-self:stretch;position:relative;min-height:300px}.stage svg{position:absolute;right:0;bottom:0;height:100%;width:100%;color:var(--silver)}.step{visibility:hidden}.step.on{visibility:visible}
.strip{background:#fff;overflow:hidden;padding:34px 0}.strip ul{display:flex;gap:72px;width:max-content;animation:run 60s linear infinite;align-items:center}.strip:hover ul,.strip:focus-within ul{animation-play-state:paused}.strip img{height:52px;width:auto;max-width:170px;object-fit:contain}@keyframes run{to{transform:translateX(calc(-50% - 36px))}}
section.part{padding:clamp(72px,10vw,150px) var(--g)}.part h2{font-size:clamp(2.2rem,5vw,4.75rem);max-width:16ch}
.stages{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(28px,4vw,72px);margin-top:clamp(40px,6vw,88px)}.stages h3{font-size:clamp(1.6rem,2.6vw,2.4rem);color:var(--silver)}.stages p{margin:14px 0 26px;color:#dcd8ea}.stages li{padding:13px 0;border-top:1px solid #54497a;font-size:1.1875rem}
.wall{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:34px 28px;margin-top:clamp(40px,6vw,80px)}.wall a,.wall li>span{display:flex;gap:16px;text-decoration:none;align-items:flex-start}.wall svg{width:46px;flex:none;color:var(--silver)}.wall b{display:block;font-size:1.125rem}.wall small{font-size:.9375rem;line-height:1.4;color:#cfc9e2;display:block}.wall a:hover b{text-decoration:underline}
.end{background:var(--silver);color:var(--night)}.end .go{background:var(--night);color:#fff;margin-top:36px}.end p{margin-top:24px;font-size:1.1875rem}
@media(max-width:820px){.hero{grid-template-columns:minmax(0,1fr);align-content:end;padding-top:100px}.stage{order:-1;min-height:38svh}.stage svg{right:auto;left:0}.stages{grid-template-columns:minmax(0,1fr)}}@media(prefers-reduced-motion:reduce){.strip{overflow-x:auto}.strip ul{animation:none;padding:0 var(--g)}}`,
`${TOP}<main><section class="hero"><div><h1>${SLOGANS[0]}</h1><p>${INTRO}</p><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">İşinizi anlatın</a></div>
<div class="stage"><svg viewBox="58 46 156 164" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${cycle.map((name, i) => `<g class="step${i ? '' : ' on'}">${steady(name)}</g>`).join('')}</svg></div></section>
<div class="strip" id="work"><ul>${[0, 1].map((copy) => clients.map((p) => `<li${copy ? ' aria-hidden="true"' : ''}>${copy ? logo(p) : link(p, logo(p))}</li>`).join('')).join('')}</ul></div>
<section class="part" id="services"><h2>İşin her adımında varız</h2><div class="stages">${STAGES.map(([title, text, items]) => `<div><h3>${title}</h3><p>${text}</p><ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section class="part" id="products" style="padding-top:0"><h2>Kendi ürünlerimiz de var</h2><ul class="wall">${own.map((p) => `<li>${link(p, `${pair(p.logo)}<span><b>${p.name}</b><small>${p.text.tr}</small></span>`)}</li>`).join('')}</ul></section>
<section class="part end" id="contact"><h2>Aklınızdaki işi anlatın</h2><p>WhatsApp ya da telefon: +90 507 490 26 05. ${OFFICES}.</p><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">WhatsApp’tan yazın</a></section></main>
<script>const G=[...document.querySelectorAll('.step')];let n=0;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{G[n].classList.remove('on');n=(n+1)%G.length;G[n].classList.add('on')},1500)</script>`);

/* 2. Index: a white sheet read like a catalogue, ruled lines from the old work order. */
const index = page('Dizin', `:root{--one:var(--night);--cut:#fff}body{background:#fff;color:var(--night)}.top{border-bottom:1px solid var(--night)}
.hero{padding:clamp(56px,8vw,120px) var(--g) clamp(48px,6vw,88px);display:grid;grid-template-columns:minmax(0,2.1fr) minmax(0,1fr);gap:var(--g);align-items:end}.hero h1{font-size:clamp(2.7rem,6.2vw,6.25rem);line-height:.98;letter-spacing:-.04em}.hero p{font-size:1.125rem}
.go{background:var(--night);color:#fff;margin-top:24px}
.book{padding:0 var(--g) clamp(72px,9vw,130px)}.book h2{font-size:clamp(1.7rem,2.6vw,2.4rem);padding:20px 0;border-top:6px double var(--night)}
.rows>li{border-top:1px solid #cbc6da}.rows>li>*{display:grid;grid-template-columns:120px minmax(0,1.1fr) minmax(0,2fr) 130px;gap:clamp(14px,3vw,48px);align-items:center;padding:18px 0;text-decoration:none}.rows img{height:44px;width:auto;max-width:104px;object-fit:contain;object-position:left}.rows b{font-size:clamp(1.25rem,2vw,1.75rem);letter-spacing:-.02em;line-height:1.15}.rows em{font-style:normal;text-align:right;font-size:.9375rem}.rows a:hover{background:#f1eff6}.rows a em{text-decoration:underline;text-underline-offset:.22em}
.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(24px,4vw,64px);padding-top:22px;border-top:1px solid #cbc6da}.three h3{font-size:1.5rem}.three p{margin:8px 0 18px;color:#575070}.three li{padding:7px 0;font-size:1.125rem}
.names{columns:4 230px;column-gap:clamp(24px,4vw,56px);padding-top:22px;border-top:1px solid #cbc6da}.names li{break-inside:avoid;padding-bottom:20px}.names a,.names li>span{display:grid;grid-template-columns:34px 1fr;gap:14px;text-decoration:none}.names svg{width:34px;color:var(--deep)}.names b{display:block}.names small{font-size:.9375rem;line-height:1.4;color:#575070;display:block}.names a:hover b{text-decoration:underline}
.sign{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(24px,4vw,64px);padding-top:22px;border-top:1px solid #cbc6da;font-size:1.25rem}.sign b{display:block;font-size:1rem;color:#575070;font-weight:400}
@media(max-width:820px){.hero,.three,.sign{grid-template-columns:minmax(0,1fr)}.rows>li>*{grid-template-columns:74px minmax(0,1fr);gap:4px 18px}.rows img{grid-row:span 3;max-width:74px}.rows em{text-align:left}}`,
`${TOP}<main><section class="hero"><h1>${SLOGANS[2]}</h1><div><p>${INTRO}</p><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">İşinizi anlatın</a></div></section>
<section class="book" id="work"><h2>Müşterilerimiz için</h2><ul class="rows">${clients.map((p) => `<li>${link(p, `${logo(p)}<b>${p.name}</b><span>${p.text.tr}</span><em>${state(p)}</em>`)}</li>`).join('')}</ul></section>
<section class="book" id="services"><h2>Ne yaparız</h2><div class="three">${STAGES.map(([title, text, items]) => `<div><h3>${title}</h3><p>${text}</p><ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section class="book" id="products"><h2>Kendi ürünlerimiz</h2><ul class="names">${own.map((p) => `<li>${link(p, `${pair(p.logo)}<span><b>${p.name}</b><small>${p.text.tr}</small></span>`)}</li>`).join('')}</ul></section>
<section class="book" id="contact"><h2>Bize ulaşın</h2><div class="sign"><p><b>WhatsApp ve telefon</b><a href="${WHATSAPP}" target="_blank" rel="noopener">+90 507 490 26 05</a></p><p><b>E-posta</b><a href="mailto:info@11hopem.com">info@11hopem.com</a></p><p><b>Ofisler</b>${OFFICES}</p></div></section></main>`);

/* 3. Poster: full colour fields, each with a cropped mark that fills the panel. */
const poster = page('Afiş', `body{background:var(--silver);color:var(--night)}.top{background:#fff}
.panel{position:relative;overflow:hidden;min-height:min(92svh,820px);padding:clamp(28px,5vw,80px) var(--g);display:flex;flex-direction:column;justify-content:flex-end}.panel>*{position:relative}.panel>svg{position:absolute;left:44%;top:-14%;height:128%;width:auto;max-width:none}
.panel h1{font-size:clamp(3rem,6.6vw,7.5rem);line-height:.94;letter-spacing:-.045em;max-width:40vw}.panel h2{font-size:clamp(2.5rem,5.4vw,6rem);line-height:.96;letter-spacing:-.04em;max-width:min(11ch,40vw)}.panel p{max-width:min(34ch,37vw);font-size:1.1875rem;margin-top:26px}
.silver{--cut:var(--silver);background:var(--silver);color:var(--night);--one:#fff}.silver svg{color:var(--night)}.night{background:var(--night);color:#fff;--one:var(--silver)}.night svg{color:var(--deep)}.deep{--cut:var(--deep);background:var(--deep);color:#fff;--one:var(--night)}.deep svg{color:var(--silver)}.white{--cut:#fff;background:#fff;color:var(--night);--one:var(--silver)}.white svg{color:var(--night)}
.go{background:var(--night);color:#fff;margin-top:30px;align-self:flex-start}.night .go{background:#fff;color:var(--night)}
.sheet{padding:clamp(64px,8vw,130px) var(--g)}.sheet h2{font-size:clamp(2.2rem,5vw,4.75rem);max-width:14ch;margin-bottom:clamp(32px,5vw,72px)}
.logos{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:clamp(32px,5vw,72px) 32px;align-items:center}.logos img{height:84px;width:100%;object-fit:contain}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:4px;margin:0 calc(var(--g)*-1)}.tiles li:nth-child(4n+1)>*{background:#3a2f5c}.tiles li:nth-child(4n+3)>*{background:var(--deep)}.tiles li>*{display:flex;flex-direction:column;justify-content:space-between;gap:26px;aspect-ratio:1;padding:18px;text-decoration:none}.tiles svg{width:58%;color:var(--silver)}.night .tiles{--one:#fff}.tiles b{font-size:1.0625rem}.tiles a:hover b{text-decoration:underline}
@media(max-width:820px){.panel{min-height:0;padding-top:calc(74vw + 40px)}.panel>svg{height:auto;width:104vw;top:-10vw;left:8vw;clip-path:inset(0 0 9% 0)}.panel h1,.panel h2{max-width:none}.panel p{max-width:36ch}}`,
`${TOP}<main><section class="panel silver">${pair('11takes')}<h1>${SLOGANS[1]}</h1><p>${INTRO}</p><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">İşinizi anlatın</a></section>
<div id="services">${POSTERS.map(([title, text, mark, tone]) => `<section class="panel ${tone}">${pair(mark)}<h2>${title}</h2><p>${text}</p></section>`).join('')}</div>
<section class="sheet white" id="work" style="border-top:1px solid var(--silver)"><h2>Bunları biz yaptık</h2><ul class="logos">${clients.map((p) => `<li>${link(p, logo(p))}</li>`).join('')}</ul></section>
<section class="sheet night" id="products" style="padding-bottom:0"><h2>Kendi ürünlerimiz</h2><ul class="tiles">${own.map((p) => `<li>${link(p, `${pair(p.logo)}<b>${p.name}</b>`)}</li>`).join('')}</ul></section>
<section class="panel deep" id="contact">${pair('11replies')}<h2>Aklınızdaki işi anlatın</h2><p>+90 507 490 26 05<br>${OFFICES}</p><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">WhatsApp’tan yazın</a></section></main>`);

const chooser = `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><title>Tarz ve slogan seçimi</title><meta name="claude:search" content="A chooser for the 11Hopem website: three home page styles (dark, index, poster) shown live, with six slogans to try in each. Brand colours night purple and silver."><meta name="viewport" content="width=device-width,initial-scale=1"><style>${BASE}
html,body{height:100%}body{display:flex;flex-direction:column;background:#fff;color:var(--night)}form{display:flex;flex-wrap:wrap;gap:10px 28px;padding:12px 16px;border-bottom:1px solid var(--silver)}fieldset{border:0;padding:0;display:flex;gap:6px;align-items:center}legend{float:left;margin-right:10px;font-weight:700}label{cursor:pointer}input{position:absolute;opacity:0}label span{display:block;padding:10px 16px;border:1px solid var(--silver)}input:checked+span{background:var(--night);border-color:var(--night);color:#fff}input:focus-visible+span{outline:3px solid var(--deep);outline-offset:2px}select{font:inherit;color:inherit;background:#fff;border:1px solid var(--silver);padding:10px;min-height:44px;max-width:100%}iframe{flex:1;border:0;width:100%}</style></head>
<body><form><fieldset><legend>Tarz</legend>${[['night', 'Gece'], ['index', 'Dizin'], ['poster', 'Afiş']].map(([file, name], i) => `<label><input type="radio" name="style" id="style-${file}" value="${file === 'index' ? 'list' : file}"${i ? '' : ' checked'}><span>${name}</span></label>`).join('')}</fieldset>
<fieldset><label for="slogan"><b>Slogan</b></label><select id="slogan">${SLOGANS.map((text, i) => `<option value="${i}">${text}</option>`).join('')}</select></fieldset></form><iframe title="Ana sayfa taslağı" src="night.html"></iframe>
<script>const f=document.querySelector('iframe'),s=document.querySelector('select');s.onchange=()=>f.contentWindow.postMessage(+s.value,'*');f.onload=()=>s.dispatchEvent(new Event('change'));document.querySelectorAll('[name=style]').forEach(r=>r.onchange=()=>{f.src=r.value+'.html'})</script></body></html>`;

for (const [file, html] of Object.entries({ night, list: index, poster, index: chooser })) writeFileSync(`${out}/${file}.html`, html);
for (const file of readdirSync(`${root}assets/images/clients`)) copyFileSync(`${root}assets/images/clients/${file}`, `${out}/${file}`);
for (const file of readdirSync(`${root}assets/fonts`).filter((name) => /-(400|700)-/.test(name))) copyFileSync(`${root}assets/fonts/${file}`, `${out}/${file}`);
