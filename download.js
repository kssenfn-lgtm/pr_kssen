const { readToken, hashCode } = require('./_lib');
const { FILES } = require('./_catalog');
const { stateOf } = require('./_access');
const BUILTIN = require('./_builtin');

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
  if ((p.p || 'robrun') !== '5rp') return res.status(403).json({ ok: false, err: 'Только для 5РП' });

  const f = FILES.find(x => x.id === String(body.id || ''));
  if (!f || !f.builtin || typeof BUILTIN[f.builtin] !== 'string') return res.status(404).json({ ok: false, err: 'Файл не найден' });

  const actMs = ((p.a || p.iat) || 0) * 1000;
  if (stateOf(f, p.t, actMs) !== 'open') return res.status(403).json({ ok: false, err: 'Файл недоступен на твоём тарифе' });

  const text = BUILTIN[f.builtin].replace(/\r?\n/g, '\r\n'); // .bat — с Windows-переносами
  const name = String(f.filename || 'file').replace(/[^\w.\-]/g, '_');
  res.setHeader('Content-Type', 'application/octet-stream');
  res.setHeader('Content-Disposition', 'attachment; filename="' + name + '"');
  return res.status(200).send(Buffer.from(text, 'utf8'));
};
