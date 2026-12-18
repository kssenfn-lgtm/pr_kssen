const { identify, hashCode, makeToken, readToken } = require('./_lib');

// Upstash Redis через REST. Если env не заданы — лимиты и привязка к устройствам выключены.
async function redis(cmds) {
  const u = process.env.UPSTASH_REDIS_REST_URL, t = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!u || !t) return null;
  const r = await fetch(u + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + t },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error('redis ' + r.status);
  return (await r.json()).map(x => x.result);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  const secret = process.env.KEY_SECRET;
  if (!secret) return res.status(500).json({ ok: false, err: 'Сервер не настроен' });

  // сколько ключей выдано на каждую приватку (serial от 0 до N-1)
  const issuedMap = {
    robrun: parseInt(process.env.KEYS_ISSUED || '200', 10),
    '5rp': parseInt(process.env.KEYS_ISSUED_5RP || '200', 10),
  };
  const maxDev = parseInt(process.env.MAX_DEVICES || '2', 10);
  const revoked = new Set(
    (process.env.REVOKED_CODES || '').split(',').map(s => s.trim()).filter(Boolean).map(hashCode)
  );
  const body = req.body && typeof req.body === 'object' ? req.body : {};

  // проверка сохранённого токена при перезагрузке страницы
  if (body.token) {
    const p = readToken(secret, body.token);
    if (!p || revoked.has(p.c)) return res.status(401).json({ ok: false, bad: true });
    return res.status(200).json({ ok: true, tier: p.t, product: p.p || 'robrun' });
  }

  const code = String(body.code || '').trim();
  const dev = String(body.dev || '').slice(0, 64);
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x';

  try {
    // лимит попыток: 10 за 10 минут на IP
    const rl = await redis([['INCR', 'rl:' + ip], ['EXPIRE', 'rl:' + ip, 600]]);
    if (rl && rl[0] > 10) return res.status(429).json({ ok: false, err: 'Слишком много попыток, подожди 10 минут' });

    const hit = identify(secret, code, issuedMap); // { p: приватка, t: тариф }
    if (!hit || revoked.has(hashCode(code))) return res.status(401).json({ ok: false, err: 'Неверный код' });

    // привязка кода к устройствам
    if (dev) {
      const k = 'dev:' + hashCode(code);
      const r = await redis([['SADD', k, dev], ['SCARD', k]]);
      if (r && r[1] > maxDev) {
        await redis([['SREM', k, dev]]);
        return res.status(403).json({ ok: false, err: 'Код уже использован на других устройствах' });
      }
    }

    // момент ПЕРВОЙ активации ключа — от него считается окно «обновления 30 дней». Повторный ввод его не сдвигает.
    // без Redis хранить негде — тогда это просто время текущей выдачи
    let act = Math.floor(Date.now() / 1000);
    const ra = await redis([['SET', 'act:' + hashCode(code), String(act), 'NX'], ['GET', 'act:' + hashCode(code)]]);
    if (ra && ra[1]) act = parseInt(ra[1], 10) || act;

    const token = makeToken(secret, { t: hit.t, p: hit.p, c: hashCode(code), iat: Math.floor(Date.now() / 1000), a: act });
    return res.status(200).json({ ok: true, tier: hit.t, product: hit.p, token });
  } catch (e) {
    return res.status(500).json({ ok: false, err: 'Ошибка сервера, попробуй ещё раз' });
  }
};
