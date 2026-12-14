#!/usr/bin/env node
// ============================================================
// research-form.js — preseason rating vs this season, games 21+ (form-1)
// ============================================================
// Pre-registered in FORM_RESEARCH.md (SHA-256 909789c9…, 2026-12-14, before this file was written).
// Reuses engine-close-1/2's walk, closes and row join unchanged (research-engine-close.js).
//
//   node research-form.js          the decision, then the described numbers
//   node research-form.js --check  input checks only (parts rebuild pred, row counts, a planted signal)
// ESPN caches only; the Odds API key is cleared, nothing spends credits.
// ============================================================
delete process.env.ODDS_API_KEY;
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const EC = require('./research-engine-close.js');
const { ols, walk, earlyGames, espnGames, rowsFor, normalCdf } = EC;

const EARLY = [2016, 2017, 2018, 2019, 2020, 2021];   // B-Ref years: 2015-16 … 2020-21
const LATE = [2022, 2023, 2024, 2025, 2026];          // 2021-22 … 2025-26
const SIGMA = 12.5, HCA = 2.0;
const label = (t) => `${t - 1}-${String(t).slice(2)}`;
const has = (f) => process.argv.includes(f);
const late21 = (r) => r.gMin > 20;
const mid = (r) => r.gMin > 5 && r.gMin <= 20;
const fit = (rs) => ols(rs.map(r => [r.dPrior, r.dForm, r.dRest]), rs.map(r => r.resid));
const f3 = (x) => (x >= 0 ? '+' : '') + x.toFixed(3);

function rowsAll() {
  const W = walk();
  const e = earlyGames(), l = espnGames();
  const early = rowsFor(W, e.games, new Map(), 'engine', EARLY);
  const late = rowsFor(W, l.games, new Map(), 'engine', LATE);
  return { W, early: early.rows.filter(r => r.dPrior != null), late: late.rows.filter(r => r.dPrior != null),
    unjoined: early.unjoined.length + late.unjoined.length, skipped: { early: e.skipped, late: l.skipped } };
}

function check() {
  const { W, early, late, unjoined, skipped } = rowsAll();
  const err = W.engine.filter(r => r.pH).map(r => Math.abs(r.pH.prior - r.pA.prior + r.pH.cur - r.pA.cur + HCA + r.restH - r.restA - r.pred));
  console.log(`parts rebuild pred: max |error| ${Math.max(...err).toExponential(2)} over ${err.length} walk games`);
  console.log(`rows: 2015-21 ${early.length} (games 21+: ${early.filter(late21).length}); 2021-26 ${late.length} (games 21+: ${late.filter(late21).length}); unjoined ${unjoined}; skipped ${JSON.stringify(skipped)}`);
  // Planted signal: resid' = resid − 0.4 × dPrior must come back 0.4 lower on the prior coefficient.
  const rs = early.filter(late21), a = fit(rs), b = fit(rs.map(r => ({ ...r, resid: r.resid - 0.4 * r.dPrior })));
  console.log(`planted −0.4 on prior: ${a.beta[1].toFixed(4)} → ${b.beta[1].toFixed(4)} (difference ${(b.beta[1] - a.beta[1]).toFixed(4)})`);
  // engine-close-1's described number must be reproduced on 2021-26 games 21+.
  const L = fit(late.filter(late21));
  console.log(`2021-26 games 21+ prior coefficient ${L.beta[1].toFixed(2)} ± ${L.se[1].toFixed(2)} (engine-close-1 reported −0.42 ± 0.17)`);
}

function main() {
  const { early, late, unjoined, skipped } = rowsAll();
  const E = early.filter(late21);
  console.log(`form-1: 2015-21 rows ${early.length}, games 21+ ${E.length}; unjoined ${unjoined}; lines skipped ${JSON.stringify(skipped.early)}`);

  // ── the decision ──
  const all = fit(E), per = EARLY.map(t => fit(E.filter(r => r.t === t)));
  const b = all.beta[1], se = all.se[1], neg = per.filter(f => f.beta[1] < 0).length;
  const pass = b < 0 && b / se <= -2 && neg >= 4;
  console.log('\nDecision: resid ~ prior + form + rest, 2015-16 … 2020-21, games 21+');
  console.log(`  prior ${f3(b)} ± ${se.toFixed(3)}  t ${(b / se).toFixed(2)}  by season ${per.map(f => f.beta[1].toFixed(2)).join(' / ')}`);
  console.log(`  ${pass ? 'PASS' : 'FAIL'}: below 0 with t ≤ −2 ${b < 0 && b / se <= -2 ? '✓' : '✗'}, negative in ≥ 4 of 6 seasons ${neg >= 4 ? '✓' : '✗'} (${neg})`);

  // ── described ──
  console.log('\nDescribed');
  console.log(`  2015-21 games 21+: form ${f3(all.beta[2])} ± ${all.se[2].toFixed(3)}, rest ${f3(all.beta[3])} ± ${all.se[3].toFixed(3)}, intercept ${all.beta[0].toFixed(2)} ± ${all.se[0].toFixed(2)}`);
  const M = fit(early.filter(mid));
  console.log(`  2015-21 games 6-20 (n ${early.filter(mid).length}): prior ${f3(M.beta[1])} ± ${M.se[1].toFixed(3)}, form ${f3(M.beta[2])} ± ${M.se[2].toFixed(3)}`);
  const ten = [...E, ...late.filter(late21)], T = fit(ten), b10 = T.beta[1];
  console.log(`  b10 (games 21+, 2015-26, n ${ten.length}): prior ${f3(b10)} ± ${T.se[1].toFixed(3)}  t ${(b10 / T.se[1]).toFixed(2)}; form ${f3(T.beta[2])} ± ${T.se[2].toFixed(3)}`);
  console.log('  prior coefficient by season, games 21+:');
  for (const t of [...EARLY, ...LATE]) { const F = fit(ten.filter(r => r.t === t)); console.log(`    ${label(t)}  n ${String(F.n || ten.filter(r => r.t === t).length).padStart(4)}  ${f3(F.beta[1])} ± ${F.se[1].toFixed(3)}`); }

  // In sample: the engine and the engine with b10 × prior, against the close.
  const bS = +b10.toFixed(2);
  const sc = (rs, f) => { let mse = 0, br = 0, n = 0; for (const r of rs) { const m = f(r); mse += (r.y - m) ** 2; if (r.y !== 0) { br += (normalCdf(m / SIGMA) - (r.y > 0 ? 1 : 0)) ** 2; n++; } } return { mse: mse / rs.length, brier: br / n }; };
  const eng = sc(ten, r => r.pred), sh = sc(ten, r => r.pred + bS * r.dPrior), cl = sc(ten, r => r.mkt);
  console.log(`  in sample, games 21+ 2015-26 (b ${bS}): squared margin error engine ${eng.mse.toFixed(2)}, shadow ${sh.mse.toFixed(2)}, close ${cl.mse.toFixed(2)}`);
  console.log(`    Brier (margin → Φ(m/12.5)): engine ${eng.brier.toFixed(4)}, shadow ${sh.brier.toFixed(4)}, close ${cl.brier.toFixed(4)}`);
  const flips = ten.filter(r => (r.pred > 0) !== (r.pred + bS * r.dPrior > 0));
  console.log(`    winner picks the shadow flips: ${flips.length} of ${ten.length}; the shadow's side won ${flips.filter(r => (r.y > 0) === (r.pred + bS * r.dPrior > 0) && r.y !== 0).length}`);

  // This season's live rows (seen; described only).
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/season-ledger.js'), 'utf8') + ';this.__=SEASON_LEDGER', ctx);
  const inv = (p) => { let lo = -6, hi = 6; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (normalCdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  const live = ctx.__.filter(r => r.source !== 'backfill' && r.trust && r.trust.comps && r.trust.comps.prior != null);
  let flip = 0, flipW = 0, settled = 0;
  for (const r of live) {
    const p = r.pOursReport != null ? r.pOursReport : r.pOurs, m = SIGMA * inv(p), m2 = m + bS * r.trust.comps.prior;
    if ((m > 0) !== (m2 > 0)) { flip++; if (r.result && r.result.homeScore != null) { settled++; flipW += ((r.result.homeScore > r.result.awayScore) === (m2 > 0)); } }
  }
  console.log(`  this season's live rows with comps (${live.length}): shadow flips ${flip} winner picks; settled ${settled}, shadow's side won ${flipW}`);
  return { pass, b10: bS };
}

if (require.main === module) has('--check') ? check() : main();
