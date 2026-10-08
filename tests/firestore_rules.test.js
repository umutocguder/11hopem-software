/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rulesPath = path.resolve(__dirname, '../firestore.rules');

/**
 * JS Simulator for CEL Security Rules logic in firestore.rules
 */
class FirestoreRulesSimulator {
  static isAdmin(auth) {
    if (!auth) return false;
    const token = auth.token || {};
    return token.admin === true ||
           token.role === 'admin' ||
           (token.email === 'umutocgdr@gmail.com' && token.email_verified === true);
  }

  static hasRequiredLogFields(data) {
    if (!data || typeof data !== 'object') return false;
    return ('event' in data) &&
           ('timestamp' in data) &&
           (('appId' in data) || ('projectId' in data));
  }

  static isValidLogEntry(data) {
    if (!data || typeof data !== 'object') return false;
    const keys = Object.keys(data);

    if (keys.length < 3 || keys.length > 30) return false;
    if (!this.hasRequiredLogFields(data)) return false;

    // event validation
    if (typeof data.event !== 'string' || data.event.length === 0 || data.event.length > 100) {
      return false;
    }

    // timestamp validation
    if (typeof data.timestamp !== 'string' || data.timestamp.length === 0 || data.timestamp.length > 100) {
      return false;
    }

    // appId validation (if present)
    if ('appId' in data) {
      if (typeof data.appId !== 'string' || data.appId.length === 0 || data.appId.length > 100) {
        return false;
      }
    }

    // projectId validation (if present)
    if ('projectId' in data) {
      if (typeof data.projectId !== 'string' || data.projectId.length === 0 || data.projectId.length > 100) {
        return false;
      }
    }

    // optional string & map checks
    if ('appName' in data && (typeof data.appName !== 'string' || data.appName.length > 100)) return false;
    if ('appVersion' in data && (typeof data.appVersion !== 'string' || data.appVersion.length > 50)) return false;
    if ('level' in data && (typeof data.level !== 'string' || data.level.length > 30)) return false;
    if ('message' in data && (typeof data.message !== 'string' || data.message.length > 5000)) return false;
    if ('url' in data && (typeof data.url !== 'string' || data.url.length > 2000)) return false;
    if ('userAgent' in data && (typeof data.userAgent !== 'string' || data.userAgent.length > 1000)) return false;
    if ('platform' in data && (typeof data.platform !== 'string' || data.platform.length > 50)) return false;
    if ('tag' in data && (typeof data.tag !== 'string' || data.tag.length > 100)) return false;

    if ('metadata' in data) {
      if (typeof data.metadata !== 'object' || data.metadata === null || Array.isArray(data.metadata)) return false;
      if (Object.keys(data.metadata).length > 30) return false;
    }

    if ('context' in data) {
      if (typeof data.context !== 'object' || data.context === null || Array.isArray(data.context)) return false;
      if (Object.keys(data.context).length > 30) return false;
    }

    return true;
  }
}

describe('Cloud Firestore Security Rules - hopem-software-cloud', () => {

  test('firestore.rules file exists and contains valid structure', () => {
    assert.ok(fs.existsSync(rulesPath), 'firestore.rules file must exist');
    const content = fs.readFileSync(rulesPath, 'utf8');

    // Headers & Assumed Data Model
    assert.match(content, /Created by 11hopem/, 'Must contain 11hopem attribution header');
    assert.match(content, /rules_version = '2';/, 'Must specify rules_version 2');
    assert.match(content, /Assumed Data Model/, 'Must document assumed data models');
    assert.match(content, /service cloud\.firestore/, 'Must declare firestore service');

    // Collections
    assert.match(content, /match \/telemetry_logs\/\{logId\}/, 'Must match telemetry_logs');
    assert.match(content, /match \/security_audit_logs\/\{logId\}/, 'Must match security_audit_logs');
    assert.match(content, /match \/app_logs\/\{logId\}/, 'Must match app_logs');
    assert.match(content, /match \/visitor_logs\/\{logId\}/, 'Must match visitor_logs');

    // Default Deny
    assert.match(content, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/, 'Must enforce default deny at root');

    // Immutability
    assert.match(content, /allow update: if false;/, 'Must enforce immutable updates');
    assert.match(content, /allow delete: if false;/, 'Must enforce immutable deletes');
  });

  test('Valid log entry creation succeeds with appId and projectId', () => {
    const validPayload = {
      event: 'page_view',
      timestamp: '2026-10-08T10:00:00.000Z',
      appId: '1:691994382715:web:4062ac5c9a0449c0232dde',
      projectId: 'hopem-software-cloud',
      url: 'https://11hopem.com',
      level: 'INFO'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry(validPayload), true);
  });

  test('Valid log entry creation succeeds with only appId', () => {
    const validPayload = {
      event: 'web_vital_lcp',
      timestamp: '2026-10-08T10:00:01.000Z',
      appId: '1:691994382715:web:test'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry(validPayload), true);
  });

  test('Valid log entry creation succeeds with only projectId', () => {
    const validPayload = {
      event: 'app_initialized',
      timestamp: '2026-10-08T10:00:02.000Z',
      projectId: 'hopem-software-cloud'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry(validPayload), true);
  });

  test('Rejects entry when event is missing or empty', () => {
    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry({
      timestamp: '2026-10-08T10:00:00.000Z',
      appId: 'test-app',
      level: 'INFO'
    }), false, 'Missing event must be rejected');

    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry({
      event: '',
      timestamp: '2026-10-08T10:00:00.000Z',
      appId: 'test-app'
    }), false, 'Empty event string must be rejected');
  });

  test('Rejects entry when event exceeds 100 characters (DoS protection)', () => {
    const oversizedEvent = 'a'.repeat(101);
    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry({
      event: oversizedEvent,
      timestamp: '2026-10-08T10:00:00.000Z',
      appId: 'test-app'
    }), false);
  });

  test('Rejects entry when timestamp is missing or empty', () => {
    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry({
      event: 'login_attempt',
      appId: 'test-app'
    }), false);

    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry({
      event: 'login_attempt',
      timestamp: '',
      appId: 'test-app'
    }), false);
  });

  test('Rejects entry when both appId and projectId are omitted', () => {
    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry({
      event: 'button_clicked',
      timestamp: '2026-10-08T10:00:00.000Z',
      level: 'INFO'
    }), false, 'Must have at least appId or projectId');
  });

  test('Rejects entry exceeding rate/size limit of 30 keys', () => {
    const bloatedPayload = {
      event: 'bloat_test',
      timestamp: '2026-10-08T10:00:00.000Z',
      appId: 'test-app'
    };
    for (let i = 0; i < 30; i++) {
      bloatedPayload[`extra_key_${i}`] = `value_${i}`;
    }
    // Total keys = 33 > 30
    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry(bloatedPayload), false);
  });

  test('Rejects 1MB string payload in optional fields (Resource Exhaustion Defense)', () => {
    const giantString = 'x'.repeat(6000); // Exceeds 5000 chars
    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry({
      event: 'error_trace',
      timestamp: '2026-10-08T10:00:00.000Z',
      appId: 'test-app',
      message: giantString
    }), false, 'Massive message string must be blocked');

    const giantUrl = 'https://example.com/' + 'u'.repeat(2500); // Exceeds 2000 chars
    assert.strictEqual(FirestoreRulesSimulator.isValidLogEntry({
      event: 'error_trace',
      timestamp: '2026-10-08T10:00:00.000Z',
      appId: 'test-app',
      url: giantUrl
    }), false, 'Massive URL string must be blocked');
  });

  test('Admin authentication checks grant access only to authorized admin claims', () => {
    // Unauthenticated
    assert.strictEqual(FirestoreRulesSimulator.isAdmin(null), false);
    assert.strictEqual(FirestoreRulesSimulator.isAdmin(undefined), false);

    // Regular authenticated user
    assert.strictEqual(FirestoreRulesSimulator.isAdmin({ uid: 'regular-user-123', token: {} }), false);
    assert.strictEqual(FirestoreRulesSimulator.isAdmin({ uid: 'regular-user-123', token: { role: 'user' } }), false);

    // Admin with custom claims
    assert.strictEqual(FirestoreRulesSimulator.isAdmin({ uid: 'admin-1', token: { admin: true } }), true);
    assert.strictEqual(FirestoreRulesSimulator.isAdmin({ uid: 'admin-2', token: { role: 'admin' } }), true);

    // Verified bootstrap admin email
    assert.strictEqual(FirestoreRulesSimulator.isAdmin({
      uid: 'umut-admin',
      token: { email: 'umutocgdr@gmail.com', email_verified: true }
    }), true);

    // Unverified email must be rejected
    assert.strictEqual(FirestoreRulesSimulator.isAdmin({
      uid: 'spoofed-admin',
      token: { email: 'umutocgdr@gmail.com', email_verified: false }
    }), false);
  });
});
