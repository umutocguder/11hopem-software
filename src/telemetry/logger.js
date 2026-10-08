/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { FIREBASE_ECOSYSTEM_CONFIG } from './firebaseConfig.js';

export class TelemetryLogger {
  constructor(config = {}) {
    this.appName = config.appName || '11hopem-software';
    this.appVersion = config.appVersion || '1.0.0';
    this.projectId = config.projectId || FIREBASE_ECOSYSTEM_CONFIG.projectId;
    this.localKey = config.localKey || `${this.appName}_telemetry_logs`;
    this.maxLocalLogs = config.maxLocalLogs || 100;
    this.inMemoryBuffer = [];
    this.cloudEndpoint = config.cloudEndpoint || FIREBASE_ECOSYSTEM_CONFIG.errorReportingUrl;
    this.autoCapture = config.autoCapture !== false;

    if (this.autoCapture && typeof window !== 'undefined') {
      this.attachGlobalListeners();
    }
  }

  attachGlobalListeners() {
    try {
      window.addEventListener('error', (event) => {
        this.error(event.message || 'Window error', {
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno,
          stack: event.error?.stack
        });
      });

      window.addEventListener('unhandledrejection', (event) => {
        this.crash(event.reason?.message || 'Unhandled Promise Rejection', {
          stack: event.reason?.stack
        });
      });
    } catch (_) {}
  }

  log(level, message, context = {}) {
    try {
      const entry = {
        timestamp: new Date().toISOString(),
        level: (level || 'INFO').toUpperCase(),
        appName: this.appName,
        appVersion: this.appVersion,
        projectId: this.projectId,
        message: typeof message === 'string' ? message : (message?.message || JSON.stringify(message)),
        context: context || {}
      };

      this.inMemoryBuffer.push(entry);
      if (this.inMemoryBuffer.length > this.maxLocalLogs) {
        this.inMemoryBuffer.shift();
      }

      if (typeof localStorage !== 'undefined') {
        try {
          const stored = JSON.parse(localStorage.getItem(this.localKey) || '[]');
          stored.push(entry);
          if (stored.length > this.maxLocalLogs) {
            stored.shift();
          }
          localStorage.setItem(this.localKey, JSON.stringify(stored));
        } catch (_) {}
      }

      // Stream to Cloud Firestore asynchronously
      this.dispatchToCloud(entry);

      return entry;
    } catch (_) {
      return null;
    }
  }

  info(msg, ctx) { return this.log('INFO', msg, ctx); }
  warn(msg, ctx) { return this.log('WARN', msg, ctx); }
  error(msg, ctx) { return this.log('ERROR', msg, ctx); }
  crash(msg, ctx) { return this.log('CRASH', msg, ctx); }

  dispatchToCloud(entry) {
    if (typeof fetch !== 'undefined' && FIREBASE_ECOSYSTEM_CONFIG.apiKey) {
      try {
        const firestoreUrl = `${FIREBASE_ECOSYSTEM_CONFIG.firestoreBaseUrl}/app_logs?key=${FIREBASE_ECOSYSTEM_CONFIG.apiKey}`;
        const payload = {
          fields: {
            event: { stringValue: `APP_${entry.level}` },
            timestamp: { stringValue: entry.timestamp },
            projectId: { stringValue: entry.projectId },
            appId: { stringValue: FIREBASE_ECOSYSTEM_CONFIG.appId },
            logLevel: { stringValue: entry.level },
            appName: { stringValue: entry.appName },
            message: { stringValue: String(entry.message).substring(0, 500) }
          }
        };

        fetch(firestoreUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(() => {});
      } catch (_) {}
    }
  }

  getRecentLogs(limit = 50) {
    try {
      if (typeof localStorage !== 'undefined') {
        const stored = JSON.parse(localStorage.getItem(this.localKey) || '[]');
        if (stored.length > 0) return stored.slice(-limit);
      }
      return this.inMemoryBuffer.slice(-limit);
    } catch (_) {
      return this.inMemoryBuffer.slice(-limit);
    }
  }

  exportLogsAsJson() {
    try {
      const logs = this.getRecentLogs(100);
      return JSON.stringify(logs, null, 2);
    } catch (_) {
      return '[]';
    }
  }

  clearLogs() {
    try {
      this.inMemoryBuffer = [];
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(this.localKey);
      }
    } catch (_) {}
  }
}

export const logger = new TelemetryLogger();
