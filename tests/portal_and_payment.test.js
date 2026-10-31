/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  STANDARD_PACKAGES,
  BANK_ACCOUNTS,
  validateCardLuhn,
  detectCardBrand,
  calculateInstallments,
  generateReceiptHash,
  sanitizePaymentRecord
} from '../src/paymentService.js';
import {
  TASK_COLUMNS,
  TASK_TYPES,
  TASK_PRIORITIES,
  authenticateUser,
  sanitizeTaskRecord,
  transitionTaskStatus,
  convertErrorsToTasks,
  importTrelloBoard,
  purgeTrelloIntegration
} from '../src/taskService.js';

describe('11Hopem Internal Payment System (paymentService.js)', () => {
  test('STANDARD_PACKAGES catalog has valid packages and pricing', () => {
    assert.ok(Array.isArray(STANDARD_PACKAGES));
    assert.strictEqual(STANDARD_PACKAGES.length >= 5, true);

    for (const pkg of STANDARD_PACKAGES) {
      assert.ok(pkg.id);
      assert.ok(pkg.title);
      assert.ok(typeof pkg.priceTRY === 'number' && pkg.priceTRY > 0);
      assert.ok(pkg.description);
    }

    const packageIds = STANDARD_PACKAGES.map(p => p.id);
    assert.ok(packageIds.includes('paket-ecom'));
    assert.ok(packageIds.includes('paket-saha'));
    assert.ok(packageIds.includes('paket-crm'));
    assert.ok(packageIds.includes('paket-mvp'));
    assert.ok(packageIds.includes('paket-bakim'));
  });

  test('BANK_ACCOUNTS contains valid corporate IBANs for FAST/Havale', () => {
    assert.ok(Array.isArray(BANK_ACCOUNTS));
    assert.strictEqual(BANK_ACCOUNTS.length >= 2, true);

    for (const acc of BANK_ACCOUNTS) {
      assert.strictEqual(acc.accountHolder, 'Umut Öçgüder');
      assert.ok(acc.iban.startsWith('TR'));
      assert.ok(acc.bankName);
    }
  });

  test('validateCardLuhn correctly identifies valid and invalid card numbers', () => {
    // Valid sample test card numbers (Luhn compliant)
    assert.strictEqual(validateCardLuhn('4532015112830366'), true); // Visa
    assert.strictEqual(validateCardLuhn('5425233430109903'), true); // Mastercard
    assert.strictEqual(validateCardLuhn('378282246310005'), true);  // Amex (15 digits)

    // With spaces or dashes
    assert.strictEqual(validateCardLuhn('4532 0151 1283 0366'), true);
    assert.strictEqual(validateCardLuhn('4532-0151-1283-0366'), true);

    // Invalid numbers
    assert.strictEqual(validateCardLuhn('4532015112830367'), false);
    assert.strictEqual(validateCardLuhn('1234567890123456'), false);
    assert.strictEqual(validateCardLuhn(''), false);
    assert.strictEqual(validateCardLuhn(null), false);
    assert.strictEqual(validateCardLuhn('12345'), false);
  });

  test('detectCardBrand accurately detects Troy, Visa, Mastercard, and Amex', () => {
    assert.strictEqual(detectCardBrand('9792 1234 5678 9012'), 'troy');
    assert.strictEqual(detectCardBrand('4532 0151 1283 0366'), 'visa');
    assert.strictEqual(detectCardBrand('5425 2334 3010 9903'), 'mastercard');
    assert.strictEqual(detectCardBrand('2221 0000 0000 0000'), 'mastercard');
    assert.strictEqual(detectCardBrand('3782 822463 10005'), 'amex');
    assert.strictEqual(detectCardBrand('6011 0000 0000 0000'), 'unknown');
  });

  test('calculateInstallments computes accurate monthly and total amounts', () => {
    const plans = calculateInstallments(12000);
    assert.strictEqual(plans.length, 5);

    // Single payment (0% commission)
    assert.strictEqual(plans[0].installments, 1);
    assert.strictEqual(plans[0].totalTRY, 12000);
    assert.strictEqual(plans[0].monthlyTRY, 12000);

    // 3 installments
    assert.strictEqual(plans[1].installments, 3);
    assert.strictEqual(plans[1].totalTRY, 12420); // 12000 * 1.035
    assert.strictEqual(plans[1].monthlyTRY, 4140);

    // 12 installments
    assert.strictEqual(plans[4].installments, 12);
    assert.strictEqual(plans[4].totalTRY, 13500); // 12000 * 1.125
    assert.strictEqual(plans[4].monthlyTRY, 1125);
  });

  test('generateReceiptHash produces authentic SHA-256 tokens', () => {
    const payload = {
      id: 'PAY-11H-TEST',
      clientEmail: 'umutocgdr@gmail.com',
      amount: 24500,
      currency: 'TRY',
      timestamp: '2026-10-31T12:00:00.000Z'
    };
    const hash = generateReceiptHash(payload);
    assert.strictEqual(typeof hash, 'string');
    assert.strictEqual(hash.length, 64);

    // Deterministic with same payload
    assert.strictEqual(generateReceiptHash(payload), hash);
  });

  test('sanitizePaymentRecord strictly validates and normalizes payment data', () => {
    const raw = {
      clientName: 'Ahmet Yılmaz',
      clientEmail: 'ahmet@example.com',
      amount: 24500,
      packageId: 'paket-ecom',
      packageTitle: 'Butik E-Ticaret',
      paymentMethod: 'card',
      installments: 3,
      cardMasked: '4532 **** **** 0366',
      cardHolder: 'Ahmet Yılmaz'
    };

    const record = sanitizePaymentRecord(raw);
    assert.ok(record.id.startsWith('PAY-11H-'));
    assert.strictEqual(record.clientName, 'Ahmet Yılmaz');
    assert.strictEqual(record.amount, 24500);
    assert.strictEqual(record.status, 'COMPLETED');
    assert.ok(record.receiptToken);
    assert.ok(record.createdAt);

    // Rejects missing clientName or clientEmail
    assert.throws(() => sanitizePaymentRecord({ amount: 100 }), /Client name is required/);
    assert.throws(() => sanitizePaymentRecord({ clientName: 'A', clientEmail: 'a@b.c', amount: 0 }), /Payment amount must be greater than 0/);
  });
});

describe('11Hopem Client Task & Kanban System (taskService.js)', () => {
  test('Kanban columns, types, and priorities are fully defined', () => {
    assert.strictEqual(TASK_COLUMNS.length, 4);
    assert.deepStrictEqual(TASK_COLUMNS.map(c => c.id), ['BACKLOG', 'IN_PROGRESS', 'TESTING', 'DONE']);

    assert.ok(TASK_TYPES.BUG);
    assert.ok(TASK_TYPES.FEATURE);
    assert.ok(TASK_TYPES.IMPROVEMENT);
    assert.ok(TASK_TYPES.HOTFIX);
    assert.ok(TASK_TYPES.AUTO_ERROR);

    assert.ok(TASK_PRIORITIES.LOW);
    assert.ok(TASK_PRIORITIES.NORMAL);
    assert.ok(TASK_PRIORITIES.HIGH);
    assert.ok(TASK_PRIORITIES.CRITICAL);
  });

  test('authenticateUser handles admin, known clients, and dynamic clients', () => {
    // 1. Admin login
    const adminAuth = authenticateUser('umutocgdr@gmail.com', '11hopem-admin-2026');
    assert.strictEqual(adminAuth.authenticated, true);
    assert.strictEqual(adminAuth.role, 'admin');
    assert.strictEqual(adminAuth.user.canManageAll, true);
    assert.ok(adminAuth.sessionToken);

    // 2. Client login with known access key
    const clientAuth = authenticateUser('zootech', 'ZT-2026');
    assert.strictEqual(clientAuth.authenticated, true);
    assert.strictEqual(clientAuth.role, 'client');
    assert.strictEqual(clientAuth.user.project, 'Zootech B2B Saha Satış');

    // 3. Dynamic client with valid email
    const dynamicAuth = authenticateUser('musteri@firma.com', 'musteri1234');
    assert.strictEqual(dynamicAuth.authenticated, true);
    assert.strictEqual(dynamicAuth.role, 'client');

    // 4. Invalid credentials
    const invalidAuth = authenticateUser('not-a-client', '12');
    assert.strictEqual(invalidAuth.authenticated, false);
    assert.strictEqual(invalidAuth.role, null);
  });

  test('sanitizeTaskRecord sanitizes input and defaults status to BACKLOG', () => {
    const raw = {
      title: 'Mobil ödeme ekranında buton hizalama hatası',
      description: 'iOS 18 cihazlarda ödeme butonu klavyenin altında kalıyor.',
      projectName: 'Zootech B2B',
      clientName: 'Zootech Destek',
      clientEmail: 'destek@zootech.com.tr',
      type: 'BUG',
      priority: 'HIGH'
    };

    const task = sanitizeTaskRecord(raw);
    assert.ok(task.id.startsWith('TSK-11H-'));
    assert.strictEqual(task.title, raw.title);
    assert.strictEqual(task.status, 'BACKLOG');
    assert.strictEqual(task.priority, 'HIGH');
    assert.strictEqual(task.assignedTo, 'Umut Öçgüder');
    assert.ok(task.createdAt);

    // Rejects empty title
    assert.throws(() => sanitizeTaskRecord({ description: 'No title' }), /Task title is required/);
  });

  test('transitionTaskStatus correctly advances and rolls back task status', () => {
    let task = {
      id: 'TSK-001',
      title: 'Test Görevi',
      status: 'BACKLOG',
      resolutionNotes: ''
    };

    // Forward: Backlog -> In Progress
    task = transitionTaskStatus(task, 'next', 'İncelemeye alındı');
    assert.strictEqual(task.status, 'IN_PROGRESS');
    assert.ok(task.resolutionNotes.includes('İncelemeye alındı'));

    // Forward: In Progress -> Testing
    task = transitionTaskStatus(task, 'next', 'Kod yazıldı, test ortamına aktarıldı');
    assert.strictEqual(task.status, 'TESTING');

    // Forward: Testing -> Done
    task = transitionTaskStatus(task, 'next', 'Testler onaylandı, canlıya alındı');
    assert.strictEqual(task.status, 'DONE');
    assert.ok(task.completedAt);

    // Backward: Done -> Testing
    task = transitionTaskStatus(task, 'prev', 'Canlıda yeni senaryo fark edildi');
    assert.strictEqual(task.status, 'TESTING');
    assert.strictEqual(task.completedAt, null);

    // Direct status assignment
    task = transitionTaskStatus(task, 'BACKLOG');
    assert.strictEqual(task.status, 'BACKLOG');
  });

  test('convertErrorsToTasks scans telemetry logs and creates AUTO_ERROR tasks', () => {
    const sampleErrors = [
      {
        id: 'err-1',
        message: 'TypeError: Cannot read property undefined of null',
        stack: 'at checkout.js:142:12',
        url: 'https://11hopem.com/odeme.html',
        timestamp: '2026-10-31T13:00:00.000Z'
      },
      {
        id: 'err-2',
        message: 'NetworkError: Failed to fetch API endpoint /api/v1/orders',
        url: 'https://11hopem.com/gorevler.html',
        timestamp: '2026-10-31T13:05:00.000Z'
      }
    ];

    const tasks = convertErrorsToTasks(sampleErrors, '11Hopem Web & Portal');
    assert.strictEqual(tasks.length, 2);

    for (const t of tasks) {
      assert.ok(t.id.startsWith('TSK-AUTO-'));
      assert.strictEqual(t.type, 'AUTO_ERROR');
      assert.ok(['HIGH', 'CRITICAL'].includes(t.priority));
      assert.strictEqual(t.status, 'BACKLOG');
      assert.strictEqual(t.source, 'AUTO_TELEMETRY');
      assert.strictEqual(t.projectName, '11Hopem Web & Portal');
      assert.ok(t.errorPayload);
    }
  });

  test('importTrelloBoard accurately migrates Trello cards into 11Hopem tasks', () => {
    const trelloJson = {
      name: 'Eski Müşteri Destek Tahtası',
      lists: [
        { id: 'list-1', name: 'Yapılacaklar' },
        { id: 'list-2', name: 'Geliştirme Sürecinde' },
        { id: 'list-3', name: 'Tamamlandı' }
      ],
      cards: [
        {
          id: 'card-1',
          name: 'Hata: Sepet toplamı hatalı gösteriliyor',
          desc: 'Kupon girildiğinde indirim uygulanmıyor.',
          idList: 'list-1',
          pos: 1000
        },
        {
          id: 'card-2',
          name: 'Yeni ödeme geçidi ekleme',
          desc: 'FAST karekod ile ödeme desteği.',
          idList: 'list-2',
          pos: 2000
        },
        {
          id: 'card-3',
          name: 'Logo ve kurumsal renk güncellemesi',
          desc: '11Hopem yeni kimliğe uyarlandı.',
          idList: 'list-3',
          pos: 3000
        }
      ]
    };

    const tasks = importTrelloBoard(trelloJson);
    assert.strictEqual(tasks.length, 3);

    // Card 1: Bug in Backlog
    assert.strictEqual(tasks[0].status, 'BACKLOG');
    assert.strictEqual(tasks[0].type, 'BUG');
    assert.strictEqual(tasks[0].source, 'TRELLO_MIGRATION');

    // Card 2: In Progress
    assert.strictEqual(tasks[1].status, 'IN_PROGRESS');

    // Card 3: Done
    assert.strictEqual(tasks[2].status, 'DONE');
  });

  test('purgeTrelloIntegration sunsets external Trello reliance with timestamp', () => {
    const result = purgeTrelloIntegration();
    assert.strictEqual(result.purged, true);
    assert.ok(result.timestamp);
    assert.ok(result.message.includes('Trello entegrasyonu ve tüm harici tahtalar tamamen sonlandırıldı'));
  });
});

describe('11Hopem Portal & Payment Web Pages and Public Directory', () => {
  const pages = ['odeme.html', 'gorevler.html'];

  test('odeme.html and gorevler.html exist in root and public directories', () => {
    for (const p of pages) {
      const rootPath = path.resolve(p);
      const publicPath = path.resolve('public', p);
      assert.ok(fs.existsSync(rootPath), `${p} must exist in root`);
      assert.ok(fs.existsSync(publicPath), `${p} must exist in public/`);
    }
  });

  test('Portal pages adhere strictly to brand identity and contact rules', () => {
    for (const p of pages) {
      const content = fs.readFileSync(path.resolve(p), 'utf-8');
      assert.ok(content.includes('11Hopem'), `${p} must include 11Hopem brand`);
      assert.ok(!content.includes('@11hopem.com'), `${p} must NOT contain any @11hopem.com fake email`);
      assert.ok(content.includes('umutocgdr@gmail.com'), `${p} must contain umutocgdr@gmail.com`);
    }
  });
});
