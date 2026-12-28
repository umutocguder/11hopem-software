/** Işık geçidi: the visitor moves through a hall of light bars. Every pair is an 11, every gate holds one thing we do. */
import { actions, clientRow, closing, each, faq, footer, NOISE, offers, offices, page, productGrid, productLead, tr } from './kit.ts';

const css = `section{position:relative;padding:24vh var(--gut)}
.hall{height:1150vh;padding:0}.stage{position:sticky;top:0;height:100vh;overflow:clip;perspective:900px;perspective-origin:50% 46%}
.gate{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;text-align:center;padding:90px var(--gut) 60px;will-change:transform,opacity;backface-visibility:hidden}.gate h3{font-size:clamp(2.3rem,5.6vw,5.2rem);letter-spacing:-.035em;line-height:1.04;max-width:15ch}.gate .lead{max-width:40ch;font-size:clamp(1.1rem,1.6vw,1.45rem)}.gate h1{max-width:11ch}.gate .actions{justify-content:center}
.calm .hall,.flat .hall{height:auto}.calm .stage,.flat .stage{position:static;height:auto;perspective:none}.calm .gate,.flat .gate{position:static;min-height:80vh}
.wide h2{margin-bottom:clamp(36px,5vw,72px)}.wide{padding-block:46vh}.own{padding-block:48vh 24vh}.own h2,.own .lead{text-align:center;margin-inline:auto}.own .lead{margin:1rem auto 3rem}
.moves .in{opacity:0;transform:perspective(900px) translateZ(-420px);filter:blur(10px);transition:opacity .9s var(--ease),filter .9s var(--ease),transform 1.4s var(--ease)}.moves .in.seen{opacity:1;filter:none;transform:none}
.steps ol{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(24px,4vw,64px)}.steps h2{margin-bottom:3.5rem}.steps h3{font-size:1.7rem;margin-bottom:.7rem}
.ask{display:grid;grid-template-columns:1fr 1.25fr;gap:clamp(32px,6vw,110px);align-items:start}
.end{min-height:150vh;padding-block:30vh 10vh;display:flex;flex-direction:column;justify-content:space-between;gap:16vh}.end>div{display:grid;justify-items:center;text-align:center}.end .actions{justify-content:center}
@media(max-width:860px){.hall{height:960vh}.steps ol,.ask{grid-template-columns:1fr}}`;

const body = `<section class="hall dark" data-scene id="neler"><div class="stage"><div class="gate"><h1>${tr.hero.title}</h1><p class="lead">${tr.hero.lead}</p>${actions}</div>
<h2 class="sr">${tr.offer.title}</h2>${each(offers, (o) => `<div class="gate"><h3>${o.title}</h3><p class="lead">${o.text}</p></div>`)}</div></section>
<section class="wide light" data-scene id="isler"><h2 class="in">${tr.work.clients}</h2>${clientRow}</section>
<section class="own dark" data-scene><h2 class="in">${tr.work.own}</h2><p class="lead">${productLead}</p>${productGrid}</section>
<section class="steps dark" data-scene id="nasil"><h2 class="in">${tr.steps.title}</h2><ol>${each(tr.steps.items, (s) => `<li class="in"><h3>${s.title}</h3><p>${s.text}</p></li>`)}</ol></section>
<section class="ask dark" data-scene><h2 class="in">${tr.about.faqTitle}</h2>${faq}</section>
<section class="end dark" data-scene id="ofisler"><div class="in">${closing}</div>${offices}</section>${footer.replace('<footer>', '<footer class="dark">')}`;

const js = `
const view=make(FULL,\`uniform vec2 size,look;uniform float time,go,flood,open_,dim,veil;uniform vec3 c[4];out vec4 o;${NOISE}
const float STEP=7.;
vec3 tone(float id){float k=fract(id*.137+.08*sin(id));return k<.5?mix(c[1],c[2],k*2.):mix(c[2],c[3],k*2.-1.);}
float bar(vec2 p,float half_){vec2 q=abs(p-vec2(0,half_-1.))-vec2(.085,half_-.085);return length(max(q,0.))+min(max(q.x,q.y),0.)-.085;}
vec3 lights(vec3 ro,vec3 rd,float rough,float stop_){vec3 sum=vec3(0);float first=floor(ro.z/STEP)+1.;for(int i=0;i<13;i++){float id=first+float(i),z=id*STEP,t=(z-ro.z)/rd.z;vec2 h=ro.xy+rd.xy*t;float dist=z-ro.z;if(t>stop_)break;float w=3.2+.25*sin(id*2.4)+open_;
float a=bar(h-vec2(-w,0),2.1),b=bar(h-vec2(w,0),2.1+.0*id),d=min(a,b),soft=.012+dist*.0016+rough*(.05+.05*abs(h.y+1.));
float core=smoothstep(soft,-soft,d),glow=.055/(.03+max(d,0.)*max(d,0.)*(2.4+rough*1.5)+max(d,0.)*.35);float fade=exp(-dist*.075)*1.35*smoothstep(.0,3.2,dist);
float beat=.82+.18*sin(time*1.1-id*1.7);sum+=(tone(id)*glow*.5*beat+mix(tone(id),vec3(1),.12+.72*exp(-dist*.07))*core*2.1*(1.-rough*.55))*fade;}return sum;}
void main(){vec2 p=(gl_FragCoord.xy*2.-size)/size.y;vec3 ro=vec3(look.x*.5,.12+look.y*.18,go*STEP),rd=normalize(vec3(p.x+look.x*.08,p.y+.02+look.y*.03,1.75));
float tilt=.05*sin(time*.21)+look.x*.03;rd.xy=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*rd.xy;
vec3 end=mix(c[2],c[3],.5+.5*sin(go*.4)),far=mix(c[0],end,.62*exp(-dot(p,p)*1.5)),col=far+c[1]*.22*exp(-abs(p.y+.03)*5.);float stop_=1e4;
if(rd.y<-.0005){float t=(-1.-ro.y)/rd.y;stop_=t;vec3 x=ro+rd*t,r=vec3(rd.x,-rd.y,rd.z);float wave=sin(x.z*5.+sin(x.x*3.))*.0045+sin(x.x*9.+x.z*2.)*.003;r.xy+=wave;vec3 wet=lights(x,normalize(r),1.,1e4)*.62+far*.35;float f=mix(.35,1.,pow(1.-abs(rd.y),3.));col=mix(col,wet*f+c[0]*.4,exp(-t*.012)*.95);}
col+=lights(ro,rd,0.,stop_);
col*=dim*(1.-veil*exp(-p.x*p.x*1.5-p.y*p.y*4.));col=mix(col,mix(mix(vec3(.2,.03,.95),vec3(.95,.12,.6),.5+.35*p.y-.25*p.x),mix(c[2],vec3(1),.72)+.16*c[3]*(1.-p.y*.6)+.1*c[1]*p.x,smoothstep(.45,1.,flood)),smoothstep(0.,.6,flood));
o=vec4(show(col/(1.+.22*max(col.r,max(col.g,col.b))),gl_FragCoord.xy),1);}\`);
const SKY=['#07051a #5a3bff #a06bff #ff7dc4','#07051a #6b7bff #b9a3ff #ffb9d6','#070a24 #3b6bff #7a5fff #4fd6e0','#0a061e #6a2bff #b03fe8 #ff5fa8','#070622 #4a4bff #8a5fff #5fb4ff','#0a0620 #5a2bff #b04fff #ff6fb8'].map(hex);
const LOOP=[...'012345678'].map(i=>['#07051a #4a2bff #8a4bff #ff5fc0','#07051c #6a2bff #c03fff #ff4fa8','#040a24 #1f5bff #2f8dff #3fd0ff','#0c051c #a02bff #ff3fc0 #ff5f9a','#04101f #1f5fff #1fa8ff #2fe0e0','#07061e #4a4bff #7a8bff #c9b0ff','#12051e #c02bd0 #ff3f8a #ff7d8a','#0e061c #8a2bff #ff4f9a #ff8a7a','#07051e #5a4bff #8a6bff #c9a8ff'][i]).map(hex);
const hall=document.querySelector('.hall'),gates=[...hall.querySelectorAll('.gate')],see=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}),{rootMargin:'0px 0px -14% 0px'});document.querySelectorAll('.in').forEach(e=>see.observe(e));
const deep=()=>clamp(-hall.getBoundingClientRect().top/(hall.offsetHeight-innerHeight))*(gates.length-.45);
let d=deep(),born=calm?1:0;
gates.forEach((g,i)=>g.addEventListener('focusin',()=>{if(!calm&&Math.abs(d-i)>.4)scrollTo({top:hall.offsetTop+i/(gates.length-.45)*(hall.offsetHeight-innerHeight)})}));
run((w,h,mx,my)=>{const g=deep();d+=(g-d)*(calm?1:.09);born=Math.min(1,born+1/130);
if(!calm)gates.forEach((e,i)=>{const raw=d-i,r=Math.sign(raw)*ease(.14,.8,Math.abs(raw)),z=raw<0?-r*-1700:r*620,o=raw<0?1-ease(.18,.54,-raw):1-ease(.16,.46,raw),on=o>.01&&Math.abs(raw)<1;e.style.visibility=on?'visible':'hidden';if(on){e.style.transform='translateZ('+z.toFixed(1)+'px)';e.style.opacity=o.toFixed(3);e.style.filter=raw<-.2?'blur('+((-raw-.2)*14).toFixed(1)+'px)':''}});
const at=S.at,far=at>0?gates.length+at*4:0,sky=at<.001?blend(LOOP,Math.min(d,LOOP.length-1.001)):blend([LOOP[8],...SKY.slice(1)],at),u=view.u;
gl.useProgram(view.p);gl.uniform2f(u.size,w,h);gl.uniform1f(u.time,S.time);gl.uniform1f(u.go,d*2+.12+at*4+Math.sin(S.time*.3)*.05-(1-ease(0,1,born))*3);gl.uniform1f(u.flood,ease(.35,.95,at)-ease(1.05,1.65,at));gl.uniform1f(u.open_,(w<h?-1.65:0)+(at>1?Math.min(1,at-1)*(w<h?.4:2.1):0));gl.uniform1f(u.veil,at<1?.62:.45);gl.uniform1f(u.dim,(at>1?.6+.3*ease(4.2,5,at):1)*ease(0,.7,born));gl.uniform2f(u.look,mx,my);gl.uniform3fv(u.c,sky);gl.drawArrays(gl.TRIANGLES,0,3)});
`;
export const gate = page('11Hopem · Işık geçidi', css, body, js);
