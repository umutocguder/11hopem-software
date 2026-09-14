/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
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

test('Verify security headers in vercel.json', () => {
  const vercelPath = path.join(__dirname, '..', 'vercel.json');
  assert.ok(fs.existsSync(vercelPath), 'vercel.json must exist');
  const vercelConfig = JSON.parse(fs.readFileSync(vercelPath, 'utf-8'));
  assert.ok(vercelConfig.headers && vercelConfig.headers.length > 0, 'headers must be defined');
  const headerKeys = vercelConfig.headers[0].headers.map(h => h.key);
  assert.ok(headerKeys.includes('X-Frame-Options'), 'X-Frame-Options required');
  assert.ok(headerKeys.includes('X-Content-Type-Options'), 'X-Content-Type-Options required');
  assert.ok(headerKeys.includes('Strict-Transport-Security'), 'Strict-Transport-Security required');
  assert.ok(headerKeys.includes('Content-Security-Policy'), 'Content-Security-Policy required');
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
  assert.ok(html.includes('misbetyy-butik.vercel.app'), 'Misbetyy Butik reference must exist');
  assert.ok(html.includes('osman-savas-akademi.vercel.app'), 'Osman Savas reference must exist');
  assert.ok(html.includes('sigorta-takip-app.vercel.app'), 'Sigorta Takip reference must exist');
  assert.ok(html.includes('interview-master-ai'), 'Interview Master AI reference must exist');
  assert.ok(html.includes('muselum.vercel.app'), 'Muselum AI reference must exist');
  assert.ok(html.includes('custom-rugs.vercel.app'), 'Custom Rugs reference must exist');
  assert.ok(html.includes('umutocguder.vercel.app'), 'Portfolio reference must exist');
});

