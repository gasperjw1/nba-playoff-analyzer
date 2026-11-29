// ============================================================
// RESEARCH — the model's upset calls on 11 past seasons (upset-1h, UPSET_HISTORY_RESEARCH.md)
// ============================================================
// Pre-registered in UPSET_HISTORY_RESEARCH.md (commit 92c6469) before this file was written.
// Core-engine predictions from the engine-close walk (.cache/engine-walk.json); closes from the same
// joins as engine-close-1/2. Reads caches only; no network, no API credits.
//
// Usage: node research-upset-history.js
// ============================================================
const fs = require('fs');
const path = require('path');
const E = require('./research-engine-close.js');

const SEASONS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const EARLY_DIR = path.join(__dirname, '.cache/espn-nba/early');
const EXCLUDED_BOOK = /opening|live|consensus|accuscore|teamrankings|numberfire/i;
const dec = (a) => (a > 0 ? 1 + a / 100 : 1 + 100 / -a);
const lab = (t) => `${t - 1}-${String(t).slice(2)}`;

// 2015-21: the median moneyline per side across the listed books (engine-close-2's book filter).
function earlyPrices(id) {
  const f = path.join(EARLY_DIR, `odds-${id}.json`);
  if (!fs.existsSync(f)) return null;
  const books = JSON.parse(fs.readFileSync(f, 'utf8')).providers.filter(p => p.name && !EXCLUDED_BOOK.test(p.name) && p.home != null && p.away != null && Math.abs(p.home) >= 100 && Math.abs(p.away) >= 100);
  if (books.length < 2) return null;
  // Median of decimal prices, back to American, so plus and minus prices average sensibly.
  const md = (xs) => E.median(xs.map(dec)), am = (d) => (d >= 2 ? Math.round((d - 1) * 100) : -Math.round(100 / (d - 1)));
  return { mlHome: am(md(books.map(p => p.home))), mlAway: am(md(books.map(p => p.away))) };
}

function calls() {
  const W = E.walk(), late = E.espnGames().games, early = E.earlyGames().games, healthy = E.healthyFlags(late);
  const out = [];
  for (const t of SEASONS) {
    const { rows } = E.rowsFor(W, t <= 2021 ? early : late, t <= 2021 ? new Map() : healthy, 'engine', [t]);
    for (const r of rows) {
      if (r.pMkt == null) continue;
      const homeDog = r.pMkt < 0.5;
      if ((r.pEng > 0.5) !== homeDog) continue;
      const pm = homeDog ? r.pMkt : 1 - r.pMkt, pe = homeDog ? r.pEng : 1 - r.pEng;
      const px = t <= 2021 ? earlyPrices(r.id) : { mlHome: r.mlHome, mlAway: r.mlAway };
      out.push({ t, date: r.date, team: homeDog ? r.home : r.away, gap: pe - pm, pm, won: homeDog ? r.y > 0 : r.y < 0,
        odds: px ? (homeDog ? px.mlHome : px.mlAway) : null, healthy: t >= 2022 ? r.healthy : null, gMin: r.gMin });
    }
  }
  return out;
}

function tally(cs) {
  const n = cs.length, w = cs.filter(c => c.won).length, e = cs.reduce((s, c) => s + c.pm, 0), v = cs.reduce((s, c) => s + c.pm * (1 - c.pm), 0);
  const priced = cs.filter(c => c.odds != null), u = priced.reduce((s, c) => s + (c.won ? dec(c.odds) - 1 : -1), 0);
  return { n, w, e, z: v ? (w - e) / Math.sqrt(v) : null, ex: n ? (w - e) / n : null, exSe: n ? Math.sqrt(v) / n : null, roi: priced.length ? u / priced.length : null, priced: priced.length };
}
const f1 = (x, d = 1) => (x == null ? '—' : x.toFixed(d));
const line = (label, t) => `${label.padEnd(34)} ${String(t.w).padStart(4)}/${String(t.n).padEnd(5)} won vs ${f1(t.e).padStart(6)} expected · excess ${t.ex == null ? '—' : (t.ex >= 0 ? '+' : '') + (100 * t.ex).toFixed(1) + ' pp'} · z ${f1(t.z, 2).padStart(5)} · return at the close ${t.roi == null ? '—' : (t.roi >= 0 ? '+' : '') + (100 * t.roi).toFixed(1) + '%'} (${t.priced} priced)`;

function main() {
  const all = calls(), big = all.filter(c => c.gap >= 0.08), small = all.filter(c => c.gap < 0.08);
  console.log(`upset calls ${all.length} (gap 8+: ${big.length}, under 8: ${small.length})`);

  console.log('\n== Q1 (decided): 8+ point upset calls, 2015-26 ==');
  const q1 = tally(big); console.log(line('all seasons', q1));
  let up = 0; for (const t of SEASONS) { const s = tally(big.filter(c => c.t === t)); if (s.w > s.e) up++; console.log(line('  ' + lab(t), s)); }
  console.log(`Decision Q1: ${q1.z >= 2 && up >= 7 ? 'PASS' : 'FAIL'} (z ${f1(q1.z, 2)}, above expectation in ${up} of 11 seasons; needs z ≥ 2 and 7 of 11)`);

  console.log('\n== Q1b (decided): 8+ calls on healthy games, 2021-26 ==');
  const hb = big.filter(c => c.healthy === true), q1b = tally(hb); console.log(line('healthy, all seasons', q1b));
  let upb = 0; for (const t of SEASONS.filter(t => t >= 2022)) { const s = tally(hb.filter(c => c.t === t)); if (s.w > s.e) upb++; console.log(line('  ' + lab(t), s)); }
  console.log(`Decision Q1b: ${q1b.z >= 2 && upb >= 4 ? 'PASS' : 'FAIL'} (z ${f1(q1b.z, 2)}, above expectation in ${upb} of 5 seasons; needs z ≥ 2 and 4 of 5)`);

  console.log('\n== Q2 (described): 8+ against under 8 ==');
  const tb = tally(big), ts = tally(small); console.log(line('gap 8+', tb)); console.log(line('gap under 8', ts));
  const d = tb.ex - ts.ex, se = Math.sqrt(tb.exSe ** 2 + ts.exSe ** 2);
  console.log(`difference in excess: ${(100 * d).toFixed(1)} pp ± ${(100 * se).toFixed(1)} (z ${(d / se).toFixed(2)})`);

  console.log('\n== Q3 (described): shape ==');
  for (const [l, f] of [['gap 8–12', c => c.gap >= 0.08 && c.gap < 0.12], ['gap 12–20', c => c.gap >= 0.12 && c.gap < 0.20], ['gap 20+', c => c.gap >= 0.20],
    ['8+, dog +120 or longer', c => c.gap >= 0.08 && c.odds != null && c.odds >= 120], ['8+, dog shorter than +120', c => c.gap >= 0.08 && c.odds != null && c.odds < 120],
    ['8+, before both teams\' 10th game', c => c.gap >= 0.08 && c.gMin < 10], ['8+, after', c => c.gap >= 0.08 && c.gMin >= 10],
    ['8+, unhealthy games 2021-26', c => c.gap >= 0.08 && c.healthy === false], ['all calls', () => true]]) console.log(line(l, tally(all.filter(f))));
}

main();
