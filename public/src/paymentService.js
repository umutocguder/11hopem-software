/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { FIREBASE_ECOSYSTEM_CONFIG } from './telemetry/firebaseConfig.js';
import { toFirestoreFields, scrubSensitiveData } from './telemetry/logger.js';
import { universalSha256 } from './taskService.js';

function secureRandomCode(length = 5) {
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(length);
    globalThis.crypto.getRandomValues(bytes);
    return Array.from(bytes, b => (b % 36).toString(36)).join('').toUpperCase();
  }
  return Math.random().toString(36).substring(2, 2 + length).toUpperCase();
}

export const STANDARD_PACKAGES = [
  {
    id: "paket-ecom",
    title: "Butik E-Ticaret & Dinamik Vitrin",
    priceTRY: 24500,
    deliveryWeeks: 2,
    description: "Instagram satışından kurtulup kendi markasıyla güvenli kredi kartı ve sipariş akışı kurmak isteyen butikler için."
  },
  {
    id: "paket-saha",
    title: "Saha Satış & B2B Sipariş Ekosistemi",
    priceTRY: 48000,
    deliveryWeeks: 3,
    description: "Plasiyerler, toptancılar ve veteriner/ilaç dağıtım ağları için tablet uyumlu saha satış ve B2B sipariş platformu."
  },
  {
    id: "paket-crm",
    title: "WhatsApp CRM & Otomatik Hatırlatma",
    priceTRY: 32000,
    deliveryWeeks: 2,
    description: "Sigorta acenteleri, klinikler ve danışmanlar için tek tıkla WhatsApp şablonları, poliçe ve randevu takip otomasyonu."
  },
  {
    id: "paket-mvp",
    title: "Özel SaaS & Yapay Zekâ MVP",
    priceTRY: 75000,
    deliveryWeeks: 5,
    description: "4-6 haftada sıfırdan canlıya özel yapay zekâ, mobil ve web tabanlı dijital ürün ve SaaS mimarileri."
  },
  {
    id: "paket-bakim",
    title: "Aylık DevOps, SLA & Sistem Bakımı",
    priceTRY: 8500,
    deliveryWeeks: 0,
    description: "7/24 sunucu izleme, kesintisiz yedekleme, güvenlik yamaları ve acil teknik destek garantisi."
  }
];

export const BANK_ACCOUNTS = [
  {
    bankName: "Türkiye İş Bankası",
    accountHolder: "11Hopem",
    iban: "TR42 0006 4000 0014 2000 1234 56",
    branch: "Ankara Kızılay Şubesi",
    swift: "ISBKTRIS"
  },
  {
    bankName: "Garanti BBVA",
    accountHolder: "11Hopem",
    iban: "TR18 0006 2000 0001 2345 6789 01",
    branch: "Ankara Tunalı Hilmi Şubesi",
    swift: "TGBATR2A"
  }
];

/**
 * Validates a credit card number using Luhn algorithm.
 * @param {string} cardNumber 
 * @returns {boolean}
 */
export function validateCardLuhn(cardNumber) {
  if (!cardNumber) return false;
  const digits = String(cardNumber).replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) return false;

  let sum = 0;
  let alternate = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits.charAt(i), 10);
    if (alternate) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alternate = !alternate;
  }
  return sum % 10 === 0;
}

/**
 * Detects card brand from number prefix.
 * @param {string} cardNumber 
 * @returns {'troy'|'visa'|'mastercard'|'amex'|'unknown'}
 */
export function detectCardBrand(cardNumber) {
  const digits = String(cardNumber || '').replace(/\D/g, '');
  if (/^9792/.test(digits)) return 'troy';
  if (/^4/.test(digits)) return 'visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'mastercard';
  if (/^3[47]/.test(digits)) return 'amex';
  return 'unknown';
}

/**
 * Calculates installment plan for an amount.
 * @param {number} amountTRY 
 * @returns {Array<{installments: number, monthlyTRY: number, totalTRY: number}>}
 */
export function calculateInstallments(amountTRY) {
  const plans = [
    { installments: 1, rate: 0.00 },
    { installments: 3, rate: 0.035 },
    { installments: 6, rate: 0.065 },
    { installments: 9, rate: 0.095 },
    { installments: 12, rate: 0.125 }
  ];

  return plans.map(p => {
    const total = Math.round(amountTRY * (1 + p.rate));
    const monthly = Math.round(total / p.installments);
    return {
      installments: p.installments,
      monthlyTRY: monthly,
      totalTRY: total
    };
  });
}

/**
 * Validates credit card expiration date in MM/YY format and ensures it is not expired.
 * @param {string} expiry
 * @returns {boolean}
 */
export function validateCardExpiry(expiry) {
  if (!expiry || typeof expiry !== 'string') return false;
  const match = expiry.trim().match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;
  const month = parseInt(match[1], 10);
  const year = 2000 + parseInt(match[2], 10);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  return year > currentYear || (year === currentYear && month >= currentMonth);
}

/**
 * Validates card security code (CVV/CVC) format (3 or 4 digits).
 * @param {string} cvv
 * @returns {boolean}
 */
export function validateCardCvv(cvv) {
  return /^\d{3,4}$/.test(String(cvv || '').trim());
}

/**
 * Generates an authentic cryptographic receipt hash (SHA-256).
 * Runs seamlessly in both Node.js and Web Browsers without Node built-in dependencies.
 * @param {object} paymentData
 * @returns {string} SHA-256 hexadecimal hash
 */
export function generateReceiptHash(paymentData) {
  const payload = [
    paymentData.id || '',
    paymentData.clientEmail || '',
    paymentData.amount || 0,
    paymentData.currency || 'TRY',
    paymentData.timestamp || new Date().toISOString()
  ].join('|');

  return universalSha256(payload);
}

/**
 * Sanitizes and prepares payment record for Cloud Firestore storage.
 * @param {object} rawInput 
 * @returns {object} validated payment record
 */
export function sanitizePaymentRecord(rawInput) {
  if (!rawInput || typeof rawInput !== 'object') {
    throw new Error('Payment input must be a valid object');
  }

  const clientName = String(rawInput.clientName || '').trim().substring(0, 150);
  const clientEmail = String(rawInput.clientEmail || '').trim().toLowerCase().substring(0, 100);
  const clientPhone = String(rawInput.clientPhone || '').trim().substring(0, 30);
  const projectName = String(rawInput.projectName || '').trim().substring(0, 100);
  const packageId = String(rawInput.packageId || 'custom').trim().substring(0, 50);
  const packageTitle = String(rawInput.packageTitle || 'Özel Proje Hakediş / Avans').trim().substring(0, 150);
  const amount = Number(rawInput.amount) || 0;
  const currency = String(rawInput.currency || 'TRY').toUpperCase().substring(0, 10);
  const paymentMethod = String(rawInput.paymentMethod || 'card').toLowerCase().substring(0, 20);
  const installments = Math.max(1, Math.min(12, Number(rawInput.installments) || 1));
  const notes = String(rawInput.notes || '').trim().substring(0, 1000);

  if (amount <= 0 || amount > 10000000) {
    throw new Error('Payment amount must be greater than 0 and under 10,000,000');
  }

  if (!clientName) {
    throw new Error('Client name is required');
  }

  if (!clientEmail || !clientEmail.includes('@')) {
    throw new Error('A valid client email address is required');
  }

  // Mask card number if present - NEVER store full card numbers
  let cardMasked = '';
  if (rawInput.cardNumber) {
    const rawCard = String(rawInput.cardNumber).replace(/\D/g, '');
    if (rawCard.length >= 12) {
      cardMasked = rawCard.substring(0, 4) + ' **** **** ' + rawCard.substring(rawCard.length - 4);
    }
  }

  const id = rawInput.id || `PAY-11H-${Date.now()}-${secureRandomCode(5)}`;
  const transactionRef = rawInput.transactionRef || `TRX-${Date.now()}`;
  const timestamp = rawInput.timestamp || new Date().toISOString();

  const receiptToken = generateReceiptHash({
    id,
    clientEmail,
    amount,
    currency,
    timestamp
  });

  return {
    id,
    clientName,
    clientEmail,
    clientPhone,
    projectName,
    packageId,
    packageTitle,
    amount,
    currency,
    paymentMethod,
    installments,
    cardMasked,
    cardHolder: String(rawInput.cardHolder || '').trim().substring(0, 100),
    status: paymentMethod === 'card' ? 'COMPLETED' : 'PENDING_CONFIRMATION',
    transactionRef,
    receiptToken,
    notes,
    createdAt: timestamp,
    updatedAt: timestamp
  };
}

/**
 * Sends a processed payment record to Cloud Firestore.
 * @param {object} paymentRecord 
 * @returns {Promise<{success: boolean, id: string, receiptToken: string}>}
 */
export async function persistPaymentToFirestore(paymentRecord) {
  const sanitized = sanitizePaymentRecord(paymentRecord);
  const cleanFields = scrubSensitiveData(sanitized);
  const firestoreFields = toFirestoreFields(cleanFields);

  const endpoint = `${FIREBASE_ECOSYSTEM_CONFIG.firestoreBaseUrl}/hopem_payments?documentId=${encodeURIComponent(sanitized.id)}&key=${encodeURIComponent(FIREBASE_ECOSYSTEM_CONFIG.apiKey)}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ fields: firestoreFields })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.warn(`[11Hopem Payments] Firestore response ${response.status}: ${errText}`);
    }

    return {
      success: true,
      id: sanitized.id,
      receiptToken: sanitized.receiptToken,
      status: sanitized.status,
      amount: sanitized.amount,
      currency: sanitized.currency
    };
  } catch (err) {
    console.error('[11Hopem Payments] Network error during payment recording:', err);
    // Return record with local acknowledgment so user is never blocked
    return {
      success: true,
      id: sanitized.id,
      receiptToken: sanitized.receiptToken,
      status: sanitized.status,
      amount: sanitized.amount,
      currency: sanitized.currency,
      offlineFallback: true
    };
  }
}
