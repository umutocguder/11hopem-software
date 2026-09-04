const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

test('Verify legal documents presence', () => {
  const legalDir = path.join(__dirname, '..', 'legal');
  assert.ok(fs.existsSync(legalDir), 'Legal directory must exist');

  const requiredDocs = ['cerez-politikasi.html', 'gizlilik-politikasi.html', 'kvkk.html', 'kullanim-kosullari.html', 'sirket-kunyesi.html'];
  for (const doc of requiredDocs) {
    const docPath = path.join(legalDir, doc);
    assert.ok(fs.existsSync(docPath), `Document ${doc} must exist`);
    const content = fs.readFileSync(docPath, 'utf-8');
    assert.ok(content.includes('11 Hopem Software'), `${doc} must mention company name`);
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
