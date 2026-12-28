// По ID с водяного знака (или началу хеша из Upstash dev:/act:) находит код ключа.
// KEY_SECRET=... node scripts/find-key.js A3F9C2
const { TIERS, PRODUCTS, codeFor, hashCode } = require('../api/_lib');
const secret = process.env.KEY_SECRET;
const q = (process.argv[2] || '').trim().toLowerCase();
if (!secret || !q) { console.error('KEY_SECRET=... node scripts/find-key.js ID'); process.exit(1); }
let found = 0;
for (const p of PRODUCTS) for (const t of TIERS) for (let i = 0; i < 1000; i++) {
  const code = codeFor(secret, t, i, p);
  if (hashCode(code).startsWith(q)) {
    found++;
    console.log('код: ' + code + ' | приватка: ' + p + ' | тариф: ' + t + ' | serial: ' + String(i).padStart(3, '0'));
  }
}
if (!found) console.log('не нашёл: другой KEY_SECRET или ключ выдан выше serial 999');
else console.log('отозвать: впиши код в REVOKED_CODES (через запятую) и сделай Redeploy в Vercel');
