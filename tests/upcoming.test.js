/**
 * Created by 11Hopem
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker, { UPCOMING } from '../upcoming/worker.ts';

const open = (address) => worker.fetch(new Request(address));
const file = (path) => new URL(`../${path}`, import.meta.url);

test('Every product that is not open yet has one page in the shared look', async () => {
  for (const [host, product] of Object.entries(UPCOMING)) {
    const answer = open(`https://${host}.11hopem.com/`);
    const html = await answer.text();
    assert.equal(answer.status, 200);
    assert.match(answer.headers.get('content-security-policy'), /default-src 'none'/);
    assert.match(answer.headers.get('x-robots-tag'), /noindex/);
    assert.equal(html.match(/<h1>/g).length, 1);
    assert.match(html, /Hazırlanıyor/);
    assert.doesNotMatch(html, /undefined|NaN|<script|style=/, 'the policy allows neither scripts nor inline styles');
    const title = html.match(/<title>([^<]+)/)[1];
    assert.ok(title.startsWith(product.name) && [...title].length <= 60, title);
    for (const [, path] of html.matchAll(/(?:src|href)="\/([^"/#][^"]*)"/g)) assert.ok(fs.existsSync(file(`upcoming/public/${path}`)), `${host} misses ${path}`);
  }
});

test('Other addresses go to the page or to 11hopem.com', () => {
  assert.equal(open('https://11hama.11hopem.com/login').headers.get('location'), 'https://11hama.11hopem.com/');
  assert.equal(open('https://unknown.11hopem.com/').headers.get('location'), 'https://www.11hopem.com/');
});

test('The pages use the current shared look', () => {
  assert.equal(fs.readFileSync(file('upcoming/public/brand.css'), 'utf-8'), fs.readFileSync(file('design/brand/brand.css'), 'utf-8'));
});
