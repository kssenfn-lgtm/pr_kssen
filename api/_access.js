// Доступ к файлам по тарифу. Общий для catalog.js и download.js.
const UPDATE_DAYS = parseInt(process.env.UPDATE_DAYS || '30', 10);

// open — доступно · full — нужен «Полный» · expired — окно обновлений «Полного» закончилось · vip — только VIP
function stateOf(f, tier, actMs) {
  if (f.vip && tier !== 'vip') return 'vip';
  if (tier === 'vip') return 'open';
  const t = Date.parse(f.added);
  const added = isNaN(t) ? 0 : t;
  if (added <= actMs) return 'open';
  if (tier === 'full') return added <= actMs + UPDATE_DAYS * 864e5 ? 'open' : 'expired';
  return 'full';
}

module.exports = { UPDATE_DAYS, stateOf };
