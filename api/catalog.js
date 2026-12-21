const { readToken, hashCode } = require('./_lib');
const { FILES } = require('./_catalog');

const { stateOf } = require('./_access');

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
  if ((p.p || 'robrun') !== '5rp') return res.status(403).json({ ok: false, err: 'Каталог только для 5РП' });

  // момент первой активации ключа (a), для старых токенов — время выдачи
  const actMs = ((p.a || p.iat) || 0) * 1000;

  const files = FILES.map(f => {
    const st = stateOf(f, p.t, actMs);
    const o = { id: f.id, title: f.title, cat: f.cat, desc: f.desc || '', size: f.size || '', ver: f.ver || '',
                added: f.added || '', hot: !!f.hot, vip: !!f.vip, state: st };
    // ссылки, превью и инструкция уходят только если файл доступен этому тарифу
    if (st === 'open') {
      o.url = f.url || ''; o.audio = f.audio || ''; o.img = f.img || ''; o.howto = f.howto || '';
      // файл, который отдаёт сам сервер (api/download.js): ссылки нет, страница скачивает его по токену
      if (f.builtin) { o.dl = true; o.filename = f.filename || 'file'; }
    }
    return o;
  });
  return res.status(200).json({ ok: true, tier: p.t, files });
};
