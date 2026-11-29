// ============================================================
// MODEL UPSET CALLS — spec pitch-4 (PITCH4_SPEC.md, frozen 2026-11-29)
// ============================================================
// From each night's ledger rows (recorded before tip): every game where the recorded model
// (pOursReport, else pOurs) makes the market's underdog the favourite by 8+ points of win chance.
// $25 straight on that team at the recorded price; AVOID calls bet and tagged; the same rule on
// pOursClean (2025-26 ratings) as a shadow. Read at 100 calls. Never a stake size.
//
// Uses (globals): _flatMl, flatProfit (flat.js), _noVigHome (trust.js).
// ============================================================
const SEASON_PITCH4_SPEC = { version: 'pitch-4', frozen: '2026-11-29', firstNight: '2026-11-29', minGap: 0.08, stake: 25, readAt: 100, extendTo: 200 };

const _p4Model = (r) => (r.pOursReport != null ? r.pOursReport : r.pOurs);
const _p4Shadow = (r) => r.pOursClean;

// One row → its upset call under a model getter, or null.
function pitch4Call(r, get) {
  const S = SEASON_PITCH4_SPEC, p = r ? (get || _p4Model)(r) : null;
  if (p == null || r.pMarket == null || !_flatMl(r.mlHome) || !_flatMl(r.mlAway)) return null;
  const homeDog = r.pMarket < 0.5, pModel = homeDog ? p : 1 - p, pMarket = homeDog ? r.pMarket : 1 - r.pMarket;
  if (!(pModel > 0.5) || pModel - pMarket < S.minGap - 1e-9) return null;
  const side = homeDog ? 'home' : 'away', c = r.close || {};
  const pClose = _flatMl(c.mlHome) && _flatMl(c.mlAway) ? (homeDog ? _noVigHome(c.mlHome, c.mlAway) : 1 - _noVigHome(c.mlHome, c.mlAway)) : null;
  const hit = !r.result || r.result.homeScore == null ? null : homeDog ? r.result.homeScore > r.result.awayScore : r.result.awayScore > r.result.homeScore;
  return { date: r.date, gameId: String(r.id), matchup: `${r.away} @ ${r.home}`, tip: r.tip || null, team: homeDog ? r.home : r.away, opp: homeDog ? r.away : r.home, side,
    odds: homeDog ? r.mlHome : r.mlAway, pModel: +pModel.toFixed(4), pMarket: +pMarket.toFixed(4), gap: +(pModel - pMarket).toFixed(4),
    rule: r.trust && r.trust.rule ? r.trust.rule : null, avoid: !!(r.trust && r.trust.rule === 'AVOID'), pClose: pClose == null ? null : +pClose.toFixed(4), hit };
}

// A night's calls (primary and shadow) from the rows recorded for it.
function pitch4Tonight(rows, date) {
  const day = (rows || []).filter(r => r.date === date);
  return { calls: day.map(r => pitch4Call(r, _p4Model)).filter(Boolean), shadow: day.map(r => pitch4Call(r, _p4Shadow)).filter(Boolean) };
}

// A record for a list of calls: against the market, at the price, line movement.
function _p4Record(calls) {
  const S = SEASON_PITCH4_SPEC, g = calls.filter(c => c.hit != null);
  const won = g.filter(c => c.hit).length, exp = g.reduce((s, c) => s + c.pMarket, 0), v = g.reduce((s, c) => s + c.pMarket * (1 - c.pMarket), 0);
  const prof = g.map(c => flatProfit(c.odds, c.hit, S.stake)), profit = prof.reduce((s, x) => s + x, 0);
  const m = g.length ? profit / g.length : null, se = g.length > 1 ? Math.sqrt(prof.reduce((s, x) => s + (x - m) ** 2, 0) / (g.length - 1) / g.length) : null;
  const mv = calls.filter(c => c.pClose != null).map(c => c.pClose - c.pMarket), mm = mv.length ? mv.reduce((s, x) => s + x, 0) / mv.length : null;
  return { n: g.length, open: calls.length - g.length, won, expected: +exp.toFixed(2), z: v ? +((won - exp) / Math.sqrt(v)).toFixed(2) : null,
    staked: g.length * S.stake, profit: +profit.toFixed(2), roi: g.length ? +(profit / (g.length * S.stake)).toFixed(4) : null, roiSe: se == null ? null : +(se / S.stake).toFixed(4),
    move: { n: mv.length, mean: mm == null ? null : +mm.toFixed(4) } };
}

// The record for the page and --settle, from firstNight: primary, its AVOID split, the shadow, and the read.
function seasonPitch4Summary(rows, opts) {
  const S = SEASON_PITCH4_SPEC, from = (opts && opts.from) || S.firstNight;
  const live = (rows || []).filter(r => r.date >= from && r.source !== 'backfill');
  const calls = live.map(r => pitch4Call(r, _p4Model)).filter(Boolean), shadow = live.map(r => pitch4Call(r, _p4Shadow)).filter(Boolean);
  const rec = _p4Record(calls);
  const read = rec.n < S.readAt ? `${rec.n} of ${S.readAt} graded calls`
    : rec.z != null && rec.z >= 2 && rec.profit > 0 ? 'KEEP: beat the market (z ≥ 2) and profit at the recorded prices'
      : rec.z != null && rec.z <= 0 ? 'RETIRE: no better than the market'
        : rec.n < S.extendTo ? `keep logging to ${S.extendTo}` : 'RETIRE: no clear edge by 200 calls';
  return { calls, all: rec, avoid: _p4Record(calls.filter(c => c.avoid)), clean: _p4Record(calls.filter(c => !c.avoid)), shadow: _p4Record(shadow), read };
}
