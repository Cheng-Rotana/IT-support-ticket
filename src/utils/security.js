// HelpDesk — Client-Side Security Utilities
// Provides synchronous SHA-256 salted password hashing, brute-force lockout,
// input sanitization (XSS mitigation), password strength scoring, and session integrity.

const LOCKOUT_STORAGE_KEY = 'helpdesk_login_attempts';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 60 * 1000; // 60 seconds
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes inactivity timeout

/**
 * Pure-JS synchronous SHA-256 implementation (FIPS 180-4).
 * Ensures password hashing works identically across HTTP localhost and HTTPS without async race conditions.
 */
function sha256(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }

  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = '';

  const words = [];
  const asciiBitLength = ascii.length * 8;

  let hash = (sha256.h = sha256.h || []);
  let k = (sha256.k = sha256.k || []);
  let primeCounter = k.length;

  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) {
        isComposite[i] = candidate;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  ascii += '\x80';
  while ((ascii.length % 64) - 56) ascii += '\x00';
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    if (j >> 8) return '';
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  const localHash = hash.slice(0, 8);

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = localHash.slice(0);

    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];

      const a = localHash[0];
      const e = localHash[4];
      const temp1 =
        localHash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & localHash[5]) ^ (~e & localHash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);

      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & localHash[1]) ^ (a & localHash[2]) ^ (localHash[1] & localHash[2]));

      localHash.unshift((temp1 + temp2) | 0);
      localHash.pop();
      localHash[4] = (localHash[4] + temp1) | 0;
    }

    for (let i = 0; i < 8; i++) {
      localHash[i] = (localHash[i] + oldHash[i]) | 0;
    }
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (localHash[i] >> (j * 8)) & 255;
      result += (b < 16 ? 0 : '') + b.toString(16);
    }
  }
  return result;
}

function toUtf8Bytes(str) {
  return unescape(encodeURIComponent(String(str)));
}

export function generateSalt(length = 12) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let salt = '';
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) {
      salt += chars[arr[i] % chars.length];
    }
    return salt;
  }
  for (let i = 0; i < length; i++) {
    salt += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return salt;
}

/**
 * Hash a password with a random or provided salt.
 * Output format: `sha256$<salt>$<digest>`
 */
export function hashPassword(plainPassword, existingSalt = null) {
  const salt = existingSalt || generateSalt(12);
  const digest = sha256(toUtf8Bytes(`${salt}:${plainPassword}`));
  return `sha256$${salt}$${digest}`;
}

export function isPasswordHashed(stored) {
  return typeof stored === 'string' && stored.startsWith('sha256$');
}

/**
 * Verify a plaintext password against either a hashed (`sha256$salt$digest`)
 * or legacy plaintext password.
 */
export function verifyPassword(plainPassword, storedPassword) {
  if (!storedPassword || typeof plainPassword !== 'string') return false;
  if (isPasswordHashed(storedPassword)) {
    const parts = storedPassword.split('$');
    if (parts.length !== 3) return false;
    const [, salt, expectedDigest] = parts;
    const actualDigest = sha256(toUtf8Bytes(`${salt}:${plainPassword}`));
    return actualDigest === expectedDigest;
  }
  return storedPassword === plainPassword;
}

/**
 * Sanitize user-provided text to neutralize XSS payloads and dangerous URLs.
 */
export function sanitizeInput(value, maxLength = 2000) {
  if (value === null || value === undefined) return '';
  let text = String(value);
  // Remove script/style/iframe tags and their contents
  text = text.replace(/<\s*(script|iframe|object|embed|style)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '');
  // Strip remaining HTML tags
  text = text.replace(/<\/?[^>]+(>|$)/g, '');
  // Neutralize javascript: / data:text/html protocols
  text = text.replace(/javascript\s*:/gi, '');
  text = text.replace(/data\s*:\s*text\/html/gi, '');
  // Trim and cap length
  return text.trim().slice(0, maxLength);
}

/**
 * Escape a CSV cell value and neutralize CSV/Spreadsheet Formula Injection (CWE-1236).
 */
export function escapeCsvCell(value) {
  let str = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

/**
 * Evaluate password strength for UI meter and policy feedback.
 */
export function evaluatePasswordStrength(password = '') {
  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password)
  };

  let score = 0;
  if (password.length >= 6) score += 1;
  if (checks.length) score += 1;
  if (checks.upper && checks.lower) score += 1;
  if (checks.number) score += 0.5;
  if (checks.symbol) score += 0.5;

  const rounded = Math.min(4, Math.floor(score));
  const meta = [
    { label: 'Too Short', color: '#ef4444' },
    { label: 'Weak', color: '#f97316' },
    { label: 'Fair', color: '#eab308' },
    { label: 'Good', color: '#3b82f6' },
    { label: 'Strong', color: '#10b981' }
  ][rounded];

  return {
    score: rounded,
    label: meta.label,
    color: meta.color,
    checks
  };
}

// ── Brute-Force / Rate-Limiting Helpers ──────────────────────────────────────

function loadAttemptsMap() {
  try {
    const raw = localStorage.getItem(LOCKOUT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAttemptsMap(map) {
  try {
    localStorage.setItem(LOCKOUT_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function getLockoutStatus(email) {
  if (!email) return { locked: false, remainingSeconds: 0, attempts: 0 };
  const key = email.trim().toLowerCase();
  const map = loadAttemptsMap();
  const entry = map[key];
  if (!entry) return { locked: false, remainingSeconds: 0, attempts: 0 };

  const now = Date.now();
  if (entry.lockedUntil && entry.lockedUntil > now) {
    return {
      locked: true,
      remainingSeconds: Math.ceil((entry.lockedUntil - now) / 1000),
      attempts: entry.count || MAX_FAILED_ATTEMPTS
    };
  }

  // Lockout expired
  if (entry.lockedUntil && entry.lockedUntil <= now) {
    delete map[key];
    saveAttemptsMap(map);
    return { locked: false, remainingSeconds: 0, attempts: 0 };
  }

  return { locked: false, remainingSeconds: 0, attempts: entry.count || 0 };
}

export function recordFailedLogin(email) {
  const key = (email || '').trim().toLowerCase();
  if (!key) return { locked: false, remainingAttempts: MAX_FAILED_ATTEMPTS, remainingSeconds: 0 };

  const map = loadAttemptsMap();
  const entry = map[key] || { count: 0, lockedUntil: null };
  entry.count += 1;

  if (entry.count >= MAX_FAILED_ATTEMPTS) {
    entry.lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
    map[key] = entry;
    saveAttemptsMap(map);
    return {
      locked: true,
      remainingAttempts: 0,
      remainingSeconds: Math.ceil(LOCKOUT_DURATION_MS / 1000)
    };
  }

  map[key] = entry;
  saveAttemptsMap(map);
  return {
    locked: false,
    remainingAttempts: MAX_FAILED_ATTEMPTS - entry.count,
    remainingSeconds: 0
  };
}

export function clearFailedLogins(email) {
  const key = (email || '').trim().toLowerCase();
  if (!key) return;
  const map = loadAttemptsMap();
  if (map[key]) {
    delete map[key];
    saveAttemptsMap(map);
  }
}

// ── Session Integrity & Inactivity Timeout ───────────────────────────────────

const SESSION_SECRET_PEPPER = 'HelpDesk_Session_Guard_v2';

export function signSession(userId, issuedAt) {
  return sha256(`${userId}:${issuedAt}:${SESSION_SECRET_PEPPER}`);
}

export function verifySessionSignature(userId, issuedAt, signature) {
  if (!userId || !issuedAt || !signature) return false;
  return signSession(userId, issuedAt) === signature;
}

export function isSessionExpired(lastActivityMs, rememberMe = false) {
  if (rememberMe) return false;
  if (!lastActivityMs) return false;
  return Date.now() - Number(lastActivityMs) > SESSION_TIMEOUT_MS;
}

export { MAX_FAILED_ATTEMPTS, LOCKOUT_DURATION_MS, SESSION_TIMEOUT_MS };
