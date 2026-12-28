// Приватный контент приватки — только по действующему токену, под тариф токена.
const { readToken, hashCode } = require('./_lib');
const { stateOf } = require('./_access');
const C = require('./_content');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  const secret = process.env.KEY_SECRET;
  if (!secret) return res.status(500).json({ ok: false, err: 'Сервер не настроен' });

  const revoked = new Set(
    (process.env.REVOKED_CODES || '').split(',').map(s => s.trim()).filter(Boolean).map(hashCode)
  );
  const body = req.body && typeof req.body === 'object' ? req.body : {};

  const p = readToken(secret, body.token);
  if (!p || revoked.has(p.c)) return res.status(401).json({ ok: false, bad: true });

  const product = p.p || 'robrun';
  const actMs = ((p.a || p.iat) || 0) * 1000;
  const data = product === '5rp' ? C.rp5(p.t, actMs, stateOf) : C.robrun(p.t);
  const wm = String(p.c || '').slice(0, 6).toUpperCase(); // ID ключа для водяного знака: по скрину находишь, чей ключ слил
  return res.status(200).json({ ok: true, product, tier: p.t, wm, ...data });
};
