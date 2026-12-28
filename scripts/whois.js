// Кому принадлежит ключ.  KEY_SECRET=... node scripts/whois.js 0178123456
// serial = первые 3 цифры: по нему смотришь у себя в списке продаж, кто купил этот ключ.
const { identify } = require('../api/_lib');
const secret = process.env.KEY_SECRET;
const code = (process.argv[2] || '').trim();
if (!secret || !code) { console.error('KEY_SECRET=... node scripts/whois.js КОД'); process.exit(1); }
const hit = identify(secret, code, { robrun: 1000, '5rp': 1000 });
if (!hit) { console.log('не твой ключ: подделка или другой KEY_SECRET'); process.exit(0); }
console.log('приватка: ' + hit.p + ' | тариф: ' + hit.t + ' | serial: ' + code.slice(0, 3));
console.log('отозвать: добавь код в REVOKED_CODES (Vercel → Settings → Environment Variables) через запятую и сделай Redeploy');
