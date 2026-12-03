#!/usr/bin/env node
// ============================================================
// research-age-level.js — does the market overrate old rotations? (age-level-1)
// ============================================================
// Pre-registered in AGE_LEVEL_RESEARCH.md (commit 10cdbbc) before this file was written.
// Scores BOTH judge eras once: 2024-26 (hist boxes) and 2015-21 (early-box). The 2021-24
// training estimate is reprinted for reference only — it was already looked at and judges nothing.
// Cached data only; no fetches; the Odds API key is cleared.
//
//   node research-age-level.js --check   coverage only
//   node research-age-level.js           the verdict
// ============================================================
delete process.env.ODDS_API_KEY;
const fs = require('fs'), path = require('path');
const { loadSeason } = require('./research-team-fit.js');
const EC = require('./research-engine-close.js');
const IC = require('./research-injury-close.js');

const has = (f) => process.argv.includes(f);
const MIN_PRIOR_GAMES = 8;
const NBA30 = new Set('ATL BOS BKN CHA CHI CLE DAL DEN DET GS HOU IND LAC LAL MEM MIA MIL MIN NO NY OKC ORL PHI PHX POR SAC SA TOR UTAH WSH'.split(' '));
const B2BREF = { GS: 'GSW', NY: 'NYK', SA: 'SAS', NO: 'NOP', UTAH: 'UTA', WSH: 'WAS', BKN: 'BRK', CHA: 'CHO', PHX: 'PHO' };
const br = (a) => B2BREF[a] || a;
const norm = IC.norm;
const seasonOf = (d) => +d.slice(0, 4) + (+d.slice(5, 7) >= 10 ? 1 : 0);
const prevDay = (d) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() - 1); return x.toISOString().slice(0, 10); };
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const sd = (xs) => { const m = mean(xs); return Math.sqrt(mean(xs.map(x => (x - m) ** 2))); };
const f2 = (x, d = 2) => (x == null || Number.isNaN(x) ? '—' : x.toFixed(d));
const lab = (t) => `${t - 1}-${String(t).slice(2)}`;

const AGING = (() => {
  try { return new Function(fs.readFileSync(path.join(__dirname, 'js/season/data/aging-fit.js'), 'utf8') + '; return SEASON_AGING_FIT;')(); }
  catch (e) { return null; }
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

// One era → rows. closes: id → { spreadHome, pHome }.
async function buildEra(years, dirs, closes) {
  const bySeason = {};
  for (const dir of dirs) for (const f of fs.readdirSync(dir).filter(f => f.startsWith('box-'))) {
    const b = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!NBA30.has(b.home) || !NBA30.has(b.away)) continue;
    const Y = seasonOf(b.date); if (!years.includes(Y)) continue;
    b.hasMin = [b.home, b.away].every(t => { const m = b.players.filter(p => p.team === t && p.min > 0); return m.length >= 5 && m.reduce((s, p) => s + p.min, 0) >= 200; });
    (bySeason[Y] = bySeason[Y] || []).push(b);
  }
  const rows = [], coverage = {};
  for (const Y of years) {
    const games = (bySeason[Y] || []).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : String(a.id) < String(b.id) ? -1 : 1));
    if (!games.length) continue;
    const S = await loadSeason(Y);
    const idOf = matcher(S);
    const ageOf = new Map(); for (const p of S.players.values()) if (p.age != null) ageOf.set(p.id, p.age);
    const cov = (coverage[Y] = { games: games.length, rows: 0, min: 0, matched: 0 });
    let lgAgeMin = 0, lgMin = 0;
    const T = {}; for (const t of NBA30) T[t] = { g: 0, last: null, min: new Map() };
    const idCache = new Map();
    for (const g of games) {
      const b2bH = T[g.home].last === prevDay(g.date), b2bA = T[g.away].last === prevDay(g.date);
      if (g.hasMin) {
        const lgAge = lgMin ? lgAgeMin / lgMin : 26;
        const rot = (t) => {
          const xs = [...T[t].min.values()]; if (!xs.length) return null;
          const tm = xs.reduce((s, x) => s + x.min, 0);
          const ranked = [...xs].sort((a, b) => b.min - a.min);
          const top8 = ranked.slice(0, 8), tm8 = top8.reduce((s, x) => s + x.min, 0);
          const w = (list, total, f) => list.reduce((s, x) => s + f(x.age != null ? x.age : lgAge) * x.min, 0) / total;
          return { age: w(xs, tm, a => a), age8: w(top8, tm8, a => a), curve: w(xs, tm, curve) };
        };
        const close = closes.get(String(g.id));
        const rh = rot(g.home), ra = rot(g.away);
        if (close && T[g.home].g >= MIN_PRIOR_GAMES && T[g.away].g >= MIN_PRIOR_GAMES && rh && ra) {
          rows.push({ Y, date: g.date, home: g.home, away: g.away,
            resid: (g.hs - g.as) + close.spreadHome, mkt: -close.spreadHome, pHome: close.pHome,
            homeWon: g.hs > g.as, dAge: rh.age - ra.age, dAge8: rh.age8 - ra.age8, dCurve: rh.curve - ra.curve,
            M: (b2bH ? 1 : 0) - (b2bA ? 1 : 0) });
          cov.rows++;
        }
        for (const p of g.players) {
          if (!(p.min > 0)) continue;
          const k = `${p.team}|${p.id}`;
          if (!idCache.has(k)) { const id = idOf(p.team, p.name); idCache.set(k, id != null && ageOf.has(id) ? ageOf.get(id) : null); }
          const age = idCache.get(k);
          cov.min += p.min; if (age != null) { cov.matched += p.min; lgAgeMin += age * p.min; lgMin += p.min; }
          const e = T[p.team].min.get(String(p.id)) || { age, min: 0 };
          e.min += p.min; T[p.team].min.set(String(p.id), e);
        }
      }
      T[g.home].g++; T[g.away].g++;
      T[g.home].last = g.date; T[g.away].last = g.date;
    }
  }
  return { rows, coverage };
}

function slope(rows, key, extras) {
  const X = rows.map(r => [r[key], ...(extras || []).map(e => r[e])]);
  const fit = EC.ols(X, rows.map(r => r.resid));
  return { n: fit.n, b: fit.beta[1], se: fit.se[1], t: fit.beta[1] / fit.se[1] };
}
const report = (label, s) => console.log(`  ${label.padEnd(36)} n ${String(s.n).padStart(5)} · slope ${f2(s.b, 3)} ± ${f2(s.se, 3)} (t ${f2(s.t)})`);

function picks(rows, cut) {
  const xs = rows.filter(r => Math.abs(r.dAge) >= cut && r.pHome != null);
  let w = 0, e = 0, v = 0;
  for (const r of xs) {
    const youngHome = r.dAge < 0, p = youngHome ? r.pHome : 1 - r.pHome;
    if (youngHome === r.homeWon) w++;
    e += p; v += p * (1 - p);
  }
  return { n: xs.length, w, e, z: v ? (w - e) / Math.sqrt(v) : null };
}

async function main() {
  const espnCloses = new Map(), earlyCloses = new Map();
  for (const g of EC.espnGames().games.values()) if (g.close) espnCloses.set(String(g.id), { spreadHome: g.close.spreadHome, pHome: EC.noVig(g.close.mlHome, g.close.mlAway) });
  for (const g of EC.earlyGames().games.values()) if (g.close) earlyCloses.set(String(g.id), { spreadHome: g.close.spreadHome, pHome: g.close.pMkt });

  const OLD = path.join(__dirname, '.cache/espn-nba/old'), HIST = path.join(__dirname, '.cache/espn-nba/hist'), EB = path.join(__dirname, '.cache/espn-nba/early-box');
  const J1 = await buildEra([2025, 2026], [HIST], espnCloses);
  const J2 = await buildEra([2016, 2017, 2018, 2019, 2020, 2021], [EB], earlyCloses);
  const TR = await buildEra([2022, 2023, 2024], [OLD, HIST], espnCloses);   // reference only, already seen

  console.log('age-level-1 — judge eras scored once\n');
  console.log('== Coverage ==');
  for (const [name, E] of [['judge 2024-26', J1], ['judge 2015-21', J2]]) {
    for (const [Y, c] of Object.entries(E.coverage)) console.log(`  ${name} ${lab(+Y)}: ${c.games} games, ${c.rows} rows, age match ${(100 * c.matched / c.min).toFixed(1)}%`);
  }
  console.log(`  judge1 rows ${J1.rows.length} sd(dAge) ${f2(sd(J1.rows.map(r => r.dAge)))} · judge2 rows ${J2.rows.length} sd(dAge) ${f2(sd(J2.rows.map(r => r.dAge)))}\n`);
  if (has('--check')) return;

  console.log('== Judged: resid ~ 1 + dAge (pass needs both at t ≤ −1.5) ==');
  const s1 = slope(J1.rows, 'dAge'), s2 = slope(J2.rows, 'dAge');
  report('JUDGE 1 · 2024-26', s1);
  report('JUDGE 2 · 2015-21', s2);
  const pass = s1.b < 0 && s1.t <= -1.5 && s2.b < 0 && s2.t <= -1.5;
  console.log(`\n  VERDICT: ${pass ? 'PASS — live shadow next, never an engine change' : 'FAIL'}\n`);

  console.log('== Reference (already seen, judges nothing) ==');
  report('train · 2021-24', slope(TR.rows, 'dAge'));

  console.log('\n== Per season ==');
  for (const [E, ys] of [[J1, [2025, 2026]], [J2, [2016, 2017, 2018, 2019, 2020, 2021]]])
    for (const Y of ys) { const rs = E.rows.filter(r => r.Y === Y); if (rs.length) report(lab(Y), slope(rs, 'dAge')); }

  console.log('\n== Robustness (direction only, judge eras pooled) ==');
  const all = [...J1.rows, ...J2.rows];
  report('top-8 rotation age', slope(all, 'dAge8'));
  report('aging curve (sign: +)', slope(all, 'dCurve'));
  report('+ market margin control', slope(all, 'dAge', ['mkt']));
  report('+ back-to-back control', slope(all, 'dAge', ['M']));
  const cut = [...all].sort((a, b) => Math.abs(b.resid) - Math.abs(a.resid)).slice(Math.ceil(all.length * 0.01));
  report('drop 1% largest |resid|', slope(cut, 'dAge'));

  console.log('\n== Picks translation: younger side when |dAge| ≥ 2, vs the closing moneyline ==');
  for (const [name, E] of [['judge 2024-26', J1.rows], ['judge 2015-21', J2.rows], ['train 2021-24 (seen)', TR.rows]]) {
    const p = picks(E, 2);
    console.log(`  ${name.padEnd(22)} n ${String(p.n).padStart(5)} · won ${p.w} vs ${f2(p.e, 1)} expected · z ${f2(p.z)}`);
  }

  console.log('\n== Linearity (judge eras pooled): mean resid for the younger side, by |dAge| ==');
  for (const [lo, hi] of [[0, 1], [1, 2], [2, 3], [3, 99]]) {
    const xs = all.filter(r => Math.abs(r.dAge) >= lo && Math.abs(r.dAge) < hi);
    if (!xs.length) continue;
    const m = mean(xs.map(r => (r.dAge < 0 ? r.resid : -r.resid)));
    console.log(`  |dAge| ${lo}–${hi === 99 ? '+' : hi}  n ${String(xs.length).padStart(5)} · younger side resid ${f2(m)} ± ${f2(sd(xs.map(r => r.resid)) / Math.sqrt(xs.length))}`);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
