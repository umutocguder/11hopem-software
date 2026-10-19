/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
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

  static isAgency(auth) {
    if (!auth) return false;
    if (this.isAdmin(auth)) return true;
    const token = auth.token || {};
    if (token.agency === true || token.agency === 'ocguder') return true;
    if (token.role === 'agency' || token.role === 'agent') return true;
    const allowedEmails = ['umutocgdr@gmail.com', 'volkanocguder@gmail.com', 'ocguderlersigorta@gmail.com'];
    return (allowedEmails.includes(token.email) && token.email_verified === true);
  }

  static isValidPolicy(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
    const keys = Object.keys(data);
    if (keys.length === 0 || keys.length > 35) return false;

    const allowedFields = new Set([
      'id', 'fullName', 'customerName', 'tcNo', 'plate', 'plateNumber',
      'licenseSerial', 'phone', 'policyDate', 'expiryDate', 'policyNo',
      'policyNumber', 'birthDate', 'cardNo', 'kaskoDate', 'type',
      'policyType', 'premium', 'status', 'notes', 'isUserCreated',
      'createdAt', 'updatedAt', 'daysRemaining', 'urgencyTier'
    ]);

    for (const key of keys) {
      if (!allowedFields.has(key)) return false;
    }

    if ('id' in data && (typeof data.id !== 'string' || data.id.length === 0 || data.id.length > 100)) return false;
    if ('fullName' in data && (typeof data.fullName !== 'string' || data.fullName.length > 200)) return false;
    if ('customerName' in data && (typeof data.customerName !== 'string' || data.customerName.length > 200)) return false;
    if ('tcNo' in data && (typeof data.tcNo !== 'string' || data.tcNo.length > 30)) return false;
    if ('plate' in data && (typeof data.plate !== 'string' || data.plate.length > 30)) return false;
    if ('plateNumber' in data && (typeof data.plateNumber !== 'string' || data.plateNumber.length > 30)) return false;
    if ('licenseSerial' in data && (typeof data.licenseSerial !== 'string' || data.licenseSerial.length > 30)) return false;
    if ('phone' in data && (typeof data.phone !== 'string' || data.phone.length > 30)) return false;
    if ('policyDate' in data && (typeof data.policyDate !== 'string' || data.policyDate.length > 50)) return false;
    if ('expiryDate' in data && (typeof data.expiryDate !== 'string' || data.expiryDate.length > 50)) return false;
    if ('policyNo' in data && (typeof data.policyNo !== 'string' || data.policyNo.length > 100)) return false;
    if ('policyNumber' in data && (typeof data.policyNumber !== 'string' || data.policyNumber.length > 100)) return false;
    if ('birthDate' in data && (typeof data.birthDate !== 'string' || data.birthDate.length > 50)) return false;
    if ('cardNo' in data && (typeof data.cardNo !== 'string' || data.cardNo.length > 50)) return false;
    if ('kaskoDate' in data && (typeof data.kaskoDate !== 'string' || data.kaskoDate.length > 50)) return false;
    if ('type' in data && (typeof data.type !== 'string' || data.type.length > 100)) return false;
    if ('policyType' in data && (typeof data.policyType !== 'string' || data.policyType.length > 100)) return false;
    if ('premium' in data) {
      if (typeof data.premium !== 'number' || isNaN(data.premium) || data.premium < 0 || data.premium > 1000000000) return false;
    }
    if ('status' in data && (typeof data.status !== 'string' || data.status.length > 50)) return false;
    if ('notes' in data && (typeof data.notes !== 'string' || data.notes.length > 5000)) return false;
    if ('isUserCreated' in data && typeof data.isUserCreated !== 'bool' && typeof data.isUserCreated !== 'boolean') return false;
    if ('createdAt' in data && (typeof data.createdAt !== 'string' || data.createdAt.length > 50)) return false;
    if ('updatedAt' in data && (typeof data.updatedAt !== 'string' || data.updatedAt.length > 50)) return false;
    if ('daysRemaining' in data) {
      if (typeof data.daysRemaining !== 'number' || isNaN(data.daysRemaining) || data.daysRemaining < -36500 || data.daysRemaining > 36500) return false;
    }
    if ('urgencyTier' in data && (typeof data.urgencyTier !== 'string' || data.urgencyTier.length > 50)) return false;

    return true;
  }

  static isValidTrashPolicy(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
    const keys = Object.keys(data);
    if (keys.length === 0 || keys.length > 36) return false;

    const allowedFields = new Set([
      'id', 'fullName', 'customerName', 'tcNo', 'plate', 'plateNumber',
      'licenseSerial', 'phone', 'policyDate', 'expiryDate', 'policyNo',
      'policyNumber', 'birthDate', 'cardNo', 'kaskoDate', 'type',
      'policyType', 'premium', 'status', 'notes', 'isUserCreated',
      'createdAt', 'updatedAt', 'daysRemaining', 'urgencyTier', 'deletedAt'
    ]);

    for (const key of keys) {
      if (!allowedFields.has(key)) return false;
    }

    if ('deletedAt' in data && (typeof data.deletedAt !== 'string' || data.deletedAt.length > 50)) return false;
    const policyPart = { ...data };
    delete policyPart.deletedAt;
    return this.isValidPolicy(policyPart);
  }

  static isValidAgencyDoc(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
    const keys = Object.keys(data);
    if (keys.length === 0 || keys.length > 30) return false;

    const allowedFields = new Set([
      'id', 'agencyName', 'agencyPhone', 'authorizedPerson', 'address',
      'city', 'email', 'taxNo', 'taxOffice', 'notes', 'templates',
      'TRAFIK', 'KASKO', 'DASK', 'GENEL', 'createdAt', 'updatedAt'
    ]);

    for (const key of keys) {
      if (!allowedFields.has(key)) return false;
    }

    if ('id' in data && (typeof data.id !== 'string' || data.id.length > 100)) return false;
    if ('agencyName' in data && (typeof data.agencyName !== 'string' || data.agencyName.length > 200)) return false;
    if ('agencyPhone' in data && (typeof data.agencyPhone !== 'string' || data.agencyPhone.length > 50)) return false;
    if ('authorizedPerson' in data && (typeof data.authorizedPerson !== 'string' || data.authorizedPerson.length > 100)) return false;
    if ('address' in data && (typeof data.address !== 'string' || data.address.length > 500)) return false;
    if ('city' in data && (typeof data.city !== 'string' || data.city.length > 100)) return false;
    if ('email' in data && (typeof data.email !== 'string' || data.email.length > 100)) return false;
    if ('taxNo' in data && (typeof data.taxNo !== 'string' || data.taxNo.length > 50)) return false;
    if ('taxOffice' in data && (typeof data.taxOffice !== 'string' || data.taxOffice.length > 100)) return false;
    if ('notes' in data && (typeof data.notes !== 'string' || data.notes.length > 2000)) return false;
    if ('templates' in data) {
      if (typeof data.templates !== 'object' || data.templates === null || Array.isArray(data.templates)) return false;
      if (Object.keys(data.templates).length > 25) return false;
    }
    if ('TRAFIK' in data && (typeof data.TRAFIK !== 'string' || data.TRAFIK.length > 5000)) return false;
    if ('KASKO' in data && (typeof data.KASKO !== 'string' || data.KASKO.length > 5000)) return false;
    if ('DASK' in data && (typeof data.DASK !== 'string' || data.DASK.length > 5000)) return false;
    if ('GENEL' in data && (typeof data.GENEL !== 'string' || data.GENEL.length > 5000)) return false;
    if ('createdAt' in data && (typeof data.createdAt !== 'string' || data.createdAt.length > 50)) return false;
    if ('updatedAt' in data && (typeof data.updatedAt !== 'string' || data.updatedAt.length > 50)) return false;

    return true;
  }

  static isPolicyImmutableUnchanged(prev, next) {
    if (!prev || !next) return true;
    if ('id' in next && 'id' in prev && next.id !== prev.id) return false;
    if ('createdAt' in next && 'createdAt' in prev && next.createdAt !== prev.createdAt) return false;
    return true;
  }
}

describe('Cloud Firestore Security Rules - hopem-software-cloud', () => {

  test('firestore.rules file exists and contains valid structure', () => {
    assert.ok(fs.existsSync(rulesPath), 'firestore.rules file must exist');
    const content = fs.readFileSync(rulesPath, 'utf8');

    // Headers & Assumed Data Model
    assert.match(content, /Created by 11hopem/i, 'Must contain 11hopem attribution header');
    assert.match(content, /rules_version = '2';/, 'Must specify rules_version 2');
    assert.match(content, /Assumed Data Model/, 'Must document assumed data models');
    assert.match(content, /service cloud\.firestore/, 'Must declare firestore service');

    // Collections
    assert.match(content, /match \/telemetry_logs\/\{logId\}/, 'Must match telemetry_logs');
    assert.match(content, /match \/security_audit_logs\/\{logId\}/, 'Must match security_audit_logs');
    assert.match(content, /match \/app_logs\/\{logId\}/, 'Must match app_logs');
    assert.match(content, /match \/visitor_logs\/\{logId\}/, 'Must match visitor_logs');
    assert.match(content, /match \/crash_logs\/\{logId\}/, 'Must match crash_logs');
    assert.match(content, /match \/ocguder_policies\/\{policyId\}/, 'Must match ocguder_policies');
    assert.match(content, /match \/ocguder_trash\/\{policyId\}/, 'Must match ocguder_trash');
    assert.match(content, /match \/ocguder_agency\/\{docId\}/, 'Must match ocguder_agency');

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

  test('isAgency grants access only to verified agency claims, roles, or bootstrap emails', () => {
    // Unauthenticated
    assert.strictEqual(FirestoreRulesSimulator.isAgency(null), false);
    assert.strictEqual(FirestoreRulesSimulator.isAgency(undefined), false);

    // Regular authenticated user without agency claim
    assert.strictEqual(FirestoreRulesSimulator.isAgency({ uid: 'random-user', token: {} }), false);
    assert.strictEqual(FirestoreRulesSimulator.isAgency({ uid: 'random-user', token: { role: 'user' } }), false);

    // Admin inherited access
    assert.strictEqual(FirestoreRulesSimulator.isAgency({ uid: 'admin-1', token: { admin: true } }), true);
    assert.strictEqual(FirestoreRulesSimulator.isAgency({
      uid: 'umut-admin',
      token: { email: 'umutocgdr@gmail.com', email_verified: true }
    }), true);

    // Agency claim boolean and string
    assert.strictEqual(FirestoreRulesSimulator.isAgency({ uid: 'agent-1', token: { agency: true } }), true);
    assert.strictEqual(FirestoreRulesSimulator.isAgency({ uid: 'agent-2', token: { agency: 'ocguder' } }), true);

    // Agency / Agent roles
    assert.strictEqual(FirestoreRulesSimulator.isAgency({ uid: 'staff-1', token: { role: 'agency' } }), true);
    assert.strictEqual(FirestoreRulesSimulator.isAgency({ uid: 'staff-2', token: { role: 'agent' } }), true);

    // Verified agency managers bootstrap emails
    assert.strictEqual(FirestoreRulesSimulator.isAgency({
      uid: 'volkan-agent',
      token: { email: 'volkanocguder@gmail.com', email_verified: true }
    }), true);
    assert.strictEqual(FirestoreRulesSimulator.isAgency({
      uid: 'agency-official',
      token: { email: 'ocguderlersigorta@gmail.com', email_verified: true }
    }), true);

    // Unverified agency email must be rejected
    assert.strictEqual(FirestoreRulesSimulator.isAgency({
      uid: 'spoofed-agent',
      token: { email: 'volkanocguder@gmail.com', email_verified: false }
    }), false);
  });

  test('isValidPolicy accepts valid policy payload and validates data types and bounds', () => {
    const validPolicy = {
      id: 'pol_1729000000_abcde',
      fullName: 'Ahmet Yılmaz',
      tcNo: '12345678901',
      plate: '42 ABC 123',
      licenseSerial: 'AB123456',
      phone: '905354031363',
      policyDate: '2026-10-19',
      expiryDate: '2027-10-19',
      policyNo: 'POL-998877',
      birthDate: '1985-05-15',
      cardNo: '5400 **** **** 1234',
      kaskoDate: '2026-11-01',
      type: 'Trafik Sigortası',
      premium: 4500.50,
      status: 'TEKLIF_VERILDI',
      notes: 'Müşteri WhatsApp üzerinden teklif istedi.',
      isUserCreated: true,
      createdAt: '2026-10-19T08:00:00.000Z',
      updatedAt: '2026-10-19T08:30:00.000Z',
      daysRemaining: 365,
      urgencyTier: 'SAFE'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy(validPolicy), true);
  });

  test('isValidPolicy accepts minimal policy payload (optional fields allowed)', () => {
    const minimalPolicy = {
      id: 'pol_min_123',
      fullName: 'Volkan Öçgüder',
      phone: '905354031363'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy(minimalPolicy), true);
  });

  test('isValidPolicy rejects invalid data types and out-of-bound strings or numbers', () => {
    // Empty object
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({}), false);

    // Oversized fullName (> 200 chars)
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({
      id: 'pol_1',
      fullName: 'A'.repeat(201)
    }), false, 'Oversized fullName must be rejected');

    // Negative premium
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({
      id: 'pol_1',
      premium: -100
    }), false, 'Negative premium must be rejected');

    // Non-numeric premium
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({
      id: 'pol_1',
      premium: 'free'
    }), false, 'String premium must be rejected');

    // Oversized notes (> 5000 chars)
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({
      id: 'pol_1',
      notes: 'X'.repeat(5001)
    }), false, 'Oversized notes must be rejected');

    // Invalid boolean type
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({
      id: 'pol_1',
      isUserCreated: 'yes'
    }), false, 'Non-boolean isUserCreated must be rejected');
  });

  test('isValidPolicy rejects schema pollution with unexpected keys', () => {
    const pollutedPolicy = {
      id: 'pol_1',
      fullName: 'Mehmet Demir',
      maliciousField: '<script>alert(1)</script>'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy(pollutedPolicy), false, 'Extraneous fields must be rejected');
  });

  test('isValidTrashPolicy validates soft-deleted policy and requires/allows deletedAt', () => {
    const trashPolicy = {
      id: 'pol_trash_1',
      fullName: 'Silinen Müşteri',
      phone: '905354031363',
      deletedAt: '2026-10-19T09:00:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidTrashPolicy(trashPolicy), true);

    // Oversized deletedAt
    assert.strictEqual(FirestoreRulesSimulator.isValidTrashPolicy({
      ...trashPolicy,
      deletedAt: 'D'.repeat(51)
    }), false);
  });

  test('isValidAgencyDoc validates agency profiles and WhatsApp templates', () => {
    const agencyProfile = {
      id: 'profile',
      agencyName: 'Öçgüder Sigorta — Volkan Öçgüder',
      agencyPhone: '0535 403 13 63',
      authorizedPerson: 'Volkan Öçgüder',
      address: 'Çaybaşı Mah. Baruthane Cad. No: 83/3, Meram / Konya',
      city: 'Konya',
      email: 'volkanocguder@gmail.com',
      templates: {
        TRAFIK: 'Sayın {musteri_adi}, {plaka} poliçeniz yenilenmelidir.',
        KASKO: 'Sayın {musteri_adi}, kasko teklifiniz hazırdır.'
      },
      updatedAt: '2026-10-19T08:00:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidAgencyDoc(agencyProfile), true);

    // Schema pollution on agency doc
    assert.strictEqual(FirestoreRulesSimulator.isValidAgencyDoc({
      ...agencyProfile,
      rogueKey: 'attack'
    }), false);

    // Massive template (> 5000 chars)
    assert.strictEqual(FirestoreRulesSimulator.isValidAgencyDoc({
      id: 'templates',
      TRAFIK: 'T'.repeat(5001)
    }), false);
  });

  test('isPolicyImmutableUnchanged protects policy ID and createdAt from tampering', () => {
    const original = { id: 'pol_123', createdAt: '2026-10-19T08:00:00.000Z', fullName: 'Ali' };

    // Valid update (name changed, ID and createdAt untouched)
    const validUpdate = { id: 'pol_123', createdAt: '2026-10-19T08:00:00.000Z', fullName: 'Ali Veli' };
    assert.strictEqual(FirestoreRulesSimulator.isPolicyImmutableUnchanged(original, validUpdate), true);

    // Tampered ID
    const tamperedId = { id: 'pol_999', createdAt: '2026-10-19T08:00:00.000Z', fullName: 'Ali Veli' };
    assert.strictEqual(FirestoreRulesSimulator.isPolicyImmutableUnchanged(original, tamperedId), false);

    // Tampered createdAt
    const tamperedCreatedAt = { id: 'pol_123', createdAt: '2020-01-01T00:00:00.000Z', fullName: 'Ali Veli' };
    assert.strictEqual(FirestoreRulesSimulator.isPolicyImmutableUnchanged(original, tamperedCreatedAt), false);
  });
});
