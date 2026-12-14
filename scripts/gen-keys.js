// ROBRUN: KEY_SECRET=... node scripts/gen-keys.js 200        -> keys/base.txt keys/full.txt keys/vip.txt
// 5РП:    KEY_SECRET=... node scripts/gen-keys.js 200 5rp    -> keys/5rp-base.txt keys/5rp-full.txt keys/5rp-vip.txt
// это твой блокнот, в git НЕ коммитить. KEY_SECRET — тот же, что в Vercel (поменяешь — все выданные ключи умрут)
const fs = require('fs');
const { TIERS, PRODUCTS, codeFor } = require('../api/_lib');

const secret = process.env.KEY_SECRET;
if (!secret) { console.error('нет KEY_SECRET'); process.exit(1); }
const n = parseInt(process.argv[2] || '200', 10);
const product = (process.argv[3] || 'robrun').toLowerCase();
if (!PRODUCTS.includes(product)) { console.error('приватка: robrun или 5rp'); process.exit(1); }
if (!(n >= 1 && n <= 1000)) { console.error('N от 1 до 1000'); process.exit(1); }

const prefix = product === 'robrun' ? '' : product + '-';

// ROBRUN проверяется сервером первым, поэтому ключи 5РП не должны совпадать с ключами ROBRUN (до 1000 серийников)
const robrun = new Set();
if (product !== 'robrun') for (const t of TIERS) for (let i = 0; i < 1000; i++) robrun.add(codeFor(secret, t, i, 'robrun'));

const seen = new Set();
fs.mkdirSync('keys', { recursive: true });
for (const t of TIERS) {
  const list = [];
  for (let i = 0; i < n; i++) {
    const c = codeFor(secret, t, i, product);
    if (robrun.has(c)) { console.warn('пропущен ' + t + ' #' + i + ': совпал с ключом ROBRUN (просто не раздавай)'); continue; }
    if (seen.has(c)) { console.error('коллизия ' + c + ', смени KEY_SECRET'); process.exit(1); }
    seen.add(c); list.push(c);
  }
  fs.writeFileSync('keys/' + prefix + t + '.txt', list.join('\n') + '\n');
  console.log(product + ' ' + t + ': ' + list.length + ' -> keys/' + prefix + t + '.txt');
}
console.log('в Vercel: ' + (product === 'robrun' ? 'KEYS_ISSUED' : 'KEYS_ISSUED_5RP') + '=' + n);
