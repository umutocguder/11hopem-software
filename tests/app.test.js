/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { copies } from '../site/pages.ts';
import { projects } from '../site/projects.ts';
import { LANGS, PAGES } from '../site/types.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const site = path.join(root, 'public');
const read = (file) => fs.readFileSync(path.join(site, file), 'utf-8');
const prefix = (lang) => (lang === 'tr' ? '' : `${lang}/`);
const marketing = LANGS.flatMap((lang) => Object.values(PAGES).map((file) => prefix(lang) + (file || 'index.html')));
const legal = ['cookie-policy', 'privacy-policy', 'data-protection', 'terms-of-service', 'company-info'].map((name) => `legal/${name}.html`);
const everyPage = [...marketing, ...legal, '404.html'];

test('Every page exists in every language with its own language, title and description', () => {
  assert.strictEqual(marketing.length, 30);
  const titles = new Set();
  for (const file of marketing) {
    const html = read(file);
    const lang = LANGS.find((l) => file.startsWith(`${l}/`)) ?? 'tr';
    assert.ok(html.startsWith('<!DOCTYPE html>'), `${file} must be HTML5`);
    assert.ok(html.includes(`<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>`), `${file} must declare ${lang}`);
    assert.strictEqual(html.match(/<h1[ >]/g).length, 1, `${file} must have one h1`);
    const title = html.match(/<title>(.*?)<\/title>/)[1];
    const desc = html.match(/name="description" content="(.*?)"/)[1];
    assert.ok(title.length <= 60, `${file} title is ${title.length} characters`);
    assert.ok(desc.length >= 90 && desc.length <= 160, `${file} description is ${desc.length} characters`);
    titles.add(lang + title);
    for (const l of LANGS) assert.ok(html.includes(`hreflang="${l}" href="https://www.11hopem.com/`), `${file} must link ${l}`);
    assert.ok(!html.includes('undefined') && !html.includes('{kvkk}'), `${file} has an unfilled value`);
  }
  assert.strictEqual(titles.size, marketing.length, 'Titles must be unique within a language');
});

test('Translations hold different text, not copies of another language', () => {
  for (const lang of LANGS.filter((l) => l !== 'tr')) {
    assert.notStrictEqual(copies[lang].hero.title, copies.tr.hero.title);
    const text = JSON.stringify(copies[lang]);
    assert.ok(!/[ğşıİ]/.test(text), `${lang} copy contains Turkish letters`);
  }
});

test('The home page slides every client logo twice for a seamless loop, as logos only', () => {
  const clients = projects.filter((p) => !p.own);
  for (const lang of LANGS) {
    const strip = read(`${prefix(lang)}index.html`).split('class="strip"')[1].split('<ul>')[1].split('</ul>')[0];
    assert.strictEqual(strip.split('<li').length - 1, clients.length * 2, lang);
    assert.strictEqual(strip.split('<li aria-hidden="true"').length - 1, clients.length, lang);
    assert.strictEqual(strip.replace(/<[^>]*>/g, '').trim(), '', `${lang} shows text next to the logos`);
    for (const { name } of clients) assert.ok(strip.includes(`alt="${name}"`), `${name} has no text for screen readers`);
  }
});

test('Work areas have the same shape in every language and reach the pages', () => {
  const shape = (l) => [copies[l].offer.items.length, copies[l].services.groups.map((g) => g.items.map((i) => i.tools ?? ''))];
  for (const lang of LANGS) {
    assert.deepStrictEqual(shape(lang), shape('tr'), `${lang} work areas differ from Turkish`);
    const dir = lang === 'tr' ? '' : `${lang}/`;
    const [services, contact] = [read(`${dir}services.html`), read(`${dir}contact.html`)];
    for (const { title } of copies[lang].services.groups.flatMap((g) => g.items)) {
      assert.ok(services.includes(`<h3>${title}</h3>`) && contact.includes(`<option>${title}</option>`), `${lang}: ${title} is missing from a page`);
    }
  }
});

test('Services page shows six starting prices with and without VAT in every language', () => {
  for (const lang of LANGS) {
    const html = read(`${lang === 'tr' ? '' : `${lang}/`}services.html`);
    const rows = [...html.matchAll(/<th scope="row">.*?<\/tr>/g)].map(([row]) => [...row.matchAll(/<bdi>([^<]+)<\/bdi>/g)].map((m) => Number(m[1].replace(/\D/g, ''))));
    assert.deepStrictEqual(rows, [[12000, 14400], [25000, 30000], [70000, 84000], [30000, 36000], [10600, 12720], [6000, 7200]], lang);
    assert.equal(copies[lang].prices.items.length, 6);
    assert.ok(!/\{[npd]\}/.test(html), `${lang} has an unfilled price text`);
  }
});

test('Every internal link and asset resolves to a built file, and every anchor to an id', () => {
  for (const file of everyPage) {
    const html = read(file);
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const [pathname, hash] = url.split('#');
      const clean = pathname.split('?')[0];
      const target = clean.endsWith('/') ? `${clean}index.html` : clean;
      assert.ok(fs.existsSync(path.join(site, target)), `${file} links to missing ${url}`);
      if (hash) assert.ok(read(target).includes(`id="${hash}"`), `${file} links to missing anchor ${url}`);
    }
  }
});

test('New-tab links are protected and removed content stays removed', () => {
  for (const file of everyPage) {
    const html = read(file);
    for (const [link] of html.matchAll(/<a\s[^>]*target="_blank"[^>]*>/g)) {
      assert.ok(link.includes('rel="noopener noreferrer"'), `${file}: ${link}`);
    }
    for (const banned of ['taşeron', 'zero outsourcing', 'LTD. ŞTİ', 'Ltd. Şti', 'Limited Şirket', 'reviewCount', 'aggregateRating', 'gym.11hopem.com', 'Fit Queen Club', 'fitqueenclub', 'vercel.app', 'fonts.googleapis.com']) {
      assert.ok(!html.includes(banned), `${file} must not contain ${banned}`);
    }
  }
});

test('Published folder holds no keys, personal addresses, fake bank accounts or exposed src', () => {
  const files = fs.readdirSync(site, { recursive: true }).filter((file) => /\.(html|js|json|css|xml|txt|svg|webmanifest)$/.test(file));
  assert.ok(files.length > 50);
  for (const file of files) {
    const text = read(file);
    for (const banned of [/AIza[\w-]{20}/, /@gmail\.com/, /[\w.]@11hopem\.com/, /mailto:/, /\bTR\d{2} ?\d{4}/, /passcode|accessKey/, /PCI-DSS|ISO 27001/, /Tescil Sürecinde/]) {
      assert.ok(!banned.test(text), `${file} must not contain ${banned}`);
    }
  }
  const { redirects } = JSON.parse(fs.readFileSync(path.join(root, 'firebase.json'), 'utf-8')).hosting;
  for (const page of ['ops-console.html', 'status.html', 'src']) {
    assert.ok(!fs.existsSync(path.join(site, page)), `${page} must not be published`);
  }
  for (const page of ['tasks.html', 'payment.html']) {
    assert.ok(fs.existsSync(path.join(site, page)), `${page} must be published`);
  }
  assert.ok(read('tasks.html').includes('portalLoginForm'), 'tasks.html must use real Firebase Auth login form');
  assert.match(read('payment.html'), /<h1>Ödeme: çok yakında<\/h1>/);
  for (const file of fs.readdirSync(site, { recursive: true }).filter((f) => f.endsWith('.html'))) {
    assert.ok(!read(file).includes('status.html'), `${file} must not link to the system status, it is in the admin page`);
  }
  for (const page of ['/gorevler', '/odeme', '/ops-console.html', '/status.html']) {
    const target = redirects.find((r) => r.source === page)?.destination;
    assert.ok(target && fs.existsSync(path.join(site, target)), `${page} must redirect to a published page`);
  }
});

test('Nothing that git ignores is in the published folder', () => {
  const hidden = execFileSync('git', ['ls-files', '--others', '--ignored', '--exclude-standard', 'public'], { cwd: root, encoding: 'utf-8' });
  assert.deepEqual(hidden.split('\n').filter((file) => file && !file.includes('/.')), []);
});

test('Work page shows every live project with its logo in every language', () => {
  for (const lang of LANGS) {
    const html = read(`${prefix(lang)}references.html`);
    for (const project of projects) {
      assert.ok(html.includes(project.name), `${lang} misses ${project.name}`);
      assert.ok(html.includes(project.text[lang]), `${lang} misses the text of ${project.name}`);
      if (project.url) assert.ok(html.includes(`href="${project.url}" target="_blank"`), `${lang} misses ${project.url}`);
      assert.ok(html.includes(project.own ? `/logos/${project.logo}.svg` : `/clients/${project.logo}.webp`), `${lang} misses the image of ${project.name}`);
    }
  }
});

// Folder on Umut's computer -> name on the site. A new folder must be added here and to site/projects.ts.
const FOLDERS = {
  '11hopem-customers': { 'boutique-platform': 'Miss Betyy', 'kardesler-beyaz-esya': 'Kardeşler Beyaz Eşya', 'nmg-sondaj': 'NMG Sondaj', 'yuzdeyuz-sports-center': 'YDY Spor Merkezi', zootech: 'ZooTech' },
  '11hopem-family': { 'dorya-design': 'Dorya Dizayn', 'ocguder-insurance': 'Öçgüder Sigorta', 'osman-savas-academy': 'Osman Savaş Akademi', 'perihan-ocguder': 'Perihan Öçgüder', 'smart-exam-platform': 'Akıllı Sınav Platformu', temavip: 'Tema VIP' },
  '11hopem-saas': { '11clinics': '11Clinics', '11doors': '11Doors', '11hama': '11Hama', '11interviews': '11Interviews', '11muselum': '11Muselum', '11payoffs': '11Payoffs', '11posts': '11Posts', '11prompts': '11Prompts', '11replies': '11Replies', '11suite': '11Pings', '11takes': '11Takes', '11users': '11Users', '11vows': '11Vows', 'lawyer-planner': '11Hearings' },
  archived: { 'custom-rugs': 'Custom Rugs' },
};
const NOT_LISTED = ['graphify-out', '11hopem-software'];

test('Site lists every client, family, archive and product project', () => {
  const names = projects.map((project) => project.name);
  for (const [group, folders] of Object.entries(FOLDERS)) {
    for (const name of Object.values(folders)) assert.ok(names.includes(name), `site/projects.ts misses ${name}`);
    const dir = path.join(root, '..', '..', group);
    if (!fs.existsSync(dir)) continue; // CI has only this repository
    const personal = path.join(dir, '.not-on-site'); // one folder name per line, kept out of this public repository
    const skip = [...NOT_LISTED, ...(fs.existsSync(personal) ? fs.readFileSync(personal, 'utf-8').split('\n') : [])];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('.') || skip.includes(entry.name)) continue;
      assert.ok(folders[entry.name], `${group}/${entry.name} is not on the site: add it to site/projects.ts and FOLDERS`);
    }
  }
});

test('Every product of ours is named 11 and opens at its own 11 address', () => {
  for (const project of projects) {
    if (project.own) {
      assert.match(project.name, /^11[A-Z]/);
      assert.equal(project.url, `https://${project.name.toLowerCase()}.11hopem.com`);
    } else if (project.status) assert.ok(!project.url, `${project.name} has both a status and an address`);
  }
});

test('Contact page shows the three offices in every language', () => {
  for (const lang of LANGS) {
    const html = read(`${prefix(lang)}contact.html`);
    const section = html.slice(html.indexOf('id="offices"'));
    assert.strictEqual((section.match(/<address /g) || []).length, 3, `${lang} must list three offices`);
    for (const street of ['1543. Sk. No: 27/9', 'DAP Dalga Kule, A162', 'Baruthane Cad. No: 83/3']) assert.ok(section.includes(street), `${lang} misses ${street}`);
    assert.strictEqual((section.match(/<text [^>]*>[^<]+<\/text>/g) || []).length, 3, `${lang} must name three cities on the map`);
    assert.ok(!html.includes('undefined'), `${lang} has a missing text`);
  }
});

test('Contact form asks for consent, sends once and keeps the text when sending fails', async () => {
  const html = read('contact.html');
  assert.ok(html.includes('id="formKvkkConsent" name="consent" required>'), 'Consent must be required and not pre-checked');
  assert.ok(html.includes('id="formHoneypot" name="website"'), 'Honeypot must exist');

  const listeners = {};
  const calls = [];
  const note = {};
  let resets = 0;
  let answer = async () => ({ ok: true });
  const form = {
    action: '/api/contact',
    dataset: { sent: 'Ulaştı', failed: 'Gönderilemedi' },
    querySelector: () => note,
    reset: () => { resets += 1; },
    addEventListener: (type, handler) => { listeners[type] = handler; },
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/site.js'), 'utf-8'), {
    document: { querySelectorAll: () => [], addEventListener() {}, getElementById: () => form },
    FormData: class {},
    fetch: (url, options) => { calls.push([url, options.method]); return answer(); },
  });
  const submit = () => listeners.submit({ preventDefault() {} });
  await Promise.all([submit(), submit()]);
  assert.deepStrictEqual([calls, note.textContent, resets], [[['/api/contact', 'POST']], 'Ulaştı', 1], 'A double click must send once');
  for (const broken of [async () => ({ ok: false }), async () => { throw new Error('offline'); }]) {
    answer = broken;
    await submit();
    assert.deepStrictEqual([note.textContent, resets], ['Gönderilemedi', 1], 'A failed message must stay in the form');
  }
});

test('Contact worker mails a real message and refuses the rest', async () => {
  const { default: worker } = await import('../contact/worker.ts');
  const good = { name: 'Ayşe\nBcc: x', company: '', reach: 'ayse@ornek.com', need: 'Web sitesi', message: 'Merhaba\r\nsite', consent: 'on' };
  const post = async (fields, { origin = 'https://11hopem.com', success = true, broken = false } = {}) => {
    const mails = [];
    const body = new URLSearchParams(fields).toString();
    const response = await worker.fetch(
      new Request('https://11hopem.com/api/contact', { method: 'POST', body, headers: { origin, 'content-length': String(body.length), 'content-type': 'application/x-www-form-urlencoded' } }),
      { INBOX: 'inbox@example.com', LIMIT: { limit: async () => ({ success }) }, MAIL: { send: async (mail) => { if (broken) throw new Error('down'); mails.push(mail); } } },
    );
    return [response.status, mails];
  };
  const [status, [mail]] = await post(good);
  assert.strictEqual(status, 200);
  assert.deepStrictEqual([mail.to, mail.replyTo, mail.subject], ['inbox@example.com', 'ayse@ornek.com', 'Yeni proje talebi: Ayşe Bcc: x']);
  assert.ok(mail.text.endsWith('\n\nMerhaba\nsite\n'));
  assert.strictEqual((await post({ ...good, reach: '0507 000 00 00' }))[1][0].replyTo, undefined);
  assert.deepStrictEqual(await post({ ...good, message: 'ü\r\n'.repeat(500).trim() }).then(([s, m]) => [s, m.length]), [200, 1], 'Line breaks count once, as in the browser');
  const refused = [[{ ...good, website: 'bot' }, {}, 200], [{ ...good, reach: ' ' }, {}, 400], [{ ...good, consent: '' }, {}, 400], [{ ...good, message: 'a'.repeat(1001) }, {}, 400], [{ ...good, message: 'a'.repeat(30_000) }, {}, 413], [good, { origin: 'https://evil.example' }, 403], [good, { success: false }, 429], [good, { broken: true }, 502]];
  const quiet = console.error;
  console.error = () => {};
  for (const [fields, options, expected] of refused) assert.deepStrictEqual(await post(fields, options), [expected, []]);
  console.error = quiet;
});

const homes = ['index.html', 'en/index.html', 'de/index.html', 'es/index.html', 'fr/index.html', 'ar/index.html'];

async function runIntro({ blocked = false, reduced = false, frozen = false } = {}) {
  let time = 0;
  let click;
  let frames = [];
  const seen = [];
  const calls = { fetched: [], started: 0 };
  const film = {
    dataset: { sound: '/assets/audio/logo-intro.mp3' },
    classList: { add() {} },
    closest: () => ({ addEventListener: (type, handler) => { click = handler; } }),
    set innerHTML(value) { seen.push(value); },
  };
  const speaker = {
    currentTime: 0,
    resume: () => (blocked ? Promise.reject(new Error('blocked')) : Promise.resolve()),
    decodeAudioData: () => Promise.resolve({}),
    createBufferSource: () => ({ connect() {}, start() { calls.started++; }, stop() {} }),
  };
  vm.runInNewContext(read('assets/js/intro.js'), {
    document: { querySelector: (name) => (name === '.mark svg' ? film : null) },
    matchMedia: () => ({ matches: reduced }),
    setTimeout,
    fetch: (url) => { calls.fetched.push(url); return Promise.resolve({ arrayBuffer: () => Promise.resolve(new ArrayBuffer(8)) }); },
    AudioContext: class { constructor() { return speaker; } },
    requestAnimationFrame: (step) => { frames.push(step); },
  });
  const play = () => {
    for (let i = 0; i < 400 && frames.length; i++) {
      const now = frames;
      frames = [];
      time += 1000 / 60;
      if (!frozen) speaker.currentTime += 1 / 60;
      now.forEach((step) => step(time));
    }
  };
  return { seen, calls, play, waiting: () => frames.length, click: async () => { click(); await new Promise((done) => setTimeout(done, 5)); } };
}

test('Home and about pages show the finished logo in the HTML and the intro ends on exactly that drawing', async () => {
  const intro = await runIntro();
  intro.play();
  const last = intro.seen.at(-1);
  assert.ok(intro.seen.length > 200, 'The intro must run frame by frame');
  for (const file of homes.flatMap((home) => [home, home.replace('index', 'about')])) {
    const html = read(file);
    assert.match(html, /<button class="mark" type="button"><svg class="film"[\s\S]*?<\/svg>[^<]+<\/span><\/button>/, `${file} misses the labelled sound button`);
    assert.ok(html.includes(last), `${file} does not show the final frame`);
    assert.match(html, /<script src="\/assets\/js\/intro\.js\?v=[0-9a-f]{8}" defer>/);
  }
  assert.match(read('index.html'), /home\.js[\s\S]*intro\.js/, 'home.js reads the finished logo before the intro moves it');
  assert.doesNotMatch(read('assets/css/home.css'), /#scene \{[^}]*position: fixed/, 'iPhone Safari cuts a fixed scene off behind the clock and the address bar');
});

test('Home page has one section for every shape its script draws, and reads without the script', () => {
  const script = read('assets/js/home.js');
  assert.match(fs.readFileSync(path.join(root, 'site/home.js'), 'utf-8'), /classList\.add\('moves'\);\s+measure\(\);.*\n\s+let at = goal/,
    'The opening is measured at its full height before the first picture, or the title fades out and back on every visit');
  const count = (name) => vm.runInNewContext(`(${script.match(new RegExp(`const ${name} = (\\[[\\s\\S]*?\\n?\\])(?:\\.map\\(hex\\))?;`))[1]})`, new Proxy({}, { has: () => true, get: (_, key) => (key === Symbol.unscopables ? undefined : 0) })).length;
  const [, bars] = script.match(/const BARS = (.*);/);
  const [, cities] = script.match(/const CITIES = (.*);/);
  assert.ok(JSON.parse(bars).length > 30 && JSON.parse(cities).length === 3, 'The map needs its bars and the three offices');
  for (const [i, lang] of LANGS.entries()) {
    const html = read(`${prefix(lang)}index.html`);
    const scenes = html.split(/<section(?=[^>]* data-scene)/).length - 1;
    for (const list of ['SKY', 'SHAPES']) assert.strictEqual(count(list), scenes, `${lang}: ${list} does not match the sections`);
    assert.match(html, /<script src="\/assets\/js\/home\.js\?v=[0-9a-f]{8}" defer>/);
    assert.match(html, /<div class="pin">[\s\S]*?class="film"/, `${lang}: home.js needs the pinned logo film`);
    assert.match(html, /<link rel="stylesheet" href="\/assets\/css\/home\.css\?v=/);
    const text = html.replace(/<[^>]*>/g, '');
    for (const { title, text: about } of copies[lang].offer.items) assert.ok(text.includes(title) && text.includes(about), `${lang} home page misses ${title}`);
    assert.ok(i < homes.length);
  }
  assert.match(read('assets/css/home.css'), /:root:not\(\.live\) \.home section\.dark/, 'Sections need their own background when nothing is drawn');
});

test('Logo sound plays only after a click, and the picture still plays when sound is blocked', async () => {
  assert.ok(fs.existsSync(path.join(root, 'public/assets/audio/logo-intro.mp3')), 'The sound must be published');
  const intro = await runIntro();
  intro.play();
  assert.deepStrictEqual([intro.calls.fetched.length, intro.calls.started], [0, 0], 'No sound before a click');
  await intro.click();
  assert.deepStrictEqual([intro.calls.fetched, intro.calls.started], [['/assets/audio/logo-intro.mp3'], 1]);

  const quiet = await runIntro({ blocked: true });
  quiet.play();
  const before = quiet.seen.length;
  await quiet.click();
  quiet.play();
  assert.strictEqual(quiet.calls.started, 0);
  assert.ok(quiet.seen.length > before + 200, 'The picture must replay without sound');

  const stuck = await runIntro({ frozen: true });
  await stuck.click();
  stuck.play();
  assert.strictEqual(stuck.waiting(), 0, 'A frozen sound clock must not keep the picture running');

  const still = await runIntro({ reduced: true });
  await still.click();
  still.play();
  assert.deepStrictEqual([still.seen.length, still.calls.started], [0, 1], 'Reduced motion keeps the picture still');
});

test('Legal texts describe what the client portal really stores', () => {
  assert.ok(read('assets/js/portal.js').includes('sessionStorage'));
  assert.match(read('legal/cookie-policy.html'), /oturum kaydı/);
  assert.match(read('legal/privacy-policy.html'), /teklifler Cloudflare/);
  assert.match(read('legal/data-protection.html'), /fiyat teklifleri Cloudflare/);
  assert.match(read('legal/privacy-policy.html'), /Müşteri Portalı:/);
  assert.match(read('legal/data-protection.html'), /müşteri portalındaki hesap/);
  assert.match(read('legal/privacy-policy.html'), /iş kartları/);
  assert.match(read('legal/privacy-policy.html'), /kartlar ve yorumlarınız[^<]*Gmail/);
});

test('The client board talks only to the board address, never to the shared database', () => {
  const page = read('tasks.html'), portal = read('assets/js/portal.js');
  for (const file of ['board.css', 'board.js', 'portal.js']) assert.ok(page.includes(file), `tasks.html must load ${file}`);
  assert.ok(page.indexOf('board.js') < page.indexOf('portal.js'), 'The board is defined before the portal uses it');
  assert.match(portal, /\/api\/board/);
  assert.doesNotMatch(portal, /firestore/i);
  assert.doesNotMatch(read('assets/js/board.js'), /innerHTML|insertAdjacentHTML/, 'What a client writes is shown as text only');
});

test('Every published logo is the approved drawing', () => {
  const brand = (name) => fs.readFileSync(path.join(root, 'design/logo/brand', name), 'utf-8');
  for (const [file, name] of [['assets/images/brand/logo-dark.svg', 'wordmark-on-dark.svg'], ['assets/images/brand/logo-light.svg', 'wordmark-on-light.svg'], ['assets/images/logos/11hopem.svg', 'icon.svg'], ['logo.svg', 'icon.svg'], ['favicon.svg', 'icon-small.svg']]) {
    assert.strictEqual(read(file), brand(name), `${file} differs from the approved ${name}`);
  }
  assert.ok(!read('assets/css/site.css').includes('#1d4ed8'), 'The old blue must be gone');
});

test('Sitemap lists every indexable page and robots.txt points to it', () => {
  const sitemap = read('sitemap.xml');
  for (const file of [...marketing, ...legal]) {
    assert.ok(sitemap.includes(`<loc>https://www.11hopem.com/${file.replace(/index\.html$/, '')}</loc>`), `sitemap misses ${file}`);
  }
  assert.ok(read('robots.txt').includes('Sitemap: https://www.11hopem.com/sitemap.xml'));
  assert.ok(read('404.html').includes('content="noindex"'), '404 page must not be indexed');
});

test('Search result assets, manifest and structured data are complete', () => {
  for (const icon of ['favicon.ico', 'favicon.svg', 'favicon-48x48.png', 'favicon-96x96.png', 'favicon-144x144.png', 'favicon-192x192.png', 'favicon-512x512.png', 'apple-touch-icon.png', 'logo.png', 'logo.svg', 'og-image.png']) {
    assert.ok(fs.existsSync(path.join(site, icon)), `${icon} must be published`);
  }
  const manifest = JSON.parse(read('site.webmanifest'));
  assert.strictEqual(manifest.name, '11Hopem Kurumsal Yazılım');
  assert.ok(manifest.icons.length >= 4);

  for (const file of marketing) {
    const html = read(file);
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    if (file.endsWith('index.html')) {
      assert.deepStrictEqual(data['@graph'].map((item) => item['@type']), ['Organization', 'WebSite']);
      assert.strictEqual(data['@graph'][0].logo, 'https://www.11hopem.com/logo.png');
    } else {
      assert.strictEqual(data['@type'], 'BreadcrumbList');
    }
    assert.ok(html.includes('rel="icon" href="/favicon.ico" sizes="48x48"'));
    assert.ok(html.includes('rel="apple-touch-icon" sizes="180x180"'));
    assert.ok(html.includes('rel="manifest" href="/site.webmanifest"'));
  }
});

test('Legal documents and the legacy redirect are published', () => {
  for (const file of legal) assert.ok(read(file).includes('<article class="legal">'), `${file} must hold its document`);
  assert.ok(read('experience.html').includes('references.html'), 'Legacy page must redirect to references.html');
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

test('No page promises a delivery time in weeks or hands over the source code', () => {
  const promise = /hafta|\bweeks?\b|\bwochen?\b|semanas?\b|semaines?\b|أسبوع|أسابيع|kaynak kod|source code|quellcode|código fuente|code source|الشيفرة المصدرية/i;
  for (const file of fs.globSync('**/*.html', { cwd: site })) {
    const found = read(file).match(promise)?.[0];
    assert.equal(found, undefined, `${file} says "${found}"`);
  }
});
