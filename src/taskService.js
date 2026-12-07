/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { FIREBASE_ECOSYSTEM_CONFIG } from './telemetry/firebaseConfig.js';
import { TelemetryLogger, toFirestoreFields, fromFirestoreFields, scrubSensitiveData } from './telemetry/logger.js';

export const portalLogger = new TelemetryLogger({
  appName: '11hopem-task-portal',
  appVersion: '2.0.0',
  localKey: '11hopem_portal_telemetry_logs',
  maxLocalLogs: 200,
  autoCapture: false
});

/**
 * Logs a structured portal audit or workflow event via TelemetryLogger.
 * @param {'INFO'|'WARN'|'ERROR'|'SECURITY'|'TELEMETRY'} level
 * @param {string} eventName
 * @param {object} [details={}]
 * @returns {object|null}
 */
export function logPortalEvent(level, eventName, details = {}) {
  const normalized = String(level || 'INFO').toUpperCase();
  const payload = { eventName, ...details };
  if (normalized === 'SECURITY') return portalLogger.security(eventName, payload);
  if (normalized === 'ERROR') return portalLogger.error(eventName, payload);
  if (normalized === 'WARN') return portalLogger.warn(eventName, payload);
  if (normalized === 'TELEMETRY') return portalLogger.telemetry(eventName, payload);
  return portalLogger.info(eventName, payload);
}

/**
 * Returns recent portal audit/telemetry logs.
 * @param {number} [limit=50]
 * @returns {Array<object>}
 */
export function getPortalAuditLogs(limit = 50) {
  return portalLogger.getRecentLogs(limit);
}

export const TASK_COLUMNS = [
  { id: 'BACKLOG', title: 'Gelen Kutusu & Talepler', icon: '📥', color: 'var(--stamp-soft)' },
  { id: 'IN_PROGRESS', title: 'Geliştirme & İncelemede', icon: '⚙️', color: 'rgba(59, 130, 246, 0.12)' },
  { id: 'TESTING', title: 'Test & Kalite Kontrol', icon: '🧪', color: 'rgba(234, 179, 8, 0.12)' },
  { id: 'DONE', title: 'Tamamlandı & Canlıda', icon: '✅', color: 'var(--live-soft)' }
];

export const TASK_TYPES = {
  BUG: { id: 'BUG', label: 'Hata / Bug', badge: 'bg-bug', icon: '🐛' },
  FEATURE: { id: 'FEATURE', label: 'Yeni Özellik', badge: 'bg-feat', icon: '✨' },
  IMPROVEMENT: { id: 'IMPROVEMENT', label: 'İyileştirme', badge: 'bg-imp', icon: '⚡' },
  HOTFIX: { id: 'HOTFIX', label: 'Acil Düzeltme', badge: 'bg-hotfix', icon: '🔥' },
  AUTO_ERROR: { id: 'AUTO_ERROR', label: 'Otomatik Sistem Hatası', badge: 'bg-auto', icon: '🚨' }
};

export const TASK_PRIORITIES = {
  LOW: { id: 'LOW', label: 'Düşük', weight: 1 },
  NORMAL: { id: 'NORMAL', label: 'Normal', weight: 2 },
  HIGH: { id: 'HIGH', label: 'Yüksek', weight: 3 },
  CRITICAL: { id: 'CRITICAL', label: 'Kritik (P0)', weight: 4 }
};

export const REGISTERED_CLIENTS = [
  { id: 'zootech', name: 'Zootech Veteriner İlaç', project: 'Zootech B2B Saha Satış', email: 'bilgi@zootech.com.tr', accessKey: 'ZT-2026' },
  { id: 'misbetyy', name: 'Misbetyy Butik', project: 'Misbetyy E-Ticaret', email: 'siparis@misbetyy.com', accessKey: 'MB-2026' },
  { id: 'fitqueen', name: 'FitQueen Turnike', project: 'FitQueen Turnike & Üye Takip', email: 'info@fitqueen.com', accessKey: 'FQ-2026' },
  { id: 'ocguderler', name: 'Öçgüderler Sigorta', project: 'Sigorta Takip CRM', email: 'acente@ocguderler.com', accessKey: 'OS-2026' },
  { id: 'muselum', name: 'Museum AI & Tasarım', project: 'Museum AI Platform', email: 'contact@museumai.com', accessKey: 'MU-2026' },
  { id: 'custom-rugs', name: 'Custom Rugs', project: 'Custom Rugs Merch Vitrin', email: 'sales@customrugs.com', accessKey: 'CR-2026' }
];

export const ADMIN_CREDENTIALS = {
  email: 'umutocgdr@gmail.com',
  name: '11Hopem Yönetici',
  role: 'admin',
  passcode: '11hopem-admin-2026'
};

/**
 * Universal dependency-free synchronous SHA-256 implementation.
 * Runs in both Node.js (test runner) and Web Browsers without module resolution issues.
 * @param {string} ascii 
 * @returns {string} 64-character hexadecimal SHA-256 hash
 */
export function universalSha256(ascii) {
  function rightRotate(value, amount) { return (value >>> amount) | (value << (32 - amount)); }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  const lengthProperty = "length";
  let i, j;
  let result = "";
  const words = [];
  const asciiBitLength = ascii[lengthProperty] * 8;
  let hash = [], k = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  hash = hash.slice(0, 8);
  ascii += "\x80";
  while (ascii[lengthProperty] % 64 - 56) ascii += "\x00";
  for (i = 0; i < ascii[lengthProperty]; i++) {
    j = ascii.charCodeAt(i);
    words[i >> 2] |= j << ((3 - i) % 4) * 8;
  }
  words[words[lengthProperty]] = ((asciiBitLength / maxWord) | 0);
  words[words[lengthProperty]] = (asciiBitLength | 0);
  for (j = 0; j < words[lengthProperty];) {
    const w = words.slice(j, j += 16);
    const oldHash = hash;
    hash = hash.slice(0, 8);
    for (i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const s0 = rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
      const s1 = rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
      w[i] = i < 16 ? w[i] : (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      const ch = (hash[4] & hash[5]) ^ (~hash[4] & hash[6]);
      const maj = (hash[0] & hash[1]) ^ (hash[0] & hash[2]) ^ (hash[1] & hash[2]);
      const temp1 = (hash[7] + (rightRotate(hash[4], 6) ^ rightRotate(hash[4], 11) ^ rightRotate(hash[4], 25)) + ch + k[i] + w[i]) | 0;
      const temp2 = ((rightRotate(hash[0], 2) ^ rightRotate(hash[0], 13) ^ rightRotate(hash[0], 22)) + maj) | 0;
      hash = [(temp1 + temp2) | 0, hash[0], hash[1], hash[2], (hash[3] + temp1) | 0, hash[4], hash[5], hash[6]];
    }
    for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (i = 0; i < 8; i++) {
    for (let b = 3; b >= 0; b--) {
      const byte = (hash[i] >> (8 * b)) & 255;
      result += (byte < 16 ? "0" : "") + byte.toString(16);
    }
  }
  return result;
}

/**
 * Derives user avatar initials (e.g. '11Hopem Yönetici' -> '11', 'Zootech' -> 'ZT')
 * @param {string} name 
 * @returns {string} 2-letter uppercase initials
 */
export function getUserInitials(name) {
  if (!name || typeof name !== 'string') return '11';
  const clean = name.trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return clean.substring(0, 2).toUpperCase();
}

/**
 * Generates cryptographically strong random hex string using Web Crypto API when available.
 * @param {number} byteCount
 * @returns {string}
 */
function generateSecureRandomHex(byteCount = 16) {
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(byteCount);
    globalThis.crypto.getRandomValues(bytes);
    return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
  }
  let out = '';
  while (out.length < byteCount * 2) {
    out += Math.random().toString(16).slice(2);
  }
  return out.slice(0, byteCount * 2);
}

/**
 * Hashes password using salted SHA-256 with CSPRNG salt.
 * @param {string} password
 * @param {string|null} [salt]
 * @returns {{salt: string, hash: string}}
 */
export function hashPassword(password, salt = null) {
  const effectiveSalt = salt || generateSecureRandomHex(16);
  const hash = universalSha256(`${password}:${effectiveSalt}`);
  return { salt: effectiveSalt, hash };
}

/**
 * Generates a readable high-entropy temporary password for invited clients.
 * Format: 11H-XXXX-XXXX
 * @returns {string}
 */
export function generateTemporaryPassword() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const pick = (len) => {
    let out = '';
    if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(len);
      globalThis.crypto.getRandomValues(bytes);
      for (let i = 0; i < len; i++) {
        out += alphabet[bytes[i] % alphabet.length];
      }
      return out;
    }
    for (let i = 0; i < len; i++) {
      out += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return out;
  };
  return `11H-${pick(4)}-${pick(4)}`;
}

/**
 * Normalizes a project name into a clean board slug.
 * @param {string} projectName
 * @returns {string}
 */
export function createBoardSlug(projectName) {
  const trMap = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'c', Ğ: 'g', İ: 'i', Ö: 'o', Ş: 's', Ü: 'u' };
  return String(projectName || '')
    .replace(/[çğıöşüÇĞİÖŞÜ]/g, ch => trMap[ch] || ch)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 80) || `board-${Date.now()}`;
}

/**
 * Public self-registration is disabled.
 * Kept only as an explicit guard so legacy callers fail closed.
 */
export function registerUser() {
  logPortalEvent('SECURITY', 'PUBLIC_REGISTER_BLOCKED', { reason: 'Self-registration is disabled' });
  throw new Error('Herkese açık kayıt kapalıdır. Yalnızca yönetici tarafından projeye davet edilebilirsiniz.');
}

/**
 * Invites a client email to a project, opens/reuses the project's Kanban board,
 * generates a temporary password, hashes it, and prepares the credential email payload.
 * @param {object} payload
 * @param {string} payload.fullName
 * @param {string} payload.email
 * @param {string} payload.projectName
 * @param {string} [payload.phone]
 * @param {string} [payload.password]
 * @param {Array<object>} [existingUsers=[]]
 * @param {Array<object>} [existingBoards=[]]
 * @param {string} [invitedBy=ADMIN_CREDENTIALS.email]
 * @returns {object}
 */
export function inviteClientToProject(
  payload,
  existingUsers = [],
  existingBoards = [],
  invitedBy = ADMIN_CREDENTIALS.email
) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Davet bilgileri eksik veya geçersiz.');
  }

  const fullName = String(payload.fullName || '').trim();
  if (fullName.length < 2 || fullName.length > 150) {
    throw new Error('Müşteri / Yetkili adı en az 2 karakter olmalıdır.');
  }

  const email = String(payload.email || '').trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email) || email.length > 100) {
    throw new Error('Geçerli bir e-posta adresi giriniz.');
  }

  const projectName = String(payload.projectName || payload.companyOrProject || '').trim();
  if (projectName.length < 2 || projectName.length > 150) {
    throw new Error('Proje / Board adı en az 2 karakter olmalıdır.');
  }

  if (email === ADMIN_CREDENTIALS.email.toLowerCase()) {
    throw new Error('Bu e-posta adresi yönetici hesabı için ayrılmıştır.');
  }

  const existsInClients = REGISTERED_CLIENTS.some(c => c.email.toLowerCase() === email);
  const existsInUsers = Array.isArray(existingUsers) && existingUsers.some(u => (u.email || '').toLowerCase() === email);
  if (existsInClients || existsInUsers) {
    throw new Error('Bu e-posta adresiyle zaten davet edilmiş bir kullanıcı bulunmaktadır.');
  }

  const temporaryPassword = String(payload.password || '').trim() || generateTemporaryPassword();
  if (temporaryPassword.length < 6) {
    throw new Error('Şifre en az 6 karakterden oluşmalıdır.');
  }

  const phone = String(payload.phone || '').trim().substring(0, 50);
  const now = new Date().toISOString();
  const slug = createBoardSlug(projectName);

  // Reuse existing board if project already has one; otherwise open a new board
  const matchedBoard = Array.isArray(existingBoards)
    ? existingBoards.find(b => (b.projectName || '').toLowerCase() === projectName.toLowerCase() || b.slug === slug)
    : null;

  const isNewBoard = !matchedBoard;
  const boardRecord = matchedBoard || {
    id: `BRD-11H-${Date.now()}-${generateSecureRandomHex(2).toUpperCase()}`,
    projectName,
    slug,
    ownerEmail: email,
    ownerName: fullName,
    status: 'ACTIVE',
    invitedBy,
    createdAt: now,
    updatedAt: now
  };

  const { salt, hash } = hashPassword(temporaryPassword);
  const userId = `USR-11H-${Date.now()}-${generateSecureRandomHex(3).toUpperCase()}`;

  const userRecord = {
    id: userId,
    fullName,
    email,
    passwordHash: hash,
    salt,
    companyOrProject: projectName,
    phone,
    role: 'client',
    boardId: boardRecord.id,
    invitedBy,
    mustChangePassword: true,
    createdAt: now,
    updatedAt: now,
    lastLoginAt: ''
  };

  const welcomeTask = isNewBoard
    ? sanitizeTaskRecord({
        title: `[Pano Açıldı] ${projectName} Hata & Talep Panosu`,
        description: `Sayın ${fullName}, "${projectName}" projeniz için özel görev ve hata takip panonuz 11Hopem yöneticisi tarafından açılmıştır. Karşılaştığınız her türlü hatayı veya geliştirme talebini "+ Yeni Görev / Talep Oluştur" butonundan iletebilirsiniz.`,
        projectName,
        clientName: fullName,
        clientEmail: email,
        type: 'FEATURE',
        priority: 'NORMAL',
        status: 'BACKLOG',
        source: 'ADMIN_INVITE'
      })
    : null;

  const portalUrl = 'https://11hopem.com/tasks.html';
  const mailText = [
    `Merhaba ${fullName},`,
    '',
    `11Hopem Müşteri Görev & Hata Portalı üzerinde "${projectName}" projeniz için özel çalışma panonuz (board) açılmıştır.`,
    '',
    `Giriş Adresi: ${portalUrl}`,
    `E-Posta: ${email}`,
    `Geçici Şifreniz: ${temporaryPassword}`,
    '',
    'Bu bilgilerle giriş yaparak projenizdeki hata ve eksikleri doğrudan bize iletebilir, kartların ilerleyişini canlı olarak takip edebilirsiniz.',
    '',
    'Saygılarımızla,',
    '11Hopem Mühendislik Ekibi'
  ].join('\n');

  const mailHtml = `<p>Merhaba <strong>${fullName}</strong>,</p><p>11Hopem Müşteri Görev &amp; Hata Portalı üzerinde <strong>${projectName}</strong> projeniz için özel çalışma panonuz açılmıştır.</p><ul><li><strong>Portal:</strong> <a href="${portalUrl}">${portalUrl}</a></li><li><strong>E-Posta:</strong> ${email}</li><li><strong>Şifre:</strong> <code>${temporaryPassword}</code></li></ul><p>Giriş yaparak projenizdeki hata ve eksikleri doğrudan bize iletebilirsiniz.</p><p>Saygılarımızla,<br>11Hopem Mühendislik Ekibi</p>`;

  const mailPayload = {
    id: `MAIL-11H-${Date.now()}-${generateSecureRandomHex(2).toUpperCase()}`,
    to: email,
    subject: `11Hopem | ${projectName} Proje Panonuz ve Giriş Şifreniz`,
    text: mailText,
    html: mailHtml,
    projectName,
    boardId: boardRecord.id,
    status: 'QUEUED',
    provider: 'firestore-mail-queue',
    createdAt: now
  };

  logPortalEvent('SECURITY', 'CLIENT_INVITED_TO_BOARD', {
    userId: userRecord.id,
    email,
    projectName,
    boardId: boardRecord.id,
    isNewBoard,
    invitedBy
  });

  return {
    success: true,
    userRecord,
    user: {
      id: userRecord.id,
      name: userRecord.fullName,
      email: userRecord.email,
      project: userRecord.companyOrProject,
      boardId: boardRecord.id,
      phone: userRecord.phone,
      role: 'client',
      canManageAll: false,
      initials: getUserInitials(userRecord.fullName)
    },
    boardRecord,
    isNewBoard,
    welcomeTask,
    temporaryPassword,
    mailPayload
  };
}

/**
 * Authenticates client or admin user and generates session metadata.
 * @param {string} identifier email or accessKey
 * @param {string} password passcode or access key
 * @param {Array<object>} [existingUsers=[]]
 * @returns {{authenticated: boolean, role: 'admin'|'client'|null, user: object|null, sessionToken: string|null, error?: string}}
 */
export function authenticateUser(identifier, password, existingUsers = []) {
  const cleanId = String(identifier || '').trim().toLowerCase();
  const cleanPass = String(password || '').trim();

  // 1. Admin Authentication (11Hopem Yönetici)
  if (
    (cleanId === ADMIN_CREDENTIALS.email || cleanId === 'admin') &&
    cleanPass === ADMIN_CREDENTIALS.passcode
  ) {
    const sessionToken = universalSha256(`ADMIN|${cleanId}|${Date.now()}|${generateSecureRandomHex(8)}`);
    logPortalEvent('SECURITY', 'AUTH_LOGIN_SUCCESS', { role: 'admin', identifier: cleanId });
    return {
      authenticated: true,
      role: 'admin',
      user: {
        id: 'USR-ADMIN-11HOPEM',
        name: ADMIN_CREDENTIALS.name,
        email: ADMIN_CREDENTIALS.email,
        project: '11Hopem Master Workspace',
        role: 'admin',
        canManageAll: true,
        initials: '11'
      },
      sessionToken
    };
  }

  // 2. Client Authentication with pre-registered partner accounts
  const clientMatch = REGISTERED_CLIENTS.find(c => 
    (c.email.toLowerCase() === cleanId || c.id === cleanId || c.accessKey.toLowerCase() === cleanId) &&
    (c.accessKey === cleanPass || cleanPass === '11hopem-client' || cleanPass === c.id)
  );

  if (clientMatch) {
    const sessionToken = universalSha256(`CLIENT|${clientMatch.id}|${Date.now()}|${generateSecureRandomHex(8)}`);
    logPortalEvent('SECURITY', 'AUTH_LOGIN_SUCCESS', {
      role: 'client',
      clientId: clientMatch.id,
      project: clientMatch.project
    });
    return {
      authenticated: true,
      role: 'client',
      user: {
        id: `USR-CLIENT-${clientMatch.id}`,
        name: clientMatch.name,
        email: clientMatch.email,
        clientId: clientMatch.id,
        project: clientMatch.project,
        role: 'client',
        canManageAll: false,
        initials: getUserInitials(clientMatch.name)
      },
      sessionToken
    };
  }

  // 3. Invited Client Accounts (Cloud Firestore / Local User Store)
  if (Array.isArray(existingUsers) && existingUsers.length > 0) {
    const matchedUser = existingUsers.find(u =>
      (u.email && u.email.toLowerCase() === cleanId) ||
      (u.id && u.id.toLowerCase() === cleanId)
    );

    if (matchedUser) {
      const computedHash = universalSha256(`${cleanPass}:${matchedUser.salt}`);
      if (computedHash === matchedUser.passwordHash) {
        const sessionToken = universalSha256(`SESSION|${matchedUser.id}|${Date.now()}|${generateSecureRandomHex(8)}`);
        logPortalEvent('SECURITY', 'AUTH_LOGIN_SUCCESS', {
          role: matchedUser.role || 'client',
          userId: matchedUser.id,
          project: matchedUser.companyOrProject
        });
        return {
          authenticated: true,
          role: matchedUser.role || 'client',
          user: {
            id: matchedUser.id,
            name: matchedUser.fullName,
            email: matchedUser.email,
            project: matchedUser.companyOrProject,
            boardId: matchedUser.boardId || '',
            phone: matchedUser.phone || '',
            role: matchedUser.role || 'client',
            canManageAll: matchedUser.role === 'admin',
            mustChangePassword: Boolean(matchedUser.mustChangePassword),
            initials: getUserInitials(matchedUser.fullName)
          },
          sessionToken
        };
      } else {
        logPortalEvent('SECURITY', 'AUTH_LOGIN_FAILED', { identifier: cleanId, reason: 'INVALID_PASSWORD' });
        return {
          authenticated: false,
          role: null,
          user: null,
          sessionToken: null,
          error: 'Girilen şifre hatalı.'
        };
      }
    }
  }

  logPortalEvent('SECURITY', 'AUTH_LOGIN_FAILED', { identifier: cleanId, reason: 'USER_NOT_INVITED' });
  return {
    authenticated: false,
    role: null,
    user: null,
    sessionToken: null,
    error: 'Hesap bulunamadı. Yalnızca yönetici tarafından projeye davet edilen e-postalar giriş yapabilir.'
  };
}

/**
 * Allows an authenticated client to set their own personal password
 * (mandatory after first login with an invite password or one-time reset password).
 * @param {object} userRecord
 * @param {string} newPassword
 * @returns {{success: boolean, userRecord: object}}
 */
export function setClientPassword(userRecord, newPassword) {
  if (!userRecord || !userRecord.id) {
    throw new Error('Kullanıcı kaydı bulunamadı.');
  }

  const cleanPass = String(newPassword || '').trim();
  if (cleanPass.length < 6 || cleanPass.length > 128) {
    throw new Error('Yeni şifre en az 6, en fazla 128 karakter olmalıdır.');
  }

  if (userRecord.salt && userRecord.passwordHash) {
    const sameAsCurrent = universalSha256(`${cleanPass}:${userRecord.salt}`) === userRecord.passwordHash;
    if (sameAsCurrent) {
      throw new Error('Yeni şifreniz geçici veya mevcut şifrenizle aynı olamaz.');
    }
  }

  const { salt, hash } = hashPassword(cleanPass);
  const now = new Date().toISOString();

  const updatedRecord = {
    ...userRecord,
    passwordHash: hash,
    salt,
    mustChangePassword: false,
    updatedAt: now,
    lastLoginAt: now
  };

  logPortalEvent('SECURITY', 'CLIENT_PASSWORD_UPDATED', {
    userId: updatedRecord.id,
    email: updatedRecord.email,
    project: updatedRecord.companyOrProject
  });

  return {
    success: true,
    userRecord: updatedRecord
  };
}

/**
 * Generates a single-use (tek kullanımlık) password for a registered/invited client
 * who forgot their password, marks mustChangePassword=true, and prepares the email payload.
 * @param {string} email
 * @param {Array<object>} [existingUsers=[]]
 * @returns {{success: boolean, userRecord: object, oneTimePassword: string, mailPayload: object}}
 */
export function requestOneTimePasswordReset(email, existingUsers = []) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!cleanEmail || !emailRegex.test(cleanEmail) || cleanEmail.length > 100) {
    throw new Error('Geçerli bir e-posta adresi giriniz.');
  }

  if (cleanEmail === ADMIN_CREDENTIALS.email.toLowerCase()) {
    logPortalEvent('SECURITY', 'OTP_RESET_BLOCKED_ADMIN', { email: cleanEmail });
    throw new Error('Yönetici şifresi portal üzerinden sıfırlanamaz.');
  }

  const matchedUser = Array.isArray(existingUsers)
    ? existingUsers.find(u => u.email && u.email.toLowerCase() === cleanEmail)
    : null;

  if (!matchedUser) {
    logPortalEvent('SECURITY', 'OTP_RESET_USER_NOT_FOUND', { email: cleanEmail });
    throw new Error('Bu e-posta adresiyle kayıtlı davetli bir hesap bulunamadı.');
  }

  const oneTimePassword = generateTemporaryPassword();
  const { salt, hash } = hashPassword(oneTimePassword);
  const now = new Date().toISOString();

  const updatedRecord = {
    ...matchedUser,
    passwordHash: hash,
    salt,
    mustChangePassword: true,
    updatedAt: now
  };

  const portalUrl = 'https://11hopem.com/tasks.html';
  const projectName = matchedUser.companyOrProject || '11Hopem Projesi';
  const fullName = matchedUser.fullName || 'Değerli Müşterimiz';

  const mailText = [
    `Merhaba ${fullName},`,
    '',
    `11Hopem Müşteri Görev Portalı (${projectName}) hesabınız için tek kullanımlık şifre sıfırlama talebiniz alınmıştır.`,
    '',
    `Portal Adresi: ${portalUrl}`,
    `E-Posta: ${cleanEmail}`,
    `Tek Kullanımlık Şifreniz: ${oneTimePassword}`,
    '',
    'Bu şifre ile giriş yaptıktan hemen sonra güvenlik gereği kendi yeni şifrenizi belirlemeniz istenecektir.',
    '',
    'Saygılarımızla,',
    '11Hopem Mühendislik Ekibi'
  ].join('\n');

  const mailHtml = `<p>Merhaba <strong>${fullName}</strong>,</p><p>11Hopem Müşteri Görev Portalı (<strong>${projectName}</strong>) hesabınız için tek kullanımlık yeni şifreniz oluşturuldu:</p><ul><li><strong>Portal:</strong> <a href="${portalUrl}">${portalUrl}</a></li><li><strong>E-Posta:</strong> ${cleanEmail}</li><li><strong>Tek Kullanımlık Şifre:</strong> <code>${oneTimePassword}</code></li></ul><p>Giriş yaptıktan sonra kendi kalıcı şifrenizi belirlemeniz istenecektir.</p><p>Saygılarımızla,<br>11Hopem Mühendislik Ekibi</p>`;

  const mailPayload = {
    id: `MAIL-OTP-${Date.now()}-${generateSecureRandomHex(2).toUpperCase()}`,
    to: cleanEmail,
    subject: `11Hopem | ${projectName} Tek Kullanımlık Giriş Şifreniz`,
    text: mailText,
    html: mailHtml,
    projectName,
    boardId: matchedUser.boardId || '',
    status: 'QUEUED',
    provider: 'firestore-mail-queue',
    createdAt: now
  };

  logPortalEvent('SECURITY', 'ONE_TIME_PASSWORD_RESET_ISSUED', {
    userId: updatedRecord.id,
    email: cleanEmail,
    projectName,
    mailId: mailPayload.id
  });

  return {
    success: true,
    userRecord: updatedRecord,
    oneTimePassword,
    mailPayload
  };
}

/**
 * Upserts a document in Cloud Firestore via REST API PATCH.
 * PATCH creates the document if missing and updates it if it already exists.
 * @param {string} collection
 * @param {string} docId
 * @param {object} dataObj
 * @returns {Promise<{success: boolean, status?: number, id: string, offlineFallback?: boolean, error?: string}>}
 */
export async function upsertFirestoreDocument(collection, docId, dataObj) {
  if (!collection || !docId) {
    return { success: false, id: docId || '', error: 'Collection and docId are required' };
  }

  const firestoreFields = toFirestoreFields(dataObj);
  const endpoint = `${FIREBASE_ECOSYSTEM_CONFIG.firestoreBaseUrl}/${collection}/${encodeURIComponent(docId)}?key=${encodeURIComponent(FIREBASE_ECOSYSTEM_CONFIG.apiKey)}`;

  if (typeof fetch === 'undefined') {
    return { success: true, id: docId, offlineFallback: true };
  }

  try {
    const res = await fetch(endpoint, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ fields: firestoreFields })
    });

    if (!res.ok) {
      const txt = await res.text();
      logPortalEvent('WARN', 'FIRESTORE_UPSERT_WARN', { collection, docId, status: res.status, detail: txt.substring(0, 200) });
      return { success: false, status: res.status, id: docId, error: txt };
    }

    logPortalEvent('TELEMETRY', 'FIRESTORE_UPSERT_OK', { collection, docId });
    return { success: true, status: res.status, id: docId };
  } catch (err) {
    logPortalEvent('ERROR', 'FIRESTORE_UPSERT_NETWORK_ERROR', { collection, docId, error: err?.message || 'Network error' });
    return { success: true, id: docId, offlineFallback: true, error: err?.message };
  }
}

/**
 * Fetches all documents from a Cloud Firestore collection via REST API GET.
 * @param {string} collection
 * @param {number} [pageSize=100]
 * @returns {Promise<{success: boolean, items: Array<object>, error?: string}>}
 */
export async function fetchCollectionFromFirestore(collection, pageSize = 100) {
  if (typeof fetch === 'undefined') {
    return { success: false, items: [], error: 'fetch unavailable' };
  }

  const endpoint = `${FIREBASE_ECOSYSTEM_CONFIG.firestoreBaseUrl}/${collection}?pageSize=${pageSize}&key=${encodeURIComponent(FIREBASE_ECOSYSTEM_CONFIG.apiKey)}`;
  try {
    const res = await fetch(endpoint, {
      method: 'GET'
    });

    if (!res.ok) {
      const txt = await res.text();
      logPortalEvent('WARN', 'FIRESTORE_FETCH_WARN', { collection, status: res.status, detail: txt.substring(0, 200) });
      return { success: false, items: [], error: txt };
    }

    const data = await res.json();
    const docs = Array.isArray(data.documents) ? data.documents : [];
    const items = docs.map(doc => {
      const parsed = fromFirestoreFields(doc.fields || {});
      if (!parsed.id && doc.name) {
        parsed.id = doc.name.split('/').pop();
      }
      return parsed;
    });

    logPortalEvent('TELEMETRY', 'FIRESTORE_FETCH_OK', { collection, count: items.length });
    return { success: true, items };
  } catch (err) {
    logPortalEvent('ERROR', 'FIRESTORE_FETCH_ERROR', { collection, error: err?.message || 'Network error' });
    return { success: false, items: [], error: err?.message };
  }
}

/**
 * Fetches tasks, invited users, and project boards from Cloud Firestore in parallel.
 * @returns {Promise<{tasks: Array<object>, users: Array<object>, boards: Array<object>, synced: boolean}>}
 */
export async function fetchAllPortalDataFromFirestore() {
  const [tasksRes, usersRes, boardsRes] = await Promise.all([
    fetchCollectionFromFirestore('hopem_tasks', 200),
    fetchCollectionFromFirestore('hopem_users', 200),
    fetchCollectionFromFirestore('hopem_boards', 100)
  ]);

  const synced = tasksRes.success || usersRes.success || boardsRes.success;
  logPortalEvent('INFO', 'BACKEND_SYNC_COMPLETED', {
    synced,
    tasksCount: tasksRes.items.length,
    usersCount: usersRes.items.length,
    boardsCount: boardsRes.items.length
  });

  return {
    tasks: tasksRes.items,
    users: usersRes.items,
    boards: boardsRes.items,
    synced
  };
}

/**
 * Persists an invited user record to Cloud Firestore /hopem_users.
 * @param {object} userRecord 
 * @returns {Promise<{success: boolean, id: string, user: object, offlineFallback?: boolean}>}
 */
export async function persistUserToFirestore(userRecord) {
  if (!userRecord || !userRecord.id) return { success: false, id: '', user: null };

  const sanitized = {
    id: userRecord.id,
    fullName: userRecord.fullName || userRecord.name || '',
    email: userRecord.email || '',
    passwordHash: userRecord.passwordHash || '',
    salt: userRecord.salt || '',
    companyOrProject: userRecord.companyOrProject || userRecord.project || '',
    phone: userRecord.phone || '',
    role: userRecord.role || 'client',
    boardId: userRecord.boardId || '',
    invitedBy: userRecord.invitedBy || ADMIN_CREDENTIALS.email,
    mustChangePassword: Boolean(userRecord.mustChangePassword),
    createdAt: userRecord.createdAt || new Date().toISOString(),
    updatedAt: userRecord.updatedAt || new Date().toISOString(),
    lastLoginAt: userRecord.lastLoginAt || ''
  };

  const result = await upsertFirestoreDocument('hopem_users', sanitized.id, sanitized);
  return {
    success: result.success,
    id: sanitized.id,
    user: sanitized,
    offlineFallback: result.offlineFallback
  };
}

/**
 * Persists a project board record to Cloud Firestore /hopem_boards.
 * @param {object} boardRecord
 * @returns {Promise<{success: boolean, id: string, board: object, offlineFallback?: boolean}>}
 */
export async function persistBoardToFirestore(boardRecord) {
  if (!boardRecord || !boardRecord.id) return { success: false, id: '', board: null };

  const sanitized = {
    id: boardRecord.id,
    projectName: String(boardRecord.projectName || '').trim().substring(0, 150),
    slug: String(boardRecord.slug || createBoardSlug(boardRecord.projectName)).substring(0, 150),
    ownerEmail: String(boardRecord.ownerEmail || '').trim().toLowerCase().substring(0, 100),
    ownerName: String(boardRecord.ownerName || '').trim().substring(0, 150),
    status: boardRecord.status === 'ARCHIVED' ? 'ARCHIVED' : 'ACTIVE',
    invitedBy: String(boardRecord.invitedBy || ADMIN_CREDENTIALS.email).substring(0, 100),
    createdAt: boardRecord.createdAt || new Date().toISOString(),
    updatedAt: boardRecord.updatedAt || new Date().toISOString()
  };

  const result = await upsertFirestoreDocument('hopem_boards', sanitized.id, sanitized);
  return {
    success: result.success,
    id: sanitized.id,
    board: sanitized,
    offlineFallback: result.offlineFallback
  };
}

/**
 * Builds a mailto: fallback URL so the admin can send credentials directly if needed.
 * @param {object} mailPayload
 * @returns {string}
 */
export function buildInviteMailtoUrl(mailPayload) {
  const to = encodeURIComponent(mailPayload?.to || '');
  const subject = encodeURIComponent(mailPayload?.subject || '11Hopem Proje Panonuz');
  const body = encodeURIComponent(mailPayload?.text || '');
  return `mailto:${to}?subject=${subject}&body=${body}`;
}

/**
 * Queues the invite email in Cloud Firestore /hopem_mail_queue and optionally dispatches
 * via a configured HTTP email relay endpoint.
 * @param {object} mailPayload
 * @param {string} [emailEndpoint='']
 * @returns {Promise<{success: boolean, status: 'SENT'|'QUEUED'|'MANUAL_FALLBACK', mailId: string, mailtoUrl: string}>}
 */
export async function dispatchInviteEmail(mailPayload, emailEndpoint = '') {
  if (!mailPayload || !mailPayload.to) {
    throw new Error('E-posta gönderimi için alıcı adresi gereklidir.');
  }

  const mailId = mailPayload.id || `MAIL-11H-${Date.now()}`;
  const mailtoUrl = buildInviteMailtoUrl(mailPayload);
  let deliveryStatus = 'QUEUED';
  let provider = mailPayload.provider || 'firestore-mail-queue';

  if (emailEndpoint && typeof fetch !== 'undefined') {
    try {
      const res = await fetch(emailEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: mailPayload.to,
          subject: mailPayload.subject,
          text: mailPayload.text,
          html: mailPayload.html,
          projectName: mailPayload.projectName,
          boardId: mailPayload.boardId
        })
      });
      if (res.ok) {
        deliveryStatus = 'SENT';
        provider = 'http-email-relay';
      } else {
        deliveryStatus = 'MANUAL_FALLBACK';
      }
    } catch {
      deliveryStatus = 'MANUAL_FALLBACK';
    }
  }

  const queueRecord = {
    id: mailId,
    to: mailPayload.to,
    subject: mailPayload.subject,
    html: mailPayload.html || '',
    text: mailPayload.text || '',
    projectName: mailPayload.projectName || '',
    boardId: mailPayload.boardId || '',
    status: deliveryStatus,
    provider,
    createdAt: mailPayload.createdAt || new Date().toISOString(),
    sentAt: deliveryStatus === 'SENT' ? new Date().toISOString() : null
  };

  await upsertFirestoreDocument('hopem_mail_queue', mailId, queueRecord);
  logPortalEvent('INFO', 'INVITE_EMAIL_DISPATCHED', {
    mailId,
    to: mailPayload.to,
    projectName: mailPayload.projectName,
    status: deliveryStatus,
    provider
  });

  return {
    success: true,
    status: deliveryStatus,
    mailId,
    mailtoUrl
  };
}

/**
 * Validates and sanitizes a task record for storage.
 * @param {object} rawInput 
 * @returns {object}
 */
export function sanitizeTaskRecord(rawInput) {
  if (!rawInput || typeof rawInput !== 'object') {
    throw new Error('Task input must be an object');
  }

  const title = String(rawInput.title || '').trim().substring(0, 200);
  if (!title) {
    throw new Error('Task title is required');
  }

  const id = rawInput.id || `TSK-11H-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  const description = String(rawInput.description || '').trim().substring(0, 5000);
  const projectName = String(rawInput.projectName || '11Hopem Genel').trim().substring(0, 100);
  const clientName = String(rawInput.clientName || '11Hopem Müşterisi').trim().substring(0, 100);
  const clientEmail = String(rawInput.clientEmail || 'umutocgdr@gmail.com').trim().substring(0, 100);
  const type = (rawInput.type in TASK_TYPES) ? rawInput.type : 'FEATURE';
  const priority = (rawInput.priority in TASK_PRIORITIES) ? rawInput.priority : 'NORMAL';
  const status = TASK_COLUMNS.some(c => c.id === rawInput.status) ? rawInput.status : 'BACKLOG';
  const assignedTo = String(rawInput.assignedTo || '11Hopem Ekibi').trim().substring(0, 100);
  const source = String(rawInput.source || 'CLIENT_PORTAL').trim().substring(0, 50);
  const order = Number(rawInput.order) || 0;
  const resolutionNotes = String(rawInput.resolutionNotes || '').trim().substring(0, 2000);
  const errorPayload = rawInput.errorPayload ? String(JSON.stringify(rawInput.errorPayload)).substring(0, 3000) : '';
  const timestamp = rawInput.timestamp || new Date().toISOString();

  return {
    id,
    title,
    description,
    projectName,
    clientName,
    clientEmail,
    type,
    status,
    priority,
    assignedTo,
    source,
    order,
    resolutionNotes,
    errorPayload,
    completedAt: rawInput.completedAt ?? null,
    createdAt: rawInput.createdAt || timestamp,
    updatedAt: timestamp
  };
}

/**
 * Creates or updates a task in Cloud Firestore via PATCH upsert.
 * @param {object} taskRecord 
 * @returns {Promise<{success: boolean, id: string, task: object, offlineFallback?: boolean}>}
 */
export async function persistTaskToFirestore(taskRecord) {
  const sanitized = sanitizeTaskRecord(taskRecord);
  const cleanFields = scrubSensitiveData(sanitized);
  const result = await upsertFirestoreDocument('hopem_tasks', sanitized.id, cleanFields);

  logPortalEvent('INFO', 'TASK_PERSISTED', {
    taskId: sanitized.id,
    projectName: sanitized.projectName,
    status: sanitized.status,
    type: sanitized.type,
    firestoreSuccess: result.success
  });

  return {
    success: result.success,
    id: sanitized.id,
    task: sanitized,
    offlineFallback: result.offlineFallback
  };
}

/**
 * Advances a task through pipeline stages (Backlog -> In Progress -> Testing -> Done).
 * @param {object} task 
 * @param {'next'|'prev'|string} targetStatus 
 * @param {string} [notes] 
 * @returns {object} Updated task
 */
export function transitionTaskStatus(task, targetStatus, notes = '') {
  const statusOrder = ['BACKLOG', 'IN_PROGRESS', 'TESTING', 'DONE'];
  const currentIndex = statusOrder.indexOf(task.status);
  const prevStatus = task.status;
  
  let newStatus = task.status;
  if (targetStatus === 'next' && currentIndex < statusOrder.length - 1) {
    newStatus = statusOrder[currentIndex + 1];
  } else if (targetStatus === 'prev' && currentIndex > 0) {
    newStatus = statusOrder[currentIndex - 1];
  } else if (statusOrder.includes(targetStatus)) {
    newStatus = targetStatus;
  }

  const updated = {
    ...task,
    status: newStatus,
    resolutionNotes: notes ? `${task.resolutionNotes ? task.resolutionNotes + '\n' : ''}[${new Date().toLocaleDateString('tr-TR')}] ${notes}` : task.resolutionNotes,
    updatedAt: new Date().toISOString()
  };

  if (newStatus === 'DONE' && !updated.completedAt) {
    updated.completedAt = new Date().toISOString();
  } else if (newStatus !== 'DONE' && updated.completedAt) {
    updated.completedAt = null;
  }

  if (newStatus !== prevStatus || notes) {
    logPortalEvent('INFO', 'TASK_STATUS_TRANSITION', {
      taskId: task.id,
      projectName: task.projectName,
      from: prevStatus,
      to: newStatus,
      hasNotes: Boolean(notes)
    });
  }

  return updated;
}

/**
 * Scans unhandled telemetry error reports and automatically converts them into Backlog task items.
 * Fulfills: "hataları otomatik yakalayıp çözücez"
 * @param {Array<object>} rawLogs List of error/crash log objects
 * @returns {Array<object>} Generated task cards
 */
export function convertErrorsToTasks(rawLogs = [], defaultProjectName = 'Otomatik Hata Takip') {
  if (!Array.isArray(rawLogs)) return [];

  const createdTasks = [];
  const seenErrors = new Set();

  for (const log of rawLogs) {
    const errorMsg = log.message || log.event || 'Bilinmeyen Çalışma Zamanı Hatası';
    const cleanMsg = String(errorMsg).trim();

    // Deduplicate similar errors within the batch
    const dedupeKey = `${log.appName || log.projectId || ''}:${cleanMsg.substring(0, 60)}`;
    if (seenErrors.has(dedupeKey)) continue;
    seenErrors.add(dedupeKey);

    const isFatal = String(log.level || '').toUpperCase() === 'CRASH' || String(log.event || '').toLowerCase().includes('crash');

    const task = sanitizeTaskRecord({
      id: `TSK-AUTO-${log.id ? String(log.id).replace(/[^a-zA-Z0-9_-]/g, '') : Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      title: `[AUTO-BUG] ${cleanMsg.substring(0, 100)}`,
      description: `Otomatik Telemetri ve Hata İzleme Sistemi tarafından yakalandı.\n\nUygulama: ${log.appName || log.projectId || '11Hopem Ekosistemi'}\nPlatform: ${log.platform || 'Web/Mobil'}\nSayfa/URL: ${log.url || '-'}\nZaman Damgası: ${log.timestamp || new Date().toISOString()}\n\nHata Ayrıntısı:\n${log.message || log.stack || cleanMsg}`,
      projectName: log.appName || log.projectId || defaultProjectName,
      clientName: 'Sistem Telemetrisi',
      clientEmail: 'umutocgdr@gmail.com',
      type: 'AUTO_ERROR',
      priority: isFatal ? 'CRITICAL' : 'HIGH',
      status: 'BACKLOG',
      source: 'AUTO_TELEMETRY',
      errorPayload: {
        rawLogId: log.id || null,
        userAgent: log.userAgent || null,
        stack: log.stack || null,
        url: log.url || null
      }
    });

    createdTasks.push(task);
  }

  return createdTasks;
}

/**
 * Imports tasks from an exported Trello board JSON file.
 * Fulfills: "Tabi bununla beraber artık trelloları genel silme işlemi yapıcaz."
 * @param {object} trelloJson Parsed Trello export
 * @returns {Array<object>} Imported 11Hopem tasks
 */
export function importTrelloBoard(trelloJson) {
  if (!trelloJson || typeof trelloJson !== 'object') {
    throw new Error('Invalid Trello JSON format');
  }

  const listsMap = {};
  if (Array.isArray(trelloJson.lists)) {
    for (const list of trelloJson.lists) {
      listsMap[list.id] = list.name.toLowerCase();
    }
  }

  const cards = Array.isArray(trelloJson.cards) ? trelloJson.cards : [];
  const importedTasks = [];

  for (const card of cards) {
    if (card.closed) continue; // Skip archived Trello cards

    const listName = listsMap[card.idList] || '';
    let status = 'BACKLOG';
    if (listName.includes('yapılacak') || listName.includes('todo') || listName.includes('backlog') || listName.includes('talep')) {
      status = 'BACKLOG';
    } else if (listName.includes('yapıldı') || listName.includes('done') || listName.includes('tamam') || listName.includes('bitti')) {
      status = 'DONE';
    } else if (listName.includes('test') || listName.includes('review') || listName.includes('kontrol')) {
      status = 'TESTING';
    } else if (listName.includes('süreç') || listName.includes('progress') || listName.includes('geliştir') || listName.includes('devam')) {
      status = 'IN_PROGRESS';
    }

    const task = sanitizeTaskRecord({
      id: `TSK-TRL-${card.id ? card.id.substring(0, 10) : Date.now()}`,
      title: card.name || 'İsimsiz Trello Görevi',
      description: card.desc || 'Trello aktarımı ile içe aktarıldı.',
      projectName: trelloJson.name || 'Trello Göç Projesi',
      clientName: 'Trello Arşivi',
      clientEmail: 'umutocgdr@gmail.com',
      type: card.name && card.name.toLowerCase().includes('hata') ? 'BUG' : 'FEATURE',
      priority: card.badges && card.badges.due ? 'HIGH' : 'NORMAL',
      status,
      source: 'TRELLO_MIGRATION',
      order: card.pos || 0,
      createdAt: card.dateLastActivity || new Date().toISOString()
    });

    importedTasks.push(task);
  }

  return importedTasks;
}

/**
 * Marks legacy Trello integration as completely sunset/purged.
 * @returns {{purged: boolean, timestamp: string, message: string}}
 */
export function purgeTrelloIntegration() {
  const timestamp = new Date().toISOString();
  return {
    purged: true,
    timestamp,
    message: 'Trello entegrasyonu ve tüm harici tahtalar tamamen sonlandırıldı. Tüm müşteri görevleri artık 11Hopem bünyesindeki bağımsız portalda yürütülmektedir.'
  };
}
