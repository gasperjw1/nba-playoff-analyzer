// ============================================================
// NIGHT-BEFORE PARLAY — spec pitch-5 (PITCH5_SPEC.md, frozen 2026-12-27)
// ============================================================
// One 2-leg moneyline parlay a night, built only from the night-before rows
// (night-1): the market's favourites that we rate 2+ points higher, and of
// those the two we think likeliest to win. Priced at the night-before price.
// Fewer than two such favourites, or no night-before rows: no parlay.
// The ledger's midday price for the same legs is carried along for comparison.
// A tracked rule, not a recommendation. Never a stake size.
//
// Uses (globals): nightBets, seasonNightTarget, SEASON_NIGHT_SPEC (night.js), parlayDecimal,
// parlayAmerican (parlay.js), flatProfit, _flatMl (flat.js).
// ============================================================
const SEASON_PITCH5_SPEC = { version: 'pitch-5', frozen: '2026-12-27', firstNight: '2026-12-27', rule: 'fav2', legs: 2, stake: 25, readAt: 50, extendTo: 150 };

const _p5Am = (legs, get) => (legs.every(l => _flatMl(get(l))) ? parlayAmerican(legs.reduce((s, l) => s * parlayDecimal(get(l)), 1)) : null);

// A night's parlay from its night-before rows, or { date, status: 'none', reason }. Only the night's first
// run counts, so a price that turns up later can't change a parlay already made.
function pitch5Ticket(nightRows, date, ledgerRows) {
  const S = SEASON_PITCH5_SPEC;
  const mine = (nightRows || []).filter(r => r.date === date && r.spec === SEASON_NIGHT_SPEC.version && seasonNightTarget(r.recordedAt) === date && new Date(r.recordedAt) < new Date(r.tip));
  if (date < S.firstNight || !mine.length) return { date, status: 'none', reason: 'no night-before prices were saved' };
  const first = mine.map(r => r.recordedAt).sort()[0];
  const pool = mine.filter(r => r.recordedAt === first).flatMap(r => nightBets(r).filter(b => b.rule === S.rule).map(b => ({ ...b, tip: r.tip, matchup: `${r.away} @ ${r.home}` })));
  if (pool.length < S.legs) return { date, status: 'none', reason: `${pool.length ? 'only one favourite' : 'no favourite'} we rate 2+ points higher` };
  const byId = new Map((ledgerRows || []).filter(r => r.date === date).map(r => [String(r.id), r]));
  const legs = pool.sort((a, b) => b.p - a.p || b.gap - a.gap || (a.id < b.id ? -1 : 1)).slice(0, S.legs).map(l => {
    const r = byId.get(l.id);
    return { ...l, later: r && r.source !== 'backfill' ? (l.side === 'home' ? r.mlHome : r.mlAway) : null };
  });
  const prod = (get) => +legs.reduce((s, l) => s * get(l), 1).toFixed(4);
  return { date, status: 'pitched', recordedAt: first, legs, odds: _p5Am(legs, l => l.odds), later: _p5Am(legs, l => l.later), pModel: prod(l => l.p), pMarket: prod(l => l.pMarket),
    hit: legs.some(l => l.hit === false) ? false : legs.every(l => l.hit === true) ? true : null };
}

// The record: parlays at the night-before price, the same parlays at the midday price, and the read.
function seasonPitch5Summary(nightRows, ledgerRows) {
  const S = SEASON_PITCH5_SPEC, dates = [...new Set((nightRows || []).map(r => r.date))].filter(d => d >= S.firstNight).sort();
  const nights = dates.map(d => pitch5Ticket(nightRows, d, ledgerRows)), tickets = nights.filter(t => t.status === 'pitched'), g = tickets.filter(t => t.hit != null);
  const money = (list, get) => { const p = list.filter(t => get(t) != null).map(t => flatProfit(get(t), t.hit, S.stake)); return { n: p.length, profit: +p.reduce((s, x) => s + x, 0).toFixed(2), roi: p.length ? +(p.reduce((s, x) => s + x, 0) / (p.length * S.stake)).toFixed(4) : null }; };
  const won = g.filter(t => t.hit).length, exp = g.reduce((s, t) => s + t.pMarket, 0), v = g.reduce((s, t) => s + t.pMarket * (1 - t.pMarket), 0);
  const z = v ? +((won - exp) / Math.sqrt(v)).toFixed(2) : null, night = money(g, t => t.odds);
  const read = g.length < S.readAt ? `${g.length} of ${S.readAt} graded parlays` : z >= 2 && night.profit > 0 ? 'KEEP' : z <= 0 ? 'DROP' : g.length < S.extendTo ? `keep logging to ${S.extendTo}` : 'DROP: no clear edge';
  // Both prices on the parlays that have both, so the two totals compare the same bets.
  const both = g.filter(t => t.later != null);
  return { tickets, nights: nights.length, n: g.length, won, open: tickets.length - g.length, expected: +exp.toFixed(1), z, ...{ profit: night.profit, roi: night.roi }, compare: { n: both.length, night: money(both, t => t.odds).profit, later: money(both, t => t.later).profit }, read };
}
