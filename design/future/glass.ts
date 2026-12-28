/** Sıvı cam: two columns of liquid glass on pearl light. They bend, melt into one drop, split into three and rebuild the 11. */
import { actions, clientRow, closing, each, faq, footer, NOISE, offers, offices, page, productGrid, productLead, tr } from './kit.ts';

const css = `html{background:#ece7fa}section{position:relative;padding:24vh var(--gut)}h1,h2{font-weight:600}
.hero{min-height:112svh;display:grid;align-content:center;padding-block:0}.hero>div{max-width:min(46rem,52vw)}.hero .lead{font-size:clamp(1.25rem,1.9vw,1.7rem)}
.work{height:560vh;padding-block:0}.work>div{position:sticky;top:0;height:100vh;display:grid;align-content:center}.work ol{display:grid;gap:clamp(2px,.7vh,8px);width:min(100%,56rem)}
.work li{opacity:.55;transition:opacity .5s,transform .9s var(--ease)}.work h3{font-size:clamp(1.5rem,3.35vw,3.1rem);font-weight:600;letter-spacing:-.03em;line-height:1.12}.work li>div{display:grid;grid-template-rows:0fr;transition:grid-template-rows .8s var(--ease),opacity .5s;opacity:0}.work li p{overflow:hidden;min-height:0;max-width:44ch}.work li p::before{content:'';display:block;height:10px}.work li p::after{content:'';display:block;height:18px}
.work .on{opacity:1;transform:translateX(clamp(0px,1.4vw,24px))}.work .on>div{grid-template-rows:1fr;opacity:1}
.calm .work,.flat .work{height:auto;padding-block:20vh}.calm .work>div,.flat .work>div{position:static;height:auto}.calm .work li,.flat .work li{opacity:1;transform:none}.calm .work li>div,.flat .work li>div{grid-template-rows:1fr;opacity:1}
.moves .in{opacity:0;filter:blur(18px);transform:translateY(46px) scale(.97);transition:opacity 1.1s var(--ease),filter 1.1s var(--ease),transform 1.3s var(--ease)}.moves .in.seen{opacity:1;filter:none;transform:none}
.wide{padding-block:46vh}.wide h2{margin-bottom:clamp(36px,5vw,72px)}.wide .lead{margin:-2rem 0 3rem}.half{width:min(100%,52vw)}
.steps{padding-top:58vh;min-height:118vh;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:18vh}.steps h2{margin-bottom:3rem}.steps ol{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(24px,4vw,64px)}.steps h3{font-size:1.7rem;font-weight:600;margin-bottom:.7rem}
.ask{display:grid;grid-template-columns:1fr 1.25fr;gap:clamp(32px,6vw,110px);align-items:start}
.end{min-height:150vh;display:flex;flex-direction:column;justify-content:space-between;padding-block:28vh 10vh}.end>div{max-width:min(46rem,58vw)}
.end .offices{width:min(100%,60vw)}@media(max-width:860px){.hero>div,.end>div,.half,.end .offices{max-width:none;width:auto}.hero{align-content:end;padding-bottom:7vh;min-height:100svh}.work>div{align-content:end;padding-bottom:5vh}.work{height:480vh}.steps ol,.ask{grid-template-columns:1fr}.end{padding-top:58vh;gap:12vh}}`;

const body = `<section class="hero light" data-scene><div class="in"><h1>${tr.hero.title}</h1><p class="lead">${tr.hero.lead}</p>${actions}</div></section>
<section class="work light" data-scene id="neler"><div><h2 class="sr">${tr.offer.title}</h2><ol>${each(offers, (o) => `<li><h3>${o.title}</h3><div><p>${o.text}</p></div></li>`)}</ol></div></section>
<section class="wide light" data-scene id="isler"><h2 class="in">${tr.work.clients}</h2>${clientRow}</section>
<section class="wide dark" data-scene><h2 class="in">${tr.work.own}</h2><p class="lead">${productLead}</p><div class="half">${productGrid}</div></section>
<section class="steps dark" data-scene id="nasil"><h2 class="in">${tr.steps.title}</h2><ol>${each(tr.steps.items, (s) => `<li class="in"><h3>${s.title}</h3><p>${s.text}</p></li>`)}</ol></section>
<section class="ask dark" data-scene><h2 class="in">${tr.about.faqTitle}</h2>${faq}</section>
<section class="end dark" data-scene id="ofisler"><div class="in">${closing}</div>${offices}</section>${footer.replace('<footer>', '<footer class="dark">')}`;

const js = `
const view=make(FULL,\`uniform vec2 size,look;uniform float time,s[12];uniform vec3 c[5];out vec4 o;${NOISE}
#define GAP s[0]
#define TALL s[1]
#define WIDE s[2]
#define TWIST s[3]
#define BALL s[4]
#define MELT s[5]
#define THIRD s[6]
#define SPIN s[7]
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float bar(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float join(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float map(vec3 p){p.xz=rot(TWIST*p.y+SPIN)*p.xz;
float wob=.022*sin(p.y*3.1+time*.9)*sin(p.x*4.+time*.6)+.018*sin(p.z*5.-time*.7);
vec3 b=vec3(WIDE,TALL,WIDE*.8);float r=.1;
vec3 l=p+vec3(GAP,0,0),m=p-vec3(GAP,0,0);float up=.12*sin(time*.6)*BALL;l.y+=up;m.y-=up;
float a=mix(bar(l,b,r),length(l)-WIDE*1.75,BALL),d=mix(bar(m,b,r),length(m)-WIDE*2.05,BALL),v=join(a,d,.02+MELT);
if(THIRD>.01)v=join(v,length(p-vec3(0,up,0))-WIDE*1.9*THIRD,.02+MELT);return v+wob;}
vec3 norm(vec3 p){vec2 e=vec2(.0025,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
vec3 back(vec2 p){float a=size.x/size.y;vec2 q=p+.3*vec2(sin(p.y*1.5+time*.16),cos(p.x*1.3-time*.12));
vec3 k=mix(c[0],c[1],smoothstep(1.8,.0,length(q-vec2(a*.55,.2))));k=mix(k,c[2],.9*smoothstep(1.35,.0,length(q-vec2(-a*.6+.2*sin(time*.13),1.))));k=mix(k,c[3],.85*smoothstep(1.3,.0,length(q-vec2(a*.9,-1.+.1*cos(time*.2)))));return mix(k,c[1],.35*smoothstep(1.2,0.,length(q-vec2(-a,-1.))));}
vec3 room(vec3 d){vec3 k=back(d.xy*1.25+vec2(d.z*.3,0));float strip=smoothstep(.16,.0,abs(d.x*.8+d.y*.35-.42))+.7*smoothstep(.09,.0,abs(d.x*.9-d.y*.2+.62));k+=c[4]*strip*1.5;k+=c[4]*smoothstep(.55,1.,d.y)*.9;return k*mix(.62,1.12,smoothstep(-1.,.7,d.y));}
void main(){vec2 p=(gl_FragCoord.xy*2.-size)/size.y,f=p;vec3 col=back(p);f-=vec2(s[8]*size.x/size.y,s[9]);
vec3 ro=vec3(0,0,5.2),rd=normalize(vec3(f/s[10],-3.1));mat2 rx=rot(look.y+s[11]),ry=rot(look.x);ro.yz=rx*ro.yz;rd.yz=rx*rd.yz;ro.xz=ry*ro.xz;rd.xz=ry*rd.xz;
float b=dot(ro,rd),q=b*b-dot(ro,ro)+4.6;if(q>0.){float t=max(0.,-b-sqrt(q)),far=-b+sqrt(q),d=1.,near=1e3;for(int i=0;i<64&&t<far;i++){d=map(ro+rd*t);near=min(near,d);if(d<.0012)break;t+=d*.82;}
if(d<.004){vec3 x=ro+rd*t,n=norm(x);float face=max(dot(-rd,n),0.),fr=.05+.95*pow(1.-face,4.2);
vec3 inside=refract(rd,n,.76),y=x-n*.02;float w=0.;for(int i=0;i<22;i++){float e=-map(y+inside*w);if(e<.002)break;w+=max(e,.014);}y+=inside*w;vec3 m=-norm(y);
vec3 light;for(int i=0;i<3;i++){vec3 g=refract(inside,m,1.24+.05*float(i));if(dot(g,g)<.1)g=reflect(inside,m);light[i]=room(g)[i];}
vec3 film=.5+.5*cos(6.283*(vec3(0,.33,.62)+face*1.15+w*.5+x.y*.16+time*.03));vec3 tint=mix(vec3(1),c[1]*1.25+.12,clamp(w*.55,0.,.6));
vec3 g=light*tint*1.04;g=mix(g,g*(.72+.62*film),.42);g=mix(g,room(reflect(rd,n))+c[4]*.12,fr);g+=c[4]*pow(max(dot(reflect(rd,n),normalize(vec3(-.45,.75,.6))),0.),70.)*2.2;col=g;}
else col=mix(col,col*.9,.5*exp(-near*9.));}
o=vec4(show(col,gl_FragCoord.xy),1);}\`);
const SKY=['#f6f1ff #cdbcff #ffe3ee #bfe0ff #ffffff','#f3f4ff #b9c4ff #ffdfe8 #c3f0ee #ffffff','#fbf6ff #e0d3ff #fff0e4 #d6e6ff #ffffff','#130b2c #5a35c4 #1b1a62 #d070b4 #f1e8ff','#0e0c2c #3447c8 #41208a #45b9d0 #e8f2ff','#120b2a #4a2ba6 #1c1658 #9a55c8 #efe6ff','#140b2c #6a3bd0 #2a1a70 #ff9c9c #fff2ea'].map(hex);
/* gap tall wide twist ball melt third spin | x y zoom tilt */
const wide=[[.4,1.25,.24,0,0,.02,0,-.35,.52,0,.92,0],[.34,1.3,.22,1.5,0,.2,0,.9,.64,0,.94,.1],[1.5,.5,.3,0,1,.1,1,0,.0,-.86,.55,0],[.62,.6,.36,.4,1,.75,.8,.6,.8,.02,.78,0],[1.42,.4,.3,0,1,.12,1.15,0,0,.36,.78,0],[.3,1.35,.2,2.6,0,.4,0,2.2,-.72,-.5,.8,.2],[.4,1.25,.24,0,0,.02,0,-.35,.6,.12,.9,0]];
const tall=wide.map((p,i)=>{const q=[...p];q[8]=0;q[9]=[.42,.62,-.6,-.92,.62,-.8,.42][i];q[10]=[.5,.36,.34,.34,.33,.27,.42][i];return q});
const list=document.querySelector('.work'),rows=[...list.querySelectorAll('li')],show=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}),{rootMargin:'0px 0px -12% 0px'});document.querySelectorAll('.in').forEach(e=>show.observe(e));
const row=()=>{const r=list.getBoundingClientRect(),k=clamp(Math.floor(-r.top/(r.height-innerHeight)*rows.length),0,rows.length-1);rows.forEach((e,i)=>e.classList.toggle('on',i===k));return clamp(-r.top/(r.height-innerHeight))};const steps=document.querySelector('.steps'),end=document.querySelector('.end');let bend=0,born=calm?1:0;
run((w,h,mx,my)=>{const small=innerWidth<860,p=blend(small?tall:wide,S.at),A=w/h,t=S.time,k=row();bend+=(k-bend)*.06;const inWork=Math.max(0,1-Math.abs(S.at-1));p[3]+=inWork*Math.sin(bend*9)*1.3;p[7]+=inWork*bend*5;born=Math.min(1,born+1/110);const up=1-ease(0,1,born);p[0]+=up*1.3;p[4]=Math.max(p[4],up);p[7]+=Math.sin(t*.3)*.18;
p[9]+=past(steps)*ease(3.4,4,S.at)*ease(5,4.4,S.at);if(small){const e=ease(5.1,5.7,S.at);p[9]+=(1-2*(end.getBoundingClientRect().top/innerHeight+.33)-p[9])*e}else p[10]*=Math.min(1,A/1.6);
gl.useProgram(view.p);gl.uniform2f(view.u.size,w,h);gl.uniform1f(view.u.time,t);gl.uniform2f(view.u.look,mx*.22,-my*.12);gl.uniform1fv(view.u.s,p);gl.uniform3fv(view.u.c,flow(SKY,S.at,2));gl.drawArrays(gl.TRIANGLES,0,3)});
`;
export const glass = page('11Hopem · Sıvı cam', css, body, js, 0.36);
