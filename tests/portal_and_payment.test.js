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
  validateCardExpiry,
  validateCardCvv,
  detectCardBrand,
  calculateInstallments,
  generateReceiptHash,
  sanitizePaymentRecord
} from '../src/paymentService.js';
import {
  TASK_COLUMNS,
  TASK_TYPES,
  TASK_PRIORITIES,
  universalSha256,
  getUserInitials,
  hashPassword,
  generateTemporaryPassword,
  createBoardSlug,
  registerUser,
  inviteClientToProject,
  authenticateUser,
  setClientPassword,
  requestOneTimePasswordReset,
  sanitizeTaskRecord,
  transitionTaskStatus,
  convertErrorsToTasks,
  importTrelloBoard,
  purgeTrelloIntegration,
  upsertFirestoreDocument,
  fetchCollectionFromFirestore,
  persistTaskToFirestore,
  persistUserToFirestore,
  persistBoardToFirestore,
  buildInviteMailtoUrl,
  dispatchInviteEmail,
  fetchAllPortalDataFromFirestore,
  portalLogger,
  logPortalEvent,
  getPortalAuditLogs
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
      assert.strictEqual(acc.accountHolder, '11Hopem');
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

  test('universalSha256 produces valid 64-char hex SHA-256 hash', () => {
    // Known SHA-256 test vectors
    // SHA-256("") = e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
    assert.strictEqual(
      universalSha256(''),
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
    );
    // SHA-256("11hopem") = 7a3c3e7f...
    const hash = universalSha256('11hopem');
    assert.strictEqual(typeof hash, 'string');
    assert.strictEqual(hash.length, 64);
    assert.strictEqual(/^[0-9a-f]{64}$/.test(hash), true);
  });

  test('getUserInitials extracts 2-letter uppercase initials correctly', () => {
    assert.strictEqual(getUserInitials('Ali Veli'), 'AV');
    assert.strictEqual(getUserInitials('Misbetyy Butik'), 'MB');
    assert.strictEqual(getUserInitials('Zootech'), 'ZO');
    assert.strictEqual(getUserInitials(' Ahmet '), 'AH');
    assert.strictEqual(getUserInitials(''), '11');
    assert.strictEqual(getUserInitials(null), '11');
  });

  test('hashPassword creates salted SHA-256 hash', () => {
    const res = hashPassword('secret123');
    assert.ok(res.salt);
    assert.ok(res.hash);
    assert.strictEqual(res.hash.length, 64);

    // Deterministic with explicit salt
    const explicit = hashPassword('secret123', 'fixed_salt_456');
    assert.strictEqual(explicit.salt, 'fixed_salt_456');
    assert.strictEqual(explicit.hash, universalSha256('secret123:fixed_salt_456'));
  });

  test('registerUser is permanently disabled for public self-registration', () => {
    assert.throws(
      () => registerUser({ fullName: 'Bora Aksoy', email: 'bora@aksoylojistik.com', password: 'password123', companyOrProject: 'Aksoy' }),
      /Herkese açık kayıt kapalıdır/
    );
  });

  test('generateTemporaryPassword and createBoardSlug produce valid tokens and slugs', () => {
    const tempPass = generateTemporaryPassword();
    assert.match(tempPass, /^11H-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
    assert.strictEqual(createBoardSlug('Öçgüderler Sigorta Çözümleri'), 'ocguderler-sigorta-cozumleri');
  });

  test('inviteClientToProject creates board, hashes temporary password, creates welcome task, and prepares email', () => {
    const result = inviteClientToProject({
      fullName: 'Bora Aksoy',
      email: 'bora@aksoylojistik.com',
      projectName: 'Aksoy Lojistik ERP',
      phone: '+90 532 987 6543'
    });

    assert.strictEqual(result.success, true);
    assert.strictEqual(result.isNewBoard, true);
    assert.ok(result.boardRecord.id.startsWith('BRD-11H-'));
    assert.strictEqual(result.boardRecord.projectName, 'Aksoy Lojistik ERP');
    assert.strictEqual(result.boardRecord.ownerEmail, 'bora@aksoylojistik.com');
    assert.strictEqual(result.boardRecord.status, 'ACTIVE');

    assert.ok(result.userRecord.id.startsWith('USR-11H-'));
    assert.strictEqual(result.userRecord.fullName, 'Bora Aksoy');
    assert.strictEqual(result.userRecord.email, 'bora@aksoylojistik.com');
    assert.strictEqual(result.userRecord.companyOrProject, 'Aksoy Lojistik ERP');
    assert.strictEqual(result.userRecord.boardId, result.boardRecord.id);
    assert.strictEqual(result.userRecord.role, 'client');
    assert.strictEqual(result.userRecord.mustChangePassword, true);
    assert.ok(result.temporaryPassword.startsWith('11H-'));
    assert.strictEqual(
      universalSha256(`${result.temporaryPassword}:${result.userRecord.salt}`),
      result.userRecord.passwordHash
    );
    assert.strictEqual(result.user.initials, 'BA');

    assert.ok(result.welcomeTask);
    assert.strictEqual(result.welcomeTask.status, 'BACKLOG');
    assert.strictEqual(result.welcomeTask.projectName, 'Aksoy Lojistik ERP');

    assert.ok(result.mailPayload.id.startsWith('MAIL-11H-'));
    assert.strictEqual(result.mailPayload.to, 'bora@aksoylojistik.com');
    assert.ok(result.mailPayload.text.includes(result.temporaryPassword));
    assert.ok(result.mailPayload.html.includes(result.temporaryPassword));
  });

  test('inviteClientToProject reuses existing project board when inviting second user to same project', () => {
    const first = inviteClientToProject({
      fullName: 'Bora Aksoy',
      email: 'bora@aksoylojistik.com',
      projectName: 'Aksoy Lojistik ERP'
    });

    const second = inviteClientToProject(
      {
        fullName: 'Selin Kaya',
        email: 'selin@aksoylojistik.com',
        projectName: 'Aksoy Lojistik ERP'
      },
      [first.userRecord],
      [first.boardRecord]
    );

    assert.strictEqual(second.isNewBoard, false);
    assert.strictEqual(second.boardRecord.id, first.boardRecord.id);
    assert.strictEqual(second.welcomeTask, null);
    assert.strictEqual(second.userRecord.boardId, first.boardRecord.id);
  });

  test('inviteClientToProject validates inputs and rejects invalid or duplicate invitations', () => {
    assert.throws(() => inviteClientToProject(null), /Davet bilgileri eksik veya geçersiz/);

    assert.throws(
      () => inviteClientToProject({ fullName: 'A', email: 'test@firma.com', projectName: 'Proje' }),
      /Müşteri \/ Yetkili adı en az 2 karakter olmalıdır/
    );

    assert.throws(
      () => inviteClientToProject({ fullName: 'Ali Veli', email: 'invalid-email', projectName: 'Proje' }),
      /Geçerli bir e-posta adresi giriniz/
    );

    assert.throws(
      () => inviteClientToProject({ fullName: 'Ali Veli', email: 'ali@veli.com', projectName: '' }),
      /Proje \/ Board adı en az 2 karakter olmalıdır/
    );

    assert.throws(
      () => inviteClientToProject({ fullName: 'Taklit', email: 'umutocgdr@gmail.com', projectName: 'Hopem' }),
      /Bu e-posta adresi yönetici hesabı için ayrılmıştır/
    );

    assert.throws(
      () => inviteClientToProject({ fullName: 'Zootech Klon', email: 'bilgi@zootech.com.tr', projectName: 'Zootech' }),
      /Bu e-posta adresiyle zaten davet edilmiş bir kullanıcı bulunmaktadır/
    );

    const existing = [{ id: 'USR-EXISTING', email: 'mevcut@musteri.com', fullName: 'Mevcut' }];
    assert.throws(
      () => inviteClientToProject({ fullName: 'Yeni Kisi', email: 'mevcut@musteri.com', projectName: 'Yeni Proje' }, existing),
      /Bu e-posta adresiyle zaten davet edilmiş bir kullanıcı bulunmaktadır/
    );
  });

  test('authenticateUser handles admin, known clients, and invited clients while rejecting uninvited emails', () => {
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

    // 3. Invited client authentication with generated temporary password
    const inviteRes = inviteClientToProject({
      fullName: 'Cemre Deniz',
      email: 'cemre@deniztasarim.com',
      projectName: 'Deniz Tasarım Stüdyosu'
    });
    const existingUsers = [inviteRes.userRecord];

    const userAuthSuccess = authenticateUser('cemre@deniztasarim.com', inviteRes.temporaryPassword, existingUsers);
    assert.strictEqual(userAuthSuccess.authenticated, true);
    assert.strictEqual(userAuthSuccess.role, 'client');
    assert.strictEqual(userAuthSuccess.user.name, 'Cemre Deniz');
    assert.strictEqual(userAuthSuccess.user.project, 'Deniz Tasarım Stüdyosu');
    assert.strictEqual(userAuthSuccess.user.boardId, inviteRes.boardRecord.id);
    assert.strictEqual(userAuthSuccess.user.initials, 'CD');

    // Wrong password for invited user
    const userAuthWrongPass = authenticateUser('cemre@deniztasarim.com', 'yanlisSifre', existingUsers);
    assert.strictEqual(userAuthWrongPass.authenticated, false);
    assert.strictEqual(userAuthWrongPass.error, 'Girilen şifre hatalı.');

    // 4. Uninvited arbitrary email MUST be rejected (no public demo fallback)
    const uninvitedAuth = authenticateUser('davetsiz@firma.com', 'rastgele1234', existingUsers);
    assert.strictEqual(uninvitedAuth.authenticated, false);
    assert.strictEqual(uninvitedAuth.role, null);
    assert.ok(uninvitedAuth.error.includes('davet edilen'));

    // 5. Invalid credentials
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
    assert.strictEqual(task.assignedTo, '11Hopem Ekibi');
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
        url: 'https://11hopem.com/payment.html',
        timestamp: '2026-10-31T13:00:00.000Z'
      },
      {
        id: 'err-2',
        message: 'NetworkError: Failed to fetch API endpoint /api/v1/orders',
        url: 'https://11hopem.com/tasks.html',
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

  test('Firestore REST CRUD (PATCH upsert, GET collection fetch, and full backend sync) works end-to-end', async () => {
    const originalFetch = globalThis.fetch;
    const calls = [];

    globalThis.fetch = async (url, options = {}) => {
      calls.push({ url: String(url), method: options.method || 'GET', body: options.body || null });

      if (options.method === 'PATCH') {
        return { ok: true, status: 200, json: async () => ({}), text: async () => '{}' };
      }

      // GET collection responses
      if (String(url).includes('/hopem_tasks')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            documents: [{
              name: 'projects/hopem-software-cloud/databases/(default)/documents/hopem_tasks/TSK-MOCK-1',
              fields: {
                id: { stringValue: 'TSK-MOCK-1' },
                title: { stringValue: 'Ödeme butonu hatası' },
                status: { stringValue: 'BACKLOG' },
                projectName: { stringValue: 'Aksoy ERP' },
                createdAt: { stringValue: '2026-12-07T10:00:00.000Z' }
              }
            }]
          })
        };
      }

      if (String(url).includes('/hopem_boards')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            documents: [{
              name: 'projects/hopem-software-cloud/databases/(default)/documents/hopem_boards/BRD-MOCK-1',
              fields: {
                id: { stringValue: 'BRD-MOCK-1' },
                projectName: { stringValue: 'Aksoy ERP' },
                ownerEmail: { stringValue: 'bora@aksoylojistik.com' },
                status: { stringValue: 'ACTIVE' }
              }
            }]
          })
        };
      }

      return { ok: true, status: 200, json: async () => ({ documents: [] }) };
    };

    try {
      const invite = inviteClientToProject({
        fullName: 'Bora Aksoy',
        email: 'bora@aksoylojistik.com',
        projectName: 'Aksoy ERP'
      });

      const boardPersist = await persistBoardToFirestore(invite.boardRecord);
      assert.strictEqual(boardPersist.success, true);

      const userPersist = await persistUserToFirestore(invite.userRecord);
      assert.strictEqual(userPersist.success, true);

      const taskPersist = await persistTaskToFirestore(invite.welcomeTask);
      assert.strictEqual(taskPersist.success, true);

      const patchCalls = calls.filter(c => c.method === 'PATCH');
      assert.ok(patchCalls.some(c => c.url.includes('/hopem_boards/')), 'Must PATCH hopem_boards');
      assert.ok(patchCalls.some(c => c.url.includes('/hopem_users/')), 'Must PATCH hopem_users');
      assert.ok(patchCalls.some(c => c.url.includes('/hopem_tasks/')), 'Must PATCH hopem_tasks');

      const syncRes = await fetchAllPortalDataFromFirestore();
      assert.strictEqual(syncRes.synced, true);
      assert.strictEqual(syncRes.tasks.length, 1);
      assert.strictEqual(syncRes.tasks[0].id, 'TSK-MOCK-1');
      assert.strictEqual(syncRes.boards.length, 1);
      assert.strictEqual(syncRes.boards[0].projectName, 'Aksoy ERP');
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  test('dispatchInviteEmail queues to Firestore and handles HTTP relay + mailto fallback', async () => {
    const originalFetch = globalThis.fetch;
    const calls = [];

    globalThis.fetch = async (url, options = {}) => {
      calls.push({ url: String(url), method: options.method || 'GET', body: options.body || null });
      return { ok: true, status: 200, json: async () => ({}), text: async () => '{}' };
    };

    try {
      const invite = inviteClientToProject({
        fullName: 'Deniz Aras',
        email: 'deniz@aras.com',
        projectName: 'Aras SaaS'
      });

      // 1. Without relay endpoint -> QUEUED in /hopem_mail_queue
      const queuedRes = await dispatchInviteEmail(invite.mailPayload);
      assert.strictEqual(queuedRes.success, true);
      assert.strictEqual(queuedRes.status, 'QUEUED');
      assert.ok(queuedRes.mailtoUrl.startsWith('mailto:deniz%40aras.com?subject='));
      assert.ok(calls.some(c => c.method === 'PATCH' && c.url.includes('/hopem_mail_queue/')));

      // 2. With HTTP relay endpoint -> SENT
      const sentRes = await dispatchInviteEmail(invite.mailPayload, 'https://relay.example.com/send');
      assert.strictEqual(sentRes.success, true);
      assert.strictEqual(sentRes.status, 'SENT');
      assert.ok(calls.some(c => c.method === 'POST' && c.url === 'https://relay.example.com/send'));
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  test('logPortalEvent and getPortalAuditLogs record workflow steps and scrub sensitive data', () => {
    portalLogger.clearLogs();
    logPortalEvent('SECURITY', 'TEST_AUDIT_EVENT', {
      email: 'client@firma.com',
      password: 'should-be-redacted-password',
      projectName: 'Test Board'
    });

    const logs = getPortalAuditLogs(10);
    assert.ok(logs.length >= 1);
    const latest = logs[logs.length - 1];
    assert.strictEqual(latest.level, 'SECURITY');
    assert.strictEqual(latest.message, 'TEST_AUDIT_EVENT');
    assert.strictEqual(latest.context.password, '***REDACTED***');
    assert.strictEqual(latest.context.projectName, 'Test Board');
  });
});

describe('11Hopem Portal & Payment Web Pages and Public Directory', () => {
  const pages = ['payment.html', 'tasks.html'];

  test('payment.html and tasks.html exist in root and public directories', () => {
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
      assert.ok(!content.includes('Umut Öçgüder'), `${p} must NOT contain Umut Öçgüder`);
      assert.ok(content.includes('umutocgdr@gmail.com'), `${p} must contain umutocgdr@gmail.com`);
    }
  });

  test('All site pages must never contain personal name Umut Öçgüder or Umut Bey', () => {
    const allSitePages = [
      'index.html',
      'payment.html',
      'tasks.html',
      'references.html',
      'about.html',
      'services.html',
      'packages.html',
      'contact.html',
      'ai.html',
      'ops-console.html',
      'status.html',
      'legal/company-info.html',
      'legal/privacy-policy.html',
      'legal/terms-of-service.html',
      'legal/data-protection.html',
      'legal/cookie-policy.html'
    ];
    for (const p of allSitePages) {
      const content = fs.readFileSync(path.resolve(p), 'utf-8');
      assert.ok(!content.includes('Umut Öçgüder'), `${p} must NOT contain 'Umut Öçgüder'`);
      assert.ok(!content.includes('Umut Bey'), `${p} must NOT contain 'Umut Bey'`);
    }
  });

  test('setClientPassword lets invited client set personal password on first login and clears mustChangePassword', () => {
    const invite = inviteClientToProject({
      fullName: 'Emre Demir',
      email: 'emre@demir.com',
      projectName: 'Demir Portal'
    });

    // First login reports mustChangePassword: true
    const firstAuth = authenticateUser('emre@demir.com', invite.temporaryPassword, [invite.userRecord]);
    assert.strictEqual(firstAuth.authenticated, true);
    assert.strictEqual(firstAuth.user.mustChangePassword, true);

    // Rejects same password as temporary password
    assert.throws(
      () => setClientPassword(invite.userRecord, invite.temporaryPassword),
      /Yeni şifreniz geçici veya mevcut şifrenizle aynı olamaz/
    );

    // Rejects short password (< 6)
    assert.throws(
      () => setClientPassword(invite.userRecord, '123'),
      /Yeni şifre en az 6/
    );

    // Sets new permanent password
    const updated = setClientPassword(invite.userRecord, 'EmreKaliciSifre2026!');
    assert.strictEqual(updated.success, true);
    assert.strictEqual(updated.userRecord.mustChangePassword, false);
    assert.notStrictEqual(updated.userRecord.salt, invite.userRecord.salt);

    // Old temporary password no longer works
    const oldPassAuth = authenticateUser('emre@demir.com', invite.temporaryPassword, [updated.userRecord]);
    assert.strictEqual(oldPassAuth.authenticated, false);

    // New password logs in with mustChangePassword: false
    const newPassAuth = authenticateUser('emre@demir.com', 'EmreKaliciSifre2026!', [updated.userRecord]);
    assert.strictEqual(newPassAuth.authenticated, true);
    assert.strictEqual(newPassAuth.user.mustChangePassword, false);
  });

  test('requestOneTimePasswordReset issues single-use password to registered email and enforces password change on login', () => {
    const invite = inviteClientToProject({
      fullName: 'Zeynep Kaya',
      email: 'zeynep@kaya.com',
      projectName: 'Kaya CRM'
    });
    const activeUser = setClientPassword(invite.userRecord, 'ZeynepOzel2026').userRecord;
    assert.strictEqual(activeUser.mustChangePassword, false);

    // Rejects unknown email & admin email
    assert.throws(
      () => requestOneTimePasswordReset('yok@firma.com', [activeUser]),
      /kayıtlı davetli bir hesap bulunamadı/
    );
    assert.throws(
      () => requestOneTimePasswordReset('umutocgdr@gmail.com', [activeUser]),
      /Yönetici şifresi portal üzerinden sıfırlanamaz/
    );

    // Issues one-time password
    const resetRes = requestOneTimePasswordReset('zeynep@kaya.com', [activeUser]);
    assert.strictEqual(resetRes.success, true);
    assert.match(resetRes.oneTimePassword, /^11H-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
    assert.strictEqual(resetRes.userRecord.mustChangePassword, true);
    assert.strictEqual(resetRes.mailPayload.to, 'zeynep@kaya.com');
    assert.ok(resetRes.mailPayload.text.includes(resetRes.oneTimePassword));
    assert.ok(resetRes.mailPayload.html.includes(resetRes.oneTimePassword));

    // Old password is invalidated immediately
    const oldAuth = authenticateUser('zeynep@kaya.com', 'ZeynepOzel2026', [resetRes.userRecord]);
    assert.strictEqual(oldAuth.authenticated, false);

    // One-time password logs in and forces mustChangePassword: true
    const otpAuth = authenticateUser('zeynep@kaya.com', resetRes.oneTimePassword, [resetRes.userRecord]);
    assert.strictEqual(otpAuth.authenticated, true);
    assert.strictEqual(otpAuth.user.mustChangePassword, true);

    // Setting new password clears mustChangePassword and invalidates one-time password
    const finalRecord = setClientPassword(resetRes.userRecord, 'YeniKalici2026!').userRecord;
    assert.strictEqual(finalRecord.mustChangePassword, false);
    assert.strictEqual(authenticateUser('zeynep@kaya.com', resetRes.oneTimePassword, [finalRecord]).authenticated, false);
    assert.strictEqual(authenticateUser('zeynep@kaya.com', 'YeniKalici2026!', [finalRecord]).authenticated, true);
  });

  test('tasks.html enforces invite-only login (no public registration) and provides admin invite, board opening, and audit logs', () => {
    const content = fs.readFileSync(path.resolve('tasks.html'), 'utf-8');
    assert.ok(!content.includes('id="tabBtnRegister"'), 'Public Register tab must be removed');
    assert.ok(!content.includes('id="registerForm"'), 'Public Register form must be removed');
    assert.ok(!content.includes('id="openRegisterModalBtn"'), 'Public Register button must be removed');
    assert.ok(!content.includes('id="bannerRegisterBtn"'), 'Public Register banner button must be removed');

    assert.ok(content.includes('id="loginForm"'), 'Must have login form');
    assert.ok(content.includes('id="inviteClientModal"'), 'Must have admin invite modal');
    assert.ok(content.includes('id="inviteClientForm"'), 'Must have admin invite form');
    assert.ok(content.includes('id="btnOpenInviteModal"'), 'Must have admin invite trigger button');
    assert.ok(content.includes('id="auditLogsModal"'), 'Must have audit logs modal');
    assert.ok(content.includes('id="btnOpenAuditLogs"'), 'Must have audit logs trigger button');
    assert.ok(content.includes('id="backendSyncBadge"'), 'Must have backend sync indicator');
    assert.ok(content.includes('id="userAvatarCircle"'), 'Must have user initials avatar circle');
    assert.ok(content.includes('id="userDropdownMenu"'), 'Must have user profile dropdown menu');
    assert.ok(content.includes('id="guestWelcomeBanner"'), 'Must have guest onboarding banner');
    assert.ok(content.includes('inviteClientToProject'), 'Must import and use inviteClientToProject');
    assert.ok(content.includes('dispatchInviteEmail'), 'Must import and use dispatchInviteEmail');
    assert.ok(content.includes('fetchAllPortalDataFromFirestore'), 'Must import and use fetchAllPortalDataFromFirestore');
    assert.ok(content.includes('logPortalEvent'), 'Must import and use logPortalEvent');
    assert.ok(content.includes('id="changePasswordModal"'), 'Must have first-login password change modal');
    assert.ok(content.includes('id="changePasswordForm"'), 'Must have password change form');
    assert.ok(content.includes('id="paneForgotPassword"'), 'Must have forgot password pane');
    assert.ok(content.includes('id="forgotPasswordForm"'), 'Must have forgot password form');
    assert.ok(content.includes('setClientPassword'), 'Must import and use setClientPassword');
    assert.ok(content.includes('requestOneTimePasswordReset'), 'Must import and use requestOneTimePasswordReset');
  });

  test('Security & UI regression: browser-safe paymentService, CORS-clean Firestore REST, XSS escaping, hardened headers, and shared modals', () => {
    // 1. paymentService must be browser-safe (no node:crypto) and CORS-clean (no X-11Hopem-Client)
    const paySvc = fs.readFileSync(path.resolve('src/paymentService.js'), 'utf-8');
    assert.ok(!paySvc.includes('node:crypto'), 'paymentService.js must not import node:crypto');
    assert.ok(!paySvc.includes('X-11Hopem-Client'), 'paymentService.js must not send custom CORS-breaking headers to Firestore');
    assert.strictEqual(validateCardExpiry('12/29'), true);
    assert.strictEqual(validateCardExpiry('01/20'), false);
    assert.strictEqual(validateCardExpiry('13/29'), false);
    assert.strictEqual(validateCardCvv('123'), true);
    assert.strictEqual(validateCardCvv('1234'), true);
    assert.strictEqual(validateCardCvv('12'), false);

    // 2. taskService must not send custom CORS-breaking headers to Firestore REST
    const taskSvc = fs.readFileSync(path.resolve('src/taskService.js'), 'utf-8');
    assert.ok(!taskSvc.includes('X-11Hopem-Client'), 'taskService.js must not send custom CORS-breaking headers to Firestore');

    // 3. tasks.html must escape dynamic Kanban fields, never expose admin passcode, and include mobile drawer
    const tasksHtml = fs.readFileSync(path.resolve('tasks.html'), 'utf-8');
    assert.ok(tasksHtml.includes('function escapeHtml'), 'tasks.html must define escapeHtml for DOM XSS defense');
    assert.ok(!tasksHtml.includes('11hopem-admin-2026'), 'tasks.html must never expose admin passcode in public HTML');
    assert.ok(tasksHtml.includes('id="navDrawer"'), 'tasks.html must include mobile navigation drawer');

    // 4. payment.html must include mobile drawer, callback modal, and dynamic required toggle
    const paymentHtml = fs.readFileSync(path.resolve('payment.html'), 'utf-8');
    assert.ok(paymentHtml.includes('id="navDrawer"'), 'payment.html must include mobile navigation drawer');
    assert.ok(paymentHtml.includes('id="callbackModal"'), 'payment.html must include callback modal');
    assert.ok(paymentHtml.includes('syncPaymentMethodFields'), 'payment.html must dynamically toggle required fields by payment method');

    // 5. index.html must not contain fake @11hopem.com email
    const indexHtml = fs.readFileSync(path.resolve('index.html'), 'utf-8');
    assert.ok(!indexHtml.includes('@11hopem.com'), 'index.html must not contain fake @11hopem.com emails');

    // 6. firebase.json must enforce full security headers
    const firebaseCfg = JSON.parse(fs.readFileSync(path.resolve('firebase.json'), 'utf-8'));
    const headerKeys = firebaseCfg.hosting.headers[0].headers.map(h => h.key);
    for (const requiredHeader of [
      'Strict-Transport-Security',
      'Content-Security-Policy',
      'X-Content-Type-Options',
      'X-Frame-Options',
      'Referrer-Policy',
      'Permissions-Policy',
      'Cross-Origin-Opener-Policy'
    ]) {
      assert.ok(headerKeys.includes(requiredHeader), `firebase.json must set ${requiredHeader}`);
    }

    // 7. Standalone pages must include shared modals (callbackModal & legalModal)
    for (const page of ['references.html', 'services.html', 'packages.html', 'ai.html', 'about.html', 'contact.html']) {
      const pageHtml = fs.readFileSync(path.resolve(page), 'utf-8');
      assert.ok(pageHtml.includes('id="callbackModal"'), `${page} must include callbackModal`);
      assert.ok(pageHtml.includes('id="legalModal"'), `${page} must include legalModal`);
    }

    // 8. ops-console.html must not contain the 1111Hopem typo
    const opsHtml = fs.readFileSync(path.resolve('ops-console.html'), 'utf-8');
    assert.ok(!opsHtml.includes('1111Hopem'), 'ops-console.html must not contain 1111Hopem typo');
  });
});
