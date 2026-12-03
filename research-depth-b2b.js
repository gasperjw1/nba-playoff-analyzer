#!/usr/bin/env node
// ============================================================
// research-depth-b2b.js — bench depth behind the back-to-back split (depth-b2b-1)
// ============================================================
// Pre-registered in DEPTH_B2B_RESEARCH.md (commit 6b2151c) before this file was written.
// Cached data only: ESPN boxes (minutes), Basketball-Reference prior-season BPM, closes from
// research-engine-close.js. No fetches; the Odds API key is cleared.
//
//   node research-depth-b2b.js --check    build-era coverage only (rows, match rate, spreads), no residuals
//   node research-depth-b2b.js            BUILD: 2021-22 … 2023-24 regression + descriptives + robustness
//   node research-depth-b2b.js --judge    JUDGE: 2024-25 … 2025-26 (scored once, only after a build pass)
//   node research-depth-b2b.js --hold     2015-16 … 2020-21 re-score (scored once, only after a judge pass)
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

// Frozen constants (DEPTH_B2B_RESEARCH.md): injury-close-1's prior profile, spots 6–10, ≥ 8 prior games.
const REPL = -2.0, REGRESS = 300, W1 = 1.0, W2 = 0.5, MIN_PRIOR_GAMES = 8, SHRINK_K = 5;
const NBA30 = new Set('ATL BOS BKN CHA CHI CLE DAL DEN DET GS HOU IND LAC LAL MEM MIA MIL MIN NO NY OKC ORL PHI PHX POR SAC SA TOR UTAH WSH'.split(' '));
const B2BREF = { GS: 'GSW', NY: 'NYK', SA: 'SAS', NO: 'NOP', UTAH: 'UTA', WSH: 'WAS', BKN: 'BRK', CHA: 'CHO', PHX: 'PHO' };
const br = (a) => B2BREF[a] || a;
const norm = IC.norm;
const seasonOf = (d) => +d.slice(0, 4) + (+d.slice(5, 7) >= 10 ? 1 : 0);
const prevDay = (d) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() - 1); return x.toISOString().slice(0, 10); };
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const sd = (xs) => { const m = mean(xs); return Math.sqrt(mean(xs.map(x => (x - m) ** 2))); };
const f2 = (x, d = 2) => (x == null || Number.isNaN(x) ? '—' : x.toFixed(d));

// ── prior-season BPM per B-Ref id (injury-close-1 / absence-1's profile) ──
function priorBpm(Sy1, Sy2) {
  const acc = new Map();
  for (const [S, w] of [[Sy1, W1], [Sy2, W2]]) for (const p of S.players.values()) {
    const t = p.total; if (!t || !(t.mp > 0) || t.bpm == null) continue;
    const e = acc.get(p.id) || { bpmMp: 0, mpW: 0 };
    e.bpmMp += t.bpm * t.mp * w; e.mpW += t.mp * w;
    acc.set(p.id, e);
  }
  const out = new Map();
  for (const [id, e] of acc) out.set(id, (e.bpmMp + REPL * REGRESS) / (e.mpW + REGRESS));
  return out;
}

// ESPN box player → B-Ref id, by normalised name within the B-Ref team, then unique name league-wide.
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

// Bench/starter values from a team's season-to-date minutes ranking.
// rows: [{ brefId|null, min }] accumulated BEFORE tonight.
function teamValues(rows, bpmOf) {
  const ranked = [...rows].sort((a, b) => b.min - a.min);
  const val = (r) => (r.brefId != null && bpmOf.has(r.brefId) ? bpmOf.get(r.brefId) : REPL);
  const slice = (a, b) => ranked.slice(a, b);
  const avg = (xs) => (xs.length ? mean(xs.map(val)) : null);
  const wavg = (xs) => { const tm = xs.reduce((s, r) => s + r.min, 0); return tm ? xs.reduce((s, r) => s + val(r) * r.min, 0) / tm : null; };
  return {
    bench: avg(slice(5, 10)), bench69: avg(slice(5, 9)), bench611: avg(slice(5, 11)),
    benchWt: wavg(slice(5, 10)), starters: avg(slice(0, 5)),
    nBench: Math.min(Math.max(ranked.length - 5, 0), 5),
  };
}

const VARIANTS = ['bench', 'bench69', 'bench611', 'benchWt', 'starters'];

async function build() {
  // Closes by game id.
  const closeById = new Map();
  if (ERA === 'hold') for (const g of EC.earlyGames().games.values()) { if (g.close) closeById.set(String(g.id), { spreadHome: g.close.spreadHome }); }
  else for (const g of EC.espnGames().games.values()) { if (g.close) closeById.set(String(g.id), { spreadHome: g.close.spreadHome }); }

  // Boxes, grouped by season. ALL NBA-30 boxes feed the schedule (back-to-back flags);
  // only boxes with real minutes (5+ players, 200+ min a side) feed rotations and feature rows.
  const bySeason = {};
  for (const dir of DIRS) for (const f of fs.readdirSync(dir).filter(f => f.startsWith('box-'))) {
    const b = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!NBA30.has(b.home) || !NBA30.has(b.away)) continue;
    const Y = seasonOf(b.date); if (!YEARS.includes(Y)) continue;
    b.hasMin = [b.home, b.away].every(t => { const m = b.players.filter(p => p.team === t && p.min > 0); return m.length >= 5 && m.reduce((s, p) => s + p.min, 0) >= 200; });
    (bySeason[Y] = bySeason[Y] || []).push(b);
  }

  const S = {};
  for (let y = YEARS[0] - 2; y <= YEARS[YEARS.length - 1]; y++) S[y] = await loadSeason(y);

  const rows = [], crossSection = [], coverage = {};
  for (const Y of YEARS) {
    const games = (bySeason[Y] || []).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : String(a.id) < String(b.id) ? -1 : 1));
    const bpmOf = priorBpm(S[Y - 1], S[Y - 2]);
    const idOf = matcher(S[Y]);
    const cov = (coverage[Y] = { games: games.length, withMin: 0, rows: 0, rowsRelaxed: 0, min: 0, matched: 0, benchShort: 0 });

    // Walk-forward team state.
    const T = {}; for (const t of NBA30) T[t] = { g: 0, last: null, min: new Map(), margins: [] /* {b2b, y} */ };
    const idCache = new Map();   // espn player id → brefId|null (per season)

    for (const g of games) {
      const b2bH = T[g.home].last === prevDay(g.date), b2bA = T[g.away].last === prevDay(g.date);

      if (g.hasMin) {
        cov.withMin++;
        // Values for every team at this date (for the league centring), from minutes BEFORE tonight.
        const league = {};
        for (const t of NBA30) {
          if (!T[t].min.size) continue;
          league[t] = teamValues([...T[t].min.values()], bpmOf);
        }
        const names = Object.keys(league).filter(t => league[t].bench != null);
        const LM = {}; for (const v of VARIANTS) LM[v] = mean(names.map(t => league[t][v]));

        const close = closeById.get(String(g.id));
        const ok = (minG) => T[g.home].g >= minG && T[g.away].g >= minG && close && (b2bH || b2bA)
          && league[g.home] && league[g.away] && league[g.home].bench != null && league[g.away].bench != null;
        if (ok(MIN_PRIOR_GAMES) || ok(4)) {
          const resid = (g.hs - g.as) + close.spreadHome;   // actual margin − market margin
          const M = (b2bH ? 1 : 0) - (b2bA ? 1 : 0);
          const F = {}; for (const v of VARIANTS) F[v] = (b2bH ? league[g.home][v] - LM[v] : 0) - (b2bA ? league[g.away][v] - LM[v] : 0);
          // b2b-1-style walk-forward margin split (descriptive joint model).
          const split = (t) => {
            const ms = T[t].margins; if (ms.length < 4) return null;
            const all = ms.reduce((s, x) => s + x.y, 0) / (ms.length + SHRINK_K);
            const grp = (flag) => { const xs = ms.filter(x => x.b2b === flag); return (xs.reduce((s, x) => s + x.y, 0) + SHRINK_K * all) / (xs.length + SHRINK_K); };
            return grp(true) - grp(false);
          };
          const sH = split(g.home), sA = split(g.away);
          const Fsplit = sH != null && sA != null ? (b2bH ? sH : 0) - (b2bA ? sA : 0) : null;
          const row = { Y, date: g.date, home: g.home, away: g.away, resid, M, F, Fsplit,
            strict: ok(MIN_PRIOR_GAMES), nBench: Math.min(league[g.home].nBench, league[g.away].nBench) };
          rows.push(row);
          if (row.strict) cov.rows++; else cov.rowsRelaxed++;
          if (row.nBench < 5) cov.benchShort++;
        }

        // Update rotations AFTER the feature.
        for (const p of g.players) {
          if (!(p.min > 0)) continue;
          const k = `${p.team}|${p.id}`;
          if (!idCache.has(k)) idCache.set(k, idOf(p.team, p.name));
          cov.min += p.min; if (idCache.get(k)) cov.matched += p.min;
          const e = T[p.team].min.get(String(p.id)) || { brefId: idCache.get(k), min: 0 };
          e.min += p.min; T[p.team].min.set(String(p.id), e);
        }
      }

      // Schedule state updates from EVERY game (minutes or not).
      T[g.home].margins.push({ b2b: b2bH, y: g.hs - g.as });
      T[g.away].margins.push({ b2b: b2bA, y: g.as - g.hs });
      T[g.home].g++; T[g.away].g++;
      T[g.home].last = g.date; T[g.away].last = g.date;
    }

    // Cross-section: full-season observed b2b margin split vs final bench value.
    for (const t of NBA30) {
      const ms = T[t].margins, b2 = ms.filter(x => x.b2b), re = ms.filter(x => !x.b2b);
      if (b2.length < 5 || !T[t].min.size) continue;
      const v = teamValues([...T[t].min.values()], bpmOf);
      if (v.bench == null) continue;
      crossSection.push({ Y, t, split: mean(b2.map(x => x.y)) - mean(re.map(x => x.y)), bench: v.bench, starters: v.starters });
    }
  }
  return { rows, crossSection, coverage };
}

function regress(rows, fKey, extra) {
  const use = rows.filter(r => r.F[fKey] != null && (!extra || r.Fsplit != null));
  const X = use.map(r => (extra ? [r.M, r.F[fKey], r.Fsplit] : [r.M, r.F[fKey]]));
  const fit = EC.ols(X, use.map(r => r.resid));
  return { n: fit.n, m: { b: fit.beta[1], t: fit.beta[1] / fit.se[1] }, f: { b: fit.beta[2], se: fit.se[2], t: fit.beta[2] / fit.se[2] },
    split: extra ? { b: fit.beta[3], t: fit.beta[3] / fit.se[3] } : null };
}
const corr = (xs, ys) => { const mx = mean(xs), my = mean(ys); const c = mean(xs.map((x, i) => (x - mx) * (ys[i] - my))); return c / (sd(xs) * sd(ys)); };

async function main() {
  const { rows, crossSection, coverage } = await build();
  const strict = rows.filter(r => r.strict);
  const lab = (t) => `${t - 1}-${String(t).slice(2)}`;

  console.log(`depth-b2b-1 — ${ERA.toUpperCase()} era (${YEARS.map(lab).join(', ')})\n`);
  console.log('== Coverage ==');
  for (const Y of YEARS) {
    const c = coverage[Y];
    console.log(`  ${lab(Y)}: ${c.games} games, ${c.withMin} with minutes, ${c.rows} rows (≥8 prior games; +${c.rowsRelaxed} at ≥4), match ${(100 * c.matched / c.min).toFixed(1)}% of minutes, ${c.benchShort} rows with a short bench`);
  }
  const Fs = strict.map(r => r.F.bench);
  console.log(`  pooled rows ${strict.length} · sd(F) ${f2(sd(Fs))} · mean |F| ${f2(mean(Fs.map(Math.abs)))}\n`);
  if (has('--check')) return;

  console.log('== Judged regression: resid ~ 1 + M + F (bench 6–10, ≥ 8 prior games) ==');
  const pooled = regress(strict, 'bench');
  console.log(`  pooled   n ${pooled.n} · M ${f2(pooled.m.b)} (t ${f2(pooled.m.t)}) · F ${f2(pooled.f.b)} ± ${f2(pooled.f.se)} (t ${f2(pooled.f.t)})`);
  for (const Y of YEARS) {
    const r = regress(strict.filter(x => x.Y === Y), 'bench');
    console.log(`  ${lab(Y)}  n ${r.n} · M ${f2(r.m.b)} (t ${f2(r.m.t)}) · F ${f2(r.f.b)} ± ${f2(r.f.se)} (t ${f2(r.f.t)})`);
  }

  console.log('\n== Descriptives ==');
  const joint = regress(strict, 'bench', true);
  console.log(`  joint with b2b-1-style margin split: n ${joint.n} · F ${f2(joint.f.b)} (t ${f2(joint.f.t)}) · split ${f2(joint.split.b)} (t ${f2(joint.split.t)})`);
  const cs = crossSection;
  if (cs.length) {
    console.log(`  cross-section (${cs.length} team-seasons): r(full-season b2b split, bench) ${f2(corr(cs.map(x => x.split), cs.map(x => x.bench)))}, r(split, starters) ${f2(corr(cs.map(x => x.split), cs.map(x => x.starters)))}`);
  }

  console.log('\n== Robustness (direction only) ==');
  for (const [name, key, rel] of [['spots 6–9', 'bench69'], ['spots 6–11', 'bench611'], ['minutes-weighted 6–10', 'benchWt'], ['starters 1–5 (mechanism check)', 'starters'], ['≥ 4 prior games', 'bench', true]]) {
    const r = regress(rel ? rows : strict, key);
    console.log(`  ${name.padEnd(32)} n ${r.n} · F ${f2(r.f.b)} ± ${f2(r.f.se)} (t ${f2(r.f.t)})`);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
