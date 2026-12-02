#!/usr/bin/env node
// ============================================================
// RESEARCH — heavy favourites on a back-to-back (fav-b2b-1, FAV_B2B_RESEARCH.md)
// ============================================================
// Pre-registered in FAV_B2B_RESEARCH.md before this file was written. No model: closing prices,
// the schedule and the result. Reads caches only (2015-26 as upset-1h; 2026-27 from
// .cache/espn-nba/season-2027, ESPN scoreboards + core odds fetched 2026-12-01). No API credits.
//
// Usage: node research-fav-b2b.js            the tables
//        node research-fav-b2b.js --dump F   also write every heavy-favourite game to F (JSON)
// ============================================================
delete process.env.ODDS_API_KEY;
const fs = require('fs');
const path = require('path');
const E = require('./research-engine-close.js');

const HEAVY = 0.70;
const EARLY_DIR = path.join(__dirname, '.cache/espn-nba/early');
const S27 = path.join(__dirname, '.cache/espn-nba/season-2027');
const EXCLUDED_BOOK = /opening|live|consensus|accuscore|teamrankings|numberfire/i;
const dec = (a) => (a > 0 ? 1 + a / 100 : 1 + 100 / -a);
const implied = (a) => (a < 0 ? -a / (-a + 100) : 100 / (a + 100));
const noVig = (h, a) => implied(h) / (implied(h) + implied(a));
const seasonOf = (d) => +d.slice(0, 4) + (+d.slice(5, 7) >= 10 ? 1 : 0);
const lab = (t) => `${t - 1}-${String(t).slice(2)}`;
const prevDay = (d) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() - 1); return x.toISOString().slice(0, 10); };

// 2015-21 prices: median decimal price per side across the listed books (upset-1h's rule).
function earlyPrices(id) {
  const f = path.join(EARLY_DIR, `odds-${id}.json`);
  if (!fs.existsSync(f)) return null;
  const books = JSON.parse(fs.readFileSync(f, 'utf8')).providers.filter(p => p.name && !EXCLUDED_BOOK.test(p.name) && p.home != null && p.away != null && Math.abs(p.home) >= 100 && Math.abs(p.away) >= 100);
  if (books.length < 2) return null;
  return { dHome: E.median(books.map(p => dec(p.home))), dAway: E.median(books.map(p => dec(p.away))) };
}

// Every game: { season, date, home, away, hs, as, pHome (no-vig close or null), dHome, dAway }.
function allGames() {
  const out = [];
  for (const [k, g] of E.earlyGames().games) {
    const [date, home, away] = k.split('|'), px = g.close ? earlyPrices(g.id) : null;
    out.push({ season: seasonOf(date), date, home, away, hs: g.hs, as: g.as, pHome: g.close ? g.close.pMkt : null, dHome: px && px.dHome, dAway: px && px.dAway });
  }
  for (const [k, g] of E.espnGames().games) {
    const [date, home, away] = k.split('|'), c = g.close;
    out.push({ season: seasonOf(date), date, home, away, hs: g.hs, as: g.as, pHome: c ? noVig(c.mlHome, c.mlAway) : null, dHome: c && dec(c.mlHome), dAway: c && dec(c.mlAway) });
  }
  for (const g of JSON.parse(fs.readFileSync(path.join(S27, 'games.json'), 'utf8'))) {
    if (g.type !== 2 || !g.done) continue;
    const of = path.join(S27, `odds-${g.id}.json`), o = fs.existsSync(of) ? JSON.parse(fs.readFileSync(of, 'utf8')) : null;
    const dk = o && o.items.find(i => /^draftkings$/i.test(i.provider && i.provider.name || ''));
    const am = (s) => s && s.close && s.close.moneyLine && s.close.moneyLine.american != null ? +String(s.close.moneyLine.american).replace('+', '') : null;
    const mh = dk && am(dk.homeTeamOdds), ma = dk && am(dk.awayTeamOdds), ok = mh != null && ma != null && Math.abs(mh) >= 100 && Math.abs(ma) >= 100;
    out.push({ season: 2027, date: g.date, home: g.home, away: g.away, hs: g.hs, as: g.as, pHome: ok ? noVig(mh, ma) : null, dHome: ok ? dec(mh) : null, dAway: ok ? dec(ma) : null });
  }
  // The 2021-26 box cache includes All-Star games (LEB, GIA, EAST, CHK, STARS…), which aren't
  // regular-season games; one is priced at 78%. Drop games with a team that has < 10 games that season.
  const n = {};
  for (const g of out) for (const t of [g.home, g.away]) n[`${g.season}|${t}`] = (n[`${g.season}|${t}`] || 0) + 1;
  return out.filter(g => n[`${g.season}|${g.home}`] >= 10 && n[`${g.season}|${g.away}`] >= 10);
}

// Mark back-to-backs: a team played on the previous calendar day (any game in the same season).
function markB2b(games) {
  const played = new Set(games.map(g => [`${g.season}|${g.date}|${g.home}`, `${g.season}|${g.date}|${g.away}`]).flat());
  for (const g of games) {
    const p = prevDay(g.date);
    g.b2bHome = played.has(`${g.season}|${p}|${g.home}`);
    g.b2bAway = played.has(`${g.season}|${p}|${g.away}`);
  }
  return games;
}

function heavy(games) {
  const out = [];
  for (const g of games) {
    if (g.pHome == null || !(g.hs + g.as > 0)) continue;
    const favHome = g.pHome >= 0.5, pf = favHome ? g.pHome : 1 - g.pHome;
    if (pf < HEAVY) continue;
    const dogWon = favHome ? g.as > g.hs : g.hs > g.as, dDog = favHome ? g.dAway : g.dHome;
    out.push({ season: g.season, date: g.date, fav: favHome ? g.home : g.away, dog: favHome ? g.away : g.home, favHome, pf,
      favB2b: favHome ? g.b2bHome : g.b2bAway, dogB2b: favHome ? g.b2bAway : g.b2bHome, dogWon, dDog });
  }
  return out;
}

function tally(xs) {
  const n = xs.length, w = xs.filter(x => x.dogWon).length, e = xs.reduce((s, x) => s + (1 - x.pf), 0), v = xs.reduce((s, x) => s + x.pf * (1 - x.pf), 0);
  const priced = xs.filter(x => x.dDog), u = priced.reduce((s, x) => s + (x.dogWon ? x.dDog - 1 : -1), 0);
  return { n, w, e, z: v ? (w - e) / Math.sqrt(v) : null, roi: priced.length ? u / priced.length : null, priced: priced.length };
}
const f = (x, d = 1) => (x == null ? '—' : x.toFixed(d));
const sg = (x) => (x == null ? '—' : (x >= 0 ? '+' : '') + (100 * x).toFixed(1) + '%');
const line = (l, t) => `${l.padEnd(40)} dogs ${String(t.w).padStart(4)}/${String(t.n).padEnd(5)} vs ${f(t.e).padStart(6)} expected · z ${f(t.z, 2).padStart(5)} · return ${sg(t.roi).padStart(7)} (${t.priced} priced)`;

function main() {
  const games = markB2b(allGames()), H = heavy(games), HIST = H.filter(x => x.season <= 2026), NOW = H.filter(x => x.season === 2027);
  const seasons = [...new Set(games.map(g => g.season))].sort();

  console.log('== Checks ==');
  for (const t of seasons) {
    const gs = games.filter(g => g.season === t), teams = new Set(gs.flatMap(g => [g.home, g.away]));
    const b2b = gs.reduce((s, g) => s + g.b2bHome + g.b2bAway, 0);
    console.log(`${lab(t)}: ${gs.length} games, ${gs.filter(g => g.pHome != null).length} priced, ${teams.size} teams, back-to-backs per team ${f(b2b / teams.size)}, heavy favourites ${H.filter(x => x.season === t).length}`);
  }

  console.log('\n== Q1 (decided): heavy favourite on a back-to-back, 2015-26 ==');
  const q1 = tally(HIST.filter(x => x.favB2b)); console.log(line('all seasons', q1));
  let up = 0;
  for (const t of seasons.filter(t => t <= 2026)) { const s = tally(HIST.filter(x => x.favB2b && x.season === t)); if (s.w > s.e) up++; console.log(line('  ' + lab(t), s)); }
  const pass = q1.z >= 2 && q1.roi > 0 && up >= 7;
  console.log(`Decision Q1: ${pass ? 'PASS' : 'FAIL'} (z ${f(q1.z, 2)}, return ${sg(q1.roi)}, above expectation in ${up} of 11; needs z ≥ 2, return > 0, 7 of 11)`);

  console.log('\n== Described, 2015-26 ==');
  for (const [l, fn] of [['Q2 fav on b2b, dog rested', x => x.favB2b && !x.dogB2b], ['    fav on b2b, dog also on b2b', x => x.favB2b && x.dogB2b],
    ['Q3 control: fav not on b2b', x => !x.favB2b], ['    fav rested, dog on b2b', x => !x.favB2b && x.dogB2b],
    ['Q4 fav on b2b, 70-80%', x => x.favB2b && x.pf < 0.8], ['    fav on b2b, 80%+', x => x.favB2b && x.pf >= 0.8],
    ['    fav on b2b, on the road', x => x.favB2b && !x.favHome], ['    fav on b2b, at home', x => x.favB2b && x.favHome],
    ['    all heavy favourites', () => true]]) console.log(line(l, tally(HIST.filter(fn))));

  console.log('\n== Q5 (described): this season, 2026-27 to Nov 30 ==');
  for (const [l, fn] of [['fav on b2b', x => x.favB2b], ['fav on b2b, dog rested', x => x.favB2b && !x.dogB2b], ['fav not on b2b', x => !x.favB2b], ['all heavy favourites', () => true]]) console.log(line(l, tally(NOW.filter(fn))));
  for (const x of NOW.filter(x => x.favB2b)) console.log(`   ${x.date} ${x.fav} ${(100 * x.pf).toFixed(0)}% ${x.favHome ? 'vs' : 'at'} ${x.dog}${x.dogB2b ? ' (dog also b2b)' : ''} — ${x.dogWon ? 'UPSET' : 'fav won'} · dog ${x.dDog ? f(x.dDog, 2) : '—'}`);

  const i = process.argv.indexOf('--dump');
  if (i > 0) fs.writeFileSync(process.argv[i + 1], JSON.stringify(H));
}
if (require.main === module) main();
module.exports = { allGames, markB2b, heavy, tally };
