/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { TelemetryLogger, scrubSensitiveData, toFirestoreFields } from '../src/telemetry/logger.js';
import { FIREBASE_ECOSYSTEM_CONFIG } from '../src/telemetry/firebaseConfig.js';

test('Telemetry config targets the project and holds no key or personal address', () => {
  assert.equal(FIREBASE_ECOSYSTEM_CONFIG.apiKey, undefined);
  assert.equal(FIREBASE_ECOSYSTEM_CONFIG.account, undefined);
  assert.equal(FIREBASE_ECOSYSTEM_CONFIG.projectId, 'hopem-software-cloud');
});

test('TelemetryLogger logs info, error and handles local storage safely', () => {
  const logger = new TelemetryLogger({ appName: '11hopem-test' });
  const entry = logger.info('Corporate portal visited', { page: 'index' });
  assert.equal(entry.level, 'INFO');
  assert.equal(entry.appName, '11hopem-test');

  const crash = logger.crash('Web vitals failure');
  assert.equal(crash.level, 'CRASH');
  assert.equal(logger.inMemoryBuffer.length, 2);

  assert.doesNotThrow(() => {
    logger.getRecentLogs();
    logger.exportLogsAsJson();
    logger.clearLogs();
  });
});

test('scrubSensitiveData redacts sensitive keys, TCKN and credit card numbers', () => {
  const sensitivePayload = {
    username: 'admin',
    password: 'supersecretpassword123',
    token: 'jwt-token-xyz',
    userTckn: '12345678901',
    payment: {
      creditCard: '4543 1234 5678 9012',
      cvv: '123',
      description: 'Consultation booking with TCKN 23456789012'
    }
  };

  const scrubbed = scrubSensitiveData(sensitivePayload);
  assert.equal(scrubbed.username, 'admin');
  assert.equal(scrubbed.password, '***REDACTED***');
  assert.equal(scrubbed.token, '***REDACTED***');
  assert.equal(scrubbed.payment.cvv, '***REDACTED***');
  assert.equal(scrubbed.payment.creditCard, '***REDACTED***');
  assert.equal(scrubbed.payment.description.includes('***TCKN_REDACTED***'), true);
});

test('toFirestoreFields correctly maps JavaScript types to Firestore REST types', () => {
  const sample = {
    title: 'Portal Visit',
    views: 10,
    rate: 99.5,
    active: true,
    deleted: null,
    meta: { browser: 'Chrome' }
  };

  const fields = toFirestoreFields(sample);
  assert.equal(fields.title.stringValue, 'Portal Visit');
  assert.equal(fields.views.integerValue, '10');
  assert.equal(fields.rate.doubleValue, 99.5);
  assert.equal(fields.active.booleanValue, true);
  assert.equal(fields.deleted.nullValue, null);
  assert.ok(fields.meta.stringValue.includes('Chrome'));
});

test('TelemetryLogger handles multi-level logging and collection routing', () => {
  const logger = new TelemetryLogger({ appName: '11hopem-multi-test' });

  const secLog = logger.security('Admin login attempt', { ip: '127.0.0.1' });
  assert.equal(secLog.level, 'SECURITY');
  assert.equal(secLog.targetCollection, 'security_audit_logs');

  const teleLog = logger.telemetry('quote_requested', { package: 'enterprise' });
  assert.equal(teleLog.level, 'TELEMETRY');
  assert.equal(teleLog.targetCollection, 'telemetry_logs');

  const visLog = logger.visitor('services_page', { referrer: 'google' });
  assert.equal(visLog.level, 'VISITOR');
  assert.equal(visLog.targetCollection, 'visitor_logs');

  const perfLog = logger.performance('api_latency', 15);
  assert.equal(perfLog.level, 'PERF');

  assert.equal(logger.inMemoryBuffer.length, 4);
});
