// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.
interface Upcoming { name: string; line: string; does: [string, string][]; platforms: string; waits: string }

export const UPCOMING: Record<string, Upcoming> = {
  '11interviews': {
    name: '11Interviews', line: 'Teknik iş görüşmesine çalışmanın düzenli yolu',
    does: [['Soru bankası', 'iOS, Android, web, sunucu, sistem tasarımı ve algoritma soruları.'], ['Süreli deneme', 'Görüşmedeki gibi süre tutarak yanıtlarsın.'], ['Yapay zekâ yorumu', 'Yanıtında neyin eksik kaldığını okursun.']],
    platforms: 'Web, iPhone, Android', waits: 'Yanıtları değerlendiren yapay zekâ henüz bağlı değil.',
  },
  '11muselum': {
    name: '11Muselum', line: 'Kanunda ne yazdığını madde numarasıyla gösteren asistan',
    does: [['Maddeli yanıt', 'Sorunun yanıtında dayandığı kanun ve madde numarası yazar.'], ['Belge okuma', 'UDF, PDF, Word ve fotoğraf eklenebilir.'], ['Sesle soru', 'Yazmak yerine konuşarak sorabilirsin.']],
    platforms: 'Web', waits: 'Vereceği yanıtlar bilgi içindir, avukat görüşünün yerini tutmaz.',
  },
  '11hama': {
    name: '11Hama', line: 'Mesajlaşma ve paylaşım için sosyal ağ',
    does: [['Paylaşım', 'Yazı, fotoğraf ve anket.'], ['Mesajlaşma', 'Birebir, anlık yazışma.'], ['Topluluklar', 'Aynı konuyu sevenlerin buluştuğu gruplar.']],
    platforms: 'Web, iPhone', waits: 'Henüz üye alınmıyor.',
  },
  '11hearings': {
    name: '11Hearings', line: 'Avukatlar için duruşma ve süre takvimi',
    does: [['Duruşmalar', 'Gün, saat, salon ve celse notu tek takvimde.'], ['Süreler', 'Tebliğ tarihini girince son günü hesaplar.'], ['Dosyalar', 'Müvekkil ve dava bilgisi telefonunda, Face ID arkasında kalır.']],
    platforms: 'iPhone', waits: 'Henüz App Store’da değil.',
  },
};

const CSS = `@font-face{font-family:Archivo;font-weight:400;src:url(/archivo-400-latin-ext.woff2) format("woff2");unicode-range:U+0100-02FF,U+1E00-1EFF;font-display:swap}
@font-face{font-family:Archivo;font-weight:400;src:url(/archivo-400-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+2000-206F,U+0131;font-display:swap}
@font-face{font-family:Archivo;font-weight:700;src:url(/archivo-700-latin-ext.woff2) format("woff2");unicode-range:U+0100-02FF,U+1E00-1EFF;font-display:swap}
@font-face{font-family:Archivo;font-weight:700;src:url(/archivo-700-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+2000-206F,U+0131;font-display:swap}
*{box-sizing:border-box;margin:0}body{font:400 1.125rem/1.55 Archivo,system-ui,sans-serif;color:#fff;background:#2b2147;min-height:100vh;display:flex;flex-direction:column;justify-content:space-between;gap:64px;padding:clamp(24px,5vw,72px)}
a{color:inherit;text-underline-offset:.2em}a:focus-visible{outline:3px solid #b9b3d0;outline-offset:4px}header{display:flex;align-items:center;gap:16px;font-weight:700;font-size:1.375rem}header img{outline:1px solid #6f6695;border-radius:14px}
h1{font-size:clamp(2.4rem,6.6vw,5.5rem);line-height:1.02;letter-spacing:-.03em;max-width:16ch;text-wrap:balance}main>p{margin-top:28px;max-width:52ch;color:#d9d5e8}
dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:32px;margin-top:clamp(40px,7vw,88px)}dt{font-weight:700;font-size:1.25rem}dd{margin-top:6px;color:#d9d5e8}
.go{display:inline-block;margin-top:40px;padding:15px 26px;background:#fff;color:#2b2147;font-weight:700;text-decoration:none}footer{display:flex;flex-wrap:wrap;gap:8px 32px;color:#d9d5e8;font-size:1rem}`;

const page = (host: string, p: Upcoming) => `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${p.name}: ${p.line}</title><meta name="description" content="${p.line}. Hazırlanıyor."><meta name="robots" content="noindex"><meta name="author" content="11Hopem"><meta name="theme-color" content="#2b2147"><link rel="icon" href="/${host}.svg" type="image/svg+xml"><style>${CSS}</style></head>
<body><header><img src="/${host}.svg" alt="" width="60" height="60">${p.name}</header>
<main><h1>${p.line}</h1><p>Hazırlanıyor. ${p.waits}</p><a class="go" href="https://wa.me/905074902605?text=${encodeURIComponent(`Merhaba, ${p.name} açılınca haberim olsun.`)}" rel="noopener">Açılınca haber ver</a>
<dl>${p.does.map(([title, body]) => `<div><dt>${title}</dt><dd>${body}</dd></div>`).join('')}</dl></main>
<footer><span>${p.platforms}</span><a href="https://www.11hopem.com/">11Hopem yapımı</a><a href="https://www.11hopem.com/legal/privacy-policy.html">Gizlilik</a></footer></body></html>`;

export default {
  fetch(request: Request): Response {
    const url = new URL(request.url);
    const host = url.hostname.split('.')[0];
    const product = UPCOMING[host];
    if (!product || url.pathname !== '/') return Response.redirect(product ? url.origin : 'https://www.11hopem.com/', 302);
    return new Response(page(host, product), { headers: {
      'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache, no-transform', 'x-robots-tag': 'noindex',
      'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; font-src 'self'; base-uri 'none'; frame-ancestors 'none'",
      'strict-transport-security': 'max-age=31536000; includeSubDomains', 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin',
    } });
  },
};
