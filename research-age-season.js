#!/usr/bin/env node
// ============================================================
// research-age-season.js — rotation age over the season vs the close (age-season-1)
// ============================================================
// Pre-registered in AGE_SEASON_RESEARCH.md (commit a8dfaa3) before this file was written.
// Cached data only; no fetches; the Odds API key is cleared. Loaders mirror research-depth-b2b.js.
//
//   node research-age-season.js --check    build-era coverage only, no residuals
//   node research-age-season.js            BUILD: 2021-22 … 2023-24
//   node research-age-season.js --judge    JUDGE: 2024-25 … 2025-26 (scored once, only after a build pass)
//   node research-age-season.js --hold     2015-16 … 2020-21 (scored once, only after a judge pass)
// ============================================================
delete process.env.ODDS_API_KEY;
const fs = require('fs'), path = require('path');
const { loadSeason } = require('./research-team-fit.js');
const EC = require('./research-engine-close.js');
const IC = require('./research-injury-close.js');

const has = (f) => process.argv.includes(f);
const ERA = has('--hold') ? 'hold' : has('--judge') ? 'judge' : 'build';
const YEARS = ERA === 'hold' ? [2016, 2017, 2018, 2019, 2020, 2021] : ERA === 'judge' ? [2025, 2026] : [2022, 2023, 2024];
const DIRS = ERA === 'hold' ? [path.join(__dirname, '.cache/espn-nba/early-box')]
  : [path.join(__dirname, '.cache/espn-nba/old'), path.join(__dirname, '.cache/espn-nba/hist')];

const MIN_PRIOR_GAMES = 8, SEASON_DAYS = 170;
const NBA30 = new Set('ATL BOS BKN CHA CHI CLE DAL DEN DET GS HOU IND LAC LAL MEM MIA MIL MIN NO NY OKC ORL PHI PHX POR SAC SA TOR UTAH WSH'.split(' '));
const B2BREF = { GS: 'GSW', NY: 'NYK', SA: 'SAS', NO: 'NOP', UTAH: 'UTA', WSH: 'WAS', BKN: 'BRK', CHA: 'CHO', PHX: 'PHO' };
const br = (a) => B2BREF[a] || a;
const norm = IC.norm;
const seasonOf = (d) => +d.slice(0, 4) + (+d.slice(5, 7) >= 10 ? 1 : 0);
const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 86400000);
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const sd = (xs) => { const m = mean(xs); return Math.sqrt(mean(xs.map(x => (x - m) ** 2))); };
const f2 = (x, d = 2) => (x == null || Number.isNaN(x) ? '—' : x.toFixed(d));

// Engine aging curve (robustness variant only).
const AGING = (() => {
  try {
    const src = fs.readFileSync(path.join(__dirname, 'js/season/data/aging-fit.js'), 'utf8');
    return new Function(src + '; return SEASON_AGING_FIT;')();
  } catch (e) { return null; }
})();
const curve = (age) => (AGING && age != null ? (AGING.byAge[Math.max(20, Math.min(36, Math.round(age)))] || 0) : 0);

function matcher(S) {
  const byTeam = new Map(), byName = new Map();
  for (const p of S.players.values()) {
    const n = norm(p.name);
    (byName.get(n) || byName.set(n, []).get(n)).push(p.id);
    for (const t of Object.keys(p.teams)) byTeam.set(`${t}|${n}`, p.id);
  }
  return (espnTeam, name) => {
    const n = norm(name);
    return byTeam.get(`${br(espnTeam)}|${n}`) || ((byName.get(n) || []).length === 1 ? byName.get(n)[0] : null);
  };
}

async function build() {
  const closeById = new Map();
  if (ERA === 'hold') for (const g of EC.earlyGames().games.values()) { if (g.close) closeById.set(String(g.id), { spreadHome: g.close.spreadHome }); }
  else for (const g of EC.espnGames().games.values()) { if (g.close) closeById.set(String(g.id), { spreadHome: g.close.spreadHome }); }

  const bySeason = {};
  for (const dir of DIRS) for (const f of fs.readdirSync(dir).filter(f => f.startsWith('box-'))) {
    const b = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!NBA30.has(b.home) || !NBA30.has(b.away)) continue;
    const Y = seasonOf(b.date); if (!YEARS.includes(Y)) continue;
    if (![b.home, b.away].every(t => { const m = b.players.filter(p => p.team === t && p.min > 0); return m.length >= 5 && m.reduce((s, p) => s + p.min, 0) >= 200; })) continue;
    (bySeason[Y] = bySeason[Y] || []).push(b);
  }

  const S = {};
  for (const y of YEARS) S[y] = await loadSeason(y);

  const rows = [], coverage = {};
  for (const Y of YEARS) {
    const games = (bySeason[Y] || []).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : String(a.id) < String(b.id) ? -1 : 1));
    if (!games.length) continue;
    const start = games[0].date;
    const idOf = matcher(S[Y]);
    const ageOf = new Map(); for (const p of S[Y].players.values()) if (p.age != null) ageOf.set(p.id, p.age);
    const cov = (coverage[Y] = { games: games.length, rows: 0, min: 0, matched: 0 });

    // League mean age of matched minutes so far (for unmatched players).
    let lgAgeMin = 0, lgMin = 0;
    const T = {}; for (const t of NBA30) T[t] = { g: 0, min: new Map() };   // espnId → { age|null, min }
    const idCache = new Map();

    for (const g of games) {
      // Feature BEFORE tonight.
      const lgAge = lgMin ? lgAgeMin / lgMin : 26;
      const rot = (t) => {
        const xs = [...T[t].min.values()]; if (!xs.length) return null;
        const tm = xs.reduce((s, x) => s + x.min, 0);
        const ranked = [...xs].sort((a, b) => b.min - a.min);
        const top8 = ranked.slice(0, 8), tm8 = top8.reduce((s, x) => s + x.min, 0);
        const w = (list, total, f) => list.reduce((s, x) => s + f(x.age != null ? x.age : lgAge) * x.min, 0) / total;
        return { age: w(xs, tm, a => a), age8: w(top8, tm8, a => a), curve: w(xs, tm, curve), curve8: w(top8, tm8, curve) };
      };
      const close = closeById.get(String(g.id));
      const rh = rot(g.home), ra = rot(g.away);
      if (close && T[g.home].g >= MIN_PRIOR_GAMES && T[g.away].g >= MIN_PRIOR_GAMES && rh && ra) {
        const resid = (g.hs - g.as) + close.spreadHome;
        const s = Math.min(1, daysBetween(start, g.date) / SEASON_DAYS) - 0.5;
        const sg = Math.min(1, (T[g.home].g + T[g.away].g) / 2 / 82) - 0.5;
        rows.push({ Y, date: g.date, resid, s, sg,
          dAge: rh.age - ra.age, dAge8: rh.age8 - ra.age8, dCurve: rh.curve - ra.curve, dCurve8: rh.curve8 - ra.curve8 });
        cov.rows++;
      }
      // Update state.
      for (const p of g.players) {
        if (!(p.min > 0)) continue;
        const k = `${p.team}|${p.id}`;
        if (!idCache.has(k)) { const id = idOf(p.team, p.name); idCache.set(k, id != null && ageOf.has(id) ? ageOf.get(id) : null); }
        const age = idCache.get(k);
        cov.min += p.min; if (age != null) { cov.matched += p.min; lgAgeMin += age * p.min; lgMin += p.min; }
        const e = T[p.team].min.get(String(p.id)) || { age, min: 0 };
        e.min += p.min; T[p.team].min.set(String(p.id), e);
      }
      T[g.home].g++; T[g.away].g++;
    }
  }
  return { rows, coverage };
}

function regress(rows, ageKey, sKey) {
  const X = rows.map(r => [r[ageKey], r[ageKey] * r[sKey]]);
  const fit = EC.ols(X, rows.map(r => r.resid));
  return { n: fit.n, main: { b: fit.beta[1], t: fit.beta[1] / fit.se[1] }, ix: { b: fit.beta[2], se: fit.se[2], t: fit.beta[2] / fit.se[2] } };
}

async function main() {
  const { rows, coverage } = await build();
  const lab = (t) => `${t - 1}-${String(t).slice(2)}`;
  console.log(`age-season-1 — ${ERA.toUpperCase()} era (${YEARS.map(lab).join(', ')})\n`);
  console.log('== Coverage ==');
  for (const Y of YEARS) { const c = coverage[Y]; if (c) console.log(`  ${lab(Y)}: ${c.games} games, ${c.rows} rows, age match ${(100 * c.matched / c.min).toFixed(1)}% of minutes`); }
  console.log(`  pooled rows ${rows.length} · sd(dAge) ${f2(sd(rows.map(r => r.dAge)))} · sd(dAge·s*) ${f2(sd(rows.map(r => r.dAge * r.s)))}\n`);
  if (has('--check')) return;

  console.log('== Judged regression: resid ~ 1 + dAge + dAge·s* (all rotation minutes, calendar progress) ==');
  const pooled = regress(rows, 'dAge', 's');
  console.log(`  pooled   n ${pooled.n} · dAge ${f2(pooled.main.b)} (t ${f2(pooled.main.t)}) · dAge·s* ${f2(pooled.ix.b)} ± ${f2(pooled.ix.se)} (t ${f2(pooled.ix.t)})`);
  for (const Y of YEARS) {
    const r = regress(rows.filter(x => x.Y === Y), 'dAge', 's');
    console.log(`  ${lab(Y)}  n ${r.n} · dAge ${f2(r.main.b)} (t ${f2(r.main.t)}) · dAge·s* ${f2(r.ix.b)} ± ${f2(r.ix.se)} (t ${f2(r.ix.t)})`);
  }

  console.log('\n== Robustness (direction only) ==');
  for (const [name, k, sk] of [['top-8 rotation age', 'dAge8', 's'], ['engine aging curve (sign: +)', 'dCurve', 's'], ['aging curve, top-8 (sign: +)', 'dCurve8', 's'], ['games-played progress', 'dAge', 'sg']]) {
    const r = regress(rows, k, sk);
    console.log(`  ${name.padEnd(30)} n ${r.n} · main ${f2(r.main.b)} (t ${f2(r.main.t)}) · interaction ${f2(r.ix.b)} ± ${f2(r.ix.se)} (t ${f2(r.ix.t)})`);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
