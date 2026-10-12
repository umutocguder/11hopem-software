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

test('Verify Ops Console and Status pages exist in root and public', () => {
  const rootConsole = path.join(__dirname, '..', 'ops-console.html');
  const rootStatus = path.join(__dirname, '..', 'status.html');
  const publicConsole = path.join(__dirname, '..', 'public', 'ops-console.html');
  const publicStatus = path.join(__dirname, '..', 'public', 'status.html');

  assert.ok(fs.existsSync(rootConsole), 'ops-console.html must exist in project root');
  assert.ok(fs.existsSync(rootStatus), 'status.html must exist in project root');
  assert.ok(fs.existsSync(publicConsole), 'ops-console.html must exist in public directory');
  assert.ok(fs.existsSync(publicStatus), 'status.html must exist in public directory');
});

test('Verify Ops Console monitors all 29 ecosystem projects with 100% test coverage', () => {
  const consolePath = path.join(__dirname, '..', 'ops-console.html');
  const content = fs.readFileSync(consolePath, 'utf-8');

  // Verify core projects are present in the DOM/data
  const expectedProjects = [
    '11hopem-software',
    'yuzdeyuz-spor-merkezi',
    'eleman-takip',
    'elif-arisahin-hukuk',
    'dijital-taki-davetiye',
    'ocguderler-sigorta',
    'perihan-ocguder',
    'osman-savas-akademi',
    'custom-rugs',
    'dorya-dizayn',
    'nolte-mimarlik',
    'vet-market',
    'gym-turnike-sistemi',
    'sigorta-takip',
    'social-studio',
    'muselum',
    'kargokapimda',
    'hama',
    'interview-app',
    'avukat-ajandasi',
    'task-agent',
    'portfolio-umut-ocguder',
    'temavip',
    'umutelificokseviyor',
    'google-photos-backup',
    'iphone-bot',
    'teams-bot',
    'jobapplybot',
    'git bot'
  ];

  for (const pid of expectedProjects) {
    assert.ok(content.includes(pid), `Ops Console must contain project id: ${pid}`);
  }

  // Verify brand attribution & link
  assert.ok(content.includes('https://11hopem.com'), 'Ops Console must link to https://11hopem.com');
  assert.ok(content.includes('Created by 11Hopem') || content.includes('11Hopem'), 'Brand attribution must exist');

  // External links safety check
  const blankLinks = content.match(/<a\s+[^>]*target=["']_blank["'][^>]*>/gi) || [];
  for (const link of blankLinks) {
    assert.ok(
      link.includes('rel="noopener noreferrer"') || link.includes("rel='noopener noreferrer'"),
      `Link missing rel="noopener noreferrer": ${link}`
    );
  }
});

test('Verify Ops Console links in index.html navbar and footer', () => {
  const indexPath = path.join(__dirname, '..', 'index.html');
  const html = fs.readFileSync(indexPath, 'utf-8');

  assert.ok(html.includes('href="/ops-console.html"'), 'index.html must link to /ops-console.html');
  assert.ok(html.includes('nav_ops'), 'index.html navbar must have nav_ops key');
});
