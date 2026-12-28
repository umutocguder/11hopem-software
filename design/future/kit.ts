import { clients, each, file, fonts, icon, live, NEW, OFFICES, PHONE, products, slide, tr, WA } from '../styles/kit.ts';

export { each, tr };
const FORM = 'https://www.11hopem.com/contact.html';
export const offers = tr.offer.items;
/** The bars of the country and the three cities, as [x, top, bottom] and [x, y]. */
export const CITY = OFFICES.map(({ at: [lon, lat] }) => [Math.round((lon - 25.7) * 54), Math.round((42.4 - lat) * 70)]);

export const words = (text: string) => text.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
export const header = `<a class="skip" href="#ana">İçeriğe geç</a><header><a class="logo" href="#ana" aria-label="11Hopem"><img class="on-dark" src="logo-dark.svg" alt="" width="165" height="34"><img class="on-light" src="logo-light.svg" alt="" width="165" height="34"></a>
<nav aria-label="Sayfa"><a href="#neler">Neler yapıyoruz</a><a href="#isler">İşler</a><a href="#nasil">Nasıl ilerliyoruz</a><a href="#ofisler">Ofisler</a></nav><a class="btn small" href="${FORM}">Projenizi anlatın</a></header>`;
export const actions = `<p class="actions"><a class="btn" href="${FORM}">Projenizi anlatın</a><a class="btn ghost" href="#isler">${tr.hero.second}</a></p>`;
export const clientRow = `<div class="logos">${slide(clients.map((p) => { const img = `<img src="${file(p)}" alt="${p.name}">`; return p.url ? `<a href="${p.url}" ${NEW}>${img}</a>` : `<span>${img}</span>`; }))}</div>`;
export const productGrid = `<ul class="products">${each(products, (p) => `<li><a href="${p.url}" ${NEW}><img src="${file(p)}" alt="" width="48" height="48"><span>${p.name}</span></a></li>`)}</ul>`;
export const productLead = `${products.length} ürünün ${live.length} tanesi yayında, kalanı geliştiriliyor.`;
export const faq = `<div class="faq">${each(tr.about.faq, (f) => `<details name="faq"><summary>${f.q}</summary><p>${f.a}</p></details>`)}</div>`;
export const offices = `<ul class="offices">${each(OFFICES, (o) => `<li><h3>${o.city.split(', ')[1] ?? o.city}</h3><address>${o.street}<br>${o.city}</address><a href="${o.map}" ${NEW}>Haritada aç ${icon('out')}</a></li>`)}</ul>`;
export const closing = `<h2>${words(tr.close.title)}</h2><p class="lead">${tr.close.lead}</p><p class="actions"><a class="btn" href="${FORM}">Formu doldurun</a><a class="btn ghost" href="${WA}" ${NEW}>${tr.close.whatsapp}</a><a class="btn ghost" href="tel:${PHONE.replaceAll(' ', '')}">${PHONE}</a></p>`;
export const footer = `<footer><img class="on-dark" src="logo-dark.svg" alt="11Hopem" width="165" height="34"><img class="on-light" src="logo-light.svg" alt="" width="165" height="34"><p>© 2026 11Hopem · Ankara, İstanbul, Konya</p></footer>`;

const base = `${fonts}
:root{--night:#2b2147;--silver:#b9b3d0;--ease:cubic-bezier(.16,1,.3,1);--gut:clamp(20px,5.5vw,104px);color-scheme:dark}
*,::before,::after{box-sizing:border-box;margin:0}html{background:#120b26;-webkit-text-size-adjust:100%;scroll-behavior:smooth}html,body{overflow-x:clip}
body{font:400 18px/1.6 Archivo,system-ui,sans-serif;color:#fff}ul,ol{list-style:none;padding:0}a{color:inherit}img{display:block;max-width:100%}address{font-style:normal}
h1,h2,h3{font-weight:700;line-height:1.04;letter-spacing:-.035em;text-wrap:balance}h1{font-size:clamp(2.9rem,7.6vw,6rem)}h2{font-size:clamp(2.3rem,5vw,4.6rem)}h3{font-size:1.35rem;letter-spacing:-.015em;line-height:1.2}
.lead{font-size:clamp(1.1rem,1.5vw,1.35rem);line-height:1.55;max-width:34ch;margin-top:1.4rem;text-wrap:pretty}
#scene{position:fixed;inset:0;width:100%;height:100lvh;z-index:-1;display:block}
.dark{color:#fff;--line:#ffffff40;--hover:#ffffff1f}.light{color:var(--night);--line:#2b214740;--hover:#2b214714}
.skip{position:fixed;z-index:9;left:16px;top:-80px;padding:12px 18px;background:#fff;color:var(--night);border-radius:8px}.skip:focus{top:12px}
header{position:fixed;z-index:5;inset:0 0 auto;display:flex;align-items:center;gap:clamp(18px,2.4vw,36px);padding:18px var(--gut) 34px;transition:color .5s}
header::before{content:'';position:absolute;inset:0;z-index:-1;backdrop-filter:blur(14px);mask:linear-gradient(#000 45%,transparent)}
header nav{display:flex;gap:clamp(18px,2.4vw,36px);margin-inline-start:auto}header nav a{padding-block:10px;text-decoration:none;font-weight:500;font-size:16px}header nav a:hover{text-decoration:underline;text-underline-offset:6px}
.on-light,.tone-light header .on-dark,.light .on-dark{display:none}.tone-light header .on-light,.light .on-light{display:block}.tone-light header{color:var(--night)}header .logo img{height:28px;width:auto}
.btn{display:inline-flex;align-items:center;min-height:54px;padding:0 28px;border-radius:27px;font-weight:600;text-decoration:none;white-space:nowrap;background:#fff;color:var(--night);border:1.5px solid #fff;transition:background .3s,color .3s,transform .5s var(--ease)}.btn:hover{background:var(--silver);border-color:var(--silver)}.btn:active{transform:scale(.97)}
.btn.small{min-height:44px;padding:0 20px;font-size:16px}.light .btn,.tone-light header .btn{background:var(--night);border-color:var(--night);color:#fff}.light .btn:hover,.tone-light header .btn:hover{background:#4a3b78;border-color:#4a3b78}
.btn.ghost{background:none;color:inherit;border-color:var(--line)}.btn.ghost:hover{background:var(--hover);border-color:currentColor;color:inherit}.light .btn.ghost{background:none;color:inherit;border-color:var(--line)}.light .btn.ghost:hover{background:var(--hover)}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:2.2rem}
:focus-visible{outline:3px solid currentColor;outline-offset:4px;border-radius:6px}.btn:focus-visible{border-radius:27px}::selection{background:#8f7bff;color:#fff}
.i{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-3px}
.flat #scene{display:none}.flat .dark{background:linear-gradient(160deg,#150d33,#4b33a8)}.flat .light{background:linear-gradient(160deg,#fff,#d9ccff)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.logos{margin-inline:calc(var(--gut)*-1);mix-blend-mode:multiply}.slide{overflow:hidden}.slide ul{display:flex;width:max-content;align-items:center;animation:run 60s linear infinite}.slide li{flex:none;padding-inline-end:max(44px,6vw)}.slide:is(:hover,:focus-within) ul{animation-play-state:paused}@keyframes run{to{transform:translateX(-50%)}}
.logos img{width:auto;height:clamp(60px,6.4vw,92px);max-width:clamp(140px,15vw,220px);object-fit:contain;border-radius:6px}
.products{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:4px 10px}.products a{display:flex;align-items:center;gap:12px;padding:9px;border-radius:14px;text-decoration:none;font-weight:500;font-size:16px;transition:background .3s}.products a:hover{background:var(--hover)}.products img{width:42px;height:42px;border-radius:11px;transition:transform .6s var(--ease)}.products a:hover img{transform:scale(1.14) rotate(-4deg)}
.faq{border-top:1px solid var(--line)}.faq details{border-bottom:1px solid var(--line)}.faq summary{padding:22px 44px 22px 0;font-size:clamp(1.1rem,1.6vw,1.35rem);font-weight:600;cursor:pointer;list-style:none;position:relative}.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:'';position:absolute;right:8px;top:50%;width:14px;height:14px;margin-top:-10px;border:solid;border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .5s var(--ease)}.faq [open] summary::after{transform:translateY(7px) rotate(225deg)}.faq p{padding:0 44px 26px 0;max-width:62ch}
.offices{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(20px,3vw,48px)}.offices address{margin:.5rem 0 .7rem;font-size:16px}.offices a{font-weight:600;font-size:16px;text-underline-offset:5px;display:inline-block;padding-block:8px}
footer{display:flex;flex-wrap:wrap;gap:16px 40px;align-items:center;justify-content:space-between;padding:34px var(--gut);font-size:16px}footer img{height:26px;width:auto}
@media(max-width:860px){header nav{display:none}header .btn{margin-inline-start:auto}.offices{grid-template-columns:1fr}.products{grid-template-columns:repeat(2,1fr)}.products a{padding:7px 4px;gap:9px}.products img{width:36px;height:36px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,::before,::after{animation:none!important;transition:none!important}.slide{overflow-x:auto}.slide [aria-hidden]{display:none}}`;

/** `S.at` glides to the section in the middle of the screen: 2.5 is halfway from the third scene to the fourth. */
const engine = `const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,root=document.documentElement,canvas=document.getElementById('scene');
const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const parts=[...document.querySelectorAll('[data-scene]')];let edges=[];
const S={at:0,goal:0,time:0,mx:0,my:0,scale:Math.min(devicePixelRatio,1.5)};
const measure=()=>{edges=parts.slice(1).map(e=>e.getBoundingClientRect().top+scrollY);aim()};
const aim=()=>{const h=innerHeight,mid=scrollY+h/2;S.goal=edges.reduce((n,e)=>n+ease(e-h*REACH,e+h*REACH,mid),0);const near=parts[Math.round(S.goal)];root.classList.toggle('tone-light',near.classList.contains('light'))};
addEventListener('scroll',aim,{passive:true});new ResizeObserver(measure).observe(document.body);addEventListener('resize',measure);
addEventListener('pointermove',e=>{S.mx=e.clientX/innerWidth*2-1;S.my=1-e.clientY/innerHeight*2},{passive:true});
const make=(vs,fs)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const x=gl.createShader(t);gl.shaderSource(x,'#version 300 es\\nprecision highp float;\\n'+s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return{p,u}};
const FULL='void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}';
const hex=s=>s.split(' ').flatMap(c=>[1,3,5].map(i=>(parseInt(c.slice(i,i+2),16)/255)**2.2));
const blend=(list,at)=>{const i=Math.min(Math.floor(at),list.length-2),f=at-i;return list[i].map((a,k)=>a+(list[i+1][k]-a)*f)};
/* Between a light and a dark scene the colours pass through vivid violet; a straight blend would turn grey. */
const VIVID=hex('#4a1fff #a63dff #ff4fb4 #3f8bff #e6d8ff'),flow=(list,at,...cuts)=>{const i=Math.min(Math.floor(at),list.length-2);return cuts.includes(i)?blend([list[i],VIVID.slice(0,list[i].length),list[i+1]],(at-i)*2):blend(list,at)};
const past=e=>{const r=e.getBoundingClientRect();return clamp((innerHeight/2-r.top-r.height/2)/innerHeight)*2};
let mx=0,my=0,last=0,slow=0,count=0;
const run=draw=>{measure();S.at=S.goal;const frame=now=>{const dt=Math.min((now-last)/1000,.1);last=now;
if(!calm){S.time+=dt;S.at+=(S.goal-S.at)*(1-Math.exp(-dt*5));mx+=(S.mx-mx)*(1-Math.exp(-dt*3));my+=(S.my-my)*(1-Math.exp(-dt*3))}else S.at=Math.round(S.goal);
slow+=dt;if(++count===45){if(slow/45>1/42&&S.scale>.45)S.scale*=.8;slow=count=0}
const w=Math.round(canvas.clientWidth*S.scale),h=Math.round(canvas.clientHeight*S.scale);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);draw(w,h,mx,my);if(!calm)requestAnimationFrame(frame)};
requestAnimationFrame(frame);if(calm)for(const e of['scroll','resize'])addEventListener(e,()=>requestAnimationFrame(frame),{passive:true})};
root.classList.add(calm?'calm':'moves');`;

export const NOISE = `float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 show(vec3 c,vec2 f){return pow(clamp(c,0.,1.),vec3(1./2.2))+(hash(f)-.5)/120.;}`;

export const page = (title: string, css: string, body: string, js: string, reach = 0.32) => `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><style>${base}
${css}</style></head><body>${header}<canvas id="scene" aria-hidden="true"></canvas><main id="ana">${body}</main>
<script>const REACH=${reach};${engine}
try{if(!gl)throw Error('no WebGL 2');${js}}catch(e){console.warn(e);root.classList.remove('moves');root.classList.add('flat');measure()}</script></body></html>`;
