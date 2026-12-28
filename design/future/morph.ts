/** Dönüşen 11: points of light build the 11. The first 1 stays, the second turns into the work being described. */
import { map } from '../styles/kit.ts';
import { actions, CITY, clientRow, closing, each, faq, footer, NOISE, offers, offices, page, productGrid, productLead, tr, words } from './kit.ts';

const bars = [...map.matchAll(/M(\d+) (\d+)h12V(\d+)/g)].map((m) => m.slice(1).map(Number));

const css = `section{position:relative;padding:22vh var(--gut)}.one{min-height:128vh;display:grid;align-items:center;padding-block:0}.one>div{width:min(40rem,42vw)}.one:nth-of-type(even)>div{justify-self:end}
.hero{min-height:112vh}.one.hero>div{width:min(50rem,54vw)}.hero .lead{font-size:clamp(1.25rem,1.9vw,1.7rem)}.one .lead{max-width:36ch}
.moves .w{display:inline-block;opacity:calc(.14 + .86*clamp(0,var(--read,1)*var(--n,1) - var(--i,0),1))}
.wide{padding-block:46vh 40vh}.wide h2{margin-bottom:clamp(36px,5vw,72px)}.wide .lead{margin:-2rem 0 3rem}
.half{width:min(100%,52vw)}.steps ol{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(24px,4vw,64px)}.steps{padding-top:58vh;min-height:118vh;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:16vh}.steps h2{margin-bottom:3rem}.steps h3{font-size:1.7rem;margin-bottom:.7rem}
.ask{display:grid;grid-template-columns:1fr 1.25fr;gap:clamp(32px,6vw,110px);align-items:start}
.place{padding-top:88vh;padding-bottom:20vh}.end{min-height:120vh;display:grid;align-content:center;padding-block:0}.end>div{max-width:min(46rem,60vw)}
@media(max-width:860px){.one>div,.end>div{width:auto!important;max-width:none;justify-self:stretch!important}.one{align-items:end;padding-bottom:24vh}.hero{min-height:100svh;padding-bottom:7vh}.half{width:auto}.steps ol,.ask{grid-template-columns:1fr}.place{padding-top:62vh}.end{align-content:end;padding-bottom:9vh}}
.calm .one,.flat .one{min-height:92vh}`;

const body = `<section class="one hero dark" data-scene><div><h1>${words(tr.hero.title)}</h1><p class="lead">${tr.hero.lead}</p>${actions}</div></section>
<h2 class="sr" id="neler">${tr.offer.title}</h2>
${each(offers, (o) => `<section class="one dark" data-scene data-read><div><h3 style="font-size:clamp(2.2rem,4.7vw,4.3rem);letter-spacing:-.035em;line-height:1.04">${words(o.title)}</h3><p class="lead">${o.text}</p></div></section>`)}
<section class="wide light" data-scene id="isler"><h2>${tr.work.clients}</h2>${clientRow}</section>
<section class="wide dark" data-scene><h2>${tr.work.own}</h2><p class="lead">${productLead}</p><div class="half">${productGrid}</div></section>
<section class="steps dark" data-scene id="nasil"><h2>${tr.steps.title}</h2><ol>${each(tr.steps.items, (s) => `<li><h3>${s.title}</h3><p>${s.text}</p></li>`)}</ol></section>
<section class="ask dark" data-scene><h2>${tr.about.faqTitle}</h2>${faq}</section>
<section class="place dark" data-scene id="ofisler"><h2 class="sr">Ofislerimiz</h2>${offices}</section>
<section class="end dark" data-scene><div>${closing}</div></section>${footer.replace('<footer>', '<footer class="dark">')}`;

const js = `
const N=innerWidth<860?22000:52000,BARS=${JSON.stringify(bars)},CITY=${JSON.stringify(CITY)};
let seed=7;const R=()=>{seed=seed*1664525+1013904223|0;return(seed>>>0)/4294967296},G=()=>(R()+R()+R()-1.5)*.8,pickOf=a=>a[R()*a.length|0],T=Math.PI*2;
const ball=(x,y,z,r)=>{const a=R()*T,c=R()*2-1,s=Math.sqrt(1-c*c);return[x+r*s*Math.cos(a),y+r*c,z+r*s*Math.sin(a)]};
const cube=(x,y,z,w,h,d,line=.45)=>{const p=[R()-.5,R()-.5,R()-.5],q=R()*(h*d+w*d+w*h),k=q<h*d?0:q<h*d+w*d?1:2;p[k]=R()<.5?-.5:.5;if(R()<line)p[(k+1)%3]=R()<.5?-.5:.5;return[x+p[0]*w,y+p[1]*h,z+p[2]*d]};
const path=(pts,t)=>{let L=0;const s=pts.slice(1).map((b,i)=>{const a=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);L+=l;return[a,b,l]});let q=R()*L;for(const[a,b,l]of s){if(q<=l){const f=q/l;return[a[0]+(b[0]-a[0])*f+G()*t,a[1]+(b[1]-a[1])*f+G()*t,G()*t*2]}q-=l}return[...pts[0],0]};
const frame=(x,y,w,h,r,t,z=0)=>{const pts=[];for(const[cx,cy,a]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=8;i++){const q=(a+i/8)*T/4;pts.push([x+cx*(w/2-r)+Math.cos(q)*r,y+cy*(h/2-r)+Math.sin(q)*r])}pts.push(pts[0]);const p=path(pts,t);p[2]+=z;return p};
const ring=(x,y,z,r,t,tilt)=>{const a=R()*T,b=R()*T,c=r+Math.cos(b)*t,p=[Math.cos(a)*c,Math.sin(a)*c,Math.sin(b)*t];return[x+p[0],y+p[1]*Math.cos(tilt)-p[2]*Math.sin(tilt),z+p[1]*Math.sin(tilt)+p[2]*Math.cos(tilt)]};
const one=()=>cube(-.86,0,0,.3,1.9,.3),two=()=>cube(-.3,0,0,.3,1.9,.3),X=.42;
const plane=(y,h)=>{const x=(R()*2-1)*3.2,z=(R()*2-1)*2.2;return[x,y+Math.sin(x*1.7+z)*.16*h+Math.cos(z*2.1-x*.8)*.13*h,z-.4]};
const hubs=Array.from({length:33},(_,i)=>{const y=1-2*(i+.5)/33,a=i*2.39996,s=Math.sqrt(1-y*y);return[Math.cos(a)*s*1.15,y*1.15,Math.sin(a)*s*1.15]});
const SHAPES=[
()=>{const p=R()<.5?one():two();p[0]+=.58;return p},
()=>{const p=ball(0,0,0,1),f=Math.pow(Math.abs(p[0])**.62+Math.abs(p[1])**.62+Math.abs(p[2])**.62,-1/.62)*(R()<.7?1:R()**.4);return R()<.86?[X+p[0]*f*1.0,p[1]*f*1.05,p[2]*f*.9]:[X+.72+p[0]*f*.3,.72+p[1]*f*.3,p[2]*f*.3]},
()=>{const q=R(),w=1.7,h=1.36;if(q<.34)return frame(X+.1,0,w,h,.12,.02,R()<.5?.06:-.06);if(q<.42)return[X+.1+(R()-.5)*w,.42+G()*.015,G()*.05];if(q<.47)return ball(X-.6+(R()*3|0)*.13,.55,0,.035);if(q<.68)return cube(X-.32,-.1,.1,.66,.74,.06,.3);if(q<.86)return cube(X+.46+(R()<.5?-.0:.0),.12-(R()<.5?0:.42),.1,.66,.32,.06,.3);return[X-.62+R()*(R()<.5?1.4:.9),-.56,.05+G()*.02]},
()=>{const q=R();if(q<.42)return frame(X,0,.98,1.9,.17,.02,R()<.5?.08:-.08);if(q<.47)return[X+(R()-.5)*.26,.8,.08];if(q<.52)return[X+(R()-.5)*.34,-.82,.08];const k=R()*12|0;return cube(X-.27+(k%3)*.27,.5-(k/3|0)*.29,.14,.19,.19,.05,.25)},
()=>{const k=pickOf([[0,-.62,0],[0,-.62,1],[1,-.62,0],[0,0,0],[1,-.62,1],[0,0,1],[0,.62,0]]);return cube(X-.28+k[0]*.6,k[1]-.02,.3-k[2]*.6,.54,.54,.54,.62)},
()=>R()<.5?ring(X-.28,.2,0,.52,.11,.5):ring(X+.3,-.2,0,.52,.11,-.95),
()=>{const q=R();if(q<.5)return R()<.86?frame(X-.05,.26,1.5,.98,.26,.022,R()<.5?.07:-.07):path([[X-.5,-.2],[X-.56,-.52],[X-.16,-.23]],.022);if(q<.68)return ball(X-.42+(R()*3|0)*.37,.26,0,.1);const p=frame(X+.42,-.62,.92,.5,.2,.02,.3);return R()<.7?p:[X+.12+R()*.6,-.62+(R()<.5?.07:-.07),.3]},
()=>{const q=R();if(q<.5)return ring(X,0,0,.94,.07,0);if(q<.58){const a=(R()*4|0)*T/4,d=.7+R()*.12;return[X+Math.cos(a)*d,Math.sin(a)*d,G()*.04]}const p=ball(0,0,0,1),l=Math.abs(p[0])+Math.abs(p[1])+Math.abs(p[2]),x=p[0]/l*.19,y=p[1]/l*.68,z=p[2]/l*.15,a=-.7;return[X+x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),z]},
()=>{const q=R(),z=R()<.5?.12:-.12,p=q<.37?path([[X-.35,.55],[X-.9+.05,0],[X-.35,-.55]],.05):q<.74?path([[X+.4,.55],[X+.9,0],[X+.4,-.55]],.05):path([[X-.12,-.72],[X+.17,.72]],.05);p[2]+=z;return p},
()=>plane(-.95,1.2),
()=>{const h=pickOf(hubs);return R()<.62?ball(...h,.075):ball(0,0,0,1.15)},
()=>{const k=R()*3|0,r=[.3,.42,.56][k];return R()<.9?ball(-1.35+k*1.3,.42+k*.05,0,r*(R()<.6?1:R()**.3)):[-1.35+R()*2.6,.44+G()*.02,G()*.03]},
()=>plane(-.75,1.9),
()=>{if(R()<.17){const[x,y]=pickOf(CITY),a=R()*T;const u=R();return[(x-525)/330+Math.cos(a)*.028,-.34*0+(240-y)/330,.02+u*u*.75+0*Math.sin(a)]}const b=pickOf(BARS),b2=pickOf(BARS),c=(b[2]-b[1])>(b2[2]-b2[1])||R()<.35?b:b2;return[(+c[0]+R()*12-525)/330,(240-c[1]-R()*(c[2]-c[1]))/330,G()*.02]},
()=>{const p=R()<.5?one():two();p[0]+=.58;return p}];
const keep=new Set([1,2,3,4,5,6,7,8]),cloud=new Float32Array(N*3),rnd=new Float32Array(N*4),bufs=SHAPES.map((f,s)=>{const d=new Float32Array(N*3);for(let i=0;i<N;i++)d.set(keep.has(s)&&i%4===0?one():f(),i*3);return d});
for(let i=0;i<N;i++){cloud.set(ball(0,0,0,1.2+R()*3),i*3);rnd.set([R(),R(),R(),R()],i*4)}
const store=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b},gpu=[...bufs,cloud].map(store),rb=store(rnd),vao=gl.createVertexArray(),empty=gl.createVertexArray();
gl.bindVertexArray(vao);for(const i of[0,1,2])gl.enableVertexAttribArray(i);gl.bindBuffer(gl.ARRAY_BUFFER,rb);gl.vertexAttribPointer(2,4,gl.FLOAT,false,0,0);
const sky=make(FULL,\`uniform vec2 size;uniform vec3 c[4];uniform float time;out vec4 o;${NOISE}
void main(){vec2 p=(gl_FragCoord.xy*2.-size)/size.y;float a=size.x/size.y;
vec2 q=p+.25*vec2(sin(p.y*1.4+time*.17),cos(p.x*1.2-time*.13));
vec3 k=mix(c[0],c[1],smoothstep(1.9,.0,length(q-vec2(a*.62,-.35)*(1.+.1*sin(time*.2)))));
k=mix(k,c[2],.85*smoothstep(1.5,.0,length(q-vec2(-a*.75+.3*sin(time*.11),.95))));
k=mix(k,c[3],.8*smoothstep(1.15,.0,length(q-vec2(a*.95,-1.05+.12*cos(time*.15)))));
o=vec4(show(k,gl_FragCoord.xy),1);}\`);
const dots=make(\`layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec4 r;uniform float mixv,time,aspect,zoom,px;uniform float ink,soft;uniform vec2 turn,move;uniform vec3 k[3];out vec4 v;
void main(){float t=clamp(mixv*1.55-r.x*.55,0.,1.);t=t*t*(3.-2.*t);vec3 p=mix(a,b,t);float m=4.*t*(1.-t);
p+=m*.5*vec3(sin(r.y*40.+p.y*3.+time*.6),cos(r.z*40.+p.x*3.),sin(r.w*40.+time*.7));
p+=.011*vec3(sin(time*1.1+r.y*60.),cos(time*.9+r.z*60.),sin(time+r.w*60.));if(r.w>.985)p+=(r.xyz-.5)*vec3(1.6,1.3,1.6);
float c=cos(turn.x),s=sin(turn.x);p.xz=mat2(c,s,-s,c)*p.xz;c=cos(turn.y);s=sin(turn.y);p.yz=mat2(c,s,-s,c)*p.yz;
float z=1./(1.-p.z*.24);gl_Position=vec4((p.x*z*zoom+move.x)/aspect,p.y*z*zoom+move.y,0,1);gl_PointSize=px*(.55+r.x*r.x*1.9)*z*(1.+ink*.7);
float g=clamp(p.y*.42+.5+p.x*.12,0.,1.);vec3 col=g<.5?mix(k[0],k[1],g*2.):mix(k[1],k[2],g*2.-1.);v=vec4(col,soft*(.35+.65*r.y)*clamp(.55+p.z*.55,.18,1.));}\`,
\`in vec4 v;uniform float ink;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float a=v.a*smoothstep(1.,.15,d);if(a<.01)discard;o=vec4(pow(v.rgb,vec3(1./2.2))*a,a*ink);}\`);
const SKY=['#0f0922 #2f1f7a #1b1147 #7a3fb0','#0f0922 #3a2196 #1a1450 #b0519f','#0b1030 #1f3f9e #241a63 #3aa0c8','#120a2c #4b2aa8 #15235e #d0649c','#0a1230 #16458f #2a1c6a #37b3b0','#130a2e #5a2bb0 #1a1f66 #4f8fe0','#1a0a30 #7a2f9a #2a1a6e #ea7d8f','#0d1030 #2b3bb0 #35206e #f0a56a','#0c0a24 #2a2380 #101c50 #6a5be0','#efeafa #d3c6fb #ffe6ee #bcd8ff','#100a28 #35208c #0f1a4c #9a54c4','#0c0f2e #22409c #301c70 #52c0d8','#0e0a24 #2b1f74 #151046 #7f4fc0','#0a0d28 #1d2f86 #221558 #5a8df0','#120b26 #4a2ba6 #1d1454 #d873b0'].map(hex);
const DOT=['#8f7bff #d9d0ff #ffffff','#6f7bff #c9b0ff #ffd9f0','#4fa8ff #a9d4ff #ffffff','#a06bff #ff9ed0 #ffe9d6','#2fd0c8 #9fe6ff #ffffff','#7a6bff #8fc4ff #ffffff','#ff7d9e #ffb6c9 #fff0e6','#ffa05a #ffd9a0 #ffffff','#6b7bff #b9b3ff #ffffff','#7a5fd8 #4a3b9c #2b2147','#8a6bff #d3b8ff #ffffff','#4fb6e6 #a9c4ff #ffffff','#6b52d6 #a994ff #e6dcff','#4f7bff #a9b8ff #ffffff','#9a7bff #e2c9ff #ffffff'].map(hex);
/* move x, move y, zoom, base turn, base tilt */
const POSE=[[.62,0,.78,-.35,.06],...[1,2,3,4,5,6,7,8].map(i=>[i%2?-.66:.5,0,.6,i%2?.42:-.42,.1]),[0,-.1,1,0,.34],[.86,0,.58,0,.2],[0,.17,.68,0,.05],[0,-.1,1,.2,.42],[0,.26,.78,0,-.42],[.66,0,.8,-.35,.05]];
const PHONE=POSE.map((p,i)=>[i&&i<9?-.15:0,i===9?-.35:i===12?-.4:i===13?.38:i===11?.42:.42,i===9||i===12?.8:i===13?.27:i===11?.235:i===10?.5:i&&i<9?.33:.4,p[3]*.8,p[4]]);
const readers=[...document.querySelectorAll('[data-read]')].map(e=>{const w=[...e.querySelectorAll('.w')];w.forEach((x,i)=>x.style.setProperty('--i',i));e.style.setProperty('--n',w.length);return e});
const steps=document.querySelector('.steps');let born=calm?1:0;
run((w,h,mx,my)=>{const A=w/h,small=innerWidth<860,at=S.at,i=Math.min(Math.floor(at),SHAPES.length-2),f=at-i,pose=blend(small?PHONE:POSE,at),t=S.time;
if(!calm)for(const e of readers){const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)e.style.setProperty('--read',clamp((innerHeight*.93-r.top)/(innerHeight*.82)).toFixed(3))}
gl.disable(gl.BLEND);gl.useProgram(sky.p);gl.bindVertexArray(empty);gl.uniform2f(sky.u.size,w,h);gl.uniform1f(sky.u.time,t);gl.uniform3fv(sky.u.c,flow(SKY,at,8,9));gl.drawArrays(gl.TRIANGLES,0,3);
born=Math.min(1,born+1/150);const intro=born<1&&at<.02,m=intro?ease(0,1,born):f;
gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gpu[intro?SHAPES.length:i]);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,gpu[intro?0:i+1]);gl.vertexAttribPointer(1,3,gl.FLOAT,false,0,0);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(dots.p);const u=dots.u,wide=Math.min(1,A/1.6);
gl.uniform1f(u.mixv,m);gl.uniform1f(u.time,t);gl.uniform1f(u.aspect,A);gl.uniform1f(u.zoom,pose[2]*(small?1:wide));gl.uniform1f(u.px,h/(small?300:330));
const spin=i===9||i===10?Math.max(0,1-Math.abs(at-10))*t*.12:0;gl.uniform2f(u.turn,pose[3]+Math.sin(t*.35)*.13+mx*.16+spin,pose[4]-my*.09);gl.uniform2f(u.move,pose[0]*A*.86,pose[1]+past(steps)*ease(10.4,11,at)*ease(12,11.4,at));
gl.uniform3fv(u.k,blend(DOT,at));gl.uniform1f(u.soft,small?1-.72*Math.max(0,1-Math.abs(at-10)):1);gl.uniform1f(u.ink,ease(8.4,8.8,at)-ease(9.2,9.6,at));gl.drawArrays(gl.POINTS,0,N)});
`;
export const morph = page('11Hopem · Dönüşen 11', css, body, js);
