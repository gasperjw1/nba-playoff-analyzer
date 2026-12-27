#!/usr/bin/env node
// ============================================================
// record-night.js — night-before prices (spec night-1, NIGHT_SPEC.md)
// ============================================================
// Between 8:00 PM ET the evening before and 10:00 AM ET on game day, once the
// day before's games are all final: our chance for each game (the replay
// pipeline with the latest official injury report, late-flip.js) beside
// DraftKings' price at that moment (ESPN's pickcenter). No API key, no credits.
//
//   node record-night.js            write the rows (./season-daily.sh --night)
//   node record-night.js --dry      print them, write nothing
//   node record-night.js --settle   results and closes from the season ledger
//                                   and backfill (season-daily.sh runs this)
// ============================================================
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const FILE = path.join(__dirname, 'js/season/data/night-ledger.js');
const ESPN = 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/';
const args = process.argv.slice(2), DRY = args.includes('--dry'), pct = (p) => (100 * p).toFixed(0) + '%', am = (o) => (o > 0 ? '+' : '') + o;

function load(files) {
  const c = vm.createContext({ console, Math, Array, Object, Set, Map, JSON, parseInt, parseFloat, isNaN, isFinite, Boolean, Number, String, RegExp, Date, Error, Intl });
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season', f), 'utf8').replace(/^(const|let) /gm, 'var '), c, { filename: f });
  return c;
}
async function getJson(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'nba-playoff-analyzer record-night' } });
  if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
  return r.json();
}
const board = async (d) => ((await getJson(`${ESPN}scoreboard?dates=${d.replace(/-/g, '')}`)).events || []).filter(e => e.season && e.season.type === 2);
const dayBefore = (d) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() - 1); return x.toISOString().slice(0, 10); };

function write(rows) {
  fs.writeFileSync(FILE, `// ============================================================
// NIGHT LEDGER — our number beside the night-before price (2026-27), js/season/night.js, spec in NIGHT_SPEC.md
// ============================================================
// Written by \`node record-night.js\` (8:00 PM ET the evening before to 10:00 AM ET on game day) / \`--settle\`.
// Do not hand-edit: a row is only evidence if recorded in the window, and is never replaced.
// ============================================================
const SEASON_NIGHT_LEDGER = [${rows.length ? '\n' + rows.map(r => JSON.stringify(r)).join(',\n') + '\n' : ''}];
`);
}

function settle() {
  const c = load(['parlay.js', 'ensemble.js', 'morning.js', 'flat.js', 'night.js', 'pitch5.js', 'data/night-ledger.js', 'data/season-ledger.js', 'data/season-backfill.js']);
  const n = c.settleNightRows(c.SEASON_NIGHT_LEDGER, [c.SEASON_LEDGER, (c.SEASON_BACKFILL || {}).rows]);
  if (n && !DRY) write(c.SEASON_NIGHT_LEDGER);
  const R = c.seasonNightRecord(c.SEASON_NIGHT_LEDGER);
  console.log(`Night ledger (night-1): ${n} row${n === 1 ? '' : 's'} settled · ${R.n} graded, ${R.open} open${R.weight ? ` · weight on our number ${R.weight.coef} ± ${R.weight.se}` : ''} · ` +
    R.rules.map(r => `${r.id} ${r.won}-${r.n - r.won} ${r.profit >= 0 ? '+' : '−'}$${Math.abs(r.profit).toFixed(2)}`).join(' · '));
  const P = c.seasonPitch5Summary(c.SEASON_NIGHT_LEDGER, c.SEASON_LEDGER);
  console.log(`Night parlay (pitch-5): ${P.won} of ${P.n} won, ${P.profit >= 0 ? '+' : '−'}$${Math.abs(P.profit).toFixed(2)} at the night-before price · ${P.read}`);
}

const parlayLine = (t) => t.status === 'pitched' ? `Night parlay (pitch-5): ${t.legs.map(l => `${l.team} ${am(l.odds)}`).join(' + ')} pays ${am(t.odds)} · our chance ${pct(t.pModel)}, market ${pct(t.pMarket)}` : `Night parlay (pitch-5): none — ${t.reason}`;

async function record() {
  const c = load(['adapters.js', 'parlay.js', 'ensemble.js', 'morning.js', 'flat.js', 'night.js', 'pitch5.js', 'data/night-ledger.js']), rows = c.SEASON_NIGHT_LEDGER;
  const date = c.seasonNightTarget(new Date());
  if (!date) { console.log('Night ledger (night-1): outside the window (8:00 PM–10:00 AM ET) — nothing recorded'); return; }
  const events = (await board(date)).filter(e => new Date(e.date) > new Date());
  if (!events.length) { console.log(`Night ledger (night-1): no games left to record on ${date}`); return; }
  // Our number uses every earlier result, so the evening's games have to be over first.
  const playing = (await board(dayBefore(date))).filter(e => !e.status.type.completed && !/POSTPONED|CANCELED/.test(e.status.type.name || ''));
  if (playing.length) { console.log(`Night ledger (night-1): ${playing.length} earlier game${playing.length > 1 ? 's are' : ' is'} not final yet (${playing.map(e => e.shortName).join(', ')}) — run again when they end, before 10:00 AM ET`); process.exitCode = 1; return; }
  const checks = new Map((await require('./late-flip.js').lateFlipChecks(date)).map(x => [`${x.home}|${x.away}`, x]));
  const now = new Date(), entries = [], waiting = [];
  await Promise.all(events.map(async (e) => {
    const cs = e.competitions[0].competitors, ab = (s) => cs.find(x => x.homeAway === s).team.abbreviation, g = { id: e.id, date, tip: e.date, home: ab('home'), away: ab('away') }, k = checks.get(`${g.home}|${g.away}`);
    let pc = null;
    try { pc = c.adaptEspnPickcenter(await getJson(`${ESPN}summary?event=${e.id}`), g.home, g.away); } catch (err) { console.warn(`  price ${g.away} @ ${g.home}: ${err.message}`); }
    const row = c.buildNightEntry(g, k && { pHome: k.pNow, report: k.reportNow, engine: k.engine }, pc, now, events.length);
    if (row) entries.push(row); else waiting.push(`${g.away} @ ${g.home}`);
  }));
  entries.sort((a, b) => (a.tip < b.tip ? -1 : a.tip > b.tip ? 1 : a.id < b.id ? -1 : 1));
  for (const r of entries) {
    const h = r.ours.pHome >= 0.5, mh = r.market.pHome >= 0.5, b = c.nightBets(r);
    console.log(`  ${r.away} @ ${r.home}: ours ${h ? r.home : r.away} ${pct(h ? r.ours.pHome : 1 - r.ours.pHome)} · DraftKings ${mh ? r.home : r.away} ${pct(mh ? r.market.pHome : 1 - r.market.pHome)} (${am(r.market.mlAway)} / ${am(r.market.mlHome)})${b.length ? ` · ${b.map(x => `${x.rule} ${x.team} ${am(x.odds)}`).join(', ')}` : ''}`);
  }
  if (DRY) { console.log(parlayLine(c.pitch5Ticket(entries, date))); console.log(`Night ledger (night-1): dry run for ${date}, ${entries.length} games, nothing written${waiting.length ? ` · no price yet: ${waiting.join(', ')}` : ''}`); return; }
  const m = c.mergeNightEntries(rows, entries, now);
  if (m.added) write(rows);
  console.log(parlayLine(c.pitch5Ticket(rows, date)));
  console.log(`Night ledger (night-1): +${m.added} recorded for ${date}, ${m.kept} already recorded${m.late ? `, ${m.late} already tipped` : ''}, ${rows.length} total rows${waiting.length ? ` · no price yet: ${waiting.join(', ')} (run again before 10:00 AM ET)` : ''}`);
}

if (require.main === module) {
  if (args.includes('--settle')) settle(); else record().catch(e => { console.error(`night-1 failed: ${e.message}`); process.exit(1); });
}
