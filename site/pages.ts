// Created by 11Hopem
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { COLOURS } from '../design/logo/colours.ts';
import { build, FINAL } from '../design/logo/letters.ts';
import { MOTIONS } from '../design/logo/motions.ts';
import { ar } from './content/ar.ts';
import { de } from './content/de.ts';
import { en } from './content/en.ts';
import { es } from './content/es.ts';
import { fr } from './content/fr.ts';
import { tr } from './content/tr.ts';
import { OFFICES, officeMap } from './offices.ts';
import { projects } from './projects.ts';
import { LANGS, PAGES, type Copy, type Lang, type Page } from './types.ts';

export const SITE = 'https://www.11hopem.com';
export const versioned = (file: string) =>
  `/${file}?v=${createHash('sha256').update(readFileSync(new URL(`../${file}`, import.meta.url))).digest('hex').slice(0, 8)}`;
const LOGO = versioned('assets/images/brand/logo-dark.svg');
const LOGO_ON_LIGHT = versioned('assets/images/brand/logo-light.svg');
export const copies: Record<Lang, Copy> = { tr, en, de, es, fr, ar };

const PHONE = '+90 507 490 26 05';
const WHATSAPP = 'https://wa.me/905074902605';
const EXTERNAL = 'target="_blank" rel="noopener noreferrer"';

const WORDMARK = MOTIONS.row.draw(COLOURS.tile, build(FINAL), 3.9);

export const path = (lang: Lang, page: Page) =>
  `${lang === 'tr' ? '' : `/${lang}`}/${page === 'home' ? '' : PAGES[page]}`;

const each = <T>(items: readonly T[], render: (item: T, index: number) => string) => items.map(render).join('');
const cities = (c: Copy) => c.contact.placeValue.split(/[,،] /);
const whatsapp = (c: Copy) => `${WHATSAPP}?text=${encodeURIComponent(c.contact.greeting)}`;
const intro = (c: Copy) => `<button class="mark" type="button"><svg class="film" viewBox="-604 -236 1208 400" data-sound="${versioned('assets/audio/logo-intro.mp3')}" role="img" aria-label="11Hopem">${WORDMARK}</svg><span><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9Z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/></svg>${c.playIntro}</span></button>`;

type Layout = {
  lang: Lang;
  page?: Page;
  title: string;
  desc: string;
  canonical?: string;
  assets: { css: string; js: string; intro?: string; homeCss?: string; homeJs?: string };
  body: string;
};

function structuredData(lang: Lang, page: Page) {
  const c = copies[lang];
  if (page !== 'home') {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '11Hopem', item: SITE + path(lang, 'home') },
        { '@type': 'ListItem', position: 2, name: c.nav[page], item: SITE + path(lang, page) },
      ],
    };
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: '11Hopem',
        url: `${SITE}/`,
        logo: `${SITE}/logo.png`,
        telephone: PHONE.replaceAll(' ', ''),
        address: OFFICES.map((o) => ({ '@type': 'PostalAddress', streetAddress: o.street, addressLocality: o.city.split(', ')[0], addressRegion: o.city.split(', ')[1], postalCode: o.postalCode, addressCountry: 'TR' })),
      },
      { '@type': 'WebSite', name: '11Hopem', url: `${SITE}/`, inLanguage: lang, publisher: { '@id': `${SITE}/#organization` } },
    ],
  };
}

const pageLinks = (lang: Lang, page?: Page) =>
  each(Object.entries(copies[lang].nav) as [Page, string][], ([key, label]) =>
    `<a href="${path(lang, key)}"${key === page ? ' aria-current="page"' : ''}>${label}</a>`);

const navLinks = (lang: Lang, page?: Page) => pageLinks(lang, page)
  + `<a href="/tasks.html">${PORTAL_LABELS[lang].tasks}</a>`
  + `<a href="/payment.html">${PORTAL_LABELS[lang].payment}</a>`;

export function header(lang: Lang, page?: Page) {
  const c = copies[lang];
  const languages = each(LANGS, (l) =>
    `<a href="${path(l, page ?? 'home')}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''}>${copies[l].label}</a>`);
  return `<a class="skip" href="#main">${c.skip}</a>
<header class="top">
<div class="wrap">
<a class="logo" href="${path(lang, 'home')}"><img src="${LOGO}" alt="11Hopem" width="165" height="34">${page === 'home' ? `<img class="ink" src="${LOGO_ON_LIGHT}" alt="" width="165" height="34">` : ''}</a>
<nav class="links" aria-label="${c.menu}">${navLinks(lang, page)}</nav>
<details class="drop languages"><summary aria-label="${lang.toUpperCase()}, ${c.language}: ${c.label}">${lang.toUpperCase()}</summary><div>${languages}</div></details>
<details class="drop menu"><summary>${c.menu}</summary><nav aria-label="${c.menu}">${navLinks(lang, page)}</nav></details>
</div>
</header>`;
}

const PORTAL_LABELS: Record<Lang, { head: string; tasks: string; payment: string; status: string }> = {
  tr: { head: 'Portallar', tasks: 'Müşteri portalı', payment: 'Ödeme', status: 'Sistem durumu' },
  en: { head: 'Portals', tasks: 'Client portal', payment: 'Payment', status: 'System status' },
  de: { head: 'Portale', tasks: 'Kundenportal', payment: 'Zahlung', status: 'Systemstatus' },
  es: { head: 'Portales', tasks: 'Portal de clientes', payment: 'Pago', status: 'Estado del sistema' },
  fr: { head: 'Portails', tasks: 'Portail client', payment: 'Paiement', status: 'État du système' },
  ar: { head: 'البوابات', tasks: 'بوابة العملاء', payment: 'الدفع', status: 'حالة النظام' },
};

export function footer(lang: Lang, page?: Page) {
  const c = copies[lang];
  const p = PORTAL_LABELS[lang];
  return `<footer class="foot">
<div class="wrap">
<div class="address"><img src="${LOGO}" alt="11Hopem" width="165" height="34">
<a href="tel:${PHONE.replaceAll(' ', '')}" dir="ltr">${PHONE}</a><a href="${path(lang, 'contact')}#offices">${c.contact.placeValue}</a></div>
<nav aria-label="${c.footer.pages}"><h2>${c.footer.pages}</h2>${pageLinks(lang, page)}</nav>
<nav aria-label="${p.head}"><h2>${p.head}</h2><a href="/tasks.html">${p.tasks}</a><a href="/payment.html">${p.payment}</a><a href="/status.html">${p.status}</a></nav>
<nav aria-label="${c.footer.legal}"><h2>${c.footer.legal}</h2><a href="/legal/data-protection.html">${c.footer.kvkk}</a><a href="/legal/privacy-policy.html">${c.footer.privacy}</a><a href="/legal/cookie-policy.html">${c.footer.cookies}</a><a href="/legal/terms-of-service.html">${c.footer.terms}</a><a href="/legal/company-info.html">${c.footer.company}</a></nav>
<p>© 2026 11Hopem</p>
</div>
</footer>`;
}

/** `email_off` stops Cloudflare from swapping mail addresses for a script. That script breaks on the links of the office map. */
export function layout({ lang, page, title, desc, canonical, assets, body }: Layout) {
  const url = page ? SITE + path(lang, page) : canonical;

  return `<!DOCTYPE html>
<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="author" content="11Hopem">
<meta name="robots" content="${url ? 'index, follow' : 'noindex'}">
<meta name="theme-color" content="#2b2147">
<meta name="google-site-verification" content="gDRdDHSSNPNIurjTAFlvg4R4-66AzqbBPH0dDWSJ5xc">
${url ? `<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">` : ''}
${page ? `${each(LANGS, (l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${path(l, page)}">\n`)}<link rel="alternate" hreflang="x-default" href="${SITE}${path('tr', page)}">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="11Hopem">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/archivo-700-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/fonts.css">
<link rel="stylesheet" href="${assets.css}">${page === 'home' ? `
<link rel="stylesheet" href="${assets.homeCss}">` : ''}
${page ? `<script type="application/ld+json">${JSON.stringify(structuredData(lang, page))}</script>` : ''}
<script src="${assets.js}" defer></script>${page === 'home' ? `
<script src="${assets.homeJs}" defer></script>` : ''}${page === 'home' || page === 'about' ? `
<script src="${assets.intro}" defer></script>` : ''}
</head>
<body${page === 'home' ? ' class="home"' : ''}>
<!--email_off-->
${header(lang, page)}
<main id="main">
${body}
</main>
${footer(lang, page)}
<!--/email_off-->
</body>
</html>
`;
}

const head = (title: string, lead = '') =>
  `<section class="head"><div class="wrap"><h1>${title}</h1>${lead && `<p>${lead}</p>`}</div></section>`;

const close = (c: Copy) => `<section class="close"><div class="wrap">
<div><h2>${c.close.title}</h2><p>${c.close.lead}</p></div>
<div class="actions"><a class="button" href="${whatsapp(c)}" ${EXTERNAL}>${c.close.whatsapp}</a><a class="button ghost" href="tel:${PHONE.replaceAll(' ', '')}">${c.close.call} <span dir="ltr">${PHONE}</span></a></div>
</div></section>`;

// The list is printed twice so the loop has no seam; the second copy is hidden from keyboards and screen readers.
const clientStrip = () => `<div class="strip" dir="ltr"><ul>${each([false, true], (copy) => each(projects.filter((p) => !p.own), (p) => {
  const body = `<img src="/assets/images/clients/${p.logo}.webp" alt="${p.name}">`;
  return `<li${copy ? ' aria-hidden="true"' : ''}>${p.url ? `<a href="${p.url}" ${EXTERNAL}${copy ? ' tabindex="-1"' : ''}>${body}</a>` : `<div>${body}</div>`}</li>`;
}))}</ul></div>`;

const projectList = (lang: Lang, own: boolean, brief = false) => `<ul class="${own ? 'projects' : 'clients'}${brief ? ' brief' : ''}">${each(projects.filter((p) => Boolean(p.own) === own), (p) => {
  const body = `<img src="/assets/images/${own ? `logos/${p.logo}.svg` : `clients/${p.logo}.webp`}" alt="" loading="lazy"><strong>${p.name}</strong>${brief ? '' : `<span>${p.text[lang]}</span>`}`;
  if (p.url) return `<li><a href="${p.url}" ${EXTERNAL}>${body}${brief ? '' : `<em>${copies[lang].work[p.status ?? 'visit']}</em>`}</a></li>`;
  return `<li><div>${body}${brief ? '' : `<em>${copies[lang].work[p.status ?? 'appStore']}</em>`}</div></li>`;
})}</ul>`;

const PORTAL_SECTION_COPY: Record<Lang, {
  title: string; lead: string;
  items: [{ title: string; text: string; cta: string; href: string }, { title: string; text: string; cta: string; href: string }, { title: string; text: string; cta: string; href: string }];
}> = {
  tr: {
    title: 'Müşteri araçları ve portallar',
    lead: 'Görev takibi, ödeme talebi ve canlı proje durumu tek çatı altında.',
    items: [
      { title: 'Müşteri görev portalı', text: 'Projenizdeki hata ve talepleri doğrudan açın; geliştirme, test ve yayın aşamalarını canlı izleyin.', cta: 'Portala giriş yap', href: '/tasks.html' },
      { title: 'Ödeme ve tahsilat', text: 'Hizmet veya proje aşamanızı seçip fatura talebi oluşturun. Online kartlı ödeme sağlayıcısı yakında.', cta: 'Ödeme sayfası', href: '/payment.html' },
      { title: 'Sistem durumu', text: 'Yayındaki tüm müşteri işleri ve 11Hopem ürünlerinin şeffaf adres ve yayın listesi.', cta: 'Durumu incele', href: '/status.html' },
    ],
  },
  en: {
    title: 'Client tools and portals',
    lead: 'Issue tracking, billing requests and live project status in one place.',
    items: [
      { title: 'Client task portal', text: 'Report bugs and requests directly, and follow development, testing and release live.', cta: 'Open portal', href: '/tasks.html' },
      { title: 'Payment and billing', text: 'Choose your service or milestone and request an invoice. Online card gateway coming soon.', cta: 'Go to payment', href: '/payment.html' },
      { title: 'System status', text: 'Transparent list of every live client site and 11Hopem product with direct links.', cta: 'View status', href: '/status.html' },
    ],
  },
  de: {
    title: 'Kundenwerkzeuge und Portale',
    lead: 'Aufgabenverfolgung, Zahlungsanfragen und Projektstatus an einem Ort.',
    items: [
      { title: 'Kundenportal', text: 'Melden Sie Fehler und Wünsche direkt und verfolgen Sie den Stand in Echtzeit.', cta: 'Portal öffnen', href: '/tasks.html' },
      { title: 'Zahlung und Abrechnung', text: 'Leistung wählen und Rechnung anfordern. Online-Kartenzahlung folgt in Kürze.', cta: 'Zur Zahlung', href: '/payment.html' },
      { title: 'Systemstatus', text: 'Transparente Liste aller veröffentlichten Projekte mit direkten Links.', cta: 'Status ansehen', href: '/status.html' },
    ],
  },
  es: {
    title: 'Herramientas y portales',
    lead: 'Seguimiento de tareas, pagos y estado de proyectos en un solo lugar.',
    items: [
      { title: 'Portal de clientes', text: 'Registre incidencias y solicitudes directamente y siga cada entrega en vivo.', cta: 'Abrir portal', href: '/tasks.html' },
      { title: 'Pago y facturación', text: 'Elija servicio o hito y solicite factura. Pasarela de tarjeta próximamente.', cta: 'Ir a pagos', href: '/payment.html' },
      { title: 'Estado del sistema', text: 'Lista transparente de todos los proyectos publicados con enlaces directos.', cta: 'Ver estado', href: '/status.html' },
    ],
  },
  fr: {
    title: 'Outils clients et portails',
    lead: 'Suivi des tâches, paiements et état des projets au même endroit.',
    items: [
      { title: 'Portail client', text: 'Signalez vos demandes directement et suivez le développement en temps réel.', cta: 'Ouvrir le portail', href: '/tasks.html' },
      { title: 'Paiement et facturation', text: 'Choisissez un service et demandez une facture. Paiement par carte bientôt disponible.', cta: 'Aller au paiement', href: '/payment.html' },
      { title: 'État du système', text: 'Liste transparente de tous les projets en ligne avec liens directs.', cta: 'Voir l’état', href: '/status.html' },
    ],
  },
  ar: {
    title: 'أدوات وبوابات العملاء',
    lead: 'متابعة المهام وطلبات الدفع وحالة المشاريع في مكان واحد.',
    items: [
      { title: 'بوابة المهام للعملاء', text: 'سجّل الأخطاء والطلبات مباشرة وتابع مراحل التطوير والاختبار.', cta: 'دخول البوابة', href: '/tasks.html' },
      { title: 'الدفع والتحصيل', text: 'اختر الخدمة واطلب الفاتورة. بوابة الدفع بالبطاقة قريباً.', cta: 'صفحة الدفع', href: '/payment.html' },
      { title: 'حالة النظام', text: 'قائمة شفافة بجميع المشاريع المنشورة مع روابطها المباشرة.', cta: 'عرض الحالة', href: '/status.html' },
    ],
  },
};

const stepList = (c: Copy) => `<h2>${c.steps.title}</h2>
<ol>${each(c.steps.items, (s) => `<li><h3>${s.title}</h3><p>${s.text}</p></li>`)}</ol>`;
const steps = (c: Copy) => `<section class="section steps"><div class="wrap">
${stepList(c)}
</div></section>`;
const faq = (c: Copy) => `<div class="faq">${each(c.about.faq, (f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`)}</div>`;
const officeList = (c: Copy) => `<ul>${each(OFFICES, (o, i) => `<li><h3>${cities(c)[i]}</h3><address lang="tr" dir="ltr">${o.street}<br>${o.postalCode ? `${o.postalCode} ` : ''}${o.city}</address><a href="${o.map}" ${EXTERNAL} aria-label="${cities(c)[i]}: ${c.contact.openMap}">${c.contact.openMap}</a></li>`)}</ul>`;
/** The words light up one after another while the visitor scrolls. */
const words = (text: string) => text.split(' ').map((word) => `<span class="w">${word}</span>`).join(' ');

// Starting prices in TL without VAT, in the order of prices.items. Change the month with them.
export const PRICES = [{ net: 12000 }, { net: 25000 }, { net: 70000 }, { net: 30000 }, { net: 10600, monthly: true }, { net: 6000, monthly: true }];
const PRICED = new Date('2026-12-15T12:00:00Z');
const priceList = (lang: Lang, c: Copy) => {
  const locale = lang === 'ar' ? 'ar-u-nu-latn' : lang;
  const price = ({ monthly }: { monthly?: boolean }, amount: number) => {
    const text = c.prices.price.replace('{n}', `<bdi>${amount.toLocaleString(locale, { useGrouping: 'always' })}</bdi>`);
    return monthly ? c.prices.month.replace('{p}', text) : text;
  };
  return `<section class="section tint prices" id="prices"><div class="wrap"><h2>${c.prices.title}</h2><p class="lead">${c.prices.lead}</p>
<table><thead><tr><th scope="col">${c.prices.service}</th><th scope="col">${c.prices.net}</th><th scope="col">${c.prices.gross}</th></tr></thead>
<tbody>${each(c.prices.items, (item, i) => `<tr><th scope="row"><h3>${item.title}</h3><p>${item.text}</p></th><td data-label="${c.prices.net}">${price(PRICES[i], PRICES[i].net)}</td><td data-label="${c.prices.gross}">${price(PRICES[i], PRICES[i].net * 1.2)}</td></tr>`)}</tbody></table>
<p>${c.prices.other} <a href="${path(lang, 'contact')}">${c.prices.ask}</a></p><p><small>${c.prices.updated.replace('{d}', PRICED.toLocaleDateString(locale, { month: 'long', year: 'numeric' }))}</small></p></div></section>`;
};

const views: Record<Page, (lang: Lang, c: Copy) => string> = {
  // site/home.js draws one shape for each data-scene section, in this order.
  home: (lang, c) => {
    const ps = PORTAL_SECTION_COPY[lang];
    const last = c.offer.items.length - 1;
    return `<div class="stage"><canvas id="scene" aria-hidden="true"></canvas></div>
<section class="one first dark" data-scene><div class="pin"><div><h1>${c.hero.title}</h1><p>${c.hero.lead}</p>
<div class="actions"><a class="button" href="${path(lang, 'contact')}">${c.cta}</a><a class="button ghost" href="#work">${c.hero.second}</a><a class="button ghost" href="/tasks.html">${PORTAL_LABELS[lang].tasks}</a></div></div>
${intro(c)}</div></section>
<h2 class="unseen">${c.offer.title}</h2>
${each(c.offer.items, (o, i) => `<section class="one dark" data-scene data-read><div><h3>${words(o.title)}</h3><p>${o.text}</p>${i === last ? `
<div class="actions"><a class="button ghost" href="${path(lang, 'services')}">${c.services.title}</a></div>` : ''}</div></section>
`)}<section class="wide light" data-scene id="work"><h2>${c.work.clients}</h2>
${clientStrip()}</section>
<section class="wide dark" data-scene><div class="half"><h2>${c.work.own}</h2>
${projectList(lang, true, true)}
<a class="button ghost" href="${path(lang, 'work')}">${c.work.all} (${projects.length})</a></div></section>
<section class="steps dark" data-scene>${stepList(c)}</section>
<section class="steps portals dark" id="portals"><h2>${ps.title}</h2><p>${ps.lead}</p>
<ul>${each(ps.items, (item) => `<li><h3>${item.title}</h3><p>${item.text}</p><a href="${item.href}">${item.cta}</a></li>`)}</ul></section>
<section class="ask dark" data-scene><h2>${c.about.faqTitle}</h2>
${faq(c)}</section>
<section class="places dark" data-scene><h2>${c.contact.offices}</h2>
${officeList(c)}</section>
<section class="one end dark" data-scene><div><h2>${c.close.title}</h2><p>${c.close.lead}</p>
<div class="actions"><a class="button" href="${path(lang, 'contact')}">${c.cta}</a><a class="button ghost" href="${whatsapp(c)}" ${EXTERNAL}>${c.close.whatsapp}</a><a class="button ghost" href="tel:${PHONE.replaceAll(' ', '')}">${c.close.call} <span dir="ltr">${PHONE}</span></a></div></div></section>`;
  },

  work: (lang, c) => `${head(c.work.title)}
${each([false, true], (own) => `<section class="section${own ? ' tint' : ''}"><div class="wrap"><h2>${own ? c.work.own : c.work.clients}</h2>
${projectList(lang, own)}</div></section>`)}
${close(c)}`,

  services: (lang, c) => `${head(c.services.title, c.services.lead)}
${each(c.services.groups, (g, i) => `<section class="section split${i % 2 ? ' tint' : ''}"><div class="wrap"><h2>${g.title}</h2>
<ul class="rows">${each(g.items, (s) => `<li><h3>${s.title}</h3><p>${s.text}${s.tools ? `<small dir="ltr">${s.tools}</small>` : ''}</p></li>`)}</ul></div></section>`)}
${priceList(lang, c)}
${close(c)}`,

  ai: (_, c) => `${head(c.ai.title, c.ai.lead)}
<section class="section"><div class="wrap"><ul class="rows">${each(c.ai.items, (s) => `<li><h2>${s.title}</h2><p>${s.text}</p></li>`)}</ul></div></section>
<section class="section steps limits"><div class="wrap"><h2>${c.ai.limitsTitle}</h2><ul>${each(c.ai.limits, (l) => `<li>${l}</li>`)}</ul></div></section>
${close(c)}`,

  about: (_, c) => `<section class="hero"><div class="wrap"><div><h1>${c.about.title}</h1><p>${c.about.lead}</p></div>
${intro(c)}</div></section>
${steps(c)}
<section class="section tint split"><div class="wrap"><h2>${c.about.faqTitle}</h2>
${faq(c)}</div></section>
${close(c)}`,

  contact: (_, c) => `${head(c.contact.title, c.contact.lead)}
<section class="section"><div class="wrap contact">
<form id="contactForm" action="/api/contact" method="post" data-sending="${c.contact.sending}" data-sent="${c.contact.sent}" data-failed="${c.contact.failed}">
<label for="formName">${c.contact.name}</label><input id="formName" name="name" autocomplete="name" maxlength="80" required>
<label for="formCompany">${c.contact.company}</label><input id="formCompany" name="company" autocomplete="organization" maxlength="80">
<label for="formReach">${c.contact.reach}</label><input id="formReach" name="reach" maxlength="120" required>
<label for="formNeed">${c.contact.need}</label><select id="formNeed" name="need"><option>${c.contact.other}</option>${each(c.services.groups, (g) => `<optgroup label="${g.title}">${each(g.items, (s) => `<option>${s.title}</option>`)}</optgroup>`)}</select>
<label for="formMessage">${c.contact.message}</label><textarea id="formMessage" name="message" rows="6" maxlength="1000" placeholder="${c.contact.messageHint}" required></textarea>
<div class="trap" aria-hidden="true"><input id="formHoneypot" name="website" tabindex="-1" autocomplete="off"></div>
<label class="consent"><input type="checkbox" id="formKvkkConsent" name="consent" required><span>${c.contact.consent.replace('{kvkk}', `<a href="/legal/data-protection.html" ${EXTERNAL}>${c.contact.kvkk}</a>`)}</span></label>
<button class="button solid">${c.contact.submit}</button>
<p role="status"></p>
</form>
<dl><div><dt>${c.contact.phone}</dt><dd><a href="tel:${PHONE.replaceAll(' ', '')}" dir="ltr">${PHONE}</a><br><a href="${whatsapp(c)}" ${EXTERNAL}>${c.close.whatsapp}</a></dd></div></dl>
</div></section>
<section class="section tint" id="offices"><div class="wrap"><h2>${c.contact.offices}</h2>
<div class="offices">${officeMap(cities(c))}
${officeList(c)}</div>
</div></section>`,
};

export const renderPage = (lang: Lang, page: Page, assets: Layout['assets']) => {
  const c = copies[lang];
  return layout({ lang, page, ...c.meta[page], assets, body: views[page](lang, c) });
};

export const renderLegal = (file: string, body: string, assets: Layout['assets']) => {
  const title = body.match(/<h1>([^<]+)<\/h1>/)?.[1];
  if (!title) throw new Error(`${file} has no h1`);
  return layout({
    lang: 'tr', title: `${title} | 11Hopem`, desc: `11Hopem ${title}`, canonical: `${SITE}/legal/${file}`, assets,
    body: `<article class="legal">${body}</article>`,
  });
};

export const renderNotFound = (assets: Layout['assets']) =>
  layout({
    lang: 'tr', title: `${tr.notFound.title} | 11Hopem`, desc: tr.notFound.lead, assets,
    body: `<section class="head"><div class="wrap"><h1>${tr.notFound.title}</h1><p>${tr.notFound.lead}</p><a class="button" href="/">${tr.notFound.back}</a></div></section>`,
  });
