#!/usr/bin/env node
// ============================================================
// research-variance.js — var-1 (B1): do underdogs in high-three-point games beat their moneyline?
// ============================================================
// Pre-registered in VARIANCE_RESEARCH.md (written before this file). Same games and features as
// coinflip-1 (research-coinflip.js build()): 2021-26 regular seasons, DraftKings / ESPN BET closes,
// both teams 5+ prior games. Train 2021-24, holdout 2024-26; quintile cuts from train only.
//
//   node research-variance.js              decisions Q1, Q2, M1 and the described tables
//   node research-variance.js --dump F     write one row per scored game (for the second implementation)
//   node research-variance.js --game ID    one game's numbers, for hand checks
// Cached data only; the Odds API key is cleared, nothing spends credits.
// ============================================================
delete process.env.ODDS_API_KEY;
const fs = require('fs');
const { build } = require('./research-coinflip.js');
const { load } = require('./research-luck-schedule.js');
const { loadOld } = require('./research-situations.js');

const TRAIN = ['2021-22', '2022-23', '2023-24'], HOLD = ['2024-25', '2025-26'];
const arg = (f) => { const i = process.argv.indexOf(f); return i > 0 ? process.argv[i + 1] : null; };
const implied = (a) => (a < 0 ? -a / (-a + 100) : 100 / (a + 100));
const dec = (a) => (a > 0 ? 1 + a / 100 : 1 + 100 / -a);
const mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
const sd = (xs) => { const m = mean(xs); return Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1)); };
const Phi = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989422804014327 * Math.exp(-z * z / 2);
  const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - p : p; };
// Acklam's inverse normal.
function PhiInv(p) {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const pl = 0.02425;
  if (p < pl) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p > 1 - pl) { const q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  const q = p - 0.5, r = q * q;
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}
function ols1(x, y) {   // slope and its t for y = a + b x
  const mx = mean(x), my = mean(y); let sxx = 0, sxy = 0;
  for (let i = 0; i < x.length; i++) { sxx += (x[i] - mx) ** 2; sxy += (x[i] - mx) * (y[i] - my); }
  const b = sxy / sxx, a = my - b * mx; let sse = 0;
  for (let i = 0; i < x.length; i++) sse += (y[i] - a - b * x[i]) ** 2;
  return { b, t: b / Math.sqrt(sse / (x.length - 2) / sxx), perSd: b * sd(x) };
}

// Rows: coinflip-1's features joined to each game's close and score.
function rows() {
  const log = console.log; console.log = () => {};
  const base = build();
  const info = new Map();
  for (const L of [loadOld(), load()]) for (const s of Object.values(L.seasons)) for (const g of s.games) { const c = s.close.get(g.id); if (c) info.set(g.id, { c, hs: g.hs, as: g.as }); }
  console.log = log;
  const out = [];
  for (const r of base) {
    const { c, hs, as } = info.get(r.id);
    const pH = implied(c.mlHome) / (implied(c.mlHome) + implied(c.mlAway));
    if (pH === 0.5) continue;
    const dogHome = pH < 0.5, pDog = dogHome ? pH : 1 - pH, dogWon = dogHome ? hs > as : as > hs;
    let sigma = null;
    if (Math.abs(c.spreadHome) >= 2) { const s = -c.spreadHome / PhiInv(pH); if (s > 0 && s >= 4 && s <= 40) sigma = s; }
    out.push({ season: r.season, id: r.id, date: r.date, home: r.home, away: r.away, X: r.V1, pace: r.V2, spreadHome: c.spreadHome, mlHome: c.mlHome, mlAway: c.mlAway,
      pH, dogHome, pDog, dogWon, dDog: dec(dogHome ? c.mlHome : c.mlAway), dogSpread: Math.abs(c.spreadHome), resid: r.resid, sigma, book: c.book });
  }
  return out;
}

const quint = (vals) => { const s = [...vals].sort((a, b) => a - b); return [0.2, 0.4, 0.6, 0.8].map(q => s[Math.floor(q * s.length)]); };
const qOf = (cuts, x) => cuts.filter(c => x >= c).length;   // 0..4
function tally(xs) {
  const w = xs.filter(r => r.dogWon).length, e = xs.reduce((s, r) => s + r.pDog, 0), v = xs.reduce((s, r) => s + r.pDog * (1 - r.pDog), 0);
  const ret = xs.length ? xs.reduce((s, r) => s + (r.dogWon ? r.dDog - 1 : -1), 0) / xs.length : 0;
  return { n: xs.length, w, e, z: v ? (w - e) / Math.sqrt(v) : 0, ex: xs.length ? 100 * (w - e) / xs.length : 0, ret: 100 * ret };
}
const fmt = (t) => `${t.w}/${t.n} vs ${t.e.toFixed(1)} · excess ${t.ex >= 0 ? '+' : ''}${t.ex.toFixed(1)} pts · z ${t.z >= 0 ? '+' : ''}${t.z.toFixed(2)} · return ${t.ret >= 0 ? '+' : ''}${t.ret.toFixed(1)}%`;

function main() {
  const R = rows();
  if (arg('--dump')) { fs.writeFileSync(arg('--dump'), JSON.stringify(R)); console.log(`wrote ${R.length} rows to ${arg('--dump')}`); }
  if (arg('--game')) { console.log(JSON.stringify(R.find(r => String(r.id) === arg('--game')), null, 1)); return; }
  const tr = R.filter(r => TRAIN.includes(r.season)), ho = R.filter(r => HOLD.includes(r.season));
  const cuts = quint(tr.map(r => r.X)), pcuts = quint(tr.map(r => r.pace));
  for (const r of R) { r.q = qOf(cuts, r.X); r.qp = qOf(pcuts, r.pace); }
  console.log(`var-1: ${R.length} games (train ${tr.length}, holdout ${ho.length}); mean X ${mean(R.map(r => r.X)).toFixed(4)}`);
  console.log(`X quintile cuts (train): ${cuts.map(c => c.toFixed(4)).join(' / ')}`);

  console.log('\n## Decisions');
  const q1t = tally(tr.filter(r => r.q === 4)), q1h = tally(ho.filter(r => r.q === 4));
  const q2t = tally(tr.filter(r => r.q === 0)), q2h = tally(ho.filter(r => r.q === 0));
  console.log(`Q1 top quintile, underdogs   train ${fmt(q1t)}\n                              holdout ${fmt(q1h)}\n   → ${q1t.z >= 2 && q1h.z >= 1 ? 'PASS' : 'FAIL'}`);
  console.log(`Q2 bottom quintile, underdogs train ${fmt(q2t)}\n                              holdout ${fmt(q2h)}\n   → ${q2t.z <= -2 && q2h.z <= -1 ? 'PASS' : 'FAIL'}`);
  const mt = tr.filter(r => r.sigma != null), mh = ho.filter(r => r.sigma != null);
  const m1t = ols1(mt.map(r => r.X), mt.map(r => r.sigma)), m1h = ols1(mh.map(r => r.X), mh.map(r => r.sigma));
  console.log(`M1 book's implied σ on X     train n ${mt.length} slope/sd ${m1t.perSd >= 0 ? '+' : ''}${m1t.perSd.toFixed(3)} pts, t ${m1t.t.toFixed(2)} · holdout n ${mh.length} slope/sd ${m1h.perSd >= 0 ? '+' : ''}${m1h.perSd.toFixed(3)}, t ${m1h.t.toFixed(2)}\n   → books ${m1t.t >= 2 && m1h.t >= 1 ? 'DO' : 'do NOT'} widen their implied σ with X`);

  console.log('\n## Described');
  console.log('Underdogs by X quintile (all seasons):');
  for (let q = 0; q < 5; q++) {
    const xs = R.filter(r => r.q === q), sg = xs.filter(r => r.sigma != null);
    console.log(`  Q${q + 1}: ${fmt(tally(xs))} · realized sd ${sd(xs.map(r => r.resid)).toFixed(2)} · book σ (median) ${[...sg.map(r => r.sigma)].sort((a, b) => a - b)[Math.floor(sg.length / 2)].toFixed(2)}`);
  }
  console.log('By season, top quintile / bottom quintile:');
  for (const s of [...TRAIN, ...HOLD]) console.log(`  ${s}: top ${fmt(tally(R.filter(r => r.season === s && r.q === 4)))} | bottom ${fmt(tally(R.filter(r => r.season === s && r.q === 0)))}`);
  console.log('Top quintile by spread band:');
  for (const [lab, lo, hi] of [['1–5', 0, 5.25], ['5.5–10', 5.25, 10.25], ['10.5+', 10.25, 99]]) console.log(`  dog by ${lab}: ${fmt(tally(R.filter(r => r.q === 4 && r.dogSpread >= lo && r.dogSpread < hi)))}`);
  console.log('Pace (V2) quintiles instead of X:');
  for (let q = 0; q < 5; q++) { const xs = R.filter(r => r.qp === q); console.log(`  P${q + 1}: ${fmt(tally(xs))} · realized sd ${sd(xs.map(r => r.resid)).toFixed(2)}`); }

  // Straight-up check: replace the book's σ with the realized sd of the top quintile; how many underdogs pass 50%?
  const top = R.filter(r => r.q === 4), sdTop = sd(top.map(r => r.resid));
  const flips = top.filter(r => r.sigma != null && Phi(-r.dogSpread / sdTop) > 0.5).length;
  const moved = top.filter(r => r.sigma != null).map(r => Phi(-r.dogSpread / sdTop) - Phi(-r.dogSpread / r.sigma));
  console.log(`Straight-up check: top-quintile realized sd ${sdTop.toFixed(2)}; with it in place of the book's σ, underdog chances move ${(100 * mean(moved)).toFixed(2)} pts on average; underdogs pushed past 50%: ${flips} of ${moved.length}`);
}

if (require.main === module) main();
module.exports = { rows, tally, quint, qOf, PhiInv };
