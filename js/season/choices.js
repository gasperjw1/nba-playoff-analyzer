// ============================================================
// SEASON CHOICES — what you bet vs what we recommended vs every game
// ============================================================
// Winner picks only, on nights recorded before tip since the tickets began (Nov 8). Backfilled rows
// never count. Every pick is priced the same way, at DraftKings' recorded moneyline, $25 each, so the
// three groups compare like with like (the user's own FanDuel prices stay in "Your bets").
//   you          every moneyline leg the user reported, once a night
//   recommended  every moneyline on a ticket live that night: pitch-2 (from Nov 8), pitch-3 straights
//                (from Nov 16), pitch-4 calls (from Nov 29); a pick on two tickets counts once
//   every        the model's winner pick in every recorded game
// The user's choices, on the recommended picks: took, turned down (on nights they bet), sat out
// (nights in user-nights.js). A night with neither a bet nor a sat-out row is "not reported" and is
// left out of all three groups until the user says. Fixed 2026-12-17 after reading the first 20
// nights, so those nights suggested the idea and only later ones test it. Display only; never a stake size.
//
// Uses (globals): pitch3Tonight, pitch4Tonight, flatProfit.
// ============================================================
const SEASON_CHOICES_SPEC = { version: 'choices-1', frozen: '2026-12-17', firstNight: '2026-11-08', testFrom: '2026-12-17', stake: 25, from: { 'pitch-2': '2026-11-08', 'pitch-3': '2026-11-16', 'pitch-4': '2026-11-29' } };

function _chPick(r, side, ticket) {
  if (!r || typeof r.pMarket !== 'number' || (side === 'home' ? r.mlHome : r.mlAway) == null) return null;
  const home = side === 'home', done = !!(r.result && r.result.homeScore != null);
  return { key: `${r.id}|${side}`, gameId: String(r.id), date: r.date, tip: r.tip, team: home ? r.home : r.away, opp: home ? r.away : r.home, side,
    odds: home ? r.mlHome : r.mlAway, pMarket: home ? r.pMarket : 1 - r.pMarket, tickets: ticket ? [ticket] : [],
    hit: done ? (home ? r.result.homeScore > r.result.awayScore : r.result.awayScore > r.result.homeScore) : null };
}

function _chRecord(list) {
  const g = list.filter(x => x.hit != null), won = g.filter(x => x.hit).length;
  const exp = g.reduce((s, x) => s + x.pMarket, 0), v = g.reduce((s, x) => s + x.pMarket * (1 - x.pMarket), 0);
  const profit = g.reduce((s, x) => s + flatProfit(x.odds, x.hit, SEASON_CHOICES_SPEC.stake), 0), staked = g.length * SEASON_CHOICES_SPEC.stake;
  return { n: g.length, won, open: list.length - g.length, expected: +exp.toFixed(1), z: v ? +((won - exp) / Math.sqrt(v)).toFixed(2) : null,
    staked, profit: +profit.toFixed(2), roi: staked ? +(profit / staked).toFixed(4) : null };
}

// Every moneyline pick on a ticket live that night, once each.
function _chRecommended(rows, byId, pitch2, date) {
  const F = SEASON_CHOICES_SPEC.from, out = new Map();
  const add = (id, side, ticket) => {
    const p = _chPick(byId.get(String(id)), side, ticket);
    if (!p) return;
    if (out.has(p.key)) out.get(p.key).tickets.push(ticket); else out.set(p.key, p);
  };
  if (date >= F['pitch-2']) for (const t of (pitch2 || []).filter(x => x.date === date)) for (const l of (t.ticket && t.ticket.legs) || []) if (l.type === 'ml') add(l.game, l.side, 'pitch-2');
  if (date >= F['pitch-3']) for (const l of pitch3Tonight(rows, date).legs) add(l.gameId, l.side, 'pitch-3');
  if (date >= F['pitch-4']) for (const c of pitch4Tonight(rows, date).calls) add(c.gameId, c.side, 'pitch-4');
  return [...out.values()];
}

function seasonChoices(ledger, bets, legs, pitch2, nightsLog) {
  const S = SEASON_CHOICES_SPEC;
  const rows = (ledger || []).filter(r => r.source !== 'backfill' && r.date >= S.firstNight), byId = new Map(rows.map(r => [String(r.id), r]));
  const mine = new Map(), early = new Set();
  const take = (l) => { const p = _chPick(byId.get(String(l.gameId)), l.side); if (p && !mine.has(p.key)) mine.set(p.key, p); return p; };
  for (const l of legs || []) take(l);
  for (const b of bets || []) for (const l of b.legs) if (l.market === 'moneyline') {
    const p = take(l);
    if (p && b.loggedAt && p.tip && new Date(b.loggedAt) < new Date(p.tip)) early.add(p.key);
  }
  const sat = new Map((nightsLog || []).filter(n => n.choice === 'sat out').map(n => [n.date, n]));
  const G = { you: [], recommended: [], every: [], took: [], turnedDown: [], satOut: [], own: [], early: [] }, nights = [], unreported = [];
  for (const date of [...new Set(rows.map(r => r.date))].sort()) {
    const you = [...mine.values()].filter(p => p.date === date), status = you.length ? 'bet' : sat.has(date) ? 'sat out' : null;
    if (!status) { unreported.push(date); continue; }
    const rec = _chRecommended(rows, byId, pitch2, date), keys = new Set(rec.map(p => p.key));
    const every = rows.filter(r => r.date === date).map(r => _chPick(r, (r.pOursReport != null ? r.pOursReport : r.pOurs) >= 0.5 ? 'home' : 'away')).filter(Boolean);
    const took = rec.filter(p => mine.has(p.key)), left = rec.filter(p => !mine.has(p.key)), own = you.filter(p => !keys.has(p.key));
    G.you.push(...you); G.recommended.push(...rec); G.every.push(...every); G.took.push(...took); G.own.push(...own);
    (status === 'bet' ? G.turnedDown : G.satOut).push(...left);
    G.early.push(...you.filter(p => early.has(p.key)));
    nights.push({ date, status, took, left, own, every: _chRecord(every), log: sat.get(date) || null });
  }
  const records = (pick) => Object.fromEntries(Object.entries(G).map(([k, v]) => [k, _chRecord(v.filter(pick))]));
  return { ...records(() => true), since: records(p => p.date >= S.testFrom), nights, unreported, bet: nights.filter(n => n.status === 'bet').length, satNights: nights.filter(n => n.status === 'sat out').length };
}
