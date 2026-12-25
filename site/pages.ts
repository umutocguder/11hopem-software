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
import { projects } from './projects.ts';
import { LANGS, PAGES, type Copy, type Lang, type Page, type Project } from './types.ts';

export const SITE = 'https://11hopem.com';
export const versioned = (file: string) =>
  `/${file}?v=${createHash('sha256').update(readFileSync(new URL(`../${file}`, import.meta.url))).digest('hex').slice(0, 8)}`;
const LOGO = versioned('assets/images/brand/logo-dark.svg');
export const copies: Record<Lang, Copy> = { tr, en, de, es, fr, ar };

const PHONE = '+90 507 490 26 05';
const WHATSAPP = 'https://wa.me/905074902605';
const EXTERNAL = 'target="_blank" rel="noopener noreferrer"';
const PACKAGES = [
  { id: 'field-sales', weeks: '6–8' },
  { id: 'boutique', weeks: '3–4' },
  { id: 'whatsapp', weeks: '3–5' },
  { id: 'custom', weeks: '4–6' },
];

const WORDMARK = MOTIONS.row.draw(COLOURS.tile, build(FINAL), 3.9);
const bars = (weeks: string) => {
  const [least, most] = weeks.split('–').map(Number);
  return `<span class="bars" aria-hidden="true">${Array.from({ length: most }, (_, i) => `<i${i < least ? '' : ' class="maybe"'}></i>`).join('')}</span>`;
};

export const path = (lang: Lang, page: Page) =>
  `${lang === 'tr' ? '' : `/${lang}`}/${page === 'home' ? '' : PAGES[page]}`;

const each = <T>(items: readonly T[], render: (item: T, index: number) => string) => items.map(render).join('');
const whatsapp = (c: Copy) => `${WHATSAPP}?text=${encodeURIComponent(c.contact.greeting)}`;
const intro = (c: Copy) => `<button class="mark" type="button"><svg class="film" viewBox="-604 -236 1208 400" data-sound="${versioned('assets/audio/logo-intro.mp3')}" role="img" aria-label="11Hopem">${WORDMARK}</svg><span><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9Z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/></svg>${c.playIntro}</span></button>`;

type Layout = {
  lang: Lang;
  page?: Page;
  title: string;
  desc: string;
  canonical?: string;
  assets: { css: string; js: string; intro?: string };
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
        address: { '@type': 'PostalAddress', addressLocality: 'Ankara', addressCountry: 'TR' },
      },
      { '@type': 'WebSite', name: '11Hopem', url: `${SITE}/`, inLanguage: lang, publisher: { '@id': `${SITE}/#organization` } },
    ],
  };
}

const navLinks = (lang: Lang, page?: Page) =>
  each(Object.entries(copies[lang].nav) as [Page, string][], ([key, label]) =>
    `<a href="${path(lang, key)}"${key === page ? ' aria-current="page"' : ''}>${label}</a>`)
  + `<a href="/tasks.html">${PORTAL_LABELS[lang].tasks}</a>`
  + `<a href="/payment.html">${PORTAL_LABELS[lang].payment}</a>`;

export function header(lang: Lang, page?: Page) {
  const c = copies[lang];
  const languages = each(LANGS, (l) =>
    `<a href="${path(l, page ?? 'home')}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''}>${copies[l].label}</a>`);
  return `<a class="skip" href="#main">${c.skip}</a>
<header class="top">
<div class="wrap">
<a class="logo" href="${path(lang, 'home')}"><img src="${LOGO}" alt="11Hopem" width="165" height="34"></a>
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

const ESTIMATOR_COPY: Record<Lang, {
  title: string; lead: string; s1: string; s2: string; s3: string; out: string; cta: string;
  types: [string, string, string, string];
  mods: [string, string, string, string];
  modes: [string, string];
}> = {
  tr: {
    title: 'Kapsam ve süre hesaplayıcı', lead: 'İhtiyacınızı seçin, tahmini süreyi anında görün.',
    s1: '1. Platform türü', s2: '2. Ek özellikler', s3: '3. Teslim hızı', out: 'Tahmini teslim süresi', cta: 'Bu kapsamla iletişime geç',
    types: ['Web ve SaaS', 'Butik e-ticaret', 'Mobil uygulama', 'Yapay zekâ ve RAG'],
    mods: ['Ödeme entegrasyonu', 'Yapay zekâ asistanı', 'WhatsApp bildirimi', 'İleri güvenlik ve log'],
    modes: ['Hızlı ilk sürüm (MVP)', 'Tam ölçekli kurumsal'],
  },
  en: {
    title: 'Scope and timeline estimator', lead: 'Pick what you need and see an estimated delivery window.',
    s1: '1. Platform type', s2: '2. Extra modules', s3: '3. Delivery mode', out: 'Estimated timeline', cta: 'Continue with this scope',
    types: ['Web & SaaS', 'Boutique e-commerce', 'Mobile app', 'AI & RAG'],
    mods: ['Payment integration', 'AI assistant', 'WhatsApp alerts', 'Security & audit logs'],
    modes: ['Fast first release (MVP)', 'Full-scale production'],
  },
  de: {
    title: 'Umfangs- und Zeitrechner', lead: 'Wählen Sie Ihren Bedarf und sehen Sie die voraussichtliche Dauer.',
    s1: '1. Plattform', s2: '2. Zusatzmodule', s3: '3. Liefertempo', out: 'Geschätzte Dauer', cta: 'Mit diesem Umfang anfragen',
    types: ['Web & SaaS', 'Boutique-Onlineshop', 'Mobile App', 'KI & RAG'],
    mods: ['Zahlungsanbindung', 'KI-Assistent', 'WhatsApp-Benachrichtigung', 'Sicherheit & Protokolle'],
    modes: ['Schnelle Erstversion (MVP)', 'Vollständiger Ausbau'],
  },
  es: {
    title: 'Calculadora de alcance y plazo', lead: 'Elija lo que necesita y vea una estimación al instante.',
    s1: '1. Plataforma', s2: '2. Módulos extra', s3: '3. Ritmo de entrega', out: 'Plazo estimado', cta: 'Continuar con este alcance',
    types: ['Web y SaaS', 'Tienda boutique', 'App móvil', 'IA y RAG'],
    mods: ['Integración de pagos', 'Asistente IA', 'Avisos por WhatsApp', 'Seguridad y registros'],
    modes: ['Primera versión rápida (MVP)', 'Escala completa'],
  },
  fr: {
    title: 'Estimateur de périmètre et délai', lead: 'Choisissez vos besoins et voyez le délai estimé.',
    s1: '1. Plateforme', s2: '2. Modules en plus', s3: '3. Rythme', out: 'Délai estimé', cta: 'Poursuivre avec ce périmètre',
    types: ['Web et SaaS', 'Boutique en ligne', 'Application mobile', 'IA et RAG'],
    mods: ['Paiement en ligne', 'Assistant IA', 'Alertes WhatsApp', 'Sécurité et journaux'],
    modes: ['Première version rapide (MVP)', 'Déploiement complet'],
  },
  ar: {
    title: 'حاسبة النطاق والمدة', lead: 'اختر ما تحتاجه لتعرف المدة التقريبية للتسليم.',
    s1: '1. نوع المنصة', s2: '2. وحدات إضافية', s3: '3. وتيرة التسليم', out: 'المدة التقريبية', cta: 'المتابعة بهذا النطاق',
    types: ['ويب وSaaS', 'متجر إلكتروني', 'تطبيق جوال', 'ذكاء اصطناعي'],
    mods: ['ربط الدفع', 'مساعد ذكي', 'إشعارات واتساب', 'أمان وسجلات'],
    modes: ['إصدار أول سريع', 'إصدار متكامل'],
  },
};

export function footer(lang: Lang, page?: Page) {
  const c = copies[lang];
  const p = PORTAL_LABELS[lang];
  return `<footer class="foot">
<div class="wrap">
<div class="address"><img src="${LOGO}" alt="11Hopem" width="165" height="34">
<a href="tel:${PHONE.replaceAll(' ', '')}" dir="ltr">${PHONE}</a><span>${c.contact.placeValue}</span></div>
<nav aria-label="${c.footer.pages}"><h2>${c.footer.pages}</h2>${navLinks(lang, page)}</nav>
<nav aria-label="${p.head}"><h2>${p.head}</h2><a href="/tasks.html">${p.tasks}</a><a href="/payment.html">${p.payment}</a><a href="/status.html">${p.status}</a></nav>
<nav aria-label="${c.footer.legal}"><h2>${c.footer.legal}</h2><a href="/legal/data-protection.html">${c.footer.kvkk}</a><a href="/legal/privacy-policy.html">${c.footer.privacy}</a><a href="/legal/cookie-policy.html">${c.footer.cookies}</a><a href="/legal/terms-of-service.html">${c.footer.terms}</a><a href="/legal/company-info.html">${c.footer.company}</a></nav>
<p>© 2026 11Hopem</p>
</div>
</footer>`;
}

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
<link rel="stylesheet" href="${assets.css}">
${page ? `<script type="application/ld+json">${JSON.stringify(structuredData(lang, page))}</script>` : ''}
<script src="${assets.js}" defer></script>${page === 'home' ? `
<script src="${assets.intro}" defer></script>` : ''}
</head>
<body>
${header(lang, page)}
<main id="main">
${body}
</main>
${footer(lang, page)}
</body>
</html>
`;
}

const head = (title: string, lead: string) =>
  `<section class="head"><div class="wrap"><h1>${title}</h1><p>${lead}</p></div></section>`;

const close = (c: Copy) => `<section class="close"><div class="wrap">
<div><h2>${c.close.title}</h2><p>${c.close.lead}</p></div>
<div class="actions"><a class="button" href="${whatsapp(c)}" ${EXTERNAL}>${c.close.whatsapp}</a><a class="button ghost" href="tel:${PHONE.replaceAll(' ', '')}">${c.close.call} <span dir="ltr">${PHONE}</span></a></div>
</div></section>`;

const promises = (c: Copy) => `<section class="section split"><div class="wrap">
<h2>${c.promises.title}</h2>
<dl>${each(c.promises.items, (i) => `<div><dt>${i.title}</dt><dd>${i.text}</dd></div>`)}</dl>
</div></section>`;

const gallery = (lang: Lang, items: Project[]) => `<ul class="gallery">${each(items, (p) =>
  `<li><a href="${p.url}" ${EXTERNAL}><img src="/assets/images/work/${p.shot}.webp" alt="" width="1280" height="800" loading="lazy"><strong>${p.name}</strong><span>${p.text[lang]}</span></a></li>`)}</ul>`;

const projectList = (lang: Lang, items: Project[]) => `<ul class="projects">${each(items, (p) => {
  const body = `<img src="/assets/images/logos/${p.logo}.svg" alt="" width="44" height="44" loading="lazy"><strong>${p.name}</strong><span>${p.text[lang]}</span>`;
  return `<li>${p.url ? `<a href="${p.url}" ${EXTERNAL}>${body}<em>${copies[lang].work.visit}</em></a>` : `<div>${body}<em>${copies[lang].work.appStore}</em></div>`}</li>`;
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
      { title: 'Ödeme ve tahsilat', text: 'Paket veya proje aşamanızı seçip fatura talebi oluşturun. Online kartlı ödeme sağlayıcısı yakında.', cta: 'Ödeme sayfası', href: '/payment.html' },
      { title: 'Sistem durumu', text: 'Yayındaki tüm müşteri işleri ve 11Hopem ürünlerinin şeffaf adres ve yayın listesi.', cta: 'Durumu incele', href: '/status.html' },
    ],
  },
  en: {
    title: 'Client tools and portals',
    lead: 'Issue tracking, billing requests and live project status in one place.',
    items: [
      { title: 'Client task portal', text: 'Report bugs and requests directly, and follow development, testing and release live.', cta: 'Open portal', href: '/tasks.html' },
      { title: 'Payment and billing', text: 'Choose your package or milestone and request an invoice. Online card gateway coming soon.', cta: 'Go to payment', href: '/payment.html' },
      { title: 'System status', text: 'Transparent list of every live client site and 11Hopem product with direct links.', cta: 'View status', href: '/status.html' },
    ],
  },
  de: {
    title: 'Kundenwerkzeuge und Portale',
    lead: 'Aufgabenverfolgung, Zahlungsanfragen und Projektstatus an einem Ort.',
    items: [
      { title: 'Kundenportal', text: 'Melden Sie Fehler und Wünsche direkt und verfolgen Sie den Stand in Echtzeit.', cta: 'Portal öffnen', href: '/tasks.html' },
      { title: 'Zahlung und Abrechnung', text: 'Paket wählen und Rechnung anfordern. Online-Kartenzahlung folgt in Kürze.', cta: 'Zur Zahlung', href: '/payment.html' },
      { title: 'Systemstatus', text: 'Transparente Liste aller veröffentlichten Projekte mit direkten Links.', cta: 'Status ansehen', href: '/status.html' },
    ],
  },
  es: {
    title: 'Herramientas y portales',
    lead: 'Seguimiento de tareas, pagos y estado de proyectos en un solo lugar.',
    items: [
      { title: 'Portal de clientes', text: 'Registre incidencias y solicitudes directamente y siga cada entrega en vivo.', cta: 'Abrir portal', href: '/tasks.html' },
      { title: 'Pago y facturación', text: 'Elija paquete o hito y solicite factura. Pasarela de tarjeta próximamente.', cta: 'Ir a pagos', href: '/payment.html' },
      { title: 'Estado del sistema', text: 'Lista transparente de todos los proyectos publicados con enlaces directos.', cta: 'Ver estado', href: '/status.html' },
    ],
  },
  fr: {
    title: 'Outils clients et portails',
    lead: 'Suivi des tâches, paiements et état des projets au même endroit.',
    items: [
      { title: 'Portail client', text: 'Signalez vos demandes directement et suivez le développement en temps réel.', cta: 'Ouvrir le portail', href: '/tasks.html' },
      { title: 'Paiement et facturation', text: 'Choisissez un forfait et demandez une facture. Paiement par carte bientôt disponible.', cta: 'Aller au paiement', href: '/payment.html' },
      { title: 'État du système', text: 'Liste transparente de tous les projets en ligne avec liens directs.', cta: 'Voir l’état', href: '/status.html' },
    ],
  },
  ar: {
    title: 'أدوات وبوابات العملاء',
    lead: 'متابعة المهام وطلبات الدفع وحالة المشاريع في مكان واحد.',
    items: [
      { title: 'بوابة المهام للعملاء', text: 'سجّل الأخطاء والطلبات مباشرة وتابع مراحل التطوير والاختبار.', cta: 'دخول البوابة', href: '/tasks.html' },
      { title: 'الدفع والتحصيل', text: 'اختر الباقة واطلب الفاتورة. بوابة الدفع بالبطاقة قريباً.', cta: 'صفحة الدفع', href: '/payment.html' },
      { title: 'حالة النظام', text: 'قائمة شفافة بجميع المشاريع المنشورة مع روابطها المباشرة.', cta: 'عرض الحالة', href: '/status.html' },
    ],
  },
};

const estimatorSection = (lang: Lang, c: Copy) => {
  const e = ESTIMATOR_COPY[lang];
  return `<section class="section tint" id="estimator"><div class="wrap">
<h2>${e.title}</h2><p class="lead">${e.lead}</p>
<div class="estimator-grid" data-estimator data-weeks-unit="${c.packages.weeks}" data-contact-url="${path(lang, 'contact')}">
  <div>
    <div class="est-group"><span class="est-label">${e.s1}</span>
      <div class="choice-grid">
        <button type="button" class="choice-btn active" aria-pressed="true" data-est-type="saas" data-min="4" data-max="6"><strong>${e.types[0]}</strong></button>
        <button type="button" class="choice-btn" aria-pressed="false" data-est-type="boutique" data-min="3" data-max="4"><strong>${e.types[1]}</strong></button>
        <button type="button" class="choice-btn" aria-pressed="false" data-est-type="field-sales" data-min="5" data-max="8"><strong>${e.types[2]}</strong></button>
        <button type="button" class="choice-btn" aria-pressed="false" data-est-type="custom" data-min="4" data-max="6"><strong>${e.types[3]}</strong></button>
      </div>
    </div>
    <div class="est-group"><span class="est-label">${e.s2}</span>
      <div class="choice-grid">
        <button type="button" class="choice-btn" aria-pressed="false" data-est-mod="payment" data-add="1"><strong>${e.mods[0]}</strong></button>
        <button type="button" class="choice-btn" aria-pressed="false" data-est-mod="ai" data-add="1"><strong>${e.mods[1]}</strong></button>
        <button type="button" class="choice-btn" aria-pressed="false" data-est-mod="whatsapp" data-add="1"><strong>${e.mods[2]}</strong></button>
        <button type="button" class="choice-btn" aria-pressed="false" data-est-mod="security" data-add="1"><strong>${e.mods[3]}</strong></button>
      </div>
    </div>
    <div class="est-group"><span class="est-label">${e.s3}</span>
      <div class="choice-grid">
        <button type="button" class="choice-btn active" aria-pressed="true" data-est-mode="mvp" data-mult="1"><strong>${e.modes[0]}</strong></button>
        <button type="button" class="choice-btn" aria-pressed="false" data-est-mode="full" data-mult="1.5"><strong>${e.modes[1]}</strong></button>
      </div>
    </div>
  </div>
  <div class="summary-box">
    <div><span class="est-label">${e.out}</span><p class="weeks"><b id="estWeeksOut" dir="ltr">4–6</b> ${c.packages.weeks}</p></div>
    <ul id="estScopeList" class="summary-list"><li><span>${e.types[0]}</span></li><li><span>${e.modes[0]}</span></li></ul>
    <a id="estCtaLink" class="button solid" href="${path(lang, 'contact')}?package=custom">${e.cta}</a>
  </div>
</div>
</div></section>`;
};

const views: Record<Page, (lang: Lang, c: Copy) => string> = {
  home: (lang, c) => {
    const ps = PORTAL_SECTION_COPY[lang];
    return `<section class="hero"><div class="wrap">
<div><h1>${c.hero.title}</h1><p>${c.hero.lead}</p>
<div class="actions"><a class="button" href="${path(lang, 'contact')}">${c.cta}</a><a class="button ghost" href="#work">${c.hero.second}</a><a class="button ghost" href="/tasks.html">${PORTAL_LABELS[lang].tasks}</a></div></div>
${intro(c)}
</div></section>
<section class="section bridge"><div class="wrap">
<h2>${c.bridge.title}</h2><p class="lead">${c.bridge.lead}</p>
<ul>${each(c.bridge.rows, (r, i) => `<li><a href="${path(lang, 'packages')}#${PACKAGES[i].id}"><span class="from">${r.from}</span>${bars(PACKAGES[i].weeks)}<strong>${r.to}</strong><span class="time"><bdi dir="ltr">${PACKAGES[i].weeks}</bdi> ${c.packages.weeks}</span></a></li>`)}</ul>
</div></section>
<section class="section tint" id="work"><div class="wrap">
<h2>${c.work.title}</h2><p class="lead">${c.work.lead}</p>
${gallery(lang, projects.filter((p) => p.shot))}
<a class="button solid" href="${path(lang, 'work')}">${c.work.all} (${projects.length})</a>
</div></section>
<section class="section" id="portals"><div class="wrap">
<h2>${ps.title}</h2><p class="lead">${ps.lead}</p>
<ul class="rows" style="margin-top: 36px;">${each(ps.items, (item) => `<li><h3>${item.title}</h3><p>${item.text}</p><a class="button solid" href="${item.href}">${item.cta}</a></li>`)}</ul>
</div></section>
${estimatorSection(lang, c)}
<section class="section steps"><div class="wrap">
<h2>${c.steps.title}</h2>
<ol>${each(c.steps.items, (s) => `<li><h3>${s.title}</h3><p>${s.text}</p></li>`)}</ol>
</div></section>
${promises(c)}
<section class="section tint split"><div class="wrap"><h2>${c.about.faqTitle}</h2>
<div class="faq">${each(c.about.faq, (f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`)}</div></div></section>
${close(c)}`;
  },

  work: (lang, c) => `${head(c.work.title, c.work.lead)}
${each([false, true], (own) => {
    const group = projects.filter((p) => Boolean(p.own) === own);
    return `<section class="section${own ? ' tint' : ''}"><div class="wrap"><h2>${own ? c.work.own : c.work.clients}</h2>
${gallery(lang, group.filter((p) => p.shot))}${projectList(lang, group.filter((p) => !p.shot))}</div></section>`;
  })}
${close(c)}`,

  services: (_, c) => `${head(c.services.title, c.services.lead)}
<section class="section"><div class="wrap"><ul class="rows">${each(c.services.items, (s) => `<li><h2>${s.title}</h2><p>${s.text}</p><small dir="ltr">${s.tools}</small></li>`)}</ul></div></section>
${close(c)}`,

  packages: (lang, c) => `${head(c.packages.title, c.packages.lead)}
<section class="section"><div class="wrap packages">${each(c.packages.items, (p, i) => `<article id="${PACKAGES[i].id}">
<div><h2>${p.title}</h2><p>${p.text}</p><p class="weeks"><b dir="ltr">${PACKAGES[i].weeks}</b> ${c.packages.weeks}</p></div>
<div><ul>${each(p.list, (l) => `<li>${l}</li>`)}</ul><a class="button solid" href="${path(lang, 'contact')}?package=${PACKAGES[i].id}">${c.packages.ask}</a></div>
</article>`)}</div></section>
${estimatorSection(lang, c)}
${promises(c)}`,

  ai: (_, c) => `${head(c.ai.title, c.ai.lead)}
<section class="section"><div class="wrap"><ul class="rows">${each(c.ai.items, (s) => `<li><h2>${s.title}</h2><p>${s.text}</p></li>`)}</ul></div></section>
<section class="section steps limits"><div class="wrap"><h2>${c.ai.limitsTitle}</h2><ul>${each(c.ai.limits, (l) => `<li>${l}</li>`)}</ul></div></section>
${close(c)}`,

  about: (_, c) => `${head(c.about.title, c.about.lead)}
${promises(c)}
<section class="section tint split"><div class="wrap"><h2>${c.about.faqTitle}</h2>
<div class="faq">${each(c.about.faq, (f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`)}</div></div></section>
${close(c)}`,

  contact: (_, c) => `${head(c.contact.title, c.contact.lead)}
<section class="section"><div class="wrap contact">
<form id="contactForm" action="${WHATSAPP}" target="_blank" data-greeting="${c.contact.greeting}">
<label for="formName">${c.contact.name}</label><input id="formName" autocomplete="name" maxlength="80" required>
<label for="formCompany">${c.contact.company}</label><input id="formCompany" autocomplete="organization" maxlength="80">
<label for="formNeed">${c.contact.need}</label><select id="formNeed"><option>${c.contact.other}</option>${each(c.packages.items, (p, i) => `<option data-package="${PACKAGES[i].id}">${p.title}</option>`)}${each(c.services.items, (s) => `<option>${s.title}</option>`)}</select>
<label for="formMessage">${c.contact.message}</label><textarea id="formMessage" rows="6" maxlength="1000" placeholder="${c.contact.messageHint}" required></textarea>
<div class="trap" aria-hidden="true"><input id="formHoneypot" tabindex="-1" autocomplete="off"></div>
<label class="consent"><input type="checkbox" id="formKvkkConsent" required><span>${c.contact.consent.replace('{kvkk}', `<a href="/legal/data-protection.html" ${EXTERNAL}>${c.contact.kvkk}</a>`)}</span></label>
<button class="button solid">${c.contact.submit}</button>
</form>
<dl><div><dt>${c.contact.phone}</dt><dd><a href="tel:${PHONE.replaceAll(' ', '')}" dir="ltr">${PHONE}</a></dd></div><div><dt>${c.contact.place}</dt><dd>${c.contact.placeValue}</dd></div></dl>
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
