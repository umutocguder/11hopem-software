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
    if (keys.length === 0 || keys.length > 45) return false;

    const allowedFields = new Set([
      'id', 'fullName', 'customerName', 'tcNo', 'plate', 'plateNumber',
      'licenseSerial', 'phone', 'policyDate', 'expiryDate', 'policyNo',
      'policyNumber', 'birthDate', 'cardNo', 'kaskoDate', 'type',
      'policyType', 'premium', 'status', 'notes', 'isUserCreated',
      'createdAt', 'updatedAt', 'daysRemaining', 'urgencyTier',
      'hasInstallment', 'installmentCount', 'paymentDay', 'monthlyAmount',
      'totalInstallmentAmount', 'remainingInstallmentAmount', 'installments'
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
    if ('hasInstallment' in data && typeof data.hasInstallment !== 'boolean') return false;
    if ('installmentCount' in data) {
      if (typeof data.installmentCount !== 'number' || isNaN(data.installmentCount) || data.installmentCount < 1 || data.installmentCount > 36) return false;
    }
    if ('paymentDay' in data) {
      if (typeof data.paymentDay !== 'number' || isNaN(data.paymentDay) || data.paymentDay < 1 || data.paymentDay > 31) return false;
    }
    if ('monthlyAmount' in data) {
      if (typeof data.monthlyAmount !== 'number' || isNaN(data.monthlyAmount) || data.monthlyAmount < 0 || data.monthlyAmount > 1000000000) return false;
    }
    if ('totalInstallmentAmount' in data) {
      if (typeof data.totalInstallmentAmount !== 'number' || isNaN(data.totalInstallmentAmount) || data.totalInstallmentAmount < 0 || data.totalInstallmentAmount > 1000000000) return false;
    }
    if ('remainingInstallmentAmount' in data) {
      if (typeof data.remainingInstallmentAmount !== 'number' || isNaN(data.remainingInstallmentAmount) || data.remainingInstallmentAmount < 0 || data.remainingInstallmentAmount > 1000000000) return false;
    }
    if ('installments' in data) {
      if (!Array.isArray(data.installments) || data.installments.length > 36) return false;
      for (const item of data.installments) {
        if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
      }
    }

    return true;
  }

  static isValidTrashPolicy(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
    const keys = Object.keys(data);
    if (keys.length === 0 || keys.length > 46) return false;

    const allowedFields = new Set([
      'id', 'fullName', 'customerName', 'tcNo', 'plate', 'plateNumber',
      'licenseSerial', 'phone', 'policyDate', 'expiryDate', 'policyNo',
      'policyNumber', 'birthDate', 'cardNo', 'kaskoDate', 'type',
      'policyType', 'premium', 'status', 'notes', 'isUserCreated',
      'createdAt', 'updatedAt', 'daysRemaining', 'urgencyTier',
      'hasInstallment', 'installmentCount', 'paymentDay', 'monthlyAmount',
      'totalInstallmentAmount', 'remainingInstallmentAmount', 'installments',
      'deletedAt'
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
    if (keys.length === 0 || keys.length > 35) return false;

    const allowedFields = new Set([
      'id', 'agencyName', 'agencyPhone', 'authorizedPerson', 'address',
      'city', 'email', 'taxNo', 'taxOffice', 'notes', 'partnerAgencyPhone',
      'templates', 'TRAFIK', 'KASKO', 'DASK', 'GENEL', 'createdAt', 'updatedAt'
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
    if ('partnerAgencyPhone' in data && (typeof data.partnerAgencyPhone !== 'string' || data.partnerAgencyPhone.length > 50)) return false;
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

  static isValidPayment(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
    const keys = Object.keys(data);
    if (keys.length < 5 || keys.length > 30) return false;

    const allowedFields = new Set([
      'id', 'clientName', 'clientEmail', 'clientPhone', 'projectName',
      'packageId', 'packageTitle', 'amount', 'currency', 'paymentMethod',
      'installments', 'cardMasked', 'cardHolder', 'status', 'transactionRef',
      'receiptToken', 'notes', 'createdAt', 'updatedAt'
    ]);

    for (const key of keys) {
      if (!allowedFields.has(key)) return false;
    }

    if (!('id' in data) || typeof data.id !== 'string' || data.id.length < 1 || data.id.length > 100) return false;
    if (!('clientName' in data) || typeof data.clientName !== 'string' || data.clientName.length < 1 || data.clientName.length > 150) return false;
    if (!('clientEmail' in data) || typeof data.clientEmail !== 'string' || data.clientEmail.length < 3 || data.clientEmail.length > 100) return false;
    if (!('amount' in data) || typeof data.amount !== 'number' || isNaN(data.amount) || data.amount < 1 || data.amount > 100000000) return false;
    if (!('status' in data) || typeof data.status !== 'string' || data.status.length < 1 || data.status.length > 50) return false;
    if (!('receiptToken' in data) || typeof data.receiptToken !== 'string' || data.receiptToken.length < 1 || data.receiptToken.length > 100) return false;
    if (!('createdAt' in data) || (typeof data.createdAt !== 'string' || data.createdAt.length < 1 || data.createdAt.length > 50)) return false;

    if ('clientPhone' in data && (typeof data.clientPhone !== 'string' || data.clientPhone.length > 50)) return false;
    if ('projectName' in data && (typeof data.projectName !== 'string' || data.projectName.length > 100)) return false;
    if ('packageId' in data && (typeof data.packageId !== 'string' || data.packageId.length > 50)) return false;
    if ('packageTitle' in data && (typeof data.packageTitle !== 'string' || data.packageTitle.length > 150)) return false;
    if ('currency' in data && (typeof data.currency !== 'string' || data.currency.length < 1 || data.currency.length > 10)) return false;
    if ('paymentMethod' in data && (typeof data.paymentMethod !== 'string' || data.paymentMethod.length < 1 || data.paymentMethod.length > 30)) return false;
    if ('installments' in data && (typeof data.installments !== 'number' || isNaN(data.installments) || data.installments < 1 || data.installments > 36)) return false;
    if ('cardMasked' in data && (typeof data.cardMasked !== 'string' || data.cardMasked.length > 50)) return false;
    if ('cardHolder' in data && (typeof data.cardHolder !== 'string' || data.cardHolder.length > 100)) return false;
    if ('transactionRef' in data && (typeof data.transactionRef !== 'string' || data.transactionRef.length > 100)) return false;
    if ('notes' in data && (typeof data.notes !== 'string' || data.notes.length > 2000)) return false;
    if ('updatedAt' in data && (typeof data.updatedAt !== 'string' || data.updatedAt.length > 50)) return false;

    return true;
  }

  static isPaymentImmutableUnchanged(prev, next) {
    if (!prev || !next) return true;
    if ('id' in next && 'id' in prev && next.id !== prev.id) return false;
    if ('createdAt' in next && 'createdAt' in prev && next.createdAt !== prev.createdAt) return false;
    if ('receiptToken' in next && 'receiptToken' in prev && next.receiptToken !== prev.receiptToken) return false;
    return true;
  }

  static isValidTask(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
    const keys = Object.keys(data);
    if (keys.length < 4 || keys.length > 25) return false;

    const allowedFields = new Set([
      'id', 'title', 'description', 'projectName', 'clientName',
      'clientEmail', 'type', 'status', 'priority', 'assignedTo',
      'source', 'order', 'resolutionNotes', 'errorPayload',
      'completedAt', 'createdAt', 'updatedAt'
    ]);

    for (const key of keys) {
      if (!allowedFields.has(key)) return false;
    }

    if (!('id' in data) || typeof data.id !== 'string' || data.id.length < 1 || data.id.length > 100) return false;
    if (!('title' in data) || typeof data.title !== 'string' || data.title.length < 1 || data.title.length > 200) return false;
    if (!('status' in data) || typeof data.status !== 'string' || data.status.length < 1 || data.status.length > 50) return false;
    if (!('createdAt' in data) || (typeof data.createdAt !== 'string' || data.createdAt.length < 1 || data.createdAt.length > 50)) return false;

    if ('description' in data && (typeof data.description !== 'string' || data.description.length > 5000)) return false;
    if ('projectName' in data && (typeof data.projectName !== 'string' || data.projectName.length > 100)) return false;
    if ('clientName' in data && (typeof data.clientName !== 'string' || data.clientName.length > 100)) return false;
    if ('clientEmail' in data && (typeof data.clientEmail !== 'string' || data.clientEmail.length > 100)) return false;
    if ('type' in data && (typeof data.type !== 'string' || data.type.length > 50)) return false;
    if ('priority' in data && (typeof data.priority !== 'string' || data.priority.length > 30)) return false;
    if ('assignedTo' in data && (typeof data.assignedTo !== 'string' || data.assignedTo.length > 100)) return false;
    if ('source' in data && (typeof data.source !== 'string' || data.source.length > 50)) return false;
    if ('order' in data && (typeof data.order !== 'number' || isNaN(data.order))) return false;
    if ('resolutionNotes' in data && (typeof data.resolutionNotes !== 'string' || data.resolutionNotes.length > 3000)) return false;
    if ('errorPayload' in data) {
      if (typeof data.errorPayload === 'string') {
        if (data.errorPayload.length > 5000) return false;
      } else if (typeof data.errorPayload === 'object' && data.errorPayload !== null && !Array.isArray(data.errorPayload)) {
        if (Object.keys(data.errorPayload).length > 30) return false;
      } else {
        return false;
      }
    }
    if ('completedAt' in data && (typeof data.completedAt !== 'string' || data.completedAt.length > 50)) return false;
    if ('updatedAt' in data && (typeof data.updatedAt !== 'string' || data.updatedAt.length > 50)) return false;

    return true;
  }

  static isTaskImmutableUnchanged(prev, next) {
    if (!prev || !next) return true;
    if ('id' in next && 'id' in prev && next.id !== prev.id) return false;
    if ('createdAt' in next && 'createdAt' in prev && next.createdAt !== prev.createdAt) return false;
    return true;
  }

  static isValidUser(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
    const keys = Object.keys(data);
    if (keys.length < 7 || keys.length > 15) return false;

    const allowedFields = new Set([
      'id', 'fullName', 'email', 'passwordHash', 'salt', 'companyOrProject',
      'phone', 'role', 'createdAt', 'updatedAt', 'lastLoginAt'
    ]);

    for (const key of keys) {
      if (!allowedFields.has(key)) return false;
    }

    if (!('id' in data) || typeof data.id !== 'string' || data.id.length < 1 || data.id.length > 100) return false;
    if (!('fullName' in data) || typeof data.fullName !== 'string' || data.fullName.length < 1 || data.fullName.length > 150) return false;
    if (!('email' in data) || typeof data.email !== 'string' || data.email.length < 3 || data.email.length > 100) return false;
    if (!('passwordHash' in data) || typeof data.passwordHash !== 'string' || data.passwordHash.length < 1 || data.passwordHash.length > 128) return false;
    if (!('salt' in data) || typeof data.salt !== 'string' || data.salt.length < 1 || data.salt.length > 64) return false;
    if (!('companyOrProject' in data) || typeof data.companyOrProject !== 'string' || data.companyOrProject.length < 1 || data.companyOrProject.length > 150) return false;
    if (!('role' in data) || typeof data.role !== 'string' || data.role.length < 1 || data.role.length > 20) return false;

    if (!('createdAt' in data)) return false;
    const isCreatedAtString = typeof data.createdAt === 'string' && data.createdAt.length >= 1 && data.createdAt.length <= 50;
    const isCreatedAtTimestamp = typeof data.createdAt === 'object' && data.createdAt !== null;
    if (!isCreatedAtString && !isCreatedAtTimestamp) return false;

    if ('phone' in data && (typeof data.phone !== 'string' || data.phone.length > 50)) return false;

    if ('updatedAt' in data) {
      const isUpdatedAtString = typeof data.updatedAt === 'string' && data.updatedAt.length <= 50;
      const isUpdatedAtTimestamp = typeof data.updatedAt === 'object' && data.updatedAt !== null;
      if (!isUpdatedAtString && !isUpdatedAtTimestamp) return false;
    }

    if ('lastLoginAt' in data) {
      const isLastLoginString = typeof data.lastLoginAt === 'string' && data.lastLoginAt.length <= 50;
      const isLastLoginTimestamp = typeof data.lastLoginAt === 'object' && data.lastLoginAt !== null;
      if (!isLastLoginString && !isLastLoginTimestamp) return false;
    }

    return true;
  }

  static isUserImmutableUnchanged(prev, next) {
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
    assert.match(content, /match \/hopem_payments\/\{paymentId\}/, 'Must match hopem_payments');
    assert.match(content, /match \/hopem_tasks\/\{taskId\}/, 'Must match hopem_tasks');
    assert.match(content, /match \/hopem_users\/\{userId\}/, 'Must match hopem_users');

    // Default Deny
    assert.match(content, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/, 'Must enforce default deny at root');

    // Immutability
    assert.match(content, /allow update: if false;/, 'Must enforce immutable updates');
    assert.match(content, /allow delete: if false;/, 'Must enforce immutable deletes');

    // Installment Tracking & Partner Agency Fields
    assert.match(content, /hasInstallment/, 'Must validate hasInstallment');
    assert.match(content, /installmentCount/, 'Must validate installmentCount');
    assert.match(content, /paymentDay/, 'Must validate paymentDay');
    assert.match(content, /monthlyAmount/, 'Must validate monthlyAmount');
    assert.match(content, /totalInstallmentAmount/, 'Must validate totalInstallmentAmount');
    assert.match(content, /remainingInstallmentAmount/, 'Must validate remainingInstallmentAmount');
    assert.match(content, /installments/, 'Must validate installments');
    assert.match(content, /partnerAgencyPhone/, 'Must validate partnerAgencyPhone');

    // Hopem Payments, Tasks & Users Validators
    assert.match(content, /function isValidPayment/, 'Must define isValidPayment');
    assert.match(content, /function isPaymentImmutableUnchanged/, 'Must define isPaymentImmutableUnchanged');
    assert.match(content, /function isValidTask/, 'Must define isValidTask');
    assert.match(content, /function isTaskImmutableUnchanged/, 'Must define isTaskImmutableUnchanged');
    assert.match(content, /function isValidUser/, 'Must define isValidUser');
    assert.match(content, /function isUserImmutableUnchanged/, 'Must define isUserImmutableUnchanged');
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

  test('isValidPolicy accepts policy with full installment tracking fields', () => {
    const policyWithInstallments = {
      id: 'pol_inst_1',
      fullName: 'Mehmet Demir',
      tcNo: '98765432109',
      plate: '42 XYZ 99',
      premium: 12000,
      hasInstallment: true,
      installmentCount: 12,
      paymentDay: 15,
      monthlyAmount: 1000,
      totalInstallmentAmount: 12000,
      remainingInstallmentAmount: 11000,
      installments: [
        { installmentNo: 1, amount: 1000, dueDate: '2026-11-15', status: 'PAID' },
        { installmentNo: 2, amount: 1000, dueDate: '2026-12-15', status: 'PENDING' }
      ]
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy(policyWithInstallments), true);
  });

  test('isValidPolicy validates hasInstallment boolean type', () => {
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', hasInstallment: false }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', hasInstallment: true }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', hasInstallment: 'true' }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', hasInstallment: 1 }), false);
  });

  test('isValidPolicy validates installmentCount bounds (1 to 36)', () => {
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installmentCount: 1 }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installmentCount: 36 }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installmentCount: 0 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installmentCount: 37 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installmentCount: -5 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installmentCount: '12' }), false);
  });

  test('isValidPolicy validates paymentDay bounds (1 to 31)', () => {
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', paymentDay: 1 }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', paymentDay: 31 }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', paymentDay: 0 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', paymentDay: 32 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', paymentDay: -1 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', paymentDay: '15' }), false);
  });

  test('isValidPolicy validates monthlyAmount, totalInstallmentAmount, remainingInstallmentAmount limits (0 to 1B)', () => {
    const validAmounts = {
      id: 'p1',
      monthlyAmount: 0,
      totalInstallmentAmount: 1000000000,
      remainingInstallmentAmount: 500.50
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy(validAmounts), true);

    // Negative amounts
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', monthlyAmount: -1 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', totalInstallmentAmount: -0.01 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', remainingInstallmentAmount: -100 }), false);

    // Exceeding 1B
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', monthlyAmount: 1000000001 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', totalInstallmentAmount: 1000000001 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', remainingInstallmentAmount: 1000000001 }), false);

    // Non-numeric strings
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', monthlyAmount: '500' }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', totalInstallmentAmount: '10000' }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', remainingInstallmentAmount: '5000' }), false);
  });

  test('isValidPolicy validates installments list size (<= 36) and map element items', () => {
    const list36 = Array.from({ length: 36 }, (_, i) => ({ no: i + 1, amount: 100 }));
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installments: list36 }), true);

    // Exceeding 36 entries
    const list37 = Array.from({ length: 37 }, (_, i) => ({ no: i + 1, amount: 100 }));
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installments: list37 }), false);

    // Non-list type
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installments: 'not_a_list' }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installments: { key: 'val' } }), false);

    // List containing non-map items
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installments: ['string_item'] }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({ id: 'p1', installments: [123] }), false);
  });

  test('isValidTrashPolicy validates installment tracking fields in Recycle Bin', () => {
    const trashWithInstallments = {
      id: 'pol_trash_inst',
      fullName: 'Ahmet Arşiv',
      deletedAt: '2026-10-19T09:30:00.000Z',
      hasInstallment: true,
      installmentCount: 6,
      paymentDay: 20,
      monthlyAmount: 1500,
      totalInstallmentAmount: 9000,
      remainingInstallmentAmount: 4500,
      installments: [{ no: 1, amount: 1500 }]
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidTrashPolicy(trashWithInstallments), true);

    // Invalid installment in trash
    assert.strictEqual(FirestoreRulesSimulator.isValidTrashPolicy({
      ...trashWithInstallments,
      installmentCount: 40 // > 36
    }), false);
  });

  test('isValidAgencyDoc validates partnerAgencyPhone format and character limits', () => {
    const agencyWithPartner = {
      id: 'profile',
      agencyName: 'Öçgüder Sigorta',
      agencyPhone: '0535 403 13 63',
      partnerAgencyPhone: '+90 532 999 88 77'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidAgencyDoc(agencyWithPartner), true);

    // Bounded max length: 50 chars
    assert.strictEqual(FirestoreRulesSimulator.isValidAgencyDoc({
      id: 'profile',
      partnerAgencyPhone: '0'.repeat(50)
    }), true);

    // Oversized partner phone: 51 chars
    assert.strictEqual(FirestoreRulesSimulator.isValidAgencyDoc({
      id: 'profile',
      partnerAgencyPhone: '0'.repeat(51)
    }), false);

    // Non-string partner phone
    assert.strictEqual(FirestoreRulesSimulator.isValidAgencyDoc({
      id: 'profile',
      partnerAgencyPhone: 905329998877
    }), false);
  });

  test('Rejects schema pollution with unexpected installment and agency fields', () => {
    // Policy schema pollution
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy({
      id: 'p1',
      hasInstallment: true,
      illegalInstallmentBackdoor: 'secret'
    }), false);

    // Trash schema pollution
    assert.strictEqual(FirestoreRulesSimulator.isValidTrashPolicy({
      id: 'p1',
      deletedAt: '2026-10-19T09:30:00.000Z',
      rogueField: 'malicious'
    }), false);

    // Agency schema pollution
    assert.strictEqual(FirestoreRulesSimulator.isValidAgencyDoc({
      id: 'profile',
      partnerAgencyPhone: '0532 123 45 67',
      unauthorizedField: 'breach'
    }), false);
  });

  test('Enforces document maximum key counts (Policy <= 45, Trash <= 46, Agency <= 35)', () => {
    // Policy bloated beyond 45 keys
    const bloatedPolicy = { id: 'p1' };
    for (let i = 0; i < 46; i++) {
      bloatedPolicy[`extra_${i}`] = 'val';
    }
    assert.strictEqual(FirestoreRulesSimulator.isValidPolicy(bloatedPolicy), false);

    // Trash bloated beyond 46 keys
    const bloatedTrash = { id: 'p1', deletedAt: '2026-10-19T09:30:00.000Z' };
    for (let i = 0; i < 47; i++) {
      bloatedTrash[`extra_${i}`] = 'val';
    }
    assert.strictEqual(FirestoreRulesSimulator.isValidTrashPolicy(bloatedTrash), false);

    // Agency bloated beyond 35 keys
    const bloatedAgency = { id: 'profile' };
    for (let i = 0; i < 36; i++) {
      bloatedAgency[`extra_${i}`] = 'val';
    }
    assert.strictEqual(FirestoreRulesSimulator.isValidAgencyDoc(bloatedAgency), false);
  });

  // ===============================================================
  // Hopem Payments Validation Tests (/hopem_payments/{paymentId})
  // ===============================================================

  test('isValidPayment accepts minimal valid payment payload', () => {
    const minimalPayment = {
      id: 'PAY-11H-1001',
      clientName: 'Ahmet Yılmaz',
      clientEmail: 'ahmet@example.com',
      amount: 24500,
      status: 'COMPLETED',
      receiptToken: 'a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef0',
      createdAt: '2026-10-31T12:00:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment(minimalPayment), true);
  });

  test('isValidPayment accepts full payment record with all optional fields', () => {
    const fullPayment = {
      id: 'PAY-11H-1002',
      clientName: 'Zootech Veteriner Dağıtım Ltd.',
      clientEmail: 'muhasebe@zootech.com.tr',
      clientPhone: '+90 532 111 22 33',
      projectName: 'Zootech B2B Saha Satış',
      packageId: 'paket-saha',
      packageTitle: 'Saha Satış & B2B Sipariş Ekosistemi',
      amount: 48000.50,
      currency: 'TRY',
      paymentMethod: 'card',
      installments: 6,
      cardMasked: '5555 **** **** 1234',
      cardHolder: '11Hopem Müşteri',
      status: 'COMPLETED',
      transactionRef: 'TRX-99887766',
      receiptToken: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      notes: 'Müşteri avans ödemesi onaylandı.',
      createdAt: '2026-10-31T12:05:00.000Z',
      updatedAt: '2026-10-31T12:05:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment(fullPayment), true);
  });

  test('isValidPayment rejects missing required fields', () => {
    const base = {
      id: 'PAY-11H-1003',
      clientName: 'Canan Can',
      clientEmail: 'canan@example.com',
      amount: 1500,
      status: 'PENDING_CONFIRMATION',
      receiptToken: 'tok123456',
      createdAt: '2026-10-31T12:10:00.000Z'
    };

    // Missing id
    const { id, ...noId } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment(noId), false);

    // Missing clientName
    const { clientName, ...noName } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment(noName), false);

    // Missing clientEmail
    const { clientEmail, ...noEmail } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment(noEmail), false);

    // Missing amount
    const { amount, ...noAmount } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment(noAmount), false);

    // Missing status
    const { status, ...noStatus } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment(noStatus), false);

    // Missing receiptToken
    const { receiptToken, ...noToken } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment(noToken), false);

    // Missing createdAt
    const { createdAt, ...noCreatedAt } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment(noCreatedAt), false);
  });

  test('isValidPayment validates amount bounds and numeric types (1 to 100,000,000)', () => {
    const validBase = {
      id: 'PAY-11H-AMT',
      clientName: 'Test Client',
      clientEmail: 'test@example.com',
      status: 'COMPLETED',
      receiptToken: 'tok123456789',
      createdAt: '2026-10-31T12:15:00.000Z'
    };

    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, amount: 1 }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, amount: 100000000 }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, amount: 0 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, amount: -10 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, amount: 100000001 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, amount: '2500' }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, amount: NaN }), false);
  });

  test('isValidPayment validates string bounds and resource exhaustion protection', () => {
    const validBase = {
      id: 'PAY-11H-STR',
      clientName: 'Test Client',
      clientEmail: 'test@example.com',
      amount: 100,
      status: 'COMPLETED',
      receiptToken: 'tok123456789',
      createdAt: '2026-10-31T12:20:00.000Z'
    };

    // ClientName max 150
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, clientName: 'a'.repeat(150) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, clientName: 'a'.repeat(151) }), false);

    // ClientEmail min 3, max 100
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, clientEmail: 'a@b' }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, clientEmail: 'ab' }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, clientEmail: 'a'.repeat(95) + '@b.co' }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, clientEmail: 'a'.repeat(101) }), false);

    // Notes max 2000
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, notes: 'n'.repeat(2000) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, notes: 'n'.repeat(2001) }), false);

    // Currency max 10
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, currency: 'TRY' }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, currency: 'TOOLONGCURR' }), false);

    // Installments between 1 and 36
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, installments: 1 }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, installments: 36 }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, installments: 0 }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({ ...validBase, installments: 37 }), false);
  });

  test('isValidPayment rejects schema pollution and key count violations (5 to 30 keys)', () => {
    const validBase = {
      id: 'PAY-11H-SEC',
      clientName: 'Client Secure',
      clientEmail: 'sec@example.com',
      amount: 5000,
      status: 'COMPLETED',
      receiptToken: 'tok_sec_123',
      createdAt: '2026-10-31T12:25:00.000Z'
    };

    // Unknown field injection
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({
      ...validBase,
      cvv: '123'
    }), false);

    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({
      ...validBase,
      maliciousPayload: 'attack'
    }), false);

    // Too few keys (< 5)
    assert.strictEqual(FirestoreRulesSimulator.isValidPayment({
      id: 'PAY-1',
      clientName: 'Ahmet',
      clientEmail: 'a@b.c',
      amount: 10
    }), false);
  });

  test('isPaymentImmutableUnchanged guards payment ID, creation timestamp, and receiptToken', () => {
    const original = {
      id: 'PAY-ORIG-1',
      createdAt: '2026-10-31T10:00:00.000Z',
      receiptToken: 'hash123',
      status: 'PENDING_CONFIRMATION'
    };

    // Valid update (status changed)
    const validUpdate = {
      ...original,
      status: 'COMPLETED',
      updatedAt: '2026-10-31T10:05:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isPaymentImmutableUnchanged(original, validUpdate), true);

    // Tampered ID
    const tamperedId = { ...original, id: 'PAY-HACKED' };
    assert.strictEqual(FirestoreRulesSimulator.isPaymentImmutableUnchanged(original, tamperedId), false);

    // Tampered createdAt
    const tamperedCreated = { ...original, createdAt: '1970-01-01T00:00:00.000Z' };
    assert.strictEqual(FirestoreRulesSimulator.isPaymentImmutableUnchanged(original, tamperedCreated), false);

    // Tampered receiptToken
    const tamperedToken = { ...original, receiptToken: 'fake_hash' };
    assert.strictEqual(FirestoreRulesSimulator.isPaymentImmutableUnchanged(original, tamperedToken), false);
  });

  // ===============================================================
  // Hopem Tasks Validation Tests (/hopem_tasks/{taskId})
  // ===============================================================

  test('isValidTask accepts minimal valid task payload', () => {
    const minimalTask = {
      id: 'TSK-11H-001',
      title: 'Fix payment callback webhook',
      status: 'BACKLOG',
      createdAt: '2026-10-31T13:00:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidTask(minimalTask), true);
  });

  test('isValidTask accepts full task card with all optional fields and errorPayload', () => {
    const fullTask = {
      id: 'TSK-11H-002',
      title: '[AUTO-BUG] Uncaught reference error in cart checkout',
      description: 'Captured automatically by telemetry watchdog',
      projectName: 'Misbetyy E-Ticaret',
      clientName: 'Misbetyy Butik',
      clientEmail: 'siparis@misbetyy.com',
      type: 'AUTO_ERROR',
      status: 'IN_PROGRESS',
      priority: 'CRITICAL',
      assignedTo: '11Hopem Ekibi',
      source: 'AUTO_TELEMETRY',
      order: 1,
      resolutionNotes: 'Investigating payment hook logs.',
      errorPayload: {
        rawLogId: 'log-999',
        stack: 'ReferenceError: window is not defined'
      },
      completedAt: '2026-10-31T13:30:00.000Z',
      createdAt: '2026-10-31T13:00:00.000Z',
      updatedAt: '2026-10-31T13:30:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidTask(fullTask), true);
  });

  test('isValidTask rejects missing required task fields', () => {
    const base = {
      id: 'TSK-11H-003',
      title: 'Valid task title',
      status: 'TESTING',
      createdAt: '2026-10-31T13:10:00.000Z'
    };

    // Missing id
    const { id, ...noId } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidTask(noId), false);

    // Missing title
    const { title, ...noTitle } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidTask(noTitle), false);

    // Missing status
    const { status, ...noStatus } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidTask(noStatus), false);

    // Missing createdAt
    const { createdAt, ...noCreatedAt } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidTask(noCreatedAt), false);
  });

  test('isValidTask validates string bounds and resource exhaustion protection', () => {
    const validBase = {
      id: 'TSK-11H-LIMITS',
      title: 'Valid Task',
      status: 'BACKLOG',
      createdAt: '2026-10-31T13:15:00.000Z'
    };

    // Title max 200
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({ ...validBase, title: 'T'.repeat(200) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({ ...validBase, title: 'T'.repeat(201) }), false);

    // Description max 5000
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({ ...validBase, description: 'D'.repeat(5000) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({ ...validBase, description: 'D'.repeat(5001) }), false);

    // ResolutionNotes max 3000
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({ ...validBase, resolutionNotes: 'R'.repeat(3000) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({ ...validBase, resolutionNotes: 'R'.repeat(3001) }), false);

    // ErrorPayload string max 5000
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({ ...validBase, errorPayload: 'E'.repeat(5000) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({ ...validBase, errorPayload: 'E'.repeat(5001) }), false);

    // ErrorPayload map max 30 keys
    const smallPayload = {};
    for (let i = 0; i < 30; i++) smallPayload[`k${i}`] = i;
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({ ...validBase, errorPayload: smallPayload }), true);

    const oversizedPayload = {};
    for (let i = 0; i < 31; i++) oversizedPayload[`k${i}`] = i;
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({ ...validBase, errorPayload: oversizedPayload }), false);
  });

  test('isValidTask rejects schema pollution and key count violations (4 to 25 keys)', () => {
    const validBase = {
      id: 'TSK-11H-SEC',
      title: 'Task Security Check',
      status: 'BACKLOG',
      createdAt: '2026-10-31T13:20:00.000Z'
    };

    // Unknown field injection
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({
      ...validBase,
      rogueTaskField: 'injection'
    }), false);

    // Too few keys (< 4)
    assert.strictEqual(FirestoreRulesSimulator.isValidTask({
      id: 'TSK-1',
      title: 'Only two keys'
    }), false);

    // Bloated task (> 25 keys)
    const bloatedTask = { ...validBase };
    for (let i = 0; i < 22; i++) {
      bloatedTask[`extra_${i}`] = 'val';
    }
    assert.strictEqual(FirestoreRulesSimulator.isValidTask(bloatedTask), false);
  });

  test('isTaskImmutableUnchanged guards task ID and creation timestamp', () => {
    const original = {
      id: 'TSK-ORIG-1',
      createdAt: '2026-10-31T11:00:00.000Z',
      title: 'Initial Title',
      status: 'BACKLOG'
    };

    // Valid update (status and title changed)
    const validUpdate = {
      ...original,
      status: 'DONE',
      completedAt: '2026-10-31T11:30:00.000Z',
      updatedAt: '2026-10-31T11:30:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isTaskImmutableUnchanged(original, validUpdate), true);

    // Tampered ID
    const tamperedId = { ...original, id: 'TSK-HIJACK' };
    assert.strictEqual(FirestoreRulesSimulator.isTaskImmutableUnchanged(original, tamperedId), false);

    // Tampered createdAt
    const tamperedCreated = { ...original, createdAt: '1970-01-01T00:00:00.000Z' };
    assert.strictEqual(FirestoreRulesSimulator.isTaskImmutableUnchanged(original, tamperedCreated), false);
  });

  // ===============================================================
  // Hopem Users Validation Tests (/hopem_users/{userId})
  // ===============================================================

  test('isValidUser accepts minimal valid user payload', () => {
    const minimalUser = {
      id: 'USR-11H-001',
      fullName: 'Ahmet Yılmaz',
      email: 'ahmet@example.com',
      passwordHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      salt: 'salt1234567890abcdef1234567890abcdef',
      companyOrProject: 'Acme Corp',
      role: 'client',
      createdAt: '2026-11-09T10:00:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(minimalUser), true);
  });

  test('isValidUser accepts full user record with all optional fields', () => {
    const fullUser = {
      id: 'USR-11H-002',
      fullName: 'Mehmet Demir',
      email: 'mehmet@demir.com',
      passwordHash: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
      salt: 'somesaltvalue987654321',
      companyOrProject: 'Demir Mimarlık',
      phone: '+90 555 123 4567',
      role: 'admin',
      createdAt: '2026-11-09T10:00:00.000Z',
      updatedAt: '2026-11-09T10:30:00.000Z',
      lastLoginAt: '2026-11-09T10:30:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(fullUser), true);
  });

  test('isValidUser accepts timestamp objects for createdAt, updatedAt, lastLoginAt', () => {
    const userWithTimestamps = {
      id: 'USR-11H-003',
      fullName: 'Ayşe Kaya',
      email: 'ayse@kaya.com',
      passwordHash: '7d56e017684039b56f874bc05658e38f654b0388484e1b71458e0a17f6c3eb79',
      salt: 'saltsalt123',
      companyOrProject: 'Kaya Yazılım',
      role: 'client',
      createdAt: { seconds: 1762682400, nanoseconds: 0 },
      updatedAt: { seconds: 1762682500, nanoseconds: 0 },
      lastLoginAt: { seconds: 1762682500, nanoseconds: 0 }
    };
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(userWithTimestamps), true);
  });

  test('isValidUser rejects missing required user fields', () => {
    const base = {
      id: 'USR-11H-004',
      fullName: 'Fatma Şahin',
      email: 'fatma@sahin.com',
      passwordHash: 'cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce',
      salt: 'salt1234',
      companyOrProject: 'Şahin Holding',
      role: 'client',
      createdAt: '2026-11-09T10:00:00.000Z'
    };

    // Missing id
    const { id, ...noId } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(noId), false);

    // Missing fullName
    const { fullName, ...noFullName } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(noFullName), false);

    // Missing email
    const { email, ...noEmail } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(noEmail), false);

    // Missing passwordHash
    const { passwordHash, ...noPasswordHash } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(noPasswordHash), false);

    // Missing salt
    const { salt, ...noSalt } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(noSalt), false);

    // Missing companyOrProject
    const { companyOrProject, ...noCompany } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(noCompany), false);

    // Missing role
    const { role, ...noRole } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(noRole), false);

    // Missing createdAt
    const { createdAt, ...noCreatedAt } = base;
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(noCreatedAt), false);
  });

  test('isValidUser validates string bounds and resource exhaustion protection', () => {
    const validBase = {
      id: 'USR-11H-LIMITS',
      fullName: 'Valid Name',
      email: 'valid@example.com',
      passwordHash: 'hash1234',
      salt: 'salt1234',
      companyOrProject: 'Company XYZ',
      role: 'client',
      createdAt: '2026-11-09T10:00:00.000Z'
    };

    // id max 100
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, id: 'U'.repeat(100) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, id: 'U'.repeat(101) }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, id: '' }), false);

    // fullName max 150
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, fullName: 'N'.repeat(150) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, fullName: 'N'.repeat(151) }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, fullName: '' }), false);

    // email min 3, max 100
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, email: 'a@b' }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, email: 'ab' }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, email: 'a'.repeat(90) + '@gmail.com' }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, email: 'a'.repeat(91) + '@gmail.com' }), false);

    // passwordHash max 128
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, passwordHash: 'P'.repeat(128) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, passwordHash: 'P'.repeat(129) }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, passwordHash: '' }), false);

    // salt max 64
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, salt: 'S'.repeat(64) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, salt: 'S'.repeat(65) }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, salt: '' }), false);

    // companyOrProject max 150
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, companyOrProject: 'C'.repeat(150) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, companyOrProject: 'C'.repeat(151) }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, companyOrProject: '' }), false);

    // role max 20
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, role: 'R'.repeat(20) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, role: 'R'.repeat(21) }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, role: '' }), false);

    // phone optional max 50
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, phone: '0'.repeat(50) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, phone: '0'.repeat(51) }), false);

    // createdAt max 50
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, createdAt: '2'.repeat(50) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, createdAt: '2'.repeat(51) }), false);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, createdAt: '' }), false);

    // updatedAt optional max 50
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, updatedAt: '2'.repeat(50) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, updatedAt: '2'.repeat(51) }), false);

    // lastLoginAt optional max 50
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, lastLoginAt: '2'.repeat(50) }), true);
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({ ...validBase, lastLoginAt: '2'.repeat(51) }), false);
  });

  test('isValidUser rejects schema pollution and key count violations (7 to 15 keys)', () => {
    const validBase = {
      id: 'USR-11H-SEC',
      fullName: 'Security Test',
      email: 'sec@11hopem.com',
      passwordHash: 'hashpass',
      salt: 'saltsalt',
      companyOrProject: 'Hopem Workspace',
      role: 'client',
      createdAt: '2026-11-09T10:00:00.000Z'
    };

    // Unknown field injection
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({
      ...validBase,
      rogueUserField: 'injection'
    }), false);

    // Too few keys (< 7)
    assert.strictEqual(FirestoreRulesSimulator.isValidUser({
      id: 'USR-1',
      fullName: 'Too Few'
    }), false);

    // Bloated user (> 15 keys)
    const bloatedUser = { ...validBase };
    for (let i = 0; i < 10; i++) {
      bloatedUser[`extra_${i}`] = 'polluted';
    }
    assert.strictEqual(FirestoreRulesSimulator.isValidUser(bloatedUser), false);
  });

  test('isUserImmutableUnchanged guards user ID and creation timestamp', () => {
    const original = {
      id: 'USR-ORIG-1',
      fullName: 'Original User',
      email: 'original@11hopem.com',
      passwordHash: 'hash1',
      salt: 'salt1',
      companyOrProject: 'Hopem Project',
      role: 'client',
      createdAt: '2026-11-09T10:00:00.000Z'
    };

    // Valid update (fullName, lastLoginAt, updatedAt changed)
    const validUpdate = {
      ...original,
      fullName: 'Updated User Name',
      lastLoginAt: '2026-11-09T11:00:00.000Z',
      updatedAt: '2026-11-09T11:00:00.000Z'
    };
    assert.strictEqual(FirestoreRulesSimulator.isUserImmutableUnchanged(original, validUpdate), true);

    // Tampered ID
    const tamperedId = { ...original, id: 'USR-HIJACK' };
    assert.strictEqual(FirestoreRulesSimulator.isUserImmutableUnchanged(original, tamperedId), false);

    // Tampered createdAt
    const tamperedCreated = { ...original, createdAt: '1970-01-01T00:00:00.000Z' };
    assert.strictEqual(FirestoreRulesSimulator.isUserImmutableUnchanged(original, tamperedCreated), false);
  });

  test('Hopem Users, Payments, Boards, and Mail Queue rules enforce role-escalation protection and admin guards in firestore.rules', () => {
    const content = fs.readFileSync(rulesPath, 'utf8');

    const userMatch = content.match(/match \/hopem_users\/\{userId\}\s*\{([\s\S]*?)\}/);
    assert.ok(userMatch, 'Must define match /hopem_users/{userId}');
    const userRulesBody = userMatch[1];

    assert.match(userRulesBody, /allow create:\s*if isAdmin\(\) && isValidUser\(request\.resource\.data\) && request\.resource\.data\.role == 'client';/, 'Create must enforce isValidUser and prevent self-assigned admin role');
    assert.match(userRulesBody, /allow update:\s*if isAdmin\(\) && isValidUser\(request\.resource\.data\) && isUserImmutableUnchanged\(\);/, 'Update must enforce isValidUser and isUserImmutableUnchanged');
    assert.match(userRulesBody, /allow delete:\s*if isAdmin\(\);/, 'Delete must be restricted to isAdmin');
    assert.match(content, /request\.resource\.data\.role == resource\.data\.role/, 'isUserImmutableUnchanged must block role privilege escalation');

    for (const name of ['payments', 'users', 'boards', 'mail_queue']) {
      const [, body] = content.match(new RegExp(`match /hopem_${name}/\\{\\w+\\} \\{([^}]*)`));
      for (const rule of body.match(/allow .*/g)) assert.match(rule, /if (isAdmin\(\)|false)/, `hopem_${name} must be closed to visitors: ${rule}`);
    }
    const [, tasksBody] = content.match(/match \/hopem_tasks\/\{\w+\} \{([^}]*)/);
    for (const rule of tasksBody.match(/allow .*/g)) {
      assert.match(rule, /if \(?isAdmin\(\)/, `hopem_tasks must require Admin or Firebase Auth verified client: ${rule}`);
      assert.ok(!/allow \w+:\s*if true/.test(rule), `hopem_tasks must never be open to unauthenticated visitors: ${rule}`);
    }

    const paymentMatch = content.match(/match \/hopem_payments\/\{paymentId\}\s*\{([\s\S]*?)\}/);
    assert.ok(paymentMatch, 'Must define match /hopem_payments/{paymentId}');
    assert.match(paymentMatch[1], /allow read:\s*if isAdmin\(\);/, 'Payment records must be restricted to admins');
    assert.match(paymentMatch[1], /allow delete:\s*if false;/, 'Payment records must never be deletable');

    const mailMatch = content.match(/match \/hopem_mail_queue\/\{mailId\}\s*\{([\s\S]*?)\}/);
    assert.ok(mailMatch, 'Must define match /hopem_mail_queue/{mailId}');
    assert.match(mailMatch[1], /allow read:\s*if isAdmin\(\);/, 'Mail queue credentials must be restricted to admins');
    assert.match(mailMatch[1], /allow delete:\s*if false;/, 'Mail queue audit records must never be deletable');
  });

  test('Hopem Boards and Mail Queue rules enforce domain validation in firestore.rules', () => {
    const content = fs.readFileSync(rulesPath, 'utf8');

    const boardMatch = content.match(/match \/hopem_boards\/\{boardId\}\s*\{([\s\S]*?)\}/);
    assert.ok(boardMatch, 'Must define match /hopem_boards/{boardId}');
    assert.match(boardMatch[1], /allow read:\s*if isAdmin\(\);/);
    assert.match(boardMatch[1], /allow create:\s*if isAdmin\(\) && isValidBoard\(request\.resource\.data\);/);
    assert.match(boardMatch[1], /allow update:\s*if isAdmin\(\) && isValidBoard\(request\.resource\.data\) && isBoardImmutableUnchanged\(\);/);
    assert.match(boardMatch[1], /allow delete:\s*if isAdmin\(\);/);

    const mailMatch = content.match(/match \/hopem_mail_queue\/\{mailId\}\s*\{([\s\S]*?)\}/);
    assert.ok(mailMatch, 'Must define match /hopem_mail_queue/{mailId}');
    assert.match(mailMatch[1], /allow read:\s*if isAdmin\(\);/);
    assert.match(mailMatch[1], /allow create:\s*if isAdmin\(\) && isValidMailQueue\(request\.resource\.data\);/);
    assert.match(mailMatch[1], /allow update:\s*if isAdmin\(\);/);
    assert.match(mailMatch[1], /allow delete:\s*if false;/);
  });
});

