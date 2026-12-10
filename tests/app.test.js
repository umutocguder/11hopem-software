/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('Verify legal documents presence', () => {
  const legalDir = path.join(__dirname, '..', 'legal');
  assert.ok(fs.existsSync(legalDir), 'Legal directory must exist');

  const requiredDocs = ['cookie-policy.html', 'privacy-policy.html', 'data-protection.html', 'terms-of-service.html', 'company-info.html'];
  for (const doc of requiredDocs) {
    const docPath = path.join(legalDir, doc);
    assert.ok(fs.existsSync(docPath), `Document ${doc} must exist`);
    const content = fs.readFileSync(docPath, 'utf-8');
    assert.ok(content.includes('11Hopem'), `${doc} must mention company name`);
  }
});

test('Verify SEO sitemap and robots.txt', () => {
  const sitemapPath = path.join(__dirname, '..', 'sitemap.xml');
  assert.ok(fs.existsSync(sitemapPath), 'sitemap.xml must exist');
  const sitemap = fs.readFileSync(sitemapPath, 'utf-8');
  assert.ok(sitemap.includes('https://11hopem.com'), 'sitemap must point to 11hopem.com');

  const robotsPath = path.join(__dirname, '..', 'robots.txt');
  assert.ok(fs.existsSync(robotsPath), 'robots.txt must exist');
  const robots = fs.readFileSync(robotsPath, 'utf-8');
  assert.ok(robots.includes('Sitemap: https://11hopem.com/sitemap.xml'), 'robots.txt must declare sitemap URL');
});

test('Verify brand theme colors and assets', () => {
  const faviconPath = path.join(__dirname, '..', 'favicon.svg');
  assert.ok(fs.existsSync(faviconPath), 'favicon.svg must exist');
  const favicon = fs.readFileSync(faviconPath, 'utf-8');
  assert.ok(favicon.includes('<svg'), 'favicon must be valid SVG');
});

test('Verify Google SERP Logo assets, WebManifest and Sitelinks structured data', () => {
  const rootDir = path.join(__dirname, '..');

  // 1. Googlebot multiple-of-48px favicon set & logos
  const requiredIcons = [
    'favicon.ico',
    'favicon.svg',
    'favicon-48x48.png',
    'favicon-96x96.png',
    'favicon-144x144.png',
    'favicon-192x192.png',
    'favicon-512x512.png',
    'apple-touch-icon.png',
    'logo.png',
    'og-image.png'
  ];
  for (const icon of requiredIcons) {
    const iconPath = path.join(rootDir, icon);
    assert.ok(fs.existsSync(iconPath), `Icon asset ${icon} must exist in root`);
    const publicPath = path.join(rootDir, 'public', icon);
    assert.ok(fs.existsSync(publicPath), `Icon asset ${icon} must exist in public/`);
  }

  // 2. Web App Manifest
  const manifestPath = path.join(rootDir, 'site.webmanifest');
  assert.ok(fs.existsSync(manifestPath), 'site.webmanifest must exist');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
  assert.strictEqual(manifest.name, '11Hopem Kurumsal Yazılım');
  assert.ok(manifest.icons && manifest.icons.length >= 4, 'Manifest must have at least 4 icon sizes');

  // 3. Schema.org Logo and Sitelinks structured data in index.html
  const indexPath = path.join(rootDir, 'index.html');
  const html = fs.readFileSync(indexPath, 'utf-8');
  assert.ok(html.includes('"@type": "Organization"'), 'Organization schema must exist for Google logo');
  assert.ok(html.includes('"url": "https://11hopem.com/logo.png"') || html.includes('"logo":'), 'Logo URL must be present');
  assert.ok(html.includes('"@type": "WebSite"'), 'WebSite schema must exist for Google sitelinks');
  assert.ok(html.includes('"@type": "SiteNavigationElement"'), 'SiteNavigationElement schema must exist for Google sitelinks');
  assert.ok(html.includes('https://11hopem.com/references.html'), 'Sitelinks must include references');
  assert.ok(html.includes('https://11hopem.com/services.html'), 'Sitelinks must include services');
  assert.ok(html.includes('https://11hopem.com/packages.html'), 'Sitelinks must include packages');
  assert.ok(html.includes('https://11hopem.com/ai.html'), 'Sitelinks must include ai');

  // 4. HTML Head Favicon Declarations
  assert.ok(html.includes('rel="icon" href="/favicon.ico" sizes="48x48"'), 'favicon.ico 48x48 must be declared in head');
  assert.ok(html.includes('rel="icon" type="image/png" sizes="48x48"'), 'favicon-48x48.png must be declared in head');
  assert.ok(html.includes('rel="apple-touch-icon" sizes="180x180"'), 'apple-touch-icon 180x180 must be declared in head');
  assert.ok(html.includes('rel="manifest" href="/site.webmanifest"'), 'site.webmanifest must be declared in head');

  // 5. Standalone subpages BreadcrumbList schema
  const standalonePages = ['references.html', 'services.html', 'packages.html', 'ai.html', 'about.html', 'contact.html'];
  for (const page of standalonePages) {
    const pageContent = fs.readFileSync(path.join(rootDir, page), 'utf-8');
    assert.ok(pageContent.includes('BreadcrumbList'), `${page} must contain BreadcrumbList schema for sitelinks snippet`);
    assert.ok(pageContent.includes('rel="manifest" href="/site.webmanifest"'), `${page} must declare webmanifest`);
  }
});

test('Verify security headers in _headers', () => {
  const headersPath = path.join(__dirname, '..', '_headers');
  const vercelPath = path.join(__dirname, '..', 'vercel.json');
  if (fs.existsSync(headersPath)) {
    const content = fs.readFileSync(headersPath, 'utf-8');
    assert.ok(content.includes('X-Frame-Options'), 'X-Frame-Options required');
    assert.ok(content.includes('X-Content-Type-Options'), 'X-Content-Type-Options required');
    assert.ok(content.includes('Strict-Transport-Security'), 'Strict-Transport-Security required');
    assert.ok(content.includes('Content-Security-Policy'), 'Content-Security-Policy required');
  } else {
    assert.ok(fs.existsSync(vercelPath), 'vercel.json or _headers must exist');
    const vercelConfig = JSON.parse(fs.readFileSync(vercelPath, 'utf-8'));
    assert.ok(vercelConfig.headers && vercelConfig.headers.length > 0, 'headers must be defined');
    const headerKeys = vercelConfig.headers[0].headers.map(h => h.key);
    assert.ok(headerKeys.includes('X-Frame-Options'), 'X-Frame-Options required');
    assert.ok(headerKeys.includes('X-Content-Type-Options'), 'X-Content-Type-Options required');
    assert.ok(headerKeys.includes('Strict-Transport-Security'), 'Strict-Transport-Security required');
    assert.ok(headerKeys.includes('Content-Security-Policy'), 'Content-Security-Policy required');
  }
});

test('Verify KVKK consent compliance and security protections in index.html', () => {
  const indexPath = path.join(__dirname, '..', 'index.html');
  const html = fs.readFileSync(indexPath, 'utf-8');
  
  // KVKK compliance: checkbox must NOT be pre-ticked
  assert.ok(!html.includes('id="formKvkkConsent" required checked'), 'KVKK checkbox must not be pre-checked');
  assert.ok(html.includes('id="formKvkkConsent" required'), 'KVKK consent checkbox must exist');
  
  // Honeypot spam trap
  assert.ok(html.includes('id="formHoneypot"'), 'Honeypot anti-spam trap must exist');
  
  // External links safety: all target="_blank" must include rel="noopener noreferrer"
  const blankLinks = html.match(/<a\s+[^>]*target=["']_blank["'][^>]*>/gi) || [];
  for (const link of blankLinks) {
    assert.ok(
      link.includes('rel="noopener noreferrer"') || link.includes("rel='noopener noreferrer'"),
      `Link missing rel="noopener noreferrer": ${link}`
    );
  }
});

test('Verify live SaaS & web projects showcase', () => {
  const indexPath = path.join(__dirname, '..', 'index.html');
  const html = fs.readFileSync(indexPath, 'utf-8');

  assert.ok(html.includes('id="canli-projeler"'), 'canli-projeler section must exist');
  assert.ok(html.includes('missbetyy.com') || html.includes('misbetyy-butik'), 'Misbetyy Butik reference must exist');
  assert.ok(html.includes('osman-savas.11hopem.com'), 'Osman Savas reference must exist');
  assert.ok(html.includes('sigorta-takip.11hopem.com'), 'Sigorta Takip reference must exist');
  assert.ok(html.includes('sondaj.11hopem.com'), 'NMG Sondaj reference must exist');
  assert.ok(html.includes('finans.11hopem.com'), '11Hopem Finansor reference must exist');
  assert.ok(html.includes('marketing.11hopem.com'), 'Marketing Academy reference must exist');
  assert.ok(html.includes('temavip.11hopem.com'), 'TemaVIP reference must exist');
  assert.ok(html.includes('ydyspor.com') || html.includes('yuzdeyuz-spor-merkezi'), 'Yüzdeyüz Spor reference must exist');
  assert.ok(!html.includes('gym.11hopem.com'), 'FitQueen reference must not exist');
  assert.ok(html.includes('elif-arisahin.11hopem.com'), 'Elif Arışahin reference must exist');
  assert.ok(html.includes('davetiye.11hopem.com'), 'Dijital Takı reference must exist');
  assert.ok(html.includes('sigorta.11hopem.com'), 'Öçgüderler Sigorta reference must exist');
  assert.ok(html.includes('perihan-ocguder.11hopem.com'), 'Perihan Öçgüder reference must exist');
  assert.ok(html.includes('/assets/images/logos/misbetyy.svg'), 'Misbetyy logo must be referenced');
  assert.ok(html.includes('/assets/images/logos/yuzdeyuz.svg'), 'Yüzdeyüz logo must be referenced');
  assert.ok(!html.includes('/assets/images/logos/fitqueen.svg'), 'FitQueen logo must not be referenced in index.html');
  assert.ok(html.includes('/assets/images/logos/elif-arisahin.svg'), 'Elif Arışahin logo must be referenced');
  assert.ok(html.includes('/assets/images/logos/nmg-sondaj.svg'), 'NMG Sondaj logo must be referenced');
  assert.ok(html.includes('/assets/images/logos/perihan-ocguder.svg'), 'Perihan Öçgüder logo must be referenced');
});

test('Verify Multi-Language (TR/EN/DE/ES/FR/AR) dictionary parity and structure', async () => {
  const { default: vm } = await import('node:vm');
  const translationsPath = path.join(__dirname, '..', 'assets', 'js', 'translations.js');
  assert.ok(fs.existsSync(translationsPath), 'translations.js must exist');

  const code = fs.readFileSync(translationsPath, 'utf-8');
  vm.runInThisContext(code);

  const dict = globalThis.I18N_TRANSLATIONS;
  assert.ok(dict, 'I18N_TRANSLATIONS must be defined');
  const languages = ['tr', 'en', 'de', 'es', 'fr', 'ar'];
  for (const lang of languages) {
    assert.ok(dict[lang], `${lang.toUpperCase()} translations dictionary must exist`);
    const keys = Object.keys(dict[lang]);
    assert.ok(keys.length >= 250, `${lang.toUpperCase()} dictionary must have at least 250 keys (found ${keys.length})`);
  }

  const trKeys = Object.keys(dict.tr);

  // Assert complete parity: every key in tr exists across all supported languages
  for (const lang of languages) {
    for (const key of trKeys) {
      assert.ok(dict[lang][key] !== undefined, `Key '${key}' exists in TR but missing in ${lang.toUpperCase()} dictionary`);
    }
  }

  // Assert EN dictionary has no leaked Turkish characters outside proper brand/client nouns
  const allowedProperNouns = ['Öçgüderler', 'Öçgüder', 'Yüzdeyüz', 'Kargokapımda', 'Arışahin', 'Bahadır', 'Savaş', 'Nilgün', 'Arpacı', 'Türkiye', 'İstanbul', 'Düğün'];
  for (const [k, val] of Object.entries(dict.en)) {
    let cleaned = String(val);
    for (const pn of allowedProperNouns) cleaned = cleaned.split(pn).join('');
    assert.ok(!/[çğıöşüÇĞİÖŞÜ]/.test(cleaned), `EN key '${k}' contains untranslated Turkish character: ${val}`);
  }
  assert.strictEqual(dict.en.marquee_tag, 'OUR TRUSTED PARTNERS');
  assert.strictEqual(dict.en.pkg_tag, 'SOLUTION PACKAGES');

  // Assert every data-i18n key used in index.html exists in TR and EN
  const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf-8');
  const usedKeys = new Set([...indexHtml.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)].map(m => m[1]));
  for (const key of usedKeys) {
    assert.ok(dict.tr[key] !== undefined, `index.html data-i18n key '${key}' missing in TR`);
    assert.ok(dict.en[key] !== undefined, `index.html data-i18n key '${key}' missing in EN`);
  }

  // Assert main.js dispatches 11hopem:langchange for dynamic widgets
  const mainJs = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'main.js'), 'utf-8');
  assert.ok(mainJs.includes('11hopem:langchange'), 'main.js must dispatch 11hopem:langchange');
});

test('Verify Multi-Language HTML markup, language switchers, and script execution', () => {
  const indexPath = path.join(__dirname, '..', 'index.html');
  const html = fs.readFileSync(indexPath, 'utf-8');

  // Verify language switcher presence
  assert.ok(html.includes('lang-switcher'), 'Language switcher container must exist');
  assert.ok(html.includes('data-lang="tr"'), 'TR language button must exist');
  assert.ok(html.includes('data-lang="en"'), 'EN language button must exist');

  // Verify scripts order
  const trScriptIdx = html.indexOf('/assets/js/translations.js');
  const mainScriptIdx = html.indexOf('/assets/js/main.js');
  assert.ok(trScriptIdx !== -1, 'translations.js must be included in index.html');
  assert.ok(mainScriptIdx !== -1, 'main.js must be included in index.html');
  assert.ok(trScriptIdx < mainScriptIdx, 'translations.js must be loaded before main.js');

  // Verify that all data-i18n keys in index.html exist in dictionary
  const dict = globalThis.I18N_TRANSLATIONS;
  const i18nMatches = [...html.matchAll(/data-i18n=["']([^"']+)["']/g)].map(m => m[1]);
  const placeholderMatches = [...html.matchAll(/data-i18n-placeholder=["']([^"']+)["']/g)].map(m => m[1]);

  assert.ok(i18nMatches.length >= 150, `index.html must have at least 150 data-i18n tags (found ${i18nMatches.length})`);

  for (const key of [...i18nMatches, ...placeholderMatches]) {
    assert.ok(dict.tr[key] !== undefined, `HTML data-i18n tag '${key}' missing in TR translations`);
    assert.ok(dict.en[key] !== undefined, `HTML data-i18n tag '${key}' missing in EN translations`);
  }
});

test('Verify benchmark features: Announcement bar, Dropdown submenus, and Callback modal', () => {
  const indexPath = path.join(__dirname, '..', 'index.html');
  const html = fs.readFileSync(indexPath, 'utf-8');

  // 1. Top Announcement Bar
  assert.ok(html.includes('top-announcement-bar'), 'Top announcement bar must exist');
  assert.ok(html.includes('announcement-btn'), 'Announcement call-back button must exist');

  // 2. Dropdown Submenus
  assert.ok(html.includes('has-dropdown'), 'Navigation must include dropdown submenus');
  assert.ok(html.includes('dropdown-menu'), 'Dropdown menu container must exist');
  assert.ok(html.includes('nav_solutions'), 'Solution packages nav dropdown must exist');
  assert.ok(html.includes('nav_portfolio_menu'), 'Portfolio/showcase nav dropdown must exist');

  // 3. Callback Request Modal
  assert.ok(html.includes('id="callbackModal"'), 'Callback modal must exist');
  assert.ok(html.includes('id="callbackForm"'), 'Callback form must exist');
  assert.ok(html.includes('callback-trigger'), 'Callback triggers must exist across page');
});

test('Verify infinite scrolling marquee with Zootech & Misbetyy Butik, and Solution Packages', () => {
  const indexPath = path.join(__dirname, '..', 'index.html');
  const html = fs.readFileSync(indexPath, 'utf-8');

  // 1. Marquee Section
  assert.ok(html.includes('id="kayan-referanslar"'), 'Kayan referanslar marquee section must exist');
  assert.ok(html.includes('marquee-track'), 'Marquee track must exist for continuous CSS scroll');
  assert.ok(html.includes('pause-on-hover'), 'Marquee must support pause on hover');

  // 2. Prominent inclusion of Misbetyy Butik and live sites in marquee
  assert.ok(html.includes('NMG Sondaj'), 'NMG Sondaj must be featured in sliding marquee');
  assert.ok(html.includes('marquee_sondaj_tag'), 'NMG Sondaj tag must exist in marquee');
  assert.ok(html.includes('Misbetyy Butik'), 'Misbetyy Butik must be featured in sliding marquee');
  assert.ok(html.includes('marquee_misbetyy_tag'), 'Misbetyy Butik tag must exist in marquee');
  assert.ok(html.includes('marquee-highlight'), 'Highlighted marquee styling must exist');

  // 3. Turnkey Solution Packages
  assert.ok(html.includes('id="paketler"'), 'Turnkey packages section must exist');
  assert.ok(html.includes('id="paket-ecom"'), 'Boutique E-commerce package must exist');
  assert.ok(html.includes('id="paket-saha"'), 'Field sales B2B package must exist');
  assert.ok(html.includes('id="paket-crm"'), 'WhatsApp CRM package must exist');
  assert.ok(html.includes('id="paket-mvp"'), 'Custom SaaS/MVP package must exist');
});

test('Verify AI & LLM integration section, spotlight banner, and navigation', () => {
  const indexPath = path.join(__dirname, '..', 'index.html');
  const html = fs.readFileSync(indexPath, 'utf-8');

  // 1. Dedicated AI Section
  assert.ok(html.includes('id="yapay-zeka"'), 'yapay-zeka section must exist');
  assert.ok(html.includes('ai-grid'), 'AI grid must exist');
  assert.ok(html.includes('ai_tag'), 'AI tag must exist');
  assert.ok(html.includes('ai_title'), 'AI title must exist');
  assert.ok(html.includes('ai-pipeline-card'), 'AI pipeline card must exist');
  assert.ok(html.includes('ai-metrics-banner'), 'AI metrics banner must exist');

  // 2. Services Spotlight
  assert.ok(html.includes('service-ai-spotlight'), 'service-ai-spotlight must exist in services');

  // 3. Navigation Dropdown & Footer
  assert.ok(html.includes('href="#yapay-zeka"'), 'Navigation must link to #yapay-zeka');
  assert.ok(html.includes('nav_sub_ai_title'), 'nav_sub_ai_title translation key must exist');
  assert.ok(html.includes('footer_link_ai'), 'footer_link_ai translation key must exist');

  // 4. Callback & Contact Option
  assert.ok(html.includes('value="ai"'), 'Callback modal must include AI package option');
  assert.ok(html.includes('form_opt_service_ai'), 'Contact form must include AI service option');
});

test('Verify Dark/Light theme toggle, Hamburger drawer navigation, and Upgraded References UI', () => {
  const indexPath = path.join(__dirname, '..', 'index.html');
  const cssPath = path.join(__dirname, '..', 'assets', 'css', 'style.css');
  const jsPath = path.join(__dirname, '..', 'assets', 'js', 'main.js');

  const html = fs.readFileSync(indexPath, 'utf-8');
  const css = fs.readFileSync(cssPath, 'utf-8');
  const js = fs.readFileSync(jsPath, 'utf-8');

  // 1. Theme Toggle System
  assert.ok(html.includes('id="themeToggleBtn"'), 'Theme toggle button must exist in HTML');
  assert.ok(css.includes('[data-theme="light"]'), 'CSS must declare [data-theme="light"] variables');
  assert.ok(js.includes('THEME_STORAGE_KEY'), 'main.js must persist theme state to localStorage');
  assert.ok(js.includes('toggleTheme'), 'main.js must define toggleTheme function');

  // 2. Off-Canvas Hamburger Navigation Drawer
  assert.ok(html.includes('id="navDrawer"'), 'navDrawer aside element must exist');
  assert.ok(html.includes('id="drawerBackdrop"'), 'drawerBackdrop overlay must exist');
  assert.ok(html.includes('id="drawerToggleBtn"'), 'drawerToggleBtn button must exist');
  assert.ok(html.includes('id="drawerCloseBtn"'), 'drawerCloseBtn button must exist');
  assert.ok(css.includes('.nav-drawer'), 'CSS must style .nav-drawer');
  assert.ok(css.includes('.drawer-backdrop'), 'CSS must style .drawer-backdrop');
  assert.ok(js.includes('openDrawer'), 'main.js must define openDrawer function');
  assert.ok(js.includes('closeDrawer'), 'main.js must define closeDrawer function');

  // 3. Multi-Language (6 Languages) Buttons
  const requiredLangs = ['tr', 'en', 'de', 'es', 'fr', 'ar'];
  for (const lang of requiredLangs) {
    assert.ok(html.includes(`data-lang="${lang}"`), `Language button for ${lang} must exist in HTML`);
  }

  // 4. Upgraded Reference Cards & Clickable Domain Pills
  assert.ok(html.includes('ref-domain-pill'), 'Reference cards must contain ref-domain-pill');
  assert.ok(html.includes('https://ydyspor.com') && html.includes('ydyspor.com'), 'Yüzdeyüz Spor live domain pill must exist');
  assert.ok(html.includes('https://missbetyy.com') && html.includes('missbetyy.com'), 'Misbetyy live domain pill must exist');
  assert.ok(html.includes('https://sondaj.11hopem.com') && html.includes('sondaj.11hopem.com'), 'NMG Sondaj live domain pill must exist');

  // 5. Clean 11Hopem Portfolio (Zero Corporate Past Mentions)
  assert.ok(!html.includes('iscep.svg'), 'index.html must not contain iscep.svg');
  assert.ok(!html.includes('homewhiz.svg'), 'index.html must not contain homewhiz.svg');
  assert.ok(!html.includes('csib-doa.svg'), 'index.html must not contain csib-doa.svg');
  assert.ok(!html.includes('kgm-aus.svg'), 'index.html must not contain kgm-aus.svg');
  assert.ok(!html.includes('abb-ddks.svg'), 'index.html must not contain abb-ddks.svg');
  assert.ok(!html.includes('kurucu-deneyimi'), 'index.html must not contain legacy corporate projects anchor');
  assert.ok(!html.includes('id="kurucu"'), 'index.html must not contain kurucu leadership section');
});

test('Verify dedicated standalone pages exist and have valid structure, with redirect for legacy page', () => {
  const pages = [
    'references.html',
    'ai.html',
    'packages.html',
    'services.html',
    'about.html',
    'contact.html'
  ];
  for (const page of pages) {
    const pagePath = path.join(__dirname, '..', page);
    assert.ok(fs.existsSync(pagePath), `Page ${page} must exist in root`);
    const content = fs.readFileSync(pagePath, 'utf-8');
    assert.ok(content.includes('<!DOCTYPE html>'), `${page} must be valid HTML5`);
    assert.ok(content.includes('/assets/css/style.css'), `${page} must link to style.css`);
    assert.ok(content.includes('/assets/js/translations.js'), `${page} must include translations.js`);
    assert.ok(content.includes('/assets/js/main.js'), `${page} must include main.js`);
    assert.ok(content.includes('id="navDrawer"'), `${page} must include hamburger drawer`);
    assert.ok(content.includes('id="themeToggleBtn"'), `${page} must include theme switcher`);
  }

  // Verify experience.html safely redirects to /references.html
  const legacyPagePath = path.join(__dirname, '..', 'experience.html');
  assert.ok(fs.existsSync(legacyPagePath), 'Legacy experience.html must exist as redirect file');
  const legacyContent = fs.readFileSync(legacyPagePath, 'utf-8');
  assert.ok(legacyContent.includes('references.html'), 'Legacy page must redirect to references.html');
});

test('Verify Enterprise Enhancements: Project Estimator, Engineering SLA, Client Testimonials & Live Status Pill', () => {
  const indexPath = path.join(__dirname, '..', 'index.html');
  const html = fs.readFileSync(indexPath, 'utf-8');

  // 1. Status mark in the top announcement bar.
  //    The pulsing dot was removed on 29.10.2026: it animated on every load while
  //    being wired to nothing, which made it an unbacked liveness claim. The mark
  //    now links to the console that actually reports status.
  assert.ok(html.includes('ops-live-pill'), 'Status mark must exist in announcement bar');
  assert.ok(html.includes('ops_status_live'), 'Translation key for ops status must exist');
  assert.ok(
    /<a class="ops-live-pill" href="\/ops-console\.html"/.test(html),
    'Status mark must link to the ops console rather than assert liveness decoratively'
  );
  assert.ok(!html.includes('announcement-pulse'), 'Unwired pulse dot must not return');

  // 2. Interactive Project Estimator & Scope Simulator
  assert.ok(html.includes('id="hesaplayici"'), '#hesaplayici section must exist');
  assert.ok(html.includes('estimator-wrapper'), 'estimator-wrapper must exist');
  assert.ok(html.includes('data-type="mobile"'), 'Mobile type option must exist');
  assert.ok(html.includes('data-type="ecom"'), 'E-commerce type option must exist');
  assert.ok(html.includes('data-type="saas"'), 'SaaS type option must exist');
  assert.ok(html.includes('data-type="ai"'), 'AI type option must exist');
  assert.ok(html.includes('data-mod="pos"'), 'POS module option must exist');
  assert.ok(html.includes('data-mod="ai"'), 'AI module option must exist');
  assert.ok(html.includes('data-mode="mvp"'), 'MVP launch mode option must exist');
  assert.ok(html.includes('id="estimatorCtaBtn"'), 'Estimator submit CTA button must exist');

  // 3. Engineering Guarantees SLA Strip
  assert.ok(html.includes('id="guvenceler"'), '#guvenceler section must exist');
  assert.ok(html.includes('guarantees-grid'), 'guarantees-grid must exist');
  assert.ok(html.includes('guarantees_tag'), 'guarantees_tag translation key must exist');
  assert.ok(html.includes('guarantees_title'), 'guarantees_title translation key must exist');
  assert.ok(html.includes('%100 Kod Mülkiyeti'), 'Guarantee 1 title must exist');
  assert.ok(html.includes('Doğrudan Baş Mimar Kodlaması'), 'Guarantee 2 title must exist');
  assert.ok(html.includes('Sabit Kapsam'), 'Guarantee 3 title must exist');
  assert.ok(html.includes('30 Gün Ücretsiz Canlı Desteği'), 'Guarantee 4 title must exist');
  assert.ok(html.includes('Banka Seviyesi Güvenlik'), 'Guarantee 5 title must exist');

  // 4. Verified Client Testimonials & Founder Metrics
  assert.ok(html.includes('id="musteri-yorumlari"'), '#musteri-yorumlari section must exist');
  assert.ok(html.includes('testimonials-grid'), 'testimonials-grid must exist');
  assert.ok(html.includes('testimonials_tag'), 'testimonials_tag key must exist');
  assert.ok(html.includes('testimonials_title'), 'testimonials_title key must exist');
  assert.ok(html.includes('Misbetyy Butik'), 'Testimonial 1 Misbetyy Butik must exist');
  assert.ok(html.includes('Zootech Veteriner'), 'Testimonial 2 Zootech Veteriner must exist');
  assert.ok(html.includes('Next.js &amp; Vercel Vitrin'), 'Testimonial architectural pill must exist');

  // 5. Interactive FAQ Search & Category Filters
  assert.ok(html.includes('id="faqSearchInput"'), 'FAQ search input must exist');
  assert.ok(html.includes('faq-pill-btn'), 'FAQ category filter buttons must exist');

  // 6. New Live Projects & SVG logos
  const newProjectUrls = [
    'bahadir-duran.11hopem.com',
    'create.11hopem.com',
    'akademi.11hopem.com',
    '11hopem.com',
    'nilgun-arpaci.11hopem.com'
  ];
  for (const url of newProjectUrls) {
    assert.ok(html.includes(url), `Project URL ${url} must be present in index.html showcase`);
  }

  const newLogos = [
    'bahadir-duran.svg',
    '11aicreate.svg',
    '11ai-academy.svg',
    'nilgun-arpaci.svg',
    'nmg-sondaj.svg',
    'finans-asistani.svg',
    'marketing-academy.svg',
    'copcatan-ai.svg',
    'venture-lab.svg',
    'friendzone.svg',
    'moon-sweepers.svg'
  ];
  for (const logo of newLogos) {
    const logoPath = path.join(__dirname, '..', 'assets', 'images', 'logos', logo);
    assert.ok(fs.existsSync(logoPath), `Logo file ${logo} must exist in assets/images/logos/`);
    assert.ok(html.includes(logo), `Logo ${logo} must be referenced in index.html`);
  }

  // 7. No fabricated AggregateRating or exaggerated vanity metrics
  assert.ok(!html.includes('"reviewCount": "58"'), 'Fabricated reviewCount 58 must not exist');
  assert.ok(!html.includes('>55+<'), 'Fabricated 55+ brands claim must not exist');
  assert.ok(!html.includes('>2M+<'), 'Fabricated 2M+ users claim must not exist');
  assert.ok(!html.includes('>%99.99<'), 'Fabricated 99.99% SLA claim must not exist');
});




