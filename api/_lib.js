const crypto = require('crypto');

const TIERS = ['base', 'full', 'vip'];
const PRODUCTS = ['robrun', '5rp'];

function eq(a, b) {
  const A = Buffer.from(String(a)), B = Buffer.from(String(b));
  return A.length === B.length && crypto.timingSafeEqual(A, B);
}

// код = 3 цифры serial + 7 цифр MAC(secret, ...). всего 10
// robrun считается как раньше (tier:serial) — уже проданные ключи продолжают работать.
// 5rp — своё пространство (5rp:tier:serial): ключ ROBRUN не откроет 5РП и наоборот.
function mac(secret, tier, serial, product) {
  const pre = product && product !== 'robrun' ? product + ':' : '';
  const h = crypto.createHmac('sha256', secret).update(pre + tier + ':' + serial).digest();
  return String(h.readUIntBE(0, 6) % 1e7).padStart(7, '0');
}

function codeFor(secret, tier, n, product) {
  const s = String(n).padStart(3, '0');
  return s + mac(secret, tier, s, product);
}

// тариф кода внутри одной приватки (product по умолчанию robrun — старая сигнатура не сломана)
function tierOf(secret, code, issued, product) {
  if (!/^\d{10}$/.test(code)) return null;
  const s = code.slice(0, 3), m = code.slice(3);
  if (parseInt(s, 10) >= issued) return null;
  let found = null;
  for (const t of TIERS) if (eq(mac(secret, t, s, product), m)) found = t; // без раннего выхода
  return found;
}

// какая приватка и какой тариф. issuedMap = { robrun: 200, '5rp': 200 }
function identify(secret, code, issuedMap) {
  let found = null;
  for (const p of PRODUCTS) {
    const t = tierOf(secret, code, issuedMap[p] || 0, p);
    if (t && !found) found = { p, t };
  }
  return found;
}

function hashCode(code) {
  return crypto.createHash('sha256').update(code).digest('hex').slice(0, 16);
}

function makeToken(secret, obj) {
  const p = Buffer.from(JSON.stringify(obj)).toString('base64url');
  const s = crypto.createHmac('sha256', secret).update('tok.' + p).digest('base64url');
  return p + '.' + s;
}

function readToken(secret, tok) {
  if (typeof tok !== 'string') return null;
  const [p, s] = tok.split('.');
  if (!p || !s) return null;
  const e = crypto.createHmac('sha256', secret).update('tok.' + p).digest('base64url');
  if (!eq(e, s)) return null;
  try { return JSON.parse(Buffer.from(p, 'base64url').toString()); } catch { return null; }
}

module.exports = { TIERS, PRODUCTS, codeFor, tierOf, identify, hashCode, makeToken, readToken };
