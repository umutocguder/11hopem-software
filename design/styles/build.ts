// Created by 11Hopem
// Four website drafts in the page order of large software companies, with the real work and texts. Run: node design/styles/build.ts <folder>
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { projects } from '../../site/projects.ts';
import { tr } from '../../site/content/tr.ts';

const root = new URL('../../', import.meta.url).pathname;
const out = process.argv[2];
if (!out) throw new Error('Give the output folder');
mkdirSync(out, { recursive: true });

const OFFICES = 'Ankara, İstanbul, Konya';
const PHONE = '+90 507 490 26 05';
const WHATSAPP = 'https://wa.me/905074902605';
/** Eleven areas, eleven bars: the number in the name. Heights only make the rhythm, they measure nothing. */
const BARS: [string, number][] = [['Yapay zekâ', 100], ['Web sitesi', 82], ['E-ticaret', 64], ['Mobil uygulama', 90], ['İşletme yazılımı', 74], ['Randevu', 52], ['Ödeme', 60], ['Entegrasyon', 84], ['Güvenlik', 56], ['Sosyal medya', 70], ['Danışmanlık', 78]];
const SECTORS: Record<string, string[]> = {
  'Eğitim': ['Osman Savaş Akademi', 'Tema VIP', 'Akıllı Sınav Platformu', 'Perihan Öçgüder', '11Cards', '11Interviews'],
  'Mağaza ve tasarım': ['Miss Betyy', 'Custom Rugs', 'Dorya Dizayn', '11Doors', '11Stars'],
  'Sağlık ve veteriner': ['ZooTech', '11Clinics'],
  'Spor': ['YDY Spor Merkezi', 'Fit Queen Club'],
  'Restoran ve kafe': ['11Menus', '11Recipes'],
  'Sanayi ve şantiye': ['NMG Sondaj', '11Helmets', '11Meters'],
  'Hukuk ve sigorta': ['Öçgüder Sigorta', '11Muselum', '11Hearings', '11Clauses', '11Duties'],
};
const NEEDS: Record<string, string[]> = {
  'Satış ve müşteri': ['11Doors', '11Replies', '11Votes', '11Stars', '11Partners', '11Proofs', '11Quotes', '11Cohorts', '11Vows'],
  'İçerik ve sosyal medya': ['11Takes', '11Posts', '11Links', '11Hama'],
  'Yönetim ve maliyet': ['11Payoffs', '11Portals', '11Menus', '11Recipes', '11Meters', '11Audits', '11Welcomes', '11Helmets', '11Clinics'],
  'Yazılım ekipleri': ['11Pings', '11Specs', '11Clouds', '11Users'],
  'Hukuk ve eğitim': ['11Clauses', '11Duties', '11Hearings', '11Muselum', '11Cards', '11Interviews', '11Prompts'],
};
const MOVES: [string, string][] = [
  ['Sipariş defteri', 'E-ticaret mağazası'], ['Randevu ajandası', 'Randevu ve üyelik'], ['Excel’de stok', 'Özel yazılım'],
  ['Telefonla gelen soru', 'Yapay zekâ asistanı'], ['Elle girilen fatura', 'Belge okuma ve arama'], ['Dekont bekleyen tahsilat', 'Ödeme sistemi'], ['Kâğıt müşteri kartı', 'Müşteri ve satış takibi'],
];
const ORDERS: [string, string, string, string][] = [['Ayşe Hanım', '2 koli kutu', 'Salı', 'Hazırlanıyor'], ['Mehmet Bey', '1 masa örtüsü', 'Çarşamba', 'Kargoda'], ['Derya Hanım', '6 tabak', 'Cuma', 'Ödeme bekliyor'], ['Kerem Bey', '3 rulo kumaş', 'Cuma', 'Hazırlanıyor']];

const clients = projects.filter((p) => !p.own);
const own = projects.filter((p) => p.own);
/** An icon without its tile, in the colours of the page: the first 1 stays, the second takes the shape of the work. */
const icon = (logo: string) => readFileSync(`${root}assets/images/logos/${logo}.svg`, 'utf8')
  .replace(/^[\s\S]*?<rect width="256" height="256"[^>]*\/>/, '').replace(/<\/svg>\s*$/, '')
  .replace(/#b9b3d0/gi, 'currentColor').replace(/#fff(fff)?\b/gi, 'var(--one)').replace(/#2b2147/gi, 'var(--cut)');
const pair = (logo: string) => `<svg viewBox="34 44 188 168" aria-hidden="true">${icon(logo)}</svg>`;
const link = (p: (typeof projects)[number], inside: string) => (p.url ? `<a href="${p.url}" target="_blank" rel="noopener">${inside}</a>` : `<span>${inside}</span>`);
const logo = (p: (typeof projects)[number]) => `<img src="${p.logo}.webp" alt="${p.name}" loading="lazy">`;
const named = (name: string) => {
  const found = projects.find((p) => p.name === name);
  if (!found) throw new Error(`${name} is not in the project list`);
  return found;
};
const areas = tr.services.groups;
for (const [, area] of MOVES) if (!areas.some((g) => g.items.some((i) => i.title === area))) throw new Error(`${area} is not a work area`);
const listed = Object.values(NEEDS).flat();
if (listed.length !== own.length || own.some((p) => !listed.includes(p.name))) throw new Error('Every own product needs one shelf');

const BASE = `@font-face{font-family:Archivo;font-weight:400;src:url(archivo-400-latin-ext.woff2) format("woff2");unicode-range:U+0100-02FF,U+1E00-1EFF}
@font-face{font-family:Archivo;font-weight:400;src:url(archivo-400-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+2000-206F}
@font-face{font-family:Archivo;font-weight:700;src:url(archivo-700-latin-ext.woff2) format("woff2");unicode-range:U+0100-02FF,U+1E00-1EFF}
@font-face{font-family:Archivo;font-weight:700;src:url(archivo-700-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+2000-206F}
:root{--night:#2b2147;--silver:#b9b3d0;--deep:#6f6695;--one:#fff;--cut:var(--night);--g:clamp(18px,4.4vw,72px);color-scheme:only light}
html{scroll-behavior:smooth}.top{background:#fff}*{box-sizing:border-box;margin:0;min-width:0}body{font:400 1.0625rem/1.55 Archivo,system-ui,sans-serif;overflow-x:clip}
ul{list-style:none;padding:0}a{color:inherit;text-underline-offset:.22em}a:focus-visible,button:focus-visible{outline:3px solid var(--deep);outline-offset:4px}
img{max-width:100%;display:block}h1,h2,h3{font-weight:700;line-height:1.04;letter-spacing:-.03em;text-wrap:balance}svg{display:block}
.go{display:inline-block;padding:16px 28px;font-weight:700;text-decoration:none}.top{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px var(--g)}
.top nav{display:flex;gap:28px}.top nav a{text-decoration:none}.top nav a:hover{text-decoration:underline}h1{font-size:clamp(2.7rem,6vw,6rem);line-height:.98}h2{font-size:clamp(2rem,4vw,3.75rem)}
.go{border:0;border-radius:6px;font:inherit;font-weight:700;cursor:pointer}::selection{background:var(--silver);color:var(--night)}.part{padding:clamp(64px,8vw,128px) var(--g)}
.foot{padding:36px var(--g);display:flex;flex-wrap:wrap;gap:12px 40px;justify-content:space-between}@media(max-width:760px){.top nav a:not(:last-child){display:none}}`;
/** The wordmark for a light or a dark header. */
const top = (tone: 'light' | 'dark') => `<header class="top"><a class="word" href="#top"><img src="logo-${tone}.svg" alt="11Hopem" width="165" height="34"></a><nav aria-label="Ana menü"><a href="#work">${tr.nav.work}</a><a href="#services">${tr.nav.services}</a><a href="#contact">${tr.nav.contact}</a></nav></header>`;
const FOOT = `<footer class="foot"><a href="mailto:info@11hopem.com">info@11hopem.com</a><a href="${WHATSAPP}" target="_blank" rel="noopener">${PHONE}</a><span>${OFFICES}</span></footer>`;
const page = (title: string, css: string, body: string) => `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><title>${title}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="claude:search" content="${title}: a website draft for the software company 11Hopem, in night purple and silver."><style>${BASE}${css}</style></head>
<body id="top">${body}</body></html>`;

/* 1. Consultancy: a calm white page, eleven labelled bars, then work found by sector. */
const consult = page('Danışman', `body{background:#fff;color:var(--night);--one:var(--night);--cut:#fff}
.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);min-height:min(86svh,820px)}.hero>div:first-child{padding:clamp(40px,6vw,96px) var(--g);align-self:center}.hero h1{font-size:clamp(2.7rem,5vw,5.25rem)}.hero p{margin:24px 0 36px;font-size:1.375rem;color:#575070}.go{background:var(--night);color:#fff}.go:hover{background:var(--deep)}
.bars{background:var(--night);display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:clamp(4px,.8vw,12px);padding:40px clamp(12px,2.4vw,40px) 0;align-items:end;min-height:440px}.bars a{height:var(--h);background:var(--silver);color:var(--night);text-decoration:none;font-weight:700;font-size:clamp(.9375rem,1.25vw,1.1875rem);display:flex;align-items:center;transform-origin:bottom;animation:rise .9s cubic-bezier(.16,1,.3,1) backwards;animation-delay:calc(var(--i)*45ms)}.bars a:first-child{background:#fff}.bars a:hover,.bars a:focus-visible{background:#fff}.bars span{writing-mode:vertical-rl;transform:rotate(180deg);padding-block:16px 0;margin:auto auto 18px;white-space:nowrap}@keyframes rise{from{transform:scaleY(.25)}}
.logos{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:28px clamp(20px,3.4vw,56px);align-items:center;padding:40px var(--g);border-bottom:1px solid #d8d4e5}.logos img{height:58px;width:100%;object-fit:contain}
.sector{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:clamp(28px,6vw,110px);margin-top:clamp(32px,4vw,64px)}[role=tablist]{display:grid;align-content:start}[role=tab]{all:unset;cursor:pointer;padding:15px 0;border-top:1px solid #d8d4e5;font-size:clamp(1.25rem,1.9vw,1.75rem);font-weight:700;letter-spacing:-.02em;color:var(--deep)}[role=tab][aria-selected=true]{color:var(--night);text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:.28em}[role=tab]:focus-visible{outline:3px solid var(--deep)}
[role=tabpanel] li>*{display:grid;grid-template-columns:120px minmax(0,1fr);gap:4px 28px;align-items:center;padding:20px 0;border-top:1px solid #d8d4e5;text-decoration:none}[role=tabpanel] img{height:56px;width:110px;object-fit:contain;object-position:left}[role=tabpanel] svg{height:52px;color:var(--deep)}[role=tabpanel] b{display:block;font-size:1.25rem}[role=tabpanel] a:hover b{text-decoration:underline}
.areas{background:#f1eff6}.areas ul{margin-top:12px}.areas details{border-top:1px solid #cbc6da}.areas summary{cursor:pointer;list-style:none;padding:24px 0;font-size:clamp(1.4rem,2.6vw,2.4rem);font-weight:700;letter-spacing:-.03em;display:flex;justify-content:space-between;gap:20px}.areas summary::-webkit-details-marker{display:none}.areas summary::after{content:"";width:22px;height:22px;flex:none;align-self:center;background:linear-gradient(currentColor 0 0) 50%/100% 4px no-repeat,linear-gradient(currentColor 0 0) 50%/4px 100% no-repeat}.areas [open] summary::after{background-size:100% 4px,0 0}.areas li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:6px clamp(20px,6vw,110px);padding:0 0 20px}.areas li b{font-size:1.125rem}.areas>div{margin-top:40px}
.end{background:var(--night);color:#fff;display:flex;flex-wrap:wrap;gap:32px;justify-content:space-between;align-items:end}.end .go{background:#fff;color:var(--night)}
@media(max-width:820px){.hero,.sector{grid-template-columns:minmax(0,1fr)}.bars{min-height:380px;height:380px}.logos{grid-template-columns:repeat(3,minmax(0,1fr))}[role=tablist]{display:flex;flex-wrap:wrap;gap:4px 20px}[role=tab]{border:0;padding:8px 0;font-size:1.125rem}[role=tabpanel] li>*{grid-template-columns:84px minmax(0,1fr);gap:4px 18px}[role=tabpanel] img{width:84px}.areas li{grid-template-columns:minmax(0,1fr)}}@media(prefers-reduced-motion:reduce){.bars a{animation:none}}`,
`${top('light')}<main><section class="hero"><div><h1>${tr.hero.title}</h1><p>${tr.hero.lead}</p><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">${tr.cta}</a></div><nav class="bars" aria-label="İş alanları">${BARS.map(([name, h], i) => `<a href="#services" style="--h:${h}%;--i:${i}"><span>${name}</span></a>`).join('')}</nav></section>
<ul class="logos" id="work">${clients.map((p) => `<li>${link(p, logo(p))}</li>`).join('')}</ul>
<section class="part"><h2>Sektörünüzde ne yaptık</h2><div class="sector"><div role="tablist" aria-label="Sektörler" aria-orientation="vertical">${Object.keys(SECTORS).map((name, i) => `<button role="tab" id="t${i}" aria-controls="p${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${name}</button>`).join('')}</div><div>${Object.values(SECTORS).map((names, i) => `<ul role="tabpanel" id="p${i}" aria-labelledby="t${i}"${i ? ' hidden' : ''}>${names.map(named).map((p) => `<li>${link(p, `${p.own ? pair(p.logo) : logo(p)}<span><b>${p.name}</b>${p.text.tr}</span>`)}</li>`).join('')}</ul>`).join('')}</div></div></section>
<section class="part areas" id="services"><h2>${tr.services.title}</h2><div>${areas.map((g, i) => `<details${i ? '' : ' open'}><summary>${g.title}</summary><ul>${g.items.map((s) => `<li><b>${s.title}</b><span>${s.text}</span></li>`).join('')}</ul></details>`).join('')}</div></section>
<section class="part end" id="contact"><h2>Aklınızdaki işi anlatın</h2><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">WhatsApp’tan yazın</a></section></main>${FOOT}
<script>const T=[...document.querySelectorAll('[role=tab]')],pick=t=>T.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});T.forEach((t,i)=>{t.onclick=()=>pick(t);t.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=T[(i+d+T.length)%T.length];pick(n);n.focus()}}})</script>`);

/* 2. Shelf: the products come first and one search field reaches products and work areas. */
const plain = (text: string) => text.toLocaleLowerCase('tr').replace(/"/g, '');
const shelf = page('Ürün rafı', `body{background:#f1eff6;color:var(--night)}
.find{padding:clamp(48px,7vw,104px) var(--g) clamp(36px,4vw,56px);text-align:center;background:#fff}.find h1{font-size:clamp(2.6rem,5.4vw,5.5rem)}.find p{font-size:1.375rem;margin:20px 0 34px;color:#575070}.find form{max-width:760px;margin:auto}.find label{display:block;font-weight:700;margin-bottom:10px}.find input{width:100%;font:inherit;font-size:1.25rem;padding:20px 24px;border:2px solid var(--night);border-radius:10px;background:#fff;color:inherit;caret-color:var(--deep)}.find input::placeholder{color:#6a6385}.find input:focus-visible{outline:3px solid var(--deep);outline-offset:3px}
.find output{display:block;margin-top:14px;min-height:1.6em;color:#575070}
.row{padding:clamp(28px,3.4vw,52px) var(--g) 0;display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr);gap:20px clamp(24px,4vw,64px)}.row h2{font-size:clamp(1.4rem,2vw,1.9rem)}.row ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px 28px}.row li>*{display:grid;grid-template-columns:64px minmax(0,1fr);gap:16px;align-items:start;text-decoration:none;padding:6px 0}.row img{width:64px;height:64px;border-radius:14px}.row b{display:block;font-size:1.125rem}.row small{font-size:.9688rem;line-height:1.4;color:#4a4363;display:block}.row a:hover b{text-decoration:underline}[hidden]{display:none!important}
.make{margin-top:clamp(56px,7vw,104px);background:var(--night);color:#fff}.make>h2{max-width:18ch}.make .cols{columns:3 280px;column-gap:clamp(28px,5vw,80px);margin-top:44px}.make .cols>div{break-inside:avoid;padding-bottom:36px}.make h3{font-size:1.375rem;color:var(--silver);margin-bottom:10px}.make li{padding:9px 0;border-top:1px solid #54497a;font-size:1.125rem}
.logos{background:#fff;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:32px 40px;align-items:center}.logos h2{grid-column:1/-1}.logos img{height:70px;width:100%;object-fit:contain}
.go{background:#fff;color:var(--night)}.make .go{margin-top:12px}
@media(max-width:820px){.row{grid-template-columns:minmax(0,1fr)}}`,
`${top('light')}<main><section class="find"><h1>${tr.hero.title}</h1><p>${tr.hero.lead}</p><form role="search" onsubmit="return false"><label for="q">Hangi işi kolaylaştıralım?</label><input id="q" type="search" autocomplete="off" placeholder="Örneğin: fatura, randevu, menü, sözleşme"><output for="q">${own.length} ürün ve ${areas.flatMap((g) => g.items).length} iş alanı</output></form></section>
<div id="products">${Object.entries(NEEDS).map(([title, names]) => `<section class="row"><h2>${title}</h2><ul>${names.map(named).map((p) => `<li data-t="${plain(`${p.name} ${p.text.tr} ${title}`)}">${link(p, `<img src="${p.logo}.svg" alt="" loading="lazy"><span><b>${p.name}</b><small>${p.text.tr}${p.status ? ` (${tr.work[p.status].toLocaleLowerCase('tr')})` : ''}</small></span>`)}</li>`).join('')}</ul></section>`).join('')}</div>
<section class="part make" id="services"><h2>Hazırı yoksa sizin için yazarız</h2><div class="cols">${areas.map((g) => `<div><h3>${g.title}</h3><ul>${g.items.map((s) => `<li data-t="${plain(`${s.title} ${s.text} ${g.title}`)}">${s.title}</li>`).join('')}</ul></div>`).join('')}</div><a class="go" id="contact" href="${WHATSAPP}" target="_blank" rel="noopener">${tr.cta}</a></section>
<section class="part logos" id="work"><h2>Bizimle çalışanlar</h2>${clients.map((p) => link(p, logo(p))).join('')}</section></main>${FOOT}
<script>const q=document.querySelector('#q'),o=document.querySelector('output'),all=o.textContent,L=[...document.querySelectorAll('[data-t]')];q.oninput=()=>{const w=q.value.toLocaleLowerCase('tr').split(/\\s+/).filter(Boolean);let n=0;L.forEach(l=>{const on=w.every(x=>l.dataset.t.includes(x));l.hidden=!on;n+=on});document.querySelectorAll('.row,.cols>div').forEach(r=>r.hidden=!r.querySelector('[data-t]:not([hidden])'));o.textContent=!w.length?all:n?n+' sonuç':'Listede yok. Yine de yazın, sizin için yapabiliriz.'}</script>`);

/* 3. Showcase: a dark page where the client work is the picture. */
/** Logos drawn on white or with thin colours stay on white. */
const ON_WHITE = ['zootech', 'misbetyy', 'temavip', 'yuzdeyuz'];
const TONES = ['#b9b3d0', '#fff', '#e4e1ee', '#b9b3d0', '#e4e1ee', '#b9b3d0', '#fff', '#fff', '#b9b3d0', '#e4e1ee'];
const showcase = page('Vitrin', `body,.top{background:var(--night);color:#fff}
.hero{padding:clamp(56px,9vw,150px) var(--g) clamp(48px,6vw,96px);display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:var(--g);align-items:end}.hero p{font-size:1.375rem;color:#dcd8ea;margin-bottom:28px}.go{background:#fff;color:var(--night)}.go:hover{background:var(--silver)}
.work{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:clamp(36px,4vw,64px) clamp(16px,2vw,28px);padding:0 var(--g)}.work li{grid-column:span 5}.work li:nth-child(4n+1),.work li:nth-child(4n){grid-column:span 7}.work a,.work li>span{display:block;text-decoration:none}.work .shot{display:grid;place-items:center;height:clamp(240px,31vw,470px);background:var(--c);overflow:hidden}.work img{max-width:62%;height:46%;width:100%;object-fit:contain;transition:transform .5s cubic-bezier(.16,1,.3,1)}.work a:hover img{transform:scale(1.07)}.work b{display:block;font-size:clamp(1.3rem,2vw,1.9rem);letter-spacing:-.02em;margin-top:18px}.work small{font-size:1.0625rem;color:#dcd8ea}
.list{margin-top:clamp(28px,4vw,56px)}.list>li{border-top:1px solid #54497a;padding:clamp(22px,2.6vw,38px) 0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:12px clamp(24px,5vw,90px)}.list h3{font-size:clamp(1.7rem,3.4vw,3.1rem)}.list ul{display:flex;flex-wrap:wrap;gap:8px 32px;font-size:1.25rem;color:#dcd8ea;align-content:center}
.own{background:var(--silver);color:var(--night);--cut:var(--silver)}.own ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:36px 24px;margin-top:clamp(32px,4vw,64px)}.own li>*{text-decoration:none;display:block}.own svg{height:88px;color:var(--night)}.own b{display:block;margin-top:12px}.own a:hover b{text-decoration:underline}
.end{display:grid;gap:32px;justify-items:start}
@media(max-width:820px){.hero,.list>li{grid-template-columns:minmax(0,1fr)}.work li:nth-child(n){grid-column:1/-1}.work .shot{height:62vw}.own ul{grid-template-columns:repeat(3,minmax(0,1fr))}.own svg{height:64px}.own b{font-size:.9375rem}}@media(prefers-reduced-motion:reduce){.work img{transition:none}}`,
`${top('dark')}<main><section class="hero"><h1>${tr.hero.title}</h1><div><p>${tr.hero.lead}</p><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">${tr.cta}</a></div></section>
<ul class="work" id="work">${clients.map((p, i) => `<li>${link(p, `<div class="shot" style="--c:${ON_WHITE.includes(p.logo) ? '#fff' : TONES[i % TONES.length]}">${logo(p)}</div><b>${p.name}</b><small>${p.text.tr}</small>`)}</li>`).join('')}</ul>
<section class="part" id="services"><h2>${tr.services.title}</h2><ul class="list">${areas.map((g) => `<li><h3>${g.title}</h3><ul>${g.items.map((s) => `<li>${s.title}</li>`).join('')}</ul></li>`).join('')}</ul></section>
<section class="part own" id="products"><h2>${tr.work.own}</h2><ul>${own.map((p) => `<li>${link(p, `${pair(p.logo)}<b>${p.name}</b>`)}</li>`).join('')}</ul></section>
<section class="part end" id="contact"><h2>Aklınızdaki işi anlatın</h2><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">WhatsApp’tan yazın</a></section></main>${FOOT}`);

/* 4. Paper to software: the visitor drags one order book into its digital form. */
const paper = page('Defterden yazılıma', `body{background:var(--silver);color:var(--night)}.foot{background:var(--night);color:#fff}
.hero{padding:clamp(32px,4vw,64px) var(--g) clamp(48px,6vw,96px)}.say{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:var(--g);align-items:end;margin-bottom:clamp(28px,4vw,56px)}.say h1{font-size:clamp(2.7rem,5.6vw,5.75rem)}.say p{font-size:1.375rem;margin-bottom:22px}.go{background:var(--night);color:#fff}.go:hover{background:#3d3063}
.turn{--at:49%;position:relative;border-radius:14px;overflow:hidden;box-shadow:0 30px 60px -30px rgb(43 33 71/.6);background:#fff}.turn>div:not(.grip){padding:clamp(18px,3vw,44px);min-height:430px}
.book{background:#fffdf4;font-style:italic}.book ul{padding-top:52px}.book h2,.soft h2{font-size:clamp(1.3rem,2vw,1.8rem);font-style:normal;margin-bottom:clamp(20px,3vw,36px)}.book li{height:52px;line-height:51px;white-space:nowrap;border-bottom:1px solid #cfc9e2;font-size:clamp(1.05rem,1.8vw,1.5rem)}.book li:nth-child(2){text-decoration:line-through}
.soft{position:absolute;inset:0;background:var(--night);color:#fff;clip-path:inset(0 0 0 var(--at))}.soft table{width:100%;border-collapse:collapse;font-size:clamp(.95rem,1.4vw,1.1875rem)}.soft h2{text-align:right}.soft :is(th,td){text-align:left;padding:0 10px 0 0;border-bottom:1px solid #54497a;height:52px}.soft th{color:var(--silver)}.soft td:last-child span{background:var(--silver);color:var(--night);padding:5px 11px;border-radius:99px;font-weight:700;white-space:nowrap;font-size:.9375rem}
.grip{position:absolute;inset-block:0;left:var(--at);width:4px;margin-left:-2px;background:#fff;pointer-events:none}.grip svg{position:absolute;top:50%;left:50%;translate:-50% -50%;width:60px;background:#fff;border-radius:50%;box-shadow:0 8px 20px -6px rgb(43 33 71/.7)}
.turn input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}.turn:focus-within{outline:3px solid var(--night);outline-offset:4px}
.white{background:#fff}.moves{margin-top:clamp(28px,4vw,56px)}.moves li{display:grid;grid-template-columns:minmax(0,1fr) 90px minmax(0,1.4fr);gap:8px clamp(16px,3vw,48px);align-items:center;padding:18px 0;border-top:1px solid #d8d4e5;font-size:clamp(1.25rem,2.6vw,2.25rem);letter-spacing:-.02em}.moves span{color:#575070}.moves svg{width:100%}
.night{background:var(--night);color:#fff}.groups{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(36px,4vw,64px) clamp(24px,4vw,64px);margin-top:clamp(28px,4vw,56px)}.groups>div{grid-column:span 2}.groups>div:nth-child(-n+2){grid-column:span 3}.groups h3{font-size:clamp(1.5rem,2.2vw,2.1rem);color:var(--silver);margin-bottom:12px}.groups>div:nth-child(-n+2) h3{font-size:clamp(2rem,3.4vw,3.1rem);color:#fff}.groups li{padding:8px 0;font-size:1.125rem}
.logos{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:36px 44px;margin-top:44px;align-items:center}.logos img{height:76px;width:100%;object-fit:contain}
@media(max-width:820px){.say{grid-template-columns:minmax(0,1fr);gap:18px}.soft :is(th,td):nth-child(3){display:none}.moves li{grid-template-columns:minmax(0,1fr) 36px minmax(0,1.2fr)}.groups{grid-template-columns:minmax(0,1fr)}.groups>div:nth-child(n){grid-column:auto}}`,
`${top('light')}<main><section class="hero"><div class="say"><h1>${tr.hero.title}</h1><div><p>${tr.hero.lead}</p><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">${tr.cta}</a></div></div>
<div class="turn"><div class="book"><h2>Örnek sipariş defteri</h2><ul>${ORDERS.map(([who, what, day]) => `<li>${who}, ${what}, ${day.toLocaleLowerCase('tr')}</li>`).join('')}</ul></div><div class="soft"><h2>Aynı defter, yazılımda</h2><table><tr><th>Müşteri</th><th>Ürün</th><th>Teslim</th><th>Durum</th></tr>${ORDERS.map(([who, what, day, now]) => `<tr><td>${who}</td><td>${what}</td><td>${day}</td><td><span>${now}</span></td></tr>`).join('')}</table></div><div class="grip" aria-hidden="true"><svg viewBox="0 0 60 60"><path d="M23 20 13 30l10 10M37 20l10 10-10 10" fill="none" stroke="#2b2147" stroke-width="5"/></svg></div><input type="range" min="0" max="100" value="49" aria-label="Defterden yazılıma geçişi kaydırın"></div></section>
<section class="part white"><h2>Hangi işinizi taşıyalım?</h2><ul class="moves">${MOVES.map(([from, to]) => `<li><span>${from}</span><svg viewBox="0 0 90 24" aria-hidden="true"><path d="M0 12h84M74 3l10 9-10 9" fill="none" stroke="#6f6695" stroke-width="4"/></svg><b>${to}</b></li>`).join('')}</ul></section>
<section class="part night" id="services"><h2>${tr.services.title}</h2><div class="groups">${areas.map((g) => `<div><h3>${g.title}</h3><ul>${g.items.map((s) => `<li>${s.title}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section class="part white" id="work"><h2>Bizimle çalışanlar</h2><div class="logos">${clients.map((p) => link(p, logo(p))).join('')}</div></section>
<section class="part" id="contact"><h2>Aklınızdaki işi anlatın</h2><p style="margin:24px 0 32px;font-size:1.25rem">${PHONE}<br>${OFFICES}</p><a class="go" href="${WHATSAPP}" target="_blank" rel="noopener">WhatsApp’tan yazın</a></section></main>${FOOT}
<script>const t=document.querySelector('.turn'),r=t.querySelector('input');r.oninput=()=>t.style.setProperty('--at',r.value+'%')</script>`);

const DRAFTS = { consult: ['Danışman', consult], shelf: ['Ürün rafı', shelf], showcase: ['Vitrin', showcase], paper: ['Defterden yazılıma', paper] };
const chooser = `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><title>11Hopem örnek siteler</title><meta name="claude:search" content="A chooser with four website drafts for the software company 11Hopem: consultancy, product shelf, showcase, and paper to software."><meta name="viewport" content="width=device-width,initial-scale=1"><style>${BASE}
html,body{height:100%}body{display:flex;flex-direction:column;background:#fff;color:var(--night)}fieldset{border:0;padding:10px 14px;display:flex;flex-wrap:wrap;gap:6px;border-bottom:1px solid var(--silver)}legend{position:absolute;clip-path:inset(50%)}label{cursor:pointer}input{position:absolute;opacity:0}label span{display:block;padding:10px 16px;border:1px solid var(--silver);border-radius:6px}input:checked+span{background:var(--night);border-color:var(--night);color:#fff}input:focus-visible+span{outline:3px solid var(--deep);outline-offset:2px}iframe{flex:1;border:0;width:100%}</style></head>
<body><fieldset><legend>Örnek site</legend>${Object.entries(DRAFTS).map(([file, [name]], i) => `<label><input type="radio" name="draft" value="${file}"${i ? '' : ' checked'}><span>${name}</span></label>`).join('')}</fieldset><iframe title="Örnek site" src="consult.html"></iframe>
<script>const f=document.querySelector('iframe');document.querySelectorAll('input').forEach(r=>r.onchange=()=>{f.src=r.value+'.html'})</script></body></html>`;

writeFileSync(`${out}/index.html`, chooser);
for (const [file, [, html]] of Object.entries(DRAFTS)) writeFileSync(`${out}/${file}.html`, html);
for (const tone of ['light', 'dark']) copyFileSync(`${root}assets/images/brand/logo-${tone}.svg`, `${out}/logo-${tone}.svg`);
for (const p of own) copyFileSync(`${root}assets/images/logos/${p.logo}.svg`, `${out}/${p.logo}.svg`);
for (const file of readdirSync(`${root}assets/images/clients`)) copyFileSync(`${root}assets/images/clients/${file}`, `${out}/${file}`);
for (const file of readdirSync(`${root}assets/fonts`).filter((name) => /-(400|700)-/.test(name))) copyFileSync(`${root}assets/fonts/${file}`, `${out}/${file}`);
