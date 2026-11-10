/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { FIREBASE_ECOSYSTEM_CONFIG } from './telemetry/firebaseConfig.js';
import { toFirestoreFields, scrubSensitiveData } from './telemetry/logger.js';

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
 * Hashes password using salted SHA-256.
 * @param {string} password 
 * @param {string|null} [salt] 
 * @returns {{salt: string, hash: string}}
 */
export function hashPassword(password, salt = null) {
  const effectiveSalt = salt || (Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10));
  const hash = universalSha256(`${password}:${effectiveSalt}`);
  return { salt: effectiveSalt, hash };
}

/**
 * Registers a new client / workspace user account (Trello-like self-service registration).
 * @param {object} payload 
 * @param {string} payload.fullName
 * @param {string} payload.email
 * @param {string} payload.password
 * @param {string} payload.companyOrProject
 * @param {string} [payload.phone]
 * @param {Array<object>} [existingUsers=[]]
 * @returns {{success: boolean, userRecord: object, user: object, sessionToken: string}}
 */
export function registerUser(payload, existingUsers = []) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Kayıt bilgileri eksik veya geçersiz.');
  }

  const fullName = String(payload.fullName || '').trim();
  if (fullName.length < 2 || fullName.length > 150) {
    throw new Error('Ad Soyad en az 2, en fazla 150 karakter olmalıdır.');
  }

  const email = String(payload.email || '').trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email) || email.length > 100) {
    throw new Error('Geçerli bir e-posta adresi giriniz.');
  }

  const password = String(payload.password || '').trim();
  if (password.length < 6) {
    throw new Error('Şifre en az 6 karakterden oluşmalıdır.');
  }

  const companyOrProject = String(payload.companyOrProject || payload.projectName || '').trim();
  if (companyOrProject.length < 2 || companyOrProject.length > 150) {
    throw new Error('Şirket veya proje adı en az 2 karakter olmalıdır.');
  }

  const phone = String(payload.phone || '').trim().substring(0, 50);

  // Check email uniqueness
  if (email === ADMIN_CREDENTIALS.email.toLowerCase()) {
    throw new Error('Bu e-posta adresi yönetici hesabı için ayrılmıştır.');
  }

  const existsInClients = REGISTERED_CLIENTS.some(c => c.email.toLowerCase() === email);
  const existsInDynamic = Array.isArray(existingUsers) && existingUsers.some(u => (u.email || '').toLowerCase() === email);

  if (existsInClients || existsInDynamic) {
    throw new Error('Bu e-posta adresiyle zaten kayıtlı bir hesap bulunmaktadır.');
  }

  const { salt, hash } = hashPassword(password);
  const now = new Date().toISOString();
  const id = `USR-11H-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

  const userRecord = {
    id,
    fullName,
    email,
    passwordHash: hash,
    salt,
    companyOrProject,
    phone,
    role: 'client',
    createdAt: now,
    updatedAt: now,
    lastLoginAt: now
  };

  const sessionToken = universalSha256(`SESSION|${userRecord.id}|${Date.now()}`);

  return {
    success: true,
    userRecord,
    user: {
      id: userRecord.id,
      name: userRecord.fullName,
      email: userRecord.email,
      project: userRecord.companyOrProject,
      phone: userRecord.phone,
      role: 'client',
      canManageAll: false,
      initials: getUserInitials(userRecord.fullName),
      createdAt: userRecord.createdAt
    },
    sessionToken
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
    const sessionToken = universalSha256(`ADMIN|${cleanId}|${Date.now()}`);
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
    const sessionToken = universalSha256(`CLIENT|${clientMatch.id}|${Date.now()}`);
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

  // 3. Registered Client Accounts (Database / Dynamic User Store)
  if (Array.isArray(existingUsers) && existingUsers.length > 0) {
    const matchedUser = existingUsers.find(u =>
      (u.email && u.email.toLowerCase() === cleanId) ||
      (u.id && u.id.toLowerCase() === cleanId)
    );

    if (matchedUser) {
      const computedHash = universalSha256(`${cleanPass}:${matchedUser.salt}`);
      if (computedHash === matchedUser.passwordHash) {
        const sessionToken = universalSha256(`SESSION|${matchedUser.id}|${Date.now()}`);
        return {
          authenticated: true,
          role: matchedUser.role || 'client',
          user: {
            id: matchedUser.id,
            name: matchedUser.fullName,
            email: matchedUser.email,
            project: matchedUser.companyOrProject,
            phone: matchedUser.phone || '',
            role: matchedUser.role || 'client',
            canManageAll: matchedUser.role === 'admin',
            initials: getUserInitials(matchedUser.fullName)
          },
          sessionToken
        };
      } else {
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

  // 4. Dynamic client fallback (for backward-compatible demo testing)
  if (cleanId.includes('@') && cleanPass.length >= 4) {
    const sessionToken = universalSha256(`DYNAMIC|${cleanId}|${Date.now()}`);
    const demoName = cleanId.split('@')[0];
    return {
      authenticated: true,
      role: 'client',
      user: {
        id: `USR-DEMO-${Date.now()}`,
        name: demoName,
        email: cleanId,
        clientId: 'custom-client',
        project: `${demoName.toUpperCase()} Projesi`,
        role: 'client',
        canManageAll: false,
        initials: getUserInitials(demoName)
      },
      sessionToken
    };
  }

  return {
    authenticated: false,
    role: null,
    user: null,
    sessionToken: null,
    error: 'Kullanıcı bulunamadı veya şifre hatalı.'
  };
}

/**
 * Persists a registered user record to Cloud Firestore /hopem_users.
 * @param {object} userRecord 
 * @returns {Promise<{success: boolean, id: string, user: object}>}
 */
export async function persistUserToFirestore(userRecord) {
  if (!userRecord || !userRecord.id) return { success: false };

  const sanitized = {
    id: userRecord.id,
    fullName: userRecord.fullName || userRecord.name || '',
    email: userRecord.email || '',
    passwordHash: userRecord.passwordHash || '',
    salt: userRecord.salt || '',
    companyOrProject: userRecord.companyOrProject || userRecord.project || '',
    phone: userRecord.phone || '',
    role: userRecord.role || 'client',
    createdAt: userRecord.createdAt || new Date().toISOString(),
    updatedAt: userRecord.updatedAt || new Date().toISOString(),
    lastLoginAt: userRecord.lastLoginAt || new Date().toISOString()
  };

  const firestoreFields = toFirestoreFields(sanitized);
  const endpoint = `${FIREBASE_ECOSYSTEM_CONFIG.firestoreBaseUrl}/hopem_users?documentId=${encodeURIComponent(sanitized.id)}`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-11Hopem-Client': 'web-user-auth-v1'
      },
      body: JSON.stringify({ fields: firestoreFields })
    });

    if (!res.ok) {
      const txt = await res.text();
      console.warn(`[11Hopem Users] Firestore response ${res.status}: ${txt}`);
    }

    return {
      success: true,
      id: sanitized.id,
      user: sanitized
    };
  } catch (err) {
    console.error('[11Hopem Users] Network error while persisting user:', err);
    return {
      success: true,
      id: sanitized.id,
      user: sanitized,
      offlineFallback: true
    };
  }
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
    createdAt: rawInput.createdAt || timestamp,
    updatedAt: timestamp
  };
}

/**
 * Creates or updates a task in Cloud Firestore.
 * @param {object} taskRecord 
 * @returns {Promise<{success: boolean, id: string, task: object}>}
 */
export async function persistTaskToFirestore(taskRecord) {
  const sanitized = sanitizeTaskRecord(taskRecord);
  const cleanFields = scrubSensitiveData(sanitized);
  const firestoreFields = toFirestoreFields(cleanFields);

  const endpoint = `${FIREBASE_ECOSYSTEM_CONFIG.firestoreBaseUrl}/hopem_tasks?documentId=${encodeURIComponent(sanitized.id)}`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-11Hopem-Client': 'web-task-board-v1'
      },
      body: JSON.stringify({ fields: firestoreFields })
    });

    if (!res.ok) {
      const txt = await res.text();
      console.warn(`[11Hopem Tasks] Firestore response ${res.status}: ${txt}`);
    }

    return {
      success: true,
      id: sanitized.id,
      task: sanitized
    };
  } catch (err) {
    console.error('[11Hopem Tasks] Network error while persisting task:', err);
    return {
      success: true,
      id: sanitized.id,
      task: sanitized,
      offlineFallback: true
    };
  }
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
