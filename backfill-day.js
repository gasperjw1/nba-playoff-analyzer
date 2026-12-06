#!/usr/bin/env node
// ============================================================
// backfill-day.js — rebuild the games the daily record missed
// ============================================================
// For any finished game with no row in season-ledger.js (the record never ran, or ran after
// tip) and none yet in season-backfill.js: the leak-free replay's prediction (replay-season.js,
// engine frozen to its spec), with box scores from before the day and the official injury
// report published 60+ minutes before tip; DraftKings' close as the price; the final attached.
// The night's tickets are rebuilt by the frozen ticket code over the missed games, "recorded"
// one hour before the first of them: pitch-3 straights and pair, pitch-4 upset calls and
// flat-1. pitch-1 (props) and pitch-2 need the feed's slate, so they are not rebuilt here.
//
// Display only: rows land in season-backfill.js tagged "backfill", which no live score,
// ticket record or tracker reads. Same method as the Nov 19–25 and Nov 28 backfills.
//
//   node backfill-day.js                   missed games over the last 7 days (ET), print only
//   node backfill-day.js --write           ... and add them to js/season/data/season-backfill.js
//   node backfill-day.js 2026-12-04 [...]  only these dates
//   [--days N]                             look back N days instead of 7
//
// season-daily.sh runs `--write` after each settle, so a skipped day is filled in the next time
// the routine runs. Never reads the feed, the snapshot or the ledger's predictions: the ledger is
// read only for which game ids were recorded.
// ============================================================
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const replay = require('./replay-season.js');

const ROOT = __dirname;
const BF = path.join(ROOT, 'js/season/data/season-backfill.js');
const LEDGER = path.join(ROOT, 'js/season/data/season-ledger.js');
const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const opt = (f, d) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : d; };
const pct = (p) => (p == null ? '—' : (100 * p).toFixed(1) + '%');
const todayEt = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());

function loadGlobals(files, names) {
  const ctx = vm.createContext({ console, Math, Array, Object, Set, Map, JSON, parseInt, parseFloat, isNaN, isFinite, Boolean, Number, String, RegExp, Date, Error, Intl });
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^(const|let) /gm, 'var '), ctx, { filename: f });
  return names ? Object.fromEntries(names.map(n => [n, ctx[n]])) : ctx;
}

// Ticket code, frozen as committed (same files the record path loads).
function ticketContext() {
  return loadGlobals(['data/season-constants', 'data/player-priors', 'data/chemistry-fit', 'data/aging-fit', 'data/team-ratings', 'adapters', 'engine', 'props', 'ensemble',
    'trust', 'ledger', 'replay-core', 'parlay', 'flat', 'pitch3', 'pitch4'].map(f => `js/season/${f}.js`));
}

// Game ids already covered: recorded before tip (ledger) or already backfilled.
function covered() {
  const { SEASON_LEDGER: L, SEASON_BACKFILL: B } = loadGlobals(['js/season/data/season-ledger.js', 'js/season/data/season-backfill.js'], ['SEASON_LEDGER', 'SEASON_BACKFILL']);
  return { ledger: new Set(L.map(r => String(r.id))), backfill: new Set(((B && B.rows) || []).map(r => String(r.id))), B };
}

// Backfill rows in the season-backfill.js shape (as the Nov builder wrote them).
function backfillRow(rctx, store, p, recordedAt) {
  const g = store.regGames.find(x => x.id === p.id), m = (g && g.market) || {};
  const pMarket = m.mlHome != null && m.mlAway != null ? +rctx.noVigHomeProb(m.mlHome, m.mlAway).toFixed(4) : null;
  const t = m.mlHome != null ? rctx.seasonTrustCheck({ pHome: p.pHome, margin: p.margin }, { mlHome: m.mlHome, mlAway: m.mlAway, spreadHome: m.spreadHome }, p.comps) : null;
  const pr = +p.pHome.toFixed(4);
  return {
    id: String(p.id), date: p.date, tip: p.tip, home: p.home, away: p.away,
    pOurs: null, marginOurs: null, pOursClean: pr, marginOursClean: p.margin, totalOurs: p.total, pOursReport: pr,
    pOursMorning: p.morning ? +p.morning.pHome.toFixed(4) : null, pOursEve: p.eve ? +p.eve.pHome.toFixed(4) : null,
    pMarket, mlHome: m.mlHome ?? null, mlAway: m.mlAway ?? null, spreadHome: m.spreadHome ?? null, totalMarket: m.total ?? null, book: 'DraftKings',
    trust: t ? { side: t.side, edge: t.edge, driver: t.driver, rule: t.rule } : null, pWalk: null, walkNote: null,
    source: 'backfill', engine: replay.SPEC.engine, replaySpec: replay.SPEC.version, recordedAt, report: p.provenance.report,
    result: g && g.homeScore != null ? { homeScore: g.homeScore, awayScore: g.awayScore } : null,
    close: m.mlHome != null ? { mlHome: m.mlHome, mlAway: m.mlAway, spreadHome: m.spreadHome ?? null, total: m.total ?? null, book: 'DraftKings', open: m.open || null } : null,
  };
}

// "Nov 19–25, Nov 28, Dec 1, Dec 4" from the backfilled dates.
function dateRanges(dates) {
  const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ds = [...new Set(dates)].sort(), out = [];
  for (let i = 0; i < ds.length; i++) {
    let j = i;
    while (j + 1 < ds.length && replay.addDays(ds[j], 1) === ds[j + 1]) j++;
    const a = ds[i].split('-'), b = ds[j].split('-');
    const s = `${mon[+a[1] - 1]} ${+a[2]}`;
    out.push(i === j ? s : a[1] === b[1] ? `${s}–${+b[2]}` : `${s}–${mon[+b[1] - 1]} ${+b[2]}`);
    i = j;
  }
  return out.join(', ');
}

// Totals over every backfilled night, the same way as the earlier builders.
function summarize(C, B) {
  const t = { floor: { n: 0, won: 0 }, edge: { n: 0, won: 0, units: 0 }, fav: { n: 0, won: 0, units: 0 }, p3: [], p3pairs: [], flat: [] };
  for (const n of B.nights) {
    for (const k of n.pitch1 || []) if (k.status === 'pitched' && k.result) { const s = t[k.recipe]; s.n++; if (k.result.outcome === 'win') s.won++; if (k.recipe === 'edge' && k.result.units != null) s.units += k.result.units; }
    if (n.pitch2 && n.pitch2.result) { t.fav.n++; if (n.pitch2.result.outcome === 'win') t.fav.won++; t.fav.units += n.pitch2.result.units; }
    if (n.pitch3) { t.p3.push(...n.pitch3.legs); if (n.pitch3.pair) t.p3pairs.push(n.pitch3.pair); }
    t.flat.push(...(n.flat || []));
  }
  return { floor: t.floor, edge: { ...t.edge, units: +t.edge.units.toFixed(2) }, favourites: { ...t.fav, units: +t.fav.units.toFixed(2) },
    pitch3Straights: C.flatRecord(t.p3.map(l => ({ odds: l.odds, hit: l.hit }))), pitch3Pairs: C.flatRecord(t.p3pairs.map(p => ({ odds: p.odds, hit: p.hit }))),
    flat: C.flatRecord(t.flat.map(b => ({ odds: b.odds, hit: b.hit }))) };
}

const METHOD_AUTO = ' Nights with night.method "replay-auto" (backfill-day.js, from 2026-12-05): the same replay-9 method for any finished game the record missed, added on the next daily run; tickets over the missed games only — pitch-3, pitch-4 and flat-1 (pitch-1 and pitch-2 need the feed\'s slate and are not rebuilt).';

function writeBackfill(B, C) {
  const dates = B.nights.map(n => n.date);
  B.from = dates.reduce((a, b) => (a < b ? a : b));
  B.to = dates.reduce((a, b) => (a > b ? a : b));
  B.generatedAt = new Date().toISOString();
  B.note = `Reconstructed after the fact for the games the daily record did not record before tip (${dateRanges(dates)}). Display only: no live score, ticket record or tracker counts these rows.`;
  // One copy of each method sentence (earlier re-runs appended the Dec 1 sentence more than once).
  const parts = B.method.split(/(?= Dec 1 \(night\.method "snapshot"\))| (?=Nights with night\.method "replay-auto")/);
  B.method = [...new Set(parts.map(s => s.trim()))].filter(s => !s.startsWith('Nights with night.method "replay-auto"')).join(' ') + METHOD_AUTO;
  B.summary = summarize(C, B);
  const header = `// ============================================================
// SEASON BACKFILL — the games the daily record did not record before tip (${dateRanges(dates)})
// ============================================================
// Nov 19–25 and Nov 28 written by one-off scripts (2026-11-26, 2026-11-29); Dec 1 from the 6:04 PM
// snapshot as a 6:05 PM run (2026-12-02); Nov 30, Dec 4 and later by backfill-day.js (from 2026-12-05,
// run after each settle).
// Reconstructed AFTER the games, with each night's tickets rebuilt by the frozen ticket code and
// graded. Shown on the results page tagged "Backfilled"; never counted in any live score, ticket
// record or tracker (those read season-ledger.js and the pitch ledgers only).
// Do not hand-edit.
// ============================================================
`;
  fs.writeFileSync(BF, header + 'const SEASON_BACKFILL = ' + JSON.stringify(B, null, 1) + ';\n');
}

async function main() {
  const yesterday = replay.addDays(todayEt(), -1);
  const explicit = args.filter(a => /^\d{4}-\d{2}-\d{2}$/.test(a));
  const back = +opt('--days', 7);
  const dates = explicit.length ? explicit.sort() : replay.days(replay.addDays(yesterday, -(back - 1)), yesterday);
  if (dates.some(d => d > yesterday)) { console.error(`backfill: ${dates.filter(d => d > yesterday).join(', ')} not over yet (last backfillable day ${yesterday})`); process.exit(1); }
  if (dates[0] < replay.SPEC.firstDay) { console.error(`backfill: the replay starts ${replay.SPEC.firstDay}`); process.exit(1); }

  const cov = covered();
  const rctx = replay.loadContext();
  const store = await replay.buildStore(rctx, dates[dates.length - 1]);
  const missing = new Map();
  for (const d of dates) {
    const ids = (store.schedule[d] || []).map(g => g.id).filter(id => !cov.ledger.has(String(id)) && !cov.backfill.has(String(id)));
    const final = new Set(store.regGames.filter(g => g.date === d && g.homeScore != null).map(g => g.id));
    const done = ids.filter(id => final.has(id));
    if (done.length) missing.set(d, done);
  }
  if (!missing.size) { console.log(`Backfill: nothing missed ${dates[0]} → ${dates[dates.length - 1]}`); return; }
  await replay.loadReports(store);

  const C = ticketContext();
  const B = cov.B;
  B.nights = B.nights || []; B.rows = B.rows || [];
  const added = [];
  for (const [d, ids] of missing) {
    const want = new Set(ids);
    const tip = replay.predictDay(rctx, store, d).filter(x => want.has(x.id));
    const early = { morning: new Map(replay.predictDay(rctx, store, d, false, 'morning').map(x => [x.id, x])), eve: new Map(replay.predictDay(rctx, store, d, false, 'eve').map(x => [x.id, x])) };
    const firstTip = Math.min(...tip.map(x => Date.parse(x.tip)));
    const recordedAt = new Date(firstTip - 3600e3).toISOString();
    const rows = tip.map(x => backfillRow(rctx, store, { ...x, morning: early.morning.get(x.id), eve: early.eve.get(x.id) }, recordedAt));
    const recorded = (store.schedule[d] || []).length - ids.length;
    const p3 = C.pitch3Tonight(rows, d), p4 = C.pitch4Tonight(rows, d), flat = C.flatLedgerBets(rows).filter(b => C.flatFavInRule(b.odds));
    console.log(`${d}: ${rows.length} missed game${rows.length > 1 ? 's' : ''}${recorded ? ` (${recorded} recorded live, left as recorded)` : ''}`);
    for (const r of rows) {
      const p = r.pOursReport, y = r.result ? r.result.homeScore > r.result.awayScore : null, pick = p >= 0.5 ? r.home : r.away;
      const mPick = r.pMarket == null ? null : r.pMarket >= 0.5 ? r.home : r.away;
      console.log(`  ${r.away} @ ${r.home}: ours ${pick} ${pct(Math.max(p, 1 - p))} (9 AM report: ${r.pOursMorning >= 0.5 ? r.home : r.away} ${pct(Math.max(r.pOursMorning, 1 - r.pOursMorning))}), DK close ${mPick || '—'} ${r.pMarket == null ? '' : pct(Math.max(r.pMarket, 1 - r.pMarket))}` +
        ` → ${r.result ? `${r.result.awayScore}–${r.result.homeScore} ${(p >= 0.5) === y ? '✓' : '✗'}` : 'open'}${r.trust && r.trust.rule ? ` [${r.trust.rule}]` : ''}`);
    }
    console.log(`  pitch-3: ${p3.legs.map(l => `${l.team} ${l.odds > 0 ? '+' : ''}${l.odds} (${(100 * l.edge).toFixed(1)} pts, ${l.tier}) ${l.hit ? 'won' : 'lost'}`).join(' · ') || 'none'}${p3.pair ? ` | pair ${p3.pair.legs.map(l => l.team).join('+')} ${p3.pair.odds} ${p3.pair.hit ? 'won' : 'lost'}` : ''}`);
    console.log(`  pitch-4: ${p4.calls.length ? p4.calls.map(c => `${c.team} ${c.odds > 0 ? '+' : ''}${c.odds} ours ${pct(c.pModel)} vs ${pct(c.pMarket)} ${c.hit ? 'won' : 'lost'}`).join(' · ') : 'no upset call'}`);
    console.log(`  flat-1: ${flat.map(b => `${b.team} ${b.odds} ${b.hit ? 'W' : 'L'}`).join(' ') || 'none in the rule'}`);
    added.push({ d, rows, night: { date: d, recordedAt, method: 'replay-auto',
      note: `The daily record ${recorded ? `recorded ${recorded} of ${(store.schedule[d] || []).length} games before tip` : 'did not run before tip'}. Rebuilt by backfill-day.js on ${todayEt()}: the replay-9 prediction for the ${rows.length} missed game${rows.length > 1 ? 's' : ''} with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).`,
      pitch1: [], pitch2: null, pitch3: p3, pitch4: p4, flat } });
  }

  if (!has('--write')) { console.log('(print only — add --write to save to season-backfill.js)'); return; }
  for (const a of added) {
    B.rows.push(...a.rows);
    if (B.nights.some(n => n.date === a.d)) {
      // A night already partly backfilled: add the new games' tickets beside the earlier ones.
      const n = B.nights.find(x => x.date === a.d);
      n.extra = (n.extra || []).concat([a.night]);
    } else B.nights.push(a.night);
  }
  B.rows.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : String(a.tip).localeCompare(String(b.tip))));
  B.nights.sort((a, b) => (a.date < b.date ? -1 : 1));
  writeBackfill(B, C);
  console.log(`Backfill: +${added.reduce((s, a) => s + a.rows.length, 0)} rows (${added.map(a => a.d).join(', ')}); now ${B.rows.length} rows, ${B.nights.length} nights — commit js/season/data/season-backfill.js`);
}

if (require.main === module) main().catch(e => { console.error(e.stack || e.message); process.exit(1); });
module.exports = { dateRanges };
