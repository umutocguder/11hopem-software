// Created by 11Hopem
(() => {
const BARS = [[21,105,141],[39,184,225],[39,269,305],[39,31,56],[39,68,150],[57,164,323],[57,24,134],[75,143,350],[75,19,119],[93,138,389],[93,22,102],[111,138,402],[111,26,97],[129,137,401],[129,57,96],[147,136,401],[147,65,95],[165,130,406],[183,88,419],[201,84,432],[219,86,436],[237,87,432],[255,89,411],[273,90,401],[291,90,402],[309,77,403],[327,65,411],[345,52,426],[363,43,440],[381,37,438],[399,32,437],[417,27,435],[435,26,433],[453,26,422],[471,26,403],[489,25,395],[507,26,401],[525,35,408],[543,45,405],[561,54,458],[579,64,439],[597,73,396],[615,80,402],[633,86,396],[651,92,390],[669,99,386],[687,100,394],[705,97,398],[723,94,398],[741,91,397],[759,94,390],[777,96,382],[795,92,375],[813,82,372],[831,71,373],[849,61,370],[867,59,367],[885,58,363],[903,58,357],[921,66,351],[939,78,354],[957,90,357],[975,155,359],[993,163,205],[993,231,373],[1011,175,196],[1011,342,372]];
const CITIES = [[187,104],[383,175],[367,318]];
// Created by 11Hopem
// The build puts BARS (the country as upright bars) and CITIES (its three offices) in front of this file.
// The logo film opens the page and stays pinned while its letters break into points of light from right to left. The first 1
// goes last and becomes the 1 that stays; next to it stands the work each [data-scene] section describes.
// Without WebGL 2 or this script the sections keep their own backgrounds, so the page still reads as text.
const root = document.documentElement;
const canvas = document.getElementById('scene');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rtl = root.dir === 'rtl';
const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, failIfMajorPerformanceCaveat: true });

const TAU = Math.PI * 2;
const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
const ease = (from, to, x) => { const t = clamp((x - from) / (to - from)); return t * t * (3 - 2 * t); };
const hex = (colours) => colours.split(' ').flatMap((c) => [1, 3, 5].map((i) => (parseInt(c.slice(i, i + 2), 16) / 255) ** 2.2));
const blend = (list, at) => {
  const i = Math.min(Math.floor(at), list.length - 2);
  return list[i].map((a, k) => a + (list[i + 1][k] - a) * (at - i));
};

/* ---------- Where the visitor is: 2.5 is halfway from the third scene to the fourth ---------- */
const scenes = [...document.querySelectorAll('[data-scene]')];
const steps = document.querySelector('.steps');
const pin = document.querySelector('.pin');
let edges = [];
let goal = 0;
const aim = () => {
  const middle = scrollY + innerHeight / 2;
  // The first change is longer: it starts with the scroll and ends when the pinned opening has left.
  goal = edges.reduce((sum, edge, i) => sum + (i || calm ? ease(edge - innerHeight * 0.32, edge + innerHeight * 0.32, middle)
    : clamp((middle - edge) / innerHeight / 1.3 + 0.97)), 0);
  root.classList.toggle('on-light', scenes[Math.round(goal)].classList.contains('light'));
};
const measure = () => {
  pin.style.top = `${Math.min(0, innerHeight - pin.offsetHeight)}px`; // taller than the screen: its end is shown first
  edges = scenes.slice(1).map((scene) => scene.getBoundingClientRect().top + scrollY);
  aim();
};
addEventListener('scroll', aim, { passive: true });
new ResizeObserver(measure).observe(document.body);
addEventListener('resize', measure);
measure();

/* ---------- Colours and places, one line for each scene ---------- */
const CLIENTS = 9;
const PRODUCTS = 10;
const STEPS = 11;
const SKY = [
  '#0f0922 #2f1f7a #1b1147 #7a3fb0', // 11
  '#0f0922 #3a2196 #1a1450 #b0519f', // artificial intelligence
  '#0b1030 #1f3f9e #241a63 #3aa0c8', // website
  '#120a2c #4b2aa8 #15235e #d0649c', // phone
  '#0a1230 #16458f #2a1c6a #37b3b0', // business program
  '#130a2e #5a2bb0 #1a1f66 #4f8fe0', // connected systems
  '#1a0a30 #7a2f9a #2a1a6e #ea7d8f', // social media
  '#0d1030 #2b3bb0 #35206e #f0a56a', // guidance
  '#0c0a24 #2a2380 #101c50 #6a5be0', // consulting
  '#efeafa #d3c6fb #ffe6ee #bcd8ff', // clients
  '#100a28 #35208c #0f1a4c #9a54c4', // own products
  '#0c0f2e #22409c #301c70 #3f97b0', // how we work
  '#0e0a24 #2b1f74 #151046 #7f4fc0', // questions
  '#0a0d28 #1d2f86 #221558 #5a8df0', // offices
  '#120b26 #4a2ba6 #1d1454 #d873b0', // 11 again
].map(hex);
// On a phone the text stands on the brightest corner of the sky, so that corner is darker there.
if (innerWidth < 860) SKY.forEach((sky, i) => { if (i !== CLIENTS) for (const k of [9, 10, 11]) sky[k] *= 0.4; });
const VIVID = hex('#4a1fff #a63dff #ff4fb4 #3f8bff');
const DOT = [
  '#b9b3d0 #e4e1ee #ffffff', '#6f7bff #c9b0ff #ffd9f0', '#4fa8ff #a9d4ff #ffffff', '#a06bff #ff9ed0 #ffe9d6', '#2fd0c8 #9fe6ff #ffffff',
  '#7a6bff #8fc4ff #ffffff', '#ff7d9e #ffb6c9 #fff0e6', '#ffa05a #ffd9a0 #ffffff', '#6b7bff #b9b3ff #ffffff', '#7a5fd8 #4a3b9c #2b2147',
  '#8a6bff #d3b8ff #ffffff', '#4fb6e6 #a9c4ff #ffffff', '#6b52d6 #a994ff #e6dcff', '#4f7bff #a9b8ff #ffffff', '#9a7bff #e2c9ff #ffffff',
].map(hex);
/** Between a light and a dark scene the sky passes through vivid violet; a straight blend would turn grey. */
const skyAt = (at) => {
  const i = Math.min(Math.floor(at), SKY.length - 2);
  return i === CLIENTS - 1 || i === CLIENTS ? blend([SKY[i], VIVID, SKY[i + 1]], (at - i) * 2) : blend(SKY, at);
};

/* across, up, size, turn, tilt. The text stands on the other side, so Arabic mirrors "across". */
const WIDE = [
  [], // the film itself
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((i) => ((i % 2 === 1) !== rtl ? [-0.66, 0, 0.6, 0.42, 0.1] : [0.5, 0, 0.6, -0.42, 0.1])),
  [0, -0.1, 1, 0, 0.34],
  [0.86, 0, 0.58, 0, 0.2],
  [0, 0.17, 0.68, 0, 0.05],
  [0, -0.1, 1, 0.2, 0.42],
  [0, 0.26, 0.78, 0, -0.42],
  [0.66, 0, 0.8, -0.35, 0.05],
];
if (rtl) for (const i of [PRODUCTS, 14]) WIDE[i][0] *= -1;
const NARROW = [
  [],
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((i) => [-0.15, 0.42, 0.33, i % 2 ? 0.34 : -0.34, 0.1]),
  [0, -0.35, 0.8, 0, 0.34],
  [0, 0.42, 0.5, 0, 0.2],
  [0, 0.42, 0.235, 0, 0.05],
  [0, -0.4, 0.8, 0.16, 0.42],
  [0, 0.38, 0.27, 0, -0.42],
  [0, 0.42, 0.4, -0.28, 0.05],
];
if (rtl) NARROW[STEPS][0] = 0.12;

/* ---------- Shapes: each function returns one random point of its shape ---------- */
let seed = 7;
const random = () => { seed = (seed * 1664525 + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
const spread = () => (random() + random() + random() - 1.5) * 0.8;
const pick = (list) => list[Math.floor(random() * list.length)];
const ball = (x, y, z, r) => {
  const a = random() * TAU, c = random() * 2 - 1, s = Math.sqrt(1 - c * c);
  return [x + r * s * Math.cos(a), y + r * c, z + r * s * Math.sin(a)];
};
/** The surface of a box; `line` is the share of the points that lie on its edges. */
const box = (x, y, z, w, h, d, line = 0.45) => {
  const p = [random() - 0.5, random() - 0.5, random() - 0.5], q = random() * (h * d + w * d + w * h), k = q < h * d ? 0 : q < h * d + w * d ? 1 : 2;
  p[k] = random() < 0.5 ? -0.5 : 0.5;
  if (random() < line) p[(k + 1) % 3] = random() < 0.5 ? -0.5 : 0.5;
  return [x + p[0] * w, y + p[1] * h, z + p[2] * d];
};
const path = (points, thick) => {
  let total = 0;
  const parts = points.slice(1).map((b, i) => {
    const a = points[i], length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    total += length;
    return [a, b, length];
  });
  let q = random() * total;
  for (const [a, b, length] of parts) {
    if (q <= length) {
      const f = q / length;
      return [a[0] + (b[0] - a[0]) * f + spread() * thick, a[1] + (b[1] - a[1]) * f + spread() * thick, spread() * thick * 2];
    }
    q -= length;
  }
  return [...points[0], 0];
};
const frame = (x, y, w, h, r, thick, z = 0) => {
  const points = [];
  for (const [cx, cy, a] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) {
    for (let i = 0; i <= 8; i++) {
      const q = ((a + i / 8) * TAU) / 4;
      points.push([x + cx * (w / 2 - r) + Math.cos(q) * r, y + cy * (h / 2 - r) + Math.sin(q) * r]);
    }
  }
  const p = path([...points, points[0]], thick);
  p[2] += z;
  return p;
};
const ring = (x, y, z, r, thick, tilt) => {
  const a = random() * TAU, b = random() * TAU, c = r + Math.cos(b) * thick, p = [Math.cos(a) * c, Math.sin(a) * c, Math.sin(b) * thick];
  return [x + p[0], y + p[1] * Math.cos(tilt) - p[2] * Math.sin(tilt), z + p[1] * Math.sin(tilt) + p[2] * Math.cos(tilt)];
};
const waves = (y, height) => {
  const x = (random() * 2 - 1) * 3.2, z = (random() * 2 - 1) * 2.2;
  return [x, y + (Math.sin(x * 1.7 + z) * 0.16 + Math.cos(z * 2.1 - x * 0.8) * 0.13) * height, z - 0.4];
};
const side = (z) => (random() < 0.5 ? z : -z);
const one = () => box(-0.86, 0, 0, 0.3, 1.9, 0.3);
const eleven = () => { const p = random() < 0.5 ? one() : box(-0.3, 0, 0, 0.3, 1.9, 0.3); p[0] += 0.58; return p; };
/** The finished logo of the film, so the points take over exactly where the letters stand. */
const film = document.querySelector('.film');
const logo = (() => {
  const { x, y, width, height } = film.viewBox.baseVal, { a, d, e, f } = film.querySelector('g').transform.baseVal.consolidate().matrix;
  const ink = new OffscreenCanvas(width, height).getContext('2d');
  ink.setTransform(a, 0, 0, d, e - x, f - y);
  ink.lineWidth = 40;
  for (const line of film.querySelectorAll('g path')) ink.stroke(new Path2D(line.getAttribute('d')));
  for (const bar of film.querySelectorAll('g polygon')) ink.fill(new Path2D(`M${bar.getAttribute('points')}Z`));
  const { data } = ink.getImageData(0, 0, width, height), first = [], rest = [], gap = 50 * a + e - x; // between the two 1s
  for (let i = 0; i < width * height; i++) if (data[i * 4 + 3] > 127) (i % width < gap ? first : rest).push(i);
  return (n) => {
    const i = pick(n % 4 ? rest : first); // every fourth point belongs to the 1 that stays, here and in the next scenes
    return [((i % width) + random() - width / 2) / (height / 2), 1 - (Math.floor(i / width) + random()) / (height / 2), 0];
  };
})();
const X = 0.42; // the middle of whatever the second 1 has become
const products = document.querySelectorAll('.projects li').length;
const hubs = Array.from({ length: products }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / products, a = i * 2.39996, s = Math.sqrt(1 - y * y);
  return [Math.cos(a) * s * 1.15, y * 1.15, Math.sin(a) * s * 1.15];
});

const star = () => {
  const p = ball(0, 0, 0, 1), f = p.reduce((sum, v) => sum + Math.abs(v) ** 0.62, 0) ** (-1 / 0.62) * (random() < 0.7 ? 1 : random() ** 0.4);
  return random() < 0.86 ? [X + p[0] * f, p[1] * f * 1.05, p[2] * f * 0.9] : [X + 0.72 + p[0] * f * 0.3, 0.72 + p[1] * f * 0.3, p[2] * f * 0.3];
};
const website = () => {
  const q = random();
  if (q < 0.34) return frame(X + 0.1, 0, 1.7, 1.36, 0.12, 0.02, side(0.06));
  if (q < 0.42) return [X + 0.1 + (random() - 0.5) * 1.7, 0.42 + spread() * 0.015, spread() * 0.05];
  if (q < 0.47) return ball(X - 0.6 + pick([0, 1, 2]) * 0.13, 0.55, 0, 0.035);
  if (q < 0.68) return box(X - 0.32, -0.1, 0.1, 0.66, 0.74, 0.06, 0.3);
  if (q < 0.86) return box(X + 0.46, pick([0.12, -0.3]), 0.1, 0.66, 0.32, 0.06, 0.3);
  return [X - 0.62 + random() * pick([1.4, 0.9]), -0.56, 0.05 + spread() * 0.02];
};
const phone = () => {
  const q = random();
  if (q < 0.42) return frame(X, 0, 0.98, 1.9, 0.17, 0.02, side(0.08));
  if (q < 0.47) return [X + (random() - 0.5) * 0.26, 0.8, 0.08];
  if (q < 0.52) return [X + (random() - 0.5) * 0.34, -0.82, 0.08];
  return box(X - 0.27 + pick([0, 1, 2]) * 0.27, 0.5 - pick([0, 1, 2, 3]) * 0.29, 0.14, 0.19, 0.19, 0.05, 0.25);
};
const blocks = () => {
  const [across, up, back] = pick([[0, -0.62, 0], [0, -0.62, 1], [1, -0.62, 0], [0, 0, 0], [1, -0.62, 1], [0, 0, 1], [0, 0.62, 0]]);
  return box(X - 0.28 + across * 0.6, up - 0.02, 0.3 - back * 0.6, 0.54, 0.54, 0.54, 0.62);
};
const links = () => (random() < 0.5 ? ring(X - 0.28, 0.2, 0, 0.52, 0.11, 0.5) : ring(X + 0.3, -0.2, 0, 0.52, 0.11, -0.95));
const chat = () => {
  const q = random();
  if (q < 0.43) return frame(X - 0.05, 0.26, 1.5, 0.98, 0.26, 0.022, side(0.07));
  if (q < 0.5) return path([[X - 0.5, -0.2], [X - 0.56, -0.52], [X - 0.16, -0.23]], 0.022);
  if (q < 0.68) return ball(X - 0.42 + pick([0, 1, 2]) * 0.37, 0.26, 0, 0.1);
  if (q < 0.9) return frame(X + 0.42, -0.62, 0.92, 0.5, 0.2, 0.02, 0.3);
  return [X + 0.12 + random() * 0.6, -0.62 + side(0.07), 0.3];
};
const compass = () => {
  const q = random();
  if (q < 0.5) return ring(X, 0, 0, 0.94, 0.07, 0);
  if (q < 0.58) { const a = (pick([0, 1, 2, 3]) * TAU) / 4, d = 0.7 + random() * 0.12; return [X + Math.cos(a) * d, Math.sin(a) * d, spread() * 0.04]; }
  const p = ball(0, 0, 0, 1), l = Math.abs(p[0]) + Math.abs(p[1]) + Math.abs(p[2]), x = (p[0] / l) * 0.19, y = (p[1] / l) * 0.68;
  return [X + x * Math.cos(0.7) + y * Math.sin(0.7), y * Math.cos(0.7) - x * Math.sin(0.7), (p[2] / l) * 0.15];
};
const code = () => {
  const q = random();
  const p = q < 0.37 ? path([[X - 0.35, 0.55], [X - 0.85, 0], [X - 0.35, -0.55]], 0.05)
    : q < 0.74 ? path([[X + 0.4, 0.55], [X + 0.9, 0], [X + 0.4, -0.55]], 0.05) : path([[X - 0.12, -0.72], [X + 0.17, 0.72]], 0.05);
  p[2] += side(0.12);
  return p;
};
const globe = () => (random() < 0.62 ? ball(...pick(hubs), 0.075) : ball(0, 0, 0, 1.15));
const stages = () => {
  const k = pick([0, 1, 2]);
  if (random() < 0.1) return [-1.35 + random() * 2.6, 0.44 + spread() * 0.02, spread() * 0.03];
  return ball((rtl ? 2 - k : k) * 1.3 - 1.35, 0.42 + k * 0.05, 0, [0.3, 0.42, 0.56][k] * (random() < 0.6 ? 1 : random() ** 0.3));
};
const country = () => {
  if (random() < 0.17) {
    const [x, y] = pick(CITIES), a = random() * TAU;
    return [(x - 525) / 330 + Math.cos(a) * 0.028, (240 - y) / 330, 0.02 + random() ** 2 * 0.75];
  }
  const a = pick(BARS), b = pick(BARS), [x, top, bottom] = a[2] - a[1] > b[2] - b[1] || random() < 0.35 ? a : b; // long bars need more points
  return [(x + random() * 12 - 525) / 330, (240 - top - random() * (bottom - top)) / 330, spread() * 0.02];
};
const SHAPES = [logo, star, website, phone, blocks, links, chat, compass, code, () => waves(-0.95, 1.2), globe, stages, () => waves(-0.75, 1.9), country, eleven];

/* ---------- Drawing ---------- */
const HEAD = '#version 300 es\nprecision highp float;\n';
const SKY_VERTEX = 'void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}';
const SKY_PIXEL = `uniform vec2 size;uniform vec3 c[4];uniform float time;out vec4 o;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){
  vec2 p=(gl_FragCoord.xy*2.-size)/size.y;float a=size.x/size.y;
  vec2 q=p+.25*vec2(sin(p.y*1.4+time*.17),cos(p.x*1.2-time*.13));
  vec3 k=mix(c[0],c[1],smoothstep(1.9,.0,length(q-vec2(a*.62,-.35)*(1.+.1*sin(time*.2)))));
  k=mix(k,c[2],.85*smoothstep(1.5,.0,length(q-vec2(-a*.75+.3*sin(time*.11),.95))));
  k=mix(k,c[3],.8*smoothstep(1.15,.0,length(q-vec2(a*.95,-1.05+.12*cos(time*.15)))));
  o=vec4(pow(clamp(k,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/120.,1); // the grain hides colour bands
}`;
const DOT_VERTEX = `layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec4 r;
uniform float turnInto,time,aspect,zoom,px,ink,strength;uniform vec2 turn,move,screen;uniform vec4 film;uniform vec3 k[3];out vec4 v;
float sweep(float x){return .03+.5*(1.-x);} // when the front reaches x, 0 left to 1 right
mat2 rot(float x){float c=cos(x),s=sin(x);return mat2(c,s,-s,c);}
void main(){
  float t=film.w>0.?1.:clamp(turnInto*1.55-r.x*.55,0.,1.);t=t*t*(3.-2.*t);
  vec3 p=mix(a,b,t);
  p+=2.*t*(1.-t)*vec3(sin(r.y*40.+p.y*3.+time*.6),cos(r.z*40.+p.x*3.),sin(r.w*40.+time*.7));
  p+=.011*vec3(sin(time*1.1+r.y*60.),cos(time*.9+r.z*60.),sin(time+r.w*60.));
  if(r.w>.985)p+=(r.xyz-.5)*vec3(1.6,1.3,1.6);
  p.xz=rot(turn.x)*p.xz;p.yz=rot(turn.y)*p.yz;
  float z=1./(1.-p.z*.24);
  vec2 at=p.xy*z*zoom+move;float size=z,light=clamp(.55+p.z*.55,.18,1.);
  if(film.w>0.){ // the sweep over the logo; draw() cuts the film at the same place
    bool stays=gl_VertexID%4==0;
    float gone=turnInto-sweep(a.x/film.w*.5+.5);
    t=clamp((gone-(stays?0.:r.x*.1))/.42,0.,1.);t=t*t*t*(t*(t*6.-15.)+10.);
    vec2 drift=vec2(sin(a.y*2.6+a.x*1.3+r.y*1.7),cos(a.x*2.1+r.z*1.7))*.13+(r.yz-.5)*.3;
    at=mix(a.xy*film.x+film.yz,at,t)+drift*sin(t*3.1416)*(stays?.12:1.);
    size=mix(.62,z,t);light=mix(1.,light,t)*smoothstep(-.02,.02,gone);
  }
  gl_Position=vec4(at.x/aspect,at.y*screen.x+screen.y,0,1);
  gl_PointSize=px*(.55+r.x*r.x*1.9)*size*(1.+ink*.7);
  float g=clamp(p.y*.42+.5+p.x*.12,0.,1.);
  v=vec4(g<.5?mix(k[0],k[1],g*2.):mix(k[1],k[2],g*2.-1.),strength*(.35+.65*r.y)*light);
}`;
const DOT_PIXEL = `in vec4 v;uniform float ink;out vec4 o;
void main(){float a=v.a*smoothstep(1.,.15,length(gl_PointCoord-.5)*2.);if(a<.01)discard;o=vec4(pow(v.rgb,vec3(1./2.2))*a,a*ink);}`;
const program = (vertex, pixel) => {
  const p = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, pixel]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, HEAD + source);
    gl.compileShader(shader);
    gl.attachShader(p, shader);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'WebGL program failed');
  const at = {};
  for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) {
    const { name } = gl.getActiveUniform(p, i);
    at[name.replace('[0]', '')] = gl.getUniformLocation(p, name);
  }
  return { p, at };
};
const store = (data) => {
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  return buffer;
};

function start() {
  const count = innerWidth < 860 ? 22000 : 52000;
  const fill = (point) => {
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) data.set(point(i), i * 3);
    return store(data);
  };
  const sky = program(SKY_VERTEX, SKY_PIXEL);
  const dots = program(DOT_VERTEX, DOT_PIXEL);
  const made = [];
  const shape = (i) => (made[i] ??= fill(i > 0 && i < CLIENTS ? (n) => (n % 4 ? SHAPES[i]() : one()) : SHAPES[i]));
  // One shape at a time after the first picture, so the page does not stall while it loads.
  const prepare = () => {
    const next = SHAPES.findIndex((_, i) => !made[i]);
    if (next < 0) return;
    shape(next);
    setTimeout(prepare, 50);
  };
  shape(0); // before intro.js starts to move the letters
  const noise = store(Float32Array.from({ length: count * 4 }, random));
  const empty = gl.createVertexArray();
  const points = gl.createVertexArray();
  gl.bindVertexArray(points);
  for (const i of [0, 1, 2]) gl.enableVertexAttribArray(i);
  gl.bindBuffer(gl.ARRAY_BUFFER, noise);
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);

  const readers = [...document.querySelectorAll('[data-read]')];
  for (const reader of readers) {
    const words = [...reader.querySelectorAll('.w')];
    words.forEach((word, i) => word.style.setProperty('--i', i));
    reader.style.setProperty('--n', words.length);
  }

  let mouseX = 0, mouseY = 0, mx = 0, my = 0;
  addEventListener('pointermove', (e) => { mouseX = (e.clientX / innerWidth) * 2 - 1; mouseY = 1 - (e.clientY / innerHeight) * 2; }, { passive: true });

  if (!calm) root.classList.add('moves');
  measure(); // home.css gives the opening its full height only with .moves, and `at` must start from the right place
  let at = goal, time = 0, last = 0;
  let scale = Math.min(devicePixelRatio, 1.5), spent = 0, frames = 0;

  const draw = (now) => {
    if (gl.isContextLost()) return root.classList.remove('live', 'moves');
    const passed = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (calm) at = Math.round(goal);
    else {
      time += passed;
      at += (goal - at) * (1 - Math.exp(-passed * 5));
      mx += (mouseX - mx) * (1 - Math.exp(-passed * 3));
      my += (mouseY - my) * (1 - Math.exp(-passed * 3));
      spent += passed;
      if (++frames === 45) { // a slow device gets a coarser picture instead of a jerky one
        if (spent / 45 > 1 / 42 && scale > 0.45) scale *= 0.8;
        spent = frames = 0;
      }
      for (const reader of readers) {
        const { top, bottom } = reader.getBoundingClientRect();
        if (bottom > 0 && top < innerHeight) reader.style.setProperty('--read', clamp((innerHeight * 0.93 - top) / (innerHeight * 0.82)).toFixed(3));
      }
    }
    const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);

    gl.disable(gl.BLEND);
    gl.useProgram(sky.p);
    gl.bindVertexArray(empty);
    gl.uniform2f(sky.at.size, w, h);
    gl.uniform1f(sky.at.time, time);
    gl.uniform3fv(sky.at.c, skyAt(at));
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // On a phone the canvas is taller than the screen (home.css, --over); the shapes keep to the screen.
    const place = canvas.getBoundingClientRect(), tall = place.height + 2 * parseFloat(getComputedStyle(canvas).top), share = tall / place.height;
    const narrow = innerWidth < 860, aspect = w / (h * share), i = Math.min(Math.floor(at), SHAPES.length - 2), fit = narrow ? 1 : Math.min(1, aspect / 1.6);
    const pose = blend(narrow ? NARROW : WIDE, Math.max(1, at)), pair = [shape(i), shape(i + 1)];
    const { left, top, width, height } = film.getBoundingClientRect();
    pin.style.setProperty('--cut', clamp(1 - (at - 0.03) / 0.5, -0.1, 1.1));
    pin.style.setProperty('--gone', calm ? 0 : ease(0.12, 0.4, at));
    gl.bindVertexArray(points);
    pair.forEach((buffer, slot) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(slot, 3, gl.FLOAT, false, 0, 0);
    });
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(dots.p);
    const u = dots.at, list = steps.getBoundingClientRect();
    // The three stages scroll away with their text instead of standing behind the section that follows.
    const away = clamp((innerHeight / 2 - list.top - list.height / 2) / innerHeight) * 2 * ease(STEPS - 0.6, STEPS, at) * ease(STEPS + 1, STEPS + 0.4, at);
    const spin = Math.max(0, 1 - Math.abs(at - PRODUCTS)) * time * 0.12;
    gl.uniform1f(u.turnInto, at - i);
    gl.uniform4f(u.film, height / tall, ((left + width / 2) * 2 - canvas.clientWidth) / tall, 1 - (top + height / 2) / tall * 2, i ? 0 : width / height);
    gl.uniform2f(u.screen, share, 1 - (tall / 2 - place.top) / place.height * 2);
    gl.uniform1f(u.time, time);
    gl.uniform1f(u.aspect, aspect);
    gl.uniform1f(u.zoom, pose[2] * fit);
    gl.uniform1f(u.px, h * share / (narrow ? 300 : 330));
    gl.uniform2f(u.turn, pose[3] + Math.sin(time * 0.35) * 0.13 + mx * 0.16 + spin, pose[4] - my * 0.09);
    gl.uniform2f(u.move, pose[0] * aspect * 0.86, pose[1] + away);
    gl.uniform3fv(u.k, blend(DOT, at));
    gl.uniform1f(u.strength, narrow ? 1 - 0.72 * Math.max(0, 1 - Math.abs(at - PRODUCTS)) : 1);
    gl.uniform1f(u.ink, ease(CLIENTS - 0.6, CLIENTS - 0.2, at) - ease(CLIENTS + 0.2, CLIENTS + 0.6, at)); // dark dots on the light scene
    gl.drawArrays(gl.POINTS, 0, count);

    root.classList.add('live');
    if (!calm) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
  setTimeout(prepare, 300);
  if (calm) for (const event of ['scroll', 'resize']) addEventListener(event, () => requestAnimationFrame(draw), { passive: true });
}
if (gl) start();
})();
