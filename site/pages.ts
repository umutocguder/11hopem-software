// Created by 11Hopem
import { ar } from './content/ar.ts';
import { de } from './content/de.ts';
import { en } from './content/en.ts';
import { es } from './content/es.ts';
import { fr } from './content/fr.ts';
import { tr } from './content/tr.ts';
import { projects } from './projects.ts';
import { LANGS, PAGES, type Copy, type Lang, type Page, type Project } from './types.ts';

export const SITE = 'https://11hopem.com';
export const copies: Record<Lang, Copy> = { tr, en, de, es, fr, ar };

const PHONE = '+90 507 490 26 05';
const EMAIL = 'umutocgdr@gmail.com';
const WHATSAPP = 'https://wa.me/905074902605';
const EXTERNAL = 'target="_blank" rel="noopener noreferrer"';
const PACKAGES = [
  { id: 'field-sales', weeks: '6–8' },
  { id: 'boutique', weeks: '3–4' },
  { id: 'whatsapp', weeks: '3–5' },
  { id: 'custom', weeks: '4–6' },
];

export const path = (lang: Lang, page: Page) =>
  `${lang === 'tr' ? '' : `/${lang}`}/${page === 'home' ? '' : PAGES[page]}`;

const each = <T>(items: readonly T[], render: (item: T, index: number) => string) => items.map(render).join('');
const whatsapp = (c: Copy) => `${WHATSAPP}?text=${encodeURIComponent(c.contact.greeting)}`;
const mark = (className: string) =>
  `<svg class="${className}" viewBox="14 12 92 96" aria-hidden="true"><path class="one" d="M14 29 31 12H38V108H14Z"/><path class="one two" d="M82 29 99 12H106V108H82Z"/><path class="bar" d="M46 57H74V69H46Z"/></svg>`;

type Layout = {
  lang: Lang;
  page?: Page;
  title: string;
  desc: string;
  canonical?: string;
  assets: { css: string; js: string };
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
        email: EMAIL,
        telephone: PHONE.replaceAll(' ', ''),
        address: { '@type': 'PostalAddress', addressLocality: 'Ankara', addressCountry: 'TR' },
      },
      { '@type': 'WebSite', name: '11Hopem', url: `${SITE}/`, inLanguage: lang, publisher: { '@id': `${SITE}/#organization` } },
    ],
  };
}

const navLinks = (lang: Lang, page?: Page) =>
  each(Object.entries(copies[lang].nav) as [Page, string][], ([key, label]) =>
    `<a href="${path(lang, key)}"${key === page ? ' aria-current="page"' : ''}>${label}</a>`);

export function header(lang: Lang, page?: Page) {
  const c = copies[lang];
  const languages = each(LANGS, (l) =>
    `<a href="${path(l, page ?? 'home')}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''}>${copies[l].label}</a>`);
  return `<a class="skip" href="#main">${c.skip}</a>
<header class="top">
<div class="wrap">
<a class="logo" href="${path(lang, 'home')}"><img src="/assets/images/brand/logo-on-blue.svg" alt="11Hopem" width="164" height="34"></a>
<nav class="links" aria-label="${c.menu}">${navLinks(lang, page)}</nav>
<details class="drop languages"><summary aria-label="${c.language}: ${c.label}">${lang.toUpperCase()}</summary><div>${languages}</div></details>
<details class="drop menu"><summary>${c.menu}</summary><nav aria-label="${c.menu}">${navLinks(lang, page)}</nav></details>
</div>
</header>`;
}

export function footer(lang: Lang, page?: Page) {
  const c = copies[lang];
  return `<footer class="foot">
<div class="wrap">
<div class="address"><img src="/assets/images/brand/logo-dark.svg" alt="11Hopem" width="164" height="34">
<a href="tel:${PHONE.replaceAll(' ', '')}" dir="ltr">${PHONE}</a><a href="mailto:${EMAIL}">${EMAIL}</a><span>${c.contact.placeValue}</span></div>
<nav aria-label="${c.footer.pages}"><h2>${c.footer.pages}</h2>${navLinks(lang, page)}</nav>
<nav aria-label="${c.footer.customers}"><h2>${c.footer.customers}</h2><a href="/tasks.html">${c.footer.portal}</a><a href="/payment.html">${c.footer.payment}</a><a href="/ops-console.html">${c.footer.status}</a></nav>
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
<meta name="theme-color" content="#1d4ed8">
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
<script src="${assets.js}" defer></script>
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

const views: Record<Page, (lang: Lang, c: Copy) => string> = {
  home: (lang, c) => `<section class="hero"><div class="wrap">
<div><h1>${c.hero.title}</h1><p>${c.hero.lead}</p>
<div class="actions"><a class="button" href="${path(lang, 'contact')}">${c.cta}</a><a class="button ghost" href="#work">${c.hero.second}</a></div></div>
${mark('mark')}
</div></section>
<section class="section bridge"><div class="wrap">
<h2>${c.bridge.title}</h2><p class="lead">${c.bridge.lead}</p>
<ul>${each(c.bridge.rows, (r, i) => `<li><a href="${path(lang, 'packages')}#${PACKAGES[i].id}"><span class="from">${r.from}</span><span class="line"></span><strong>${r.to}</strong><span class="time"><bdi dir="ltr">${PACKAGES[i].weeks}</bdi> ${c.packages.weeks}</span></a></li>`)}</ul>
</div></section>
<section class="section tint" id="work"><div class="wrap">
<h2>${c.work.title}</h2><p class="lead">${c.work.lead}</p>
${gallery(lang, projects.filter((p) => p.shot))}
<a class="button solid" href="${path(lang, 'work')}">${c.work.all} (${projects.length})</a>
</div></section>
<section class="section steps"><div class="wrap">
<h2>${c.steps.title}</h2>
<ol>${each(c.steps.items, (s) => `<li><h3>${s.title}</h3><p>${s.text}</p></li>`)}</ol>
</div></section>
${promises(c)}
${close(c)}`,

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
<dl><div><dt>${c.contact.phone}</dt><dd><a href="tel:${PHONE.replaceAll(' ', '')}" dir="ltr">${PHONE}</a></dd></div><div><dt>${c.contact.email}</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd></div><div><dt>${c.contact.place}</dt><dd>${c.contact.placeValue}</dd></div></dl>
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
