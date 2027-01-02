// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.
interface Upcoming { name: string; line: string; story: string; does: [string, string][]; platforms: string; waits: string; sign: string; width: number }

// The signs are those of design/logo/family.ts, drawn in the current colour.
const fill = (d: string) => `<path d="${d}" fill="currentColor"/>`;
const line = (d: string, width: number, more = '') => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${width}"${more}/>`;

export const UPCOMING: Record<string, Upcoming> = {
  '11interviews': {
    name: '11Interviews', line: 'Teknik iş görüşmesine çalışmanın düzenli yolu', story: 'İkincisi soruları soran mikrofondur.',
    does: [['Soru bankası', 'iOS, Android, web, sunucu, sistem tasarımı ve algoritma soruları.'], ['Süreli deneme', 'Görüşmedeki gibi süre tutarak yanıtlarsın.'], ['Yapay zekâ yorumu', 'Yanıtında neyin eksik kaldığını okursun.']],
    platforms: 'Web, iPhone, Android', waits: 'Yanıtları değerlendiren yapay zekâ henüz bağlı değil.', width: 88,
    sign: fill('M20 72A24 24 0 0 1 68 72V116A24 24 0 0 1 20 116Z') + line('M8 108V116A36 36 0 0 0 80 116V108', 16) + fill('M36 146H52V190H72V208H16V190H36Z'),
  },
  '11muselum': {
    name: '11Muselum', line: 'Kanunda ne yazdığını maddesiyle gösteren asistan', story: 'İkincisi yanıtın dayandığı maddedir.',
    does: [['Maddeli yanıt', 'Sorunun yanıtında dayandığı kanun ve madde numarası yazar.'], ['Belge okuma', 'UDF, PDF, Word ve fotoğraf eklenebilir.'], ['Sesle soru', 'Yazmak yerine konuşarak sorabilirsin.']],
    platforms: 'Web', waits: 'Vereceği yanıtlar bilgi içindir, avukat görüşünün yerini tutmaz.', width: 96,
    sign: line('M78 82C78 60 62 57 48 57C30 57 18 66 18 82C18 114 78 108 78 140M18 174C18 196 34 199 48 199C66 199 78 190 78 174C78 142 18 148 18 116', 18) + line('M78 140C78 148 75 152 68.6 155.9M18 116C18 108 21 104 27.4 100.1', 18, ' stroke-linecap="round"'),
  },
  '11hama': {
    name: '11Hama', line: 'Mesajlaşma ve paylaşım için sosyal ağ', story: 'İkincisi aynı konuyu konuşandır.',
    does: [['Paylaşım', 'Yazı, fotoğraf ve anket.'], ['Mesajlaşma', 'Birebir, anlık yazışma.'], ['Topluluklar', 'Aynı konuyu sevenlerin buluştuğu gruplar.']],
    platforms: 'Web, iPhone', waits: 'Henüz üye alınmıyor.', width: 104,
    sign: fill('M18 48H40V208H18ZM64 48H86V208H64ZM0 88H104V110H0ZM0 146H104V168H0Z'),
  },
  '11hearings': {
    name: '11Hearings', line: 'Avukatlar için duruşma ve süre takvimi', story: 'İkincisi günü kaçmayan duruşmadır.',
    does: [['Duruşmalar', 'Gün, saat, salon ve celse notu tek takvimde.'], ['Süreler', 'Tebliğ tarihini girince son günü hesaplar.'], ['Dosyalar', 'Müvekkil ve dava bilgisi telefonunda, Face ID arkasında kalır.']],
    platforms: 'iPhone', waits: 'Henüz App Store’da değil.', width: 102,
    sign: `<g transform="translate(46 104) rotate(-45)">${fill('M-20 -38H20V38H-20Z')}${fill('M19 -9H70V9H19Z')}</g>${fill('M0 186H100V208H0Z')}`,
  },
};

const HOME = 'https://www.11hopem.com';
const LIVE = ['11Takes', '11Doors', '11Vows', '11Posts', '11Payoffs', '11Prompts', '11Users', '11Replies'];
const LEGAL: [string, string][] = [['data-protection', 'Kişisel veriler'], ['privacy-policy', 'Gizlilik'], ['company-info', 'Şirket bilgileri']];

/** The first 1 stays, the second 1 takes the shape of the work. */
const mark = ({ sign, width }: Upcoming, big = false) => {
  const [first, second, height] = big ? ['#2b2147', '#6f6695', 300] : ['#fff', '#b9b3d0', 26];
  return `<svg class="mark${big ? ' big' : ''}" viewBox="0 48 ${54 + width} 160" width="${Math.round(((54 + width) * height) / 160)}" height="${height}" aria-hidden="true"><path d="M0 48h38v160H0Z" fill="${first}"/>${big ? `<path class="second" d="M54 48h38v160H54Z" fill="${second}"/>` : ''}<g transform="translate(54 0)"><g class="shape" color="${second}">${sign}</g></g></svg>`;
};

const page = (host: string, p: Upcoming) => {
  const brand = `<a class="brand" href="/">${mark(p)}<span>${p.name}</span></a>`;
  const tell = `https://wa.me/905074902605?text=${encodeURIComponent(`Merhaba, ${p.name} açılınca haberim olsun.`)}`;
  const button = `<a class="btn light" href="${tell}" rel="noopener">Açılınca haber ver</a>`;
  return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${p.name}: ${p.line}</title><meta name="description" content="${p.line}. Hazırlanıyor."><meta name="robots" content="noindex"><meta name="author" content="11Hopem"><meta name="theme-color" content="#120b26"><meta property="og:title" content="${p.name}"><meta property="og:description" content="${p.line}. Hazırlanıyor."><meta property="og:image" content="${HOME}/og-image.png"><link rel="icon" href="/${host}.svg" type="image/svg+xml"><link rel="stylesheet" href="/brand.css"></head>
<body><a class="skip" href="#main">İçeriğe geç</a>
<header class="top"><div class="wrap">${brand}<nav class="links" aria-label="11Hopem"><a href="${HOME}/">11Hopem</a></nav></div></header>
<main id="main">
<section class="hero"><div class="wrap hero-text"><h1>${p.line}</h1><p>Hazırlanıyor. ${p.waits}</p><div class="actions">${button}<a class="btn quiet" href="#what">Neler yapacak?</a></div></div></section>
<section class="story"><div class="wrap">${mark(p, true)}<p>İlk 1 sensin. <strong>${p.story}</strong></p></div></section>
<section class="wrap rows" id="what"><h2>Neler yapacak</h2><dl>${[...p.does, ['Nerede çalışacak', `${p.platforms}.`]].map(([title, body]) => `<div><dt>${title}</dt><dd>${body}</dd></div>`).join('')}</dl></section>
<section class="closing"><div class="wrap"><h2>Açılınca haberin olsun</h2>${button}</div></section>
</main>
<footer class="site-foot"><div class="wrap foot-grid"><div>${brand}<p>${p.line}. Hazırlanıyor.</p></div>
<nav aria-label="Diğer ürünler"><h2>Aynı aileden</h2><ul class="two">${LIVE.map((name) => `<li><a href="https://${name.toLowerCase()}.11hopem.com">${name}</a></li>`).join('')}</ul></nav>
<nav aria-label="Yasal"><h2>Yasal</h2><ul>${LEGAL.map(([file, label]) => `<li><a href="${HOME}/legal/${file}.html">${label}</a></li>`).join('')}<li><a href="https://wa.me/905074902605" rel="noopener">İletişim (WhatsApp)</a></li></ul></nav></div>
<div class="wrap foot-end"><a class="signature" href="https://11hopem.com">Created by <img src="/11hopem-on-dark.svg" alt="11Hopem" width="116" height="24"></a><span>© ${new Date().getFullYear()} 11Hopem</span></div></footer></body></html>`;
};

export default {
  fetch(request: Request): Response {
    const url = new URL(request.url);
    const host = url.hostname.split('.')[0];
    const product = UPCOMING[host];
    if (!product || url.pathname !== '/') return Response.redirect(product ? url.origin : `${HOME}/`, 302);
    return new Response(page(host, product), { headers: {
      'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache, no-transform', 'x-robots-tag': 'noindex',
      'content-security-policy': "default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      'strict-transport-security': 'max-age=31536000; includeSubDomains', 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin',
    } });
  },
};
