// ============================================================
// NIGHT-BEFORE PRICE TEST — spec night-1 (NIGHT_SPEC.md)
// ============================================================
// Is our number worth more against the price the night before than it is by
// game time? `./season-daily.sh --night` (record-night.js) writes one row per
// game between 8:00 PM ET the evening before and 10:00 AM ET on game day, once
// every earlier game is final: our chance with the latest official injury
// report, and DraftKings' price at that moment. A row is never replaced.
// Three bets are followed at $25 each, always at the recorded price:
//   fav2    the market's favourite, when we rate it 2+ points higher
//   upset8  the market's underdog, when we pick it to win and rate it 8+ higher
//   road8   the road team, when we rate it 8+ points higher
// A test, not a recommendation. Never read by the engine, the picks or the tickets.
// Needs morningEtParts and _morningLogit (morning.js), flatProfit (flat.js).
// ============================================================
const SEASON_NIGHT_SPEC = { version: 'night-1', frozen: '2026-12-27', firstNight: '2026-12-27', window: { from: 20 * 60, to: 10 * 60 }, stake: 25, busy: 9,
  clip: [0.01, 0.99], minN: 30, retireCheckAt: 300, holdT: 2,
  rules: [
    { id: 'fav2', name: 'Favourites we rate 2+ points higher', gap: 0.02, readAt: 150 },
    { id: 'upset8', name: 'Upset picks we rate 8+ points higher', gap: 0.08, readAt: 50 },
    { id: 'road8', name: 'Road teams we rate 8+ points higher', gap: 0.08, readAt: 50 },
  ] };

const _nightMl = (a) => typeof a === 'number' && isFinite(a) && Math.abs(a) >= 100;

// The home team's fair chance, taking the book's cut out with the power method (the research's yardstick).
function nightFair(mlHome, mlAway) {
  if (!_nightMl(mlHome) || !_nightMl(mlAway)) return null;
  const imp = (a) => (a > 0 ? 100 / (a + 100) : -a / (-a + 100)), x = imp(mlHome), y = imp(mlAway);
  let lo = 0.3, hi = 5;
  for (let i = 0; i < 80; i++) { const k = (lo + hi) / 2; if (x ** k + y ** k > 1) lo = k; else hi = k; }
  return x ** ((lo + hi) / 2);
}

// The game date a run at `when` records: tomorrow's from 8 PM ET, today's before 10 AM ET, else null.
function seasonNightTarget(when) {
  const et = morningEtParts(when), W = SEASON_NIGHT_SPEC.window;
  if (et.min < W.to) return et.ymd;
  if (et.min < W.from) return null;
  const d = new Date(et.ymd + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

// One game's row. g: { id, date, tip, home, away }; p: { pHome, report, engine }; pc: adaptEspnPickcenter's reply.
function buildNightEntry(g, p, pc, now, slate) {
  const r4 = (x) => (typeof x === 'number' && isFinite(x) ? +x.toFixed(4) : null);
  const fair = pc ? nightFair(pc.mlHome, pc.mlAway) : null, open = pc && pc.open ? nightFair(pc.open.mlHome, pc.open.mlAway) : null;
  if (fair == null || !p || r4(p.pHome) == null) return null;
  return { id: String(g.id), date: g.date, tip: g.tip, home: g.home, away: g.away, spec: SEASON_NIGHT_SPEC.version, recordedAt: new Date(now).toISOString(), slate,
    ours: { pHome: r4(p.pHome), report: p.report || null, engine: p.engine || null },
    market: { book: pc.book || 'DraftKings', mlHome: pc.mlHome, mlAway: pc.mlAway, pHome: r4(fair), open: open == null ? null : { mlHome: pc.open.mlHome, mlAway: pc.open.mlAway, pHome: r4(open) } },
    result: null, close: null };
}

function mergeNightEntries(rows, entries, now) {
  let added = 0, kept = 0, late = 0, outside = 0;
  for (const e of entries) {
    if (seasonNightTarget(now) !== e.date) { outside++; continue; }
    if (rows.some(r => r.id === e.id)) { kept++; continue; }
    if (!e.tip || new Date(e.tip) <= new Date(now)) { late++; continue; }
    rows.push(e); added++;
  }
  return { added, kept, late, outside };
}

// Results and DraftKings' close, from the season ledger's row or the backfill's for the same game. → rows changed.
function settleNightRows(rows, sources) {
  const byId = new Map();
  for (const s of sources || []) for (const r of s || []) if (r.result && r.result.homeScore != null && !byId.has(String(r.id))) byId.set(String(r.id), r);
  let changed = 0;
  for (const r of rows) {
    const L = byId.get(r.id);
    if (!L) continue;
    let did = false;
    if (!r.result) { r.result = { homeScore: L.result.homeScore, awayScore: L.result.awayScore }; did = true; }
    const fair = L.close ? nightFair(L.close.mlHome, L.close.mlAway) : null;
    if (!r.close && fair != null) { r.close = { mlHome: L.close.mlHome, mlAway: L.close.mlAway, pHome: +fair.toFixed(4) }; did = true; }
    if (did) changed++;
  }
  return changed;
}

// The bets one row makes: [{ rule, side, team, opp, odds, p, pMarket, gap, hit, move, moved }]
// move: the close minus the recorded price, toward our side. moved: the recorded price minus the open, same direction.
function nightBets(r) {
  const out = [], home = r.result && r.result.homeScore != null ? r.result.homeScore > r.result.awayScore : null;
  for (const side of ['home', 'away']) {
    const at = (x) => (x == null ? null : side === 'home' ? x : 1 - x), p = at(r.ours.pHome), m = at(r.market.pHome), gap = +(p - m).toFixed(4);
    const base = { id: r.id, date: r.date, side, team: r[side], opp: side === 'home' ? r.away : r.home, odds: side === 'home' ? r.market.mlHome : r.market.mlAway, p, pMarket: m, gap,
      hit: home == null ? null : (side === 'home') === home, move: r.close ? +(at(r.close.pHome) - m).toFixed(4) : null, moved: r.market.open ? +(m - at(r.market.open.pHome)).toFixed(4) : null };
    for (const R of SEASON_NIGHT_SPEC.rules) {
      const fits = R.id === 'fav2' ? m > 0.5 : R.id === 'upset8' ? p > 0.5 && m < 0.5 : side === 'away';
      if (fits && gap >= R.gap) out.push({ rule: R.id, ...base });
    }
  }
  return out;
}

function _nightTally(bets) {
  const S = SEASON_NIGHT_SPEC, g = bets.filter(b => b.hit != null), n = g.length, won = g.filter(b => b.hit).length;
  const exp = g.reduce((s, b) => s + b.pMarket, 0), v = g.reduce((s, b) => s + b.pMarket * (1 - b.pMarket), 0), pr = g.map(b => flatProfit(b.odds, b.hit, S.stake)), profit = pr.reduce((s, x) => s + x, 0);
  const m = n ? profit / n : null, se = n > 1 ? Math.sqrt(pr.reduce((s, x) => s + (x - m) ** 2, 0) / (n - 1) / n) : null, mv = g.filter(b => b.move != null);
  return { n, won, open: bets.length - n, expected: +exp.toFixed(1), z: v ? +((won - exp) / Math.sqrt(v)).toFixed(2) : null, staked: n * S.stake, profit: +profit.toFixed(2),
    roi: n ? +(profit / (n * S.stake)).toFixed(4) : null, roiSe: se == null ? null : +(se / S.stake).toFixed(4), move: mv.length ? +(mv.reduce((s, b) => s + b.move, 0) / mv.length).toFixed(4) : null };
}

// The record (NIGHT_SPEC.md "Judged").
function seasonNightRecord(rows) {
  const S = SEASON_NIGHT_SPEC, clip = (p) => Math.min(S.clip[1], Math.max(S.clip[0], p)), lg = (p) => Math.log(clip(p) / (1 - clip(p)));
  const live = (rows || []).filter(r => r.spec === S.version && r.date >= S.firstNight && seasonNightTarget(r.recordedAt) === r.date && new Date(r.recordedAt) < new Date(r.tip));
  const done = live.filter(r => r.result && r.result.homeScore != null), n = done.length, y = done.map(r => (r.result.homeScore > r.result.awayScore ? 1 : 0));
  const fit = n >= S.minN ? _morningLogit(done.map(r => { const lm = lg(r.market.pHome); return [1, lm, lg(r.ours.pHome) - lm]; }), y) : null;
  const weight = fit ? { coef: +fit.beta[2].toFixed(3), se: +fit.se[2].toFixed(3), t: +(fit.beta[2] / fit.se[2]).toFixed(2) } : null;
  const bets = live.flatMap(nightBets), busyRow = (b) => { const r = live.find(x => x.id === b.id); return r.slate >= S.busy; };
  const rules = S.rules.map(R => {
    const mine = bets.filter(b => b.rule === R.id), t = _nightTally(mine);
    const read = t.n < R.readAt ? `${t.n} of ${R.readAt} graded` : t.z >= 2 && t.profit > 0 ? 'KEEP' : t.z <= 0 ? 'DROP' : 'keep logging';
    return { id: R.id, name: R.name, readAt: R.readAt, ...t, read, busy: _nightTally(mine.filter(busyRow)), quiet: _nightTally(mine.filter(b => !busyRow(b))) };
  });
  const picks = (get) => done.filter((r, i) => (get(r) >= 0.5) === (y[i] === 1)).length, br = (get) => (n ? +(done.reduce((s, r, i) => s + (get(r) - y[i]) ** 2, 0) / n).toFixed(4) : null);
  const mv = done.filter(r => r.market.open && r.close); let sxy = 0, sxx = 0;
  for (const r of mv) { const d = lg(r.close.pHome) - lg(r.market.open.pHome); sxy += d * (lg(r.market.pHome) - lg(r.market.open.pHome)); sxx += d * d; }
  const read = n < S.minN ? `${n} of ${S.minN} games needed for a first look` : !weight ? 'could not fit'
    : n >= S.retireCheckAt && weight.coef <= 0 ? 'RETIRE: our number adds nothing to this price' : `keep logging (retire check at ${S.retireCheckAt} games; holds at the end of the season only at t ≥ ${S.holdT})`;
  return { n, open: live.length - n, nights: new Set(live.map(r => r.date)).size, weight, read, rules, bets, winners: { ours: picks(r => r.ours.pHome), market: picks(r => r.market.pHome) },
    brier: { ours: br(r => r.ours.pHome), market: br(r => r.market.pHome) }, moved: { n: mv.length, share: sxx > 0 ? +(sxy / sxx).toFixed(2) : null } };
}
