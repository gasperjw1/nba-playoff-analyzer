// ============================================================
// Tests for the 2026-27 regular-season model
// Run: node test-season.js
// ============================================================

const fs = require('fs');
const path = require('path');
const vm = require('vm');

let passed = 0, failed = 0;
function assert(cond, msg) { if (cond) passed++; else { failed++; console.error('  ✗ ' + msg); } }
function near(a, b, tol, msg) { assert(Math.abs(a - b) <= tol, `${msg} (got ${a}, want ${b} ± ${tol})`); }

function loadCtx(withSnapshot, withUi) {
  const toVar = (code) => code.replace(/^(const|let) /gm, 'var ');
  const store = {};
  const ctx = vm.createContext({
    console, Math, Array, Object, Set, Map, JSON, parseInt, parseFloat, isNaN, isFinite, Boolean, Number, String, RegExp, Date, Error, Intl,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
  });
  const load = (rel) => vm.runInContext(toVar(fs.readFileSync(path.join(__dirname, rel), 'utf8')), ctx);
  load('js/season/data/season-constants.js');
  load('js/season/data/player-priors.js');
  load('js/season/data/chemistry-fit.js');
  load('js/season/data/aging-fit.js');
  load('js/season/data/season-ledger.js');
  if (withSnapshot && fs.existsSync(path.join(__dirname, 'js/season/data/slate-snapshot.js'))) {
    load('js/season/data/slate-snapshot.js');
    // On a day with no NBA games the snapshot is empty; tests that need a real slate then use a saved two-game one.
    ctx.committedSlate = ctx.SEASON_SLATE_SNAPSHOT;
    if (!ctx.SEASON_SLATE_SNAPSHOT.games.length) ctx.SEASON_SLATE_SNAPSHOT = JSON.parse(fs.readFileSync(path.join(__dirname, 'test-fixtures/season-slate.json'), 'utf8'));
  }
  load('js/season/adapters.js');
  load('js/season/engine.js');
  load('js/season/props.js');
  load('js/season/ensemble.js');
  load('js/season/trust.js');
  load('js/season/ledger.js');
  load('js/season/props-ledger.js');
  load('js/season/parlay.js');
  load('js/season/pitch.js');
  load('js/season/pitch2.js');
  load('js/season/flat.js');
  load('js/season/fade.js');
  load('js/season/pitch3.js');
  load('js/season/b2b.js');
  load('js/season/morning.js');
  load('js/season/pitch4.js');
  load('js/season/all25.js');
  load('js/season/choices.js');
  load('js/season/data/night-ledger.js');
  load('js/season/night.js');
  load('js/season/pitch5.js');
  load('js/season/scoreboard.js');
  load('js/season/data/ball-knower.js');
  load('js/season/ball.js');
  if (withUi) {
    const el = () => ({ style: {}, innerHTML: '', value: '', textContent: '', className: '', appendChild: () => {}, querySelector: () => null, querySelectorAll: () => [], classList: { add() {}, remove() {} } });
    ctx.document = { getElementById: el, createElement: el, querySelector: () => null, querySelectorAll: () => [] };
    ctx.navigator = { clipboard: null };
    ctx.alert = () => {}; ctx.prompt = () => {}; ctx.confirm = () => false;
    load('js/season/ui.js');
    load('js/season/pages.js');
  }
  return ctx;
}

// A two-team synthetic slate with controllable inputs. Synthetic players
// have no games this season (the teams have none either); seedPriors gives
// each a full 2025-26 season with his team, so the team ratings "contain"
// the whole roster the way a real team's rating does.
function makePlayer(id, name, min, pts, reb, ast, extra) {
  return { id, name, pos: 'G', status: 'Available', availability: 1, projMin: min, starter: min >= 28, depthRank: 1,
    avg: { min, pts, reb, ast, tpm: pts * 0.08, stl: 1, blk: 0.5, to: 2, fgm: pts * 0.36, fga: pts * 0.78, ftm: pts * 0.15, fta: pts * 0.18, tpa: pts * 0.22 },
    seasonGames: 0, games: 60, h2h: null, recent: null, ...(extra || {}) };
}
function priorEntry(c, p, tm) {
  return { n: p.name, s26: [82, ...c.NBAI_STAT_KEYS.map(k => p.avg[k])],
    a26: [c.boxToBpm(p.avg), null, null, 82 * p.avg.min, null, null, null, null, null, null], tm };
}
function seedPriors(c, slate) {
  for (const t of Object.values(slate.teams)) for (const p of t.players) c.SEASON_PLAYER_PRIORS.players[p.id] = priorEntry(c, p, { [t.abbr]: 82 });
  c._priorsByTeamCache = null;
  return slate;
}
function makeTeam(abbr, ortg, drtg, pace, players, rest) {
  return { abbr, name: abbr, city: abbr, logo: null, prior: { ortg, drtg, pace, games: 82 }, current: { ppg: null, papg: null, games: 0 },
    rest: { restDays: 1, backToBack: false, threeInFour: false, schedulePoints: 0, ...(rest || {}) }, players };
}
function rotation(prefix) {
  const mins = [34, 33, 32, 30, 28, 22, 20, 16, 14, 11];
  const pts = [24, 19, 16, 13, 11, 10, 8, 6, 5, 3];
  return mins.map((m, i) => makePlayer(`${prefix}${i}`, `${prefix} Player ${i}`, m, pts[i], 5, 3));
}
function makeSlate(c) {
  const A = makeTeam('AAA', 114.5, 114.5, 99, rotation('a'));
  const B = makeTeam('BBB', 114.5, 114.5, 99, rotation('b'));
  const slate = { source: 'test', date: '2026-11-01', fetchedAt: null, modelVersion: 't', league: { ortg: 114.5, pace: 99, derived: false },
    teams: { AAA: A, BBB: B }, games: [{ id: 'g1', tip: '2099-01-01T00:00Z', venue: null, home: 'AAA', away: 'BBB', market: { mlHome: -150, mlAway: 130, spreadHome: -3, total: 228, book: 'T' }, external: { nbai: { pHome: 0.62 } } }] };
  return c ? seedPriors(c, slate) : slate;
}

console.log('TEST 1: probability math');
{
  const c = loadCtx(false);
  near(c.normalCdf(0), 0.5, 1e-6, 'Φ(0)');
  near(c.normalCdf(1.96), 0.975, 1e-3, 'Φ(1.96)');
  near(c.marginToWinProb(7), 0.712, 0.01, '7-pt favourite ≈ 71%');
  near(c.marginToWinProb(10), 0.788, 0.01, '10-pt favourite ≈ 79%');
  near(c.winProbToMargin(c.marginToWinProb(4.3)), 4.3, 0.01, 'margin ↔ prob round trip');
  near(c.americanToProb(-150), 0.6, 1e-6, 'american −150');
  near(c.americanToProb(130), 100 / 230, 1e-6, 'american +130');
  near(c.noVigHomeProb(-110, -110), 0.5, 1e-9, 'no-vig pick-em');
  const nv = c.noVigHomeProb(-150, 130); assert(nv > 0.57 && nv < 0.59, 'no-vig −150/+130 ≈ 58%');
  assert(c.probToAmerican(0.6) === -150, 'prob → american');
  near(c.invLogit(c.logit(0.37)), 0.37, 1e-9, 'logit round trip');
}

console.log('TEST 2: team strength shrinkage');
{
  const c = loadCtx(false);
  const league = { ortg: 114.5, pace: 99 };
  const t = makeTeam('X', 120.5, 110.5, 100, []);                // +10 last season
  const s0 = c.calcSeasonTeamStrength(t, league);
  near(s0.net, 10 * c.SEASON_PRIOR_RETENTION, 0.01, 'no current games → prior × retention');
  assert(s0.currentWeight === 0, 'weight 0 with no games');
  t.current = { ppg: 100, papg: 110, games: 20 };                 // −10 per game this season
  const s20 = c.calcSeasonTeamStrength(t, league);
  near(s20.currentWeight, 0.5, 1e-6, 'K=20 → half weight at 20 games');
  near(s20.net, 0.5 * (-10) + 0.5 * 10 * c.SEASON_PRIOR_RETENTION, 0.05, 'blend of current and prior');
  t.current = { ppg: 100, papg: 110, games: 82 };
  assert(c.calcSeasonTeamStrength(t, league).currentWeight > 0.8, 'full season dominates');
}

console.log('TEST 3: player value (BPM) and roster adjustment');
{
  const c = loadCtx(false);
  // Real 2025-26 priors (ESPN ids), valued at pace 100.
  const val = (id) => c.playerImpactPts({ id, avg: null, seasonGames: 0 }, 100);
  const sga = val('4278073'), jokic = val('3112335'), curry = val('3975'), caruso = val('2991350');
  assert(sga > 7 && sga < 10, `SGA worth 7-10 pts (got ${sga.toFixed(2)})`);
  assert(jokic > 9 && jokic < 12.5 && jokic > sga, `Jokić 9-12.5 and above SGA (got ${jokic.toFixed(2)})`);
  assert(curry > 3 && curry < 5.5, `Curry 3-5.5 (got ${curry.toFixed(2)})`);
  assert(caruso > 0.5 && caruso < 2.5, `Caruso's defense valued, 0.5-2.5 (got ${caruso.toFixed(2)})`);
  assert(val('4396993') > 2, 'Haliburton valued from 2024-25 though he missed 2025-26');

  // Profile blending.
  const prior = c.playerProfile({ id: '4278073', avg: null, seasonGames: 0 });
  assert(prior.source === 'prior' && prior.mpg > 30 && prior.mpg < 36 && prior.priorBpm > 9 && prior.priorBpm < 13, 'prior-only profile');
  const hot = c.playerProfile({ id: '4278073', seasonGames: 10, avg: { min: 34, pts: 40, reb: 6, ast: 7, tpm: 3, stl: 2, blk: 1, to: 2, fgm: 14, fga: 24, ftm: 9, fta: 10, tpa: 7 } });
  assert(hot.source === 'prior+current' && hot.currentBpm > prior.priorBpm && hot.bpm > prior.priorBpm && hot.bpm < hot.currentBpm, 'hot start pulls BPM partway');
  near(hot.bpm, (prior.priorBpm * 1000 + hot.currentBpm * 340) / 1340, 1e-6, '1000 prior minutes vs 340 current');
  const rookieAvg = { min: 30, pts: 20, reb: 5, ast: 4, tpm: 2, stl: 1, blk: 0.5, to: 2.5, fgm: 7, fga: 16, ftm: 4, fta: 5, tpa: 6 };
  const rookie = c.playerProfile({ id: 'no-history', seasonGames: 5, avg: rookieAvg });
  assert(rookie.source === 'current' && rookie.bpm < rookie.currentBpm && rookie.bpm > c.SEASON_IMPACT.replacementBpm, 'rookie regressed toward replacement');
  near(rookie.avg.pts, 20, 1e-9, 'rookie rates = his sample');
  assert(c.playerImpactPts({ id: 'deep', seasonGames: 20, avg: { ...rookieAvg, min: 6 } }) === 0, 'sub-8-minute players ignored');
  assert(c.playerProfile({ id: 'nobody', seasonGames: 0, avg: null }).source === 'none', 'no data → none');
  const avgLine = { min: 30, pts: 14, reb: 5, ast: 3, tpm: 1.5, stl: 0.9, blk: 0.5, to: 1.5, fgm: 5.2, fga: 11.5, ftm: 2.1, fta: 2.7, tpa: 4.2 };
  const b = c.boxToBpm(avgLine);
  assert(b > -2.5 && b < 2.5, `ordinary starter line → BPM near 0 (got ${b.toFixed(2)})`);

  // Roster vs rating.
  const slate = makeSlate(c);
  const A = slate.teams.AAA, s = c.calcSeasonTeamStrength(A, slate.league), pace = A.prior.pace;
  const adj = (team) => c.calcRosterAdjustment(team, s).adj;
  near(adj(A), 0, 1e-9, 'healthy roster that earned the rating → 0');
  const star = A.players[0], v = c.playerImpactPts(star, pace);
  assert(v > 1, `synthetic star has real value (got ${v.toFixed(2)})`);
  const swap = (pl, id, ch) => pl.map(p => p.id === id ? { ...p, ...ch } : p);
  near(adj({ ...A, players: swap(A.players, star.id, { availability: 0 }) }), -v, 0.006, 'star out → −value');
  near(adj({ ...A, players: swap(A.players, star.id, { availability: 0.5 }) }), -0.5 * v, 0.006, 'questionable → half');
  const r = c.calcRosterAdjustment({ ...A, players: swap(A.players, star.id, { availability: 0 }) }, s);
  assert(r.missing.length === 1 && r.missing[0].name === star.name, 'missing lists the absent star');

  const newcomer = makePlayer('n1', 'Newcomer', 30, 18, 6, 4);
  c.SEASON_PLAYER_PRIORS.players.n1 = priorEntry(c, newcomer, { ZZZ: 82 });
  const vn = c.playerImpactPts(newcomer, pace);
  // The fixture rotation plays exactly 240 minutes, so an arrival takes minutes from it.
  const withNew = c.calcRosterAdjustment({ ...A, players: [...A.players, newcomer] }, s);
  assert(withNew.minutes.raw === 270 && withNew.minutes.tonight === 240 && withNew.minutes.cut === 30, 'rotation capped at 240 minutes');
  // Rotation cap: the 30-minute arrival keeps his minutes; the cut comes off the bottom — the
  // 16-minute player drops to 11, the 14- and 11-minute players to 0.
  const byMin = (m) => A.players.find(p => p.avg.min === m), vOf = (p) => c.playerImpactPts(p, pace);
  const minOf = (res, id) => res.items.find(i => i.id === id).minTonight;
  assert(minOf(withNew, 'n1') === 30 && minOf(withNew, byMin(16).id) === 11 && minOf(withNew, byMin(14).id) === 0 && minOf(withNew, byMin(11).id) === 0, 'cut comes off the bottom of the rotation');
  near(withNew.adj, vn - vOf(byMin(16)) * 5 / 16 - vOf(byMin(14)) - vOf(byMin(11)), 0.02,
    'arrival adds his full value, less the bottom of the rotation he displaces');
  // Phantom deep bench (Nov 6, 2026: two Sixers at 16.7 and 12 prior minutes who did not play): the top
  // of the rotation keeps every minute.
  const ghosts = [makePlayer('g1', 'Ghost One', 16.7, 6, 2, 1), makePlayer('g2', 'Ghost Two', 12, 4, 2, 1)];
  ghosts.forEach(g => { c.SEASON_PLAYER_PRIORS.players[g.id] = priorEntry(c, g, { ZZZ: 82 }); });   // last season's minutes elsewhere
  c._priorsByTeamCache = null;
  const withGhosts = c.calcRosterAdjustment({ ...A, players: [...A.players, ...ghosts] }, s);
  // Itemised players (zero-value ones are not listed): the top keeps every minute, the 28.7 extra
  // minutes come off the bottom — the 14-minute player drops to 8.3 and the 11-minute player to 0.
  assert([34, 33, 32].every(m => minOf(withGhosts, byMin(m).id) === m) && minOf(withGhosts, byMin(16).id) === 16, 'phantom deep-bench minutes never reach the top of the rotation');
  near(minOf(withGhosts, byMin(14).id), 8.3, 1e-9, 'the cut reaches the 14-minute player first');
  assert(minOf(withGhosts, byMin(11).id) === 0 && withGhosts.minutes.cut === 28.7, 'and empties the bottom');
  near(adj({ ...A, players: [...swap(A.players, star.id, { availability: 0 }), newcomer] }), vn - v, 0.006,
    'arrival filling an injured starter\'s minutes adds his full value');
  near(adj({ ...A, players: [...A.players, { ...newcomer, availability: 0 }] }), 0, 1e-9, 'arrival who is out costs nothing — never in the rating');

  c.SEASON_PLAYER_PRIORS.players.d1 = priorEntry(c, makePlayer('d1', 'Departed', 30, 18, 6, 4), { AAA: 41 });
  c._priorsByTeamCache = null;
  const dep = c.calcRosterAdjustment(A, s);
  near(dep.adj, -vn * 0.5, 0.006, 'departed player removes his share of the rating (41/82)');
  assert(dep.items.some(i => i.kind === 'departed' && i.name === 'Departed'), 'departure itemised');
  delete c.SEASON_PLAYER_PRIORS.players.d1; c._priorsByTeamCache = null;

  const stars = Array.from({ length: 6 }, (_, i) => { const p = makePlayer('x' + i, 'X' + i, 34, 30, 8, 7); c.SEASON_PLAYER_PRIORS.players['x' + i] = priorEntry(c, p, { ZZZ: 82 }); return p; });
  assert(adj({ ...A, players: [...A.players, ...stars] }) === c.SEASON_IMPACT.teamCap, 'team cap applies');
}

console.log('TEST 4: rest adjustment');
{
  const c = loadCtx(false);
  assert(c.calcRestAdjustment({ restDays: 1 }) === 0, 'normal rest = 0');
  assert(c.calcRestAdjustment({ restDays: 0, backToBack: true }) === c.SEASON_REST.backToBack, 'b2b');
  assert(c.calcRestAdjustment({ restDays: 1, threeInFour: true }) === c.SEASON_REST.threeInFour, '3-in-4');
  assert(c.calcRestAdjustment({ restDays: 3 }) === c.SEASON_REST.longRestBonus, 'long rest');
  assert(c.calcRestAdjustment({ restDays: 0, backToBack: true, threeInFour: true }) === c.SEASON_REST.backToBack, 'b2b dominates 3-in-4');
}

console.log('TEST 5: game projection');
{
  const c = loadCtx(false);
  const slate = makeSlate(c);
  const p = c.projectSeasonGame(slate.games[0], slate);
  near(p.margin, c.SEASON_HCA, 1e-6, 'equal teams → margin = HCA');
  near(p.pHome, c.marginToWinProb(c.SEASON_HCA), 1e-4, 'pHome from margin');
  assert(p.homeScore - p.awayScore === Math.round(p.margin) || Math.abs((p.homeScore - p.awayScore) - p.margin) <= 1, 'score reproduces margin');
  // Each team's roster-fit adj moves its own scoring by offShare and the
  // opponent's by (1 − offShare): total shifts by (2·offShare − 1)·Σ adj.
  near(p.total, 2 * 114.5 * 99 / 100 + (2 * c.SEASON_IMPACT.offShare - 1) * (p.fit.home.adj + p.fit.away.adj), 0.1, 'league-average teams → league-average total (+ fit term)');
  assert(p.lineage.length >= 2 && p.lineage[0].step === 'strength', 'lineage recorded');

  slate.teams.AAA.prior.ortg = 119.5;  // +5 net home
  const p2 = c.projectSeasonGame(slate.games[0], slate);
  near(p2.margin, c.SEASON_HCA + 5 * c.SEASON_PRIOR_RETENTION * 99 / 100, 0.01, 'net rating gap × pace, prior shrunk');
  assert(p2.total > p.total, 'better offense raises total');

  slate.teams.AAA.prior.ortg = 114.5;
  const p3 = c.projectSeasonGame(slate.games[0], slate, { restOverride: { home: { backToBack: true, restDays: 0 } } });
  near(p3.margin, c.SEASON_HCA + c.SEASON_REST.backToBack, 1e-6, 'home b2b override');

  const star = slate.teams.AAA.players[0];
  const p4 = c.projectSeasonGame(slate.games[0], slate, { availabilityOverride: { [star.id]: 0 } });
  assert(p4.margin < p.margin && p4.pHome < p.pHome, 'home star out lowers margin and probability');
  assert(p4.availability.home.missing[0].name === star.name, 'absence attributed');
  assert(p4.total < p.total, 'absence lowers total');
  let threw = false; try { c.projectSeasonGame({ home: 'ZZZ', away: 'AAA' }, slate); } catch (e) { threw = true; }
  assert(threw, 'unknown team throws');
}

console.log('TEST 6: props');
{
  const c = loadCtx(false);
  const slate = makeSlate(c);
  const A = slate.teams.AAA, B = slate.teams.BBB;
  const star = A.players[0];
  const pr = c.projectPlayerProps(star, A, B, slate);
  near(pr.pts, star.avg.pts, 0.15, 'neutral matchup → season average points');
  near(pr.min, star.projMin, 1e-6, 'uses projected minutes');
  near(pr.pra, pr.pts + pr.reb + pr.ast, 0.11, 'PRA sums');
  assert(pr.sd.pts > 5 && pr.sd.pts < 12, 'points sd plausible');
  const teammateOut = { availabilityOverride: { [A.players[1].id]: 0 } };
  const pr0 = c.projectPlayerProps(star, A, B, slate, teammateOut);
  assert(pr0.pts === pr.pts && pr0.factors.redistPts === 1, 'live model (redistribution 0): a teammate out changes nothing');
  c.SEASON_PROP.redistribution = 0.80;      // the mechanism, at the first model's setting
  const pr2 = c.projectPlayerProps(star, A, B, slate, teammateOut);
  assert(pr2.pts > pr.pts, 'teammate out → usage redistribution raises points');
  assert(pr2.factors.redistPts > 1, 'redistribution factor > 1');
  c.SEASON_PROP.redistribution = 0;
  B.prior.drtg = 108;                       // elite defense
  const pr3 = c.projectPlayerProps(star, A, B, slate);
  assert(pr3.pts < pr.pts && pr3.reb === pr.reb, 'elite defense suppresses points, not boards');
  B.prior.drtg = 114.5;
  assert(c.projectPlayerProps({ ...star, availability: 0 }, A, B, slate) === null, 'out player → null');
  const withH2h = { ...star, h2h: { pts: 40, reb: 5, ast: 3, n: 12 } };
  assert(c.projectPlayerProps(withH2h, A, B, slate).pts > pr.pts, 'h2h blends in with n ≥ 5');
  const list = c.projectTeamProps('AAA', 'BBB', slate);
  assert(list.length === 10 && list[0].min >= list[1].min, 'team props sorted by minutes');
  near(c.probOver(20, 6, 19.5), 1 - c.normalCdf((19.5 - 20) / 6), 1e-9, 'half-point line');
  assert(c.probOver(20, 6, 25.5) < 0.2 && c.probOver(20, 6, 14.5) > 0.8, 'over probabilities move the right way');
  const p20 = c.probOver(20, 6, 20); near(p20, 0.5, 1e-9, 'integer line at the mean → 50% with push credit');
}

console.log('TEST 7: ensemble');
{
  const c = loadCtx(false);
  near(c.combineLogOdds([{ p: 0.6 }, { p: 0.6 }]), 0.6, 1e-9, 'identical members → same p');
  const avg = c.combineLogOdds([{ p: 0.7 }, { p: 0.5 }]);
  assert(avg > 0.5 && avg < 0.7, 'log-odds mean between members');
  assert(c.combineLogOdds([{ p: 0.7 }, { p: 0.5 }], 1.3) > avg, 'extremizing pushes away from 50%');
  assert(c.combineLogOdds([{ p: 0.3 }, { p: 0.4 }], 1.3) < c.combineLogOdds([{ p: 0.3 }, { p: 0.4 }]), 'extremizing below 50% pushes down');
  near(c.combineLogOdds([{ p: 0.7, w: 1 }, { p: 0.5, w: 0 }]), 0.7, 1e-9, 'zero weight ignored');
  assert(c.combineLogOdds([]) === null, 'empty → null');
  const b = c.blendGameForecast({ pOurs: 0.60, pFriend: 0.70, mlHome: -150, mlAway: 130 });
  assert(b.pMarketSource === 'moneyline' && b.pMarket > 0.57 && b.pMarket < 0.59, 'market from moneyline');
  assert(b.members.length === 2 && b.modelsAgree === true, 'two members, agree');
  near(b.pBlend, c.combineLogOdds([{ p: 0.6 }, { p: 0.7 }]), 1e-4, 'blend = log-odds mean');
  assert(b.flagged === true && b.edge > 0, 'edge vs market flagged');
  const b2 = c.blendGameForecast({ pOurs: 0.55, pFriend: null, mlHome: null, mlAway: null, spreadHome: -3 });
  assert(b2.pMarketSource === 'spread' && b2.members.length === 1 && b2.modelsAgree === null, 'spread fallback, single member');
  const b3 = c.blendGameForecast({ pOurs: 0.55, pFriend: 0.45 });
  assert(b3.modelsAgree === false && b3.pMarket === null && b3.flagged === false, 'disagreement, no market');
  const b4 = c.blendGameForecast({ pOurs: 0.6, pFriend: 0.6, mlHome: -150, mlAway: 130 }, { marketWeight: 1 });
  assert(b4.members.length === 3 && b4.pBlend < 0.6, 'market included when weighted');
}

console.log('TEST 8: scoring + stacking');
{
  const c = loadCtx(false);
  const rows = [];
  // ours is informative, friend is noise, market is sharp
  let seed = 12345; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  for (let i = 0; i < 400; i++) {
    const truth = 0.3 + 0.4 * rnd();
    const y = rnd() < truth ? 1 : 0;
    rows.push({ id: 'r' + i, pOurs: Math.max(0.05, Math.min(0.95, truth + (rnd() - 0.5) * 0.2)), pFriend: 0.35 + 0.3 * rnd(), pMarket: Math.max(0.05, Math.min(0.95, truth + (rnd() - 0.5) * 0.06)), pBlend: 0.5, marginOurs: c.winProbToMargin(truth), spreadHome: -c.winProbToMargin(truth), result: { homeScore: y ? 110 : 100, awayScore: 105 } });
  }
  const sc = c.scoreForecasts(rows);
  assert(sc.ours.n === 400 && sc.market.n === 400 && sc.baseline.n === 400, 'all sources scored');
  assert(sc.market.brier < sc.ours.brier && sc.ours.brier < sc.friend.brier, 'sharp < informative < noise on Brier');
  assert(sc.ours.marginMae != null && sc.market.marginMae != null, 'margin MAE where margins exist');
  assert(sc.friend.marginMae === null, 'no margin for friend');
  const st = c.stackWeightsFromLedger(rows);
  assert(st.status === 'usable' && st.n === 400, 'enough rows to stack');
  assert(st.weights[2] > st.weights[0] && st.weights[2] > st.weights[1] && st.weights[2] > 0.5, `stacking loads most on the sharp market (got ${st.weights})`);
  const few = c.stackWeightsFromLedger(rows.slice(0, 10));
  assert(few.status === 'insufficient' && few.needed === c.SEASON_ENSEMBLE.stackMinN, 'insufficient below minimum');
  assert(c.scoreForecasts([]).ours.n === 0 && !c.scoreForecasts([]).baseline, 'empty ledger scores to zero');
}

console.log('TEST 9: ledger (stubbed localStorage)');
{
  const c = loadCtx(false);
  c.SEASON_LEDGER = [];                       // isolate from the committed rows
  const slate = makeSlate(c);
  const g = slate.games[0];
  const proj = c.projectSeasonGame(g, slate);
  const blend = c.blendGameForecast({ pOurs: proj.pHome, pFriend: 0.62, mlHome: -150, mlAway: 130 });
  const e = c.buildLedgerEntry(g, proj, blend, slate);
  assert(e.id === 'g1' && e.pFriend === 0.62 && e.spreadHome === -3 && e.result === null && e.recordedAt, 'entry built');
  assert(e.engine === c.SEASON_ENGINE_VERSION, 'entry stamped with engine version');
  const r1 = c.recordSeasonEntries([e]); assert(r1.added === 1, 'recorded');
  const r2 = c.recordSeasonEntries([e]); assert(r2.added === 0 && r2.skipped === 1, 'duplicate skipped');
  assert(c.loadSeasonLedger().length === 1 && c.loadSeasonLedger()[0].origin === 'local', 'loaded from local');
  assert(c.settleSeasonEntry('g1', 112, 104) === true, 'settled');
  const row = c.loadSeasonLedger()[0];
  assert(row.result.homeScore === 112 && row.result.awayScore === 104, 'result stored');
  assert(c.settleSeasonEntry('nope', 1, 2) === false, 'unknown id');
  assert(JSON.parse(c.exportSeasonLedgerJson())[0].origin === undefined, 'export strips origin');
  c.clearLocalSeasonLedger(); assert(c.loadSeasonLedger().length === 0, 'cleared');
}

console.log('TEST 10: NB.AI adapter on a minimal fixture');
{
  const c = loadCtx(false);
  const saved = { data: { date: '2026-11-01', fetchedAt: 'x', modelVersion: 0.4, games: [{ id: '1', home: '19', away: '2', date: '2026-11-01T20:30Z', venue: 'V', odds: { home: 220, away: -270, provider: 'DK', total: 221.5, spread: 7.5 } }],
    teams: {
      '19': { id: '19', abbreviation: 'ORL', name: 'Magic', location: 'Orlando', ppg: 114.65, papg: 115.8, games: 82, pace: 103.2, factors: { restDays: 1, backToBack: false, threeInFour: false, schedulePoints: 0, offRating: 111.08, defRating: 112.2, recentGames: 5, recentPPG: 109.8, recentPAPG: 118.4 },
        players: [{ id: '4432573', name: 'Paolo Banchero', pos: 'F', status: 'Out', seasonAverage: [34, 25, 7, 5, 1.5, 0.8, 0.6, 3, 9, 20, 6, 8, 5], projectedMinutes: 0.6, availability: 0, expectedStarter: false, depthRank: 6, h2h: { pts: 22.7, reb: 6.3, ast: 4.4, n: 12 }, seasonGames: 2, priorGames: 72 },
          { id: '4066320', name: 'Desmond Bane', pos: 'G', status: 'Available', seasonAverage: [33.6, 17.2, 4, 2.8, 3.2, 0.8, 1, 2.4, 4.8, 14.2, 4.4, 5.2, 9.6], projectedMinutes: 37.3, availability: 1, expectedStarter: true, depthRank: 1, seasonGames: 5 }] },
      '2': { id: '2', abbreviation: 'BOS', name: 'Celtics', location: 'Boston', ppg: 116.2, papg: 107.6, games: 82, pace: 98.8, factors: { restDays: 2, recentGames: 5, recentPPG: 118, recentPAPG: 110 },
        players: [{ id: '4065648', name: 'Jayson Tatum', pos: 'F', status: 'Questionable', seasonAverage: [36, 27, 8.5, 5, 3, 1, 0.5, 2.8, 9, 20, 6, 7, 9], projectedMinutes: 35, expectedStarter: true, depthRank: 1, seasonGames: 5 }] } } } };
  const rankings = { markets: [{ kind: 'ml', gameId: '1', side: 'away', p: 0.5628 }, { kind: 'ml', gameId: '1', side: 'home', p: 0.4372 }, { kind: 'spread', gameId: '1', side: 'home', p: 0.5 }] };
  const s = c.adaptNbaiSlate(saved, rankings);
  assert(s.games.length === 1 && s.games[0].home === 'ORL' && s.games[0].away === 'BOS', 'ids mapped to abbreviations');
  assert(s.games[0].market.spreadHome === 7.5 && s.games[0].market.mlHome === 220 && s.games[0].market.total === 221.5, 'market mapped');
  near(s.games[0].external.nbai.pHome, 0.4372, 1e-6, 'friend home prob');
  near(s.teams.ORL.prior.ortg, 111.08, 1e-6, 'offRating used as prior ORtg');
  near(s.teams.BOS.prior.ortg, 116.2 / 98.8 * 100, 1e-6, 'ppg/pace fallback');
  assert(s.teams.ORL.current.games === 5 && s.teams.ORL.current.ppg === 109.8, 'current season from recent factors');
  assert(s.teams.ORL.players[0].availability === 0 && s.teams.ORL.players[0].avg.pts === 25, 'player normalized');
  assert(s.teams.ORL.players[0].seasonGames === 2 && s.teams.ORL.players[0].games === 74, 'this-season games kept apart from the total');
  assert(s.teams.BOS.players[0].availability === 0.5, 'questionable → 50% when availability missing');
  assert(s.league.derived === false, 'fallback league averages with 2 teams');
  const proj = c.projectSeasonGame(s.games[0], s);
  assert(proj.pHome > 0 && proj.pHome < 1 && proj.availability.home.missing[0].name === 'Paolo Banchero', 'projects the fixture');
  let threw = false; try { c.adaptNbaiSlate({}); } catch (e) { threw = true; } assert(threw, 'bad feed throws');
  const espn = c.adaptEspnScoreboard({ events: [{ id: '9', date: 'd', competitions: [{ status: { type: { name: 'STATUS_FINAL' } }, competitors: [{ homeAway: 'home', team: { abbreviation: 'UTAH' }, score: '90' }, { homeAway: 'away', team: { abbreviation: 'POR' }, score: '112' }] }] }] });
  assert(espn[0].final && espn[0].homeScore === 90 && espn[0].away === 'POR', 'espn scoreboard adapted');
}

console.log('TEST 11: committed snapshot projects cleanly');
{
  const c = loadCtx(true);
  if (typeof c.SEASON_SLATE_SNAPSHOT === 'undefined') {
    console.log('  (no snapshot yet — run node fetch-slate.js)');
  } else {
    const s = c.SEASON_SLATE_SNAPSHOT, real = c.committedSlate;
    if (!real.games.length) console.log(`  (no games on ${real.date} — using the saved test slate)`);
    assert(real.games.length > 0 || Object.keys(real.teams).length === 0, 'snapshot has games, or is an empty day off');
    assert(s.games.length > 0, 'the slate under test has games');
    s.games.forEach(g => {
      const p = c.projectSeasonGame(g, s);
      assert(p.pHome > 0.02 && p.pHome < 0.98 && isFinite(p.total) && p.total > 180 && p.total < 280, `${g.away}@${g.home} sane projection`);
      const props = c.projectTeamProps(g.home, g.away, s);
      assert(props.length >= 8 && props.every(x => x.pts >= 0 && x.pra >= x.pts), `${g.home} props`);
      const m = g.market || {};
      const b = c.blendGameForecast({ pOurs: p.pHome, pFriend: g.external && g.external.nbai ? g.external.nbai.pHome : null, mlHome: m.mlHome, mlAway: m.mlAway, spreadHome: m.spreadHome });
      assert(b.pBlend != null, `${g.home} blend`);
    });
  }
}

console.log('TEST 12: UI boots under a stub DOM');
{
  const c = loadCtx(true, true);
  let ok = true;
  try {
    c.seasonBoot();
    ['tonight', 'results', 'lab', 'ledger', 'data'].forEach(t => c.seasonSetTab(t));
    if (c.seasonState.slate && c.seasonState.slate.games.length) {
      c.seasonToggleGame(c.seasonState.slate.games[0].id);
      c.seasonSetTab('tonight');
      c.seasonRecordTonight();
    }
  } catch (e) { ok = false; console.error('  boot error:', e.stack); }
  assert(ok, 'season UI boots and renders every tab');

  // A day off: the feed sends no games and no teams. Every tab must still open.
  const off = loadCtx(true, true);
  off.SEASON_SLATE_SNAPSHOT = { ...off.SEASON_SLATE_SNAPSHOT, games: [], teams: {} };
  off.seasonBoot();
  const tabs = [...vm.runInContext('SEASON_MAIN_TABS.concat(SEASON_TABS)', off)].map(([id]) => id).filter(id => id !== 'research');
  assert(tabs.length === 13, `day off: checks all 13 tabs (found ${tabs.length})`);
  for (const t of tabs) {
    let err = null;
    try { off.seasonSetTab(t); } catch (e) { err = e; }
    assert(!err, `day off: the ${t} tab opens${err ? ` (${err.message})` : ''}`);
  }
  assert(/No games on this slate/.test(off.renderLab()), 'day off: the Lab says there are no teams to compare');
}

console.log('TEST 13: season.html cache-busting matches the engine version');
{
  const c = loadCtx(false);
  const html = fs.readFileSync(path.join(__dirname, 'season.html'), 'utf8');
  const versions = [...html.matchAll(/src="js\/season\/[^"?]+\?v=([^"]+)"/g)].map(m => m[1]);
  assert(versions.length >= 8, `code scripts carry ?v= (found ${versions.length})`);
  // One tag for every script: the engine version, plus -N for a later fix outside the engine.
  assert(new Set(versions).size === 1 && new RegExp(`^${c.SEASON_ENGINE_VERSION.replace(/\./g, '\\.')}(-\\d+)?$`).test(versions[0]), `every ?v= is SEASON_ENGINE_VERSION (${c.SEASON_ENGINE_VERSION}) or it plus -N, all the same; found ${[...new Set(versions)].join(', ')}`);
}

console.log('TEST 14: roster fit (continuity, rebounding overlap)');
{
  const c = loadCtx(false);
  const F = c.SEASON_CHEMISTRY_FIT;
  // The generated file: signs as fitted, magnitudes plausible, provenance kept.
  assert(F.continuity.perUnit > 0 && F.continuity.perUnit < 6, `continuity coefficient positive and modest (${F.continuity.perUnit})`);
  assert(F.rebounding.perPoint < 0 && F.rebounding.perPoint > -0.4, `rebounding overlap coefficient negative and modest (${F.rebounding.perPoint})`);
  assert(F.continuity.mean > 0.5 && F.continuity.mean < 0.85, 'league continuity mean plausible');
  assert(F.rebounding.mean > 45 && F.rebounding.mean < 55, 'on-floor TRB% sum mean ≈ 50');
  assert(F.meta.teamSeasons >= 300 && F.meta.cvRmse.withFit < F.meta.cvRmse.playerValueOnly, 'fit improved cross-validated error on 300+ team-seasons');

  // Rebound-rate prior: none → league rookie rate; long history → close to raw; seasons weighted 1.0 / 0.5.
  const P = c.SEASON_PLAYER_PRIORS.players;
  P.rb0 = { n: 'x', tm: {} };
  near(c._priorReboundRate('rb0'), F.rebounding.rookieTrb, 1e-9, 'no history → rookie rebound rate');
  P.rb1 = { n: 'x', a26: [0, 0, 0, 2400, 0, 0, 20, 0, 0, 0], a25: [0, 0, 0, 2400, 0, 0, 14, 0, 0, 0], tm: {} };
  const raw = (20 * 2400 + 14 * 1200) / 3600, k = 3600 / (3600 + F.rebounding.regressMinutes);
  near(c._priorReboundRate('rb1'), raw * k + F.rebounding.rookieTrb * (1 - k), 1e-9, 'season-weighted, regressed rebound rate');

  const slate = makeSlate(c);
  const A = slate.teams.AAA;
  const hs = c.calcSeasonTeamStrength(A, slate.league);
  const base = c.calcRosterFit(A, hs);
  near(base.continuity, 1, 1e-9, 'everyone played for the team last season → continuity 1');
  near(base.rebounding, 5 * F.rebounding.rookieTrb, 0.05, 'no rebound history → five rookie rates on the floor');
  const pace = A.prior.pace;
  near(base.parts.continuity, F.continuity.perUnit * (1 - F.continuity.mean) * pace / 100, 0.006, 'continuity part = coef × (share − mean) × pace');
  near(base.parts.rebounding, F.rebounding.perPoint * (base.rebounding - F.rebounding.mean) * pace / 100, 0.006, 'rebounding part = coef × (sum − mean) × pace');
  near(base.adj, base.parts.continuity + base.parts.rebounding, 0.011, 'adj = sum of parts');

  // Turn the whole roster over: continuity 0, adjustment falls by exactly the continuity coefficient.
  const moved = { ...A, players: A.players.map(p => ({ ...p })) };
  A.players.forEach(p => { P[p.id].tm = { ZZZ: 82 }; });
  const turned = c.calcRosterFit(moved, hs);
  near(turned.continuity, 0, 1e-9, 'all new → continuity 0');
  near(base.adj - turned.adj, F.continuity.perUnit * pace / 100, 0.011, 'full turnover costs perUnit × pace/100');
  A.players.forEach(p => { P[p.id].tm = { AAA: 82 }; });

  // A returning starter out → continuity drops (minutes weights follow availability).
  const out = c.calcRosterFit({ ...A, players: A.players.map((p, i) => i === 0 ? { ...p, availability: 0 } : p) }, hs);
  near(out.continuity, 1, 1e-9, 'a returning player out leaves only returning players → still 1');
  P[A.players[1].id].tm = { ZZZ: 82 };
  const oneNew = c.calcRosterFit(A, hs);
  assert(oneNew.continuity < 1 && oneNew.continuity > 0.8, `one new rotation player → continuity just under 1 (${oneNew.continuity})`);
  P[A.players[1].id].tm = { AAA: 82 };

  // Two heavy rebounders: overlap penalty.
  const reb = { ...A, players: A.players.map(p => ({ ...p })) };
  [0, 1].forEach(i => { P[A.players[i].id].a26 = [0, 0, 0, 2800, 0, 0, 22, 0, 0, 0]; });
  const glass = c.calcRosterFit(reb, hs);
  assert(glass.rebounding > base.rebounding + 3, 'two 22% rebounders raise the on-floor rebound sum');
  assert(glass.parts.rebounding < base.parts.rebounding, 'more rebounding overlap → lower fit');
  [0, 1].forEach(i => { P[A.players[i].id].a26 = priorEntry(c, A.players[i], {}).a26; });

  // Fades with this season's weight; cap; switch-off.
  const half = c.calcRosterFit(A, { ...hs, currentWeight: 0.5 });
  near(half.adj, base.adj / 2, 0.011, 'half this-season weight → half the adjustment');
  const saved = F.continuity.perUnit;
  F.continuity.perUnit = 100;
  near(c.calcRosterFit(A, hs).adj, c.SEASON_IMPACT.fitCap, 1e-9, 'capped at fitCap');
  F.continuity.perUnit = saved;
  c.SEASON_IMPACT.fitCap = 0;
  const off = c.projectSeasonGame(slate.games[0], slate);
  assert(off.fit.home.adj === 0 && !off.lineage.some(l => l.step === 'fit'), 'fitCap 0 → no fit step');
  c.SEASON_IMPACT.fitCap = 2.0;

  // In the game: the fit step is the home-minus-away difference.
  A.players.forEach(p => { P[p.id].tm = { ZZZ: 82 }; });
  const g = c.projectSeasonGame(slate.games[0], slate);
  const step = g.lineage.find(l => l.step === 'fit');
  assert(step && step.delta < 0, 'home roster turned over → negative fit step for home');
  near(step.delta, g.fit.home.adj - g.fit.away.adj, 0.011, 'fit step = home adj − away adj');
}

console.log('TEST 15: aging');
{
  const c = loadCtx(false);
  const A = c.SEASON_AGING_FIT.byAge;
  // Generated curve: young players improve, veterans decline, centred near zero.
  assert(Object.keys(A).length === 17 && A[20] != null && A[36] != null, 'curve covers ages 20–36');
  assert(A[21] > 0.4 && A[26] > -0.2 && A[26] < 0.2 && A[30] < -0.2 && A[35] < -0.5, `shape: +young, ~0 at 26, −veteran (21 ${A[21]}, 26 ${A[26]}, 30 ${A[30]}, 35 ${A[35]})`);
  for (let a = 22; a <= 34; a++) assert(A[a + 1] <= A[a] + 1e-9, `non-increasing 22–35 (${a}→${a + 1})`);
  near(c.seasonAgeCurve(42), A[36], 1e-12, 'ages past 36 use the 36 value');
  near(c.seasonAgeCurve(18), A[20], 1e-12, 'ages under 20 use the 20 value');
  assert(c.SEASON_AGING_FIT.meta.replay.after.rmse < c.SEASON_AGING_FIT.meta.replay.before.rmse, 'replay improved with aging + retention');

  // Real priors carry 2026-27 ages (Basketball-Reference age on Feb 1, 2027).
  const P = c.SEASON_PLAYER_PRIORS.players;
  near(P['3975'].age, 38, 0, 'Curry 38 in 2026-27');
  near(P['1966'].age, 42, 0, 'LeBron 42 in 2026-27');
  const withBpm = Object.values(P).filter(e => e.a26 || e.a25);
  assert(withBpm.every(e => e.age >= 18 && e.age <= 45), 'every player with BPM has a plausible age');
  const curry = c.playerProfile({ id: '3975', avg: null, seasonGames: 0 });
  near(curry.ageShift, A[36], 1e-9, 'prior-only profile ages by the full curve');

  // Profile: the full curve value whenever there is a prior; fading is by the
  // team's current-season weight in calcRosterAdjustment, not per player.
  const slate = makeSlate(c);
  const T = slate.teams.AAA;
  T.players.forEach(p => { P[p.id].age = 22; });
  const p0 = T.players[0];
  const prof0 = c.playerProfile(p0);
  near(prof0.ageShift, A[22], 1e-9, 'no games this season → full shift');
  const prof10 = c.playerProfile({ ...p0, seasonGames: 10 });
  near(prof10.ageShift, A[22], 1e-9, 'games this season do not shrink the shift (no double fade)');
  near(prof10.priorBpm, prof0.priorBpm, 1e-12, 'prior BPM unaffected by this season\'s games');
  delete P[p0.id].age;
  near(c.playerProfile(p0).ageShift, 0, 0, 'no age → no shift');
  P[p0.id].age = 22;

  // Roster aging: exact for a full-share, available player.
  const hs = c.calcSeasonTeamStrength(T, slate.league);
  const pace = T.prior.pace;
  const r = c.calcRosterAdjustment(T, hs);
  const atPrior = { ...prof0, bpm: prof0.priorBpm };
  const expect0 = c.playerImpactPts(p0, pace, { ...atPrior, bpm: prof0.priorBpm + prof0.ageShift }) - c.playerImpactPts(p0, pace, atPrior);
  const item0 = r.agingItems.find(i => i.id === p0.id);
  near(item0.pts, expect0, 0.006, 'player aging = value(aged) − value(prior) at full share');
  assert(r.aging > 0, 'young returning roster → positive aging');
  const ages = T.players.map(p => P[p.id].age);
  T.players.forEach(p => { delete P[p.id].age; });
  const noAge = c.calcRosterAdjustment(T, hs);
  near(noAge.aging, 0, 0, 'no ages → no aging');
  near(r.adj, noAge.adj, 1e-12, 'aging does not leak into the roster adjustment');
  T.players.forEach((p, i) => { P[p.id].age = ages[i]; });
  // A player 10 games into this season: same aging at w = 0 (the rating's prior part is unchanged).
  const r10 = c.calcRosterAdjustment({ ...T, players: T.players.map((p, i) => i === 0 ? { ...p, seasonGames: 10 } : p) }, hs);
  near(r10.agingItems.find(i => i.id === p0.id).pts, item0.pts, 0.02, 'aging of a player with games this season matches at w = 0');

  // Out tonight → no aging for him; arrival → none; fades with this season's weight.
  const out = c.calcRosterAdjustment({ ...T, players: T.players.map((p, i) => i === 0 ? { ...p, availability: 0 } : p) }, hs);
  assert(!out.agingItems.some(i => i.id === p0.id), 'unavailable player contributes no aging');
  near(out.aging, r.aging - item0.pts, 0.02, 'team aging drops by his share');
  P[p0.id].tm = { ZZZ: 82 };
  assert(!c.calcRosterAdjustment(T, hs).agingItems.some(i => i.id === p0.id), 'new arrival is not aged (keeps prior value)');
  P[p0.id].tm = { AAA: 82 };
  near(c.calcRosterAdjustment(T, { ...hs, currentWeight: 0.5 }).aging, r.aging / 2, 0.02, 'half this-season weight → half the aging');

  // Cap, switch-off, lineage and totals.
  c.SEASON_IMPACT.agingCap = 0.5;
  near(c.calcRosterAdjustment(T, hs).aging, 0.5, 1e-9, 'capped at agingCap');
  c.SEASON_IMPACT.agingCap = 0;
  const off = c.projectSeasonGame(slate.games[0], slate);
  assert(!off.lineage.some(l => l.step === 'aging'), 'agingCap 0 → no aging step');
  c.SEASON_IMPACT.agingCap = 4;
  slate.teams.BBB.players.forEach(p => { P[p.id].age = 34; });
  const g = c.projectSeasonGame(slate.games[0], slate);
  const step = g.lineage.find(l => l.step === 'aging');
  assert(step && step.delta > 0, 'young home roster vs old away roster → positive aging step');
  near(step.delta, g.roster.home.aging - g.roster.away.aging, 0.011, 'aging step = home − away');
  assert(g.margin > off.margin, 'aging moves the margin toward the younger team');
}

// ── TEST 16: ESPN adapters + fallback slate ─────────────────
console.log('TEST 16: ESPN adapters + fallback slate');
{
  const c = loadCtx(false);
  const names = ['MIN', 'FG', '3PT', 'FT', 'REB', 'AST', 'STL', 'BLK', 'TO', 'PTS'];
  const line = (min, pts) => [String(min), '5-10', '1-3', '2-2', '4', '3', '1', '0', '2', String(pts)];
  const box = (abbr, players) => ({ team: { abbreviation: abbr }, statistics: [{ names, athletes: players.map(([id, name, min, pts]) =>
    min == null ? { athlete: { id, displayName: name }, didNotPlay: true, reason: 'REST', stats: [] }
                : { athlete: { id, displayName: name }, starter: true, stats: line(min, pts) }) }] });
  const summary = (home, away, hp, ap) => ({ boxscore: { players: [box(away, ap), box(home, hp)] },
    pickcenter: [{ provider: { name: 'DraftKings' }, details: `${home} -4.5`, overUnder: 221.5,
      homeTeamOdds: { moneyLine: -190 }, awayTeamOdds: { moneyLine: 160 },
      total: { over: { open: { line: 'o224.5' }, close: { line: 'o221.5' } } },
      pointSpread: { home: { open: { line: '-3.5' } } }, moneyline: { home: { open: { odds: '-160' } }, away: { open: { odds: '+135' } } } }] });

  const b = c.adaptEspnBox(summary('AAA', 'BBB', [['1', 'Ann', 30, 20], ['2', 'Bo', null]], [['5', 'Eve', 32, 25]]));
  assert(b.AAA.length === 2 && b.BBB.length === 1, 'box: one list per team');
  const ann = b.AAA.find(p => p.id === '1');
  assert(ann.played && ann.line.min === 30 && ann.line.pts === 20 && ann.line.fgm === 5 && ann.line.fga === 10 && ann.line.tpa === 3, 'box: stat line parsed');
  assert(!b.AAA.find(p => p.id === '2').played, 'box: DNP is not played');

  const m = c.adaptEspnPickcenter(summary('AAA', 'BBB', [], []), 'AAA', 'BBB');
  assert(m.spreadHome === -4.5 && m.total === 221.5 && m.mlHome === -190 && m.book === 'DraftKings', 'pickcenter: closing line, home favourite sign');
  assert(m.open.total === 224.5 && m.open.spreadHome === -3.5 && m.open.mlAway === 135, 'pickcenter: opening line');
  const mAway = c.adaptEspnPickcenter({ pickcenter: [{ provider: { name: 'DK' }, details: 'BBB -2' }] }, 'AAA', 'BBB');
  assert(mAway.spreadHome === 2, 'pickcenter: away favourite → home spread positive');
  assert(c.adaptEspnPickcenter({}, 'AAA', 'BBB') === null, 'pickcenter: none → null');

  const inj = (id, status, note) => ({ status, shortComment: note, athlete: { displayName: 'P' + id, links: [{ href: `https://www.espn.com/nba/player/_/id/${id}/p` }] } });
  const I = c.adaptEspnInjuries({ injuries: [{ injuries: [
    inj('10', 'Out', 'Was questionable earlier in the week.'), inj('11', 'Day-To-Day', 'X is questionable for Wednesday.'),
    inj('12', 'Day-To-Day', 'X is probable for Wednesday.'), inj('13', 'Day-To-Day', 'X has been ruled out for Wednesday.'),
    inj('14', 'Day-To-Day', 'X is doubtful.'), inj('15', 'Day-To-Day', 'Day-to-day with soreness.'),
    inj('16', 'Day-To-Day', "X has been ruled out for Monday's game against the Suns."),
    inj('17', 'Day-To-Day', "X was upgraded from doubtful to questionable for Wednesday's game."),
    inj('18', 'Day-To-Day', "X is questionable for Wednesday's game after being listed as doubtful Monday."),
    inj('19', 'Day-To-Day', 'X will be rested Wednesday against the Hawks.'),
    { status: 'Out', athlete: { displayName: 'NoLink', links: [] } }] }] }, '2026-11-04');
  assert(I['10'].availability === 0, 'injuries: Out status wins over the note');
  assert(I['11'].availability === 0.5 && I['12'].availability === 0.9 && I['13'].availability === 0 && I['14'].availability === 0.1, 'injuries: Day-To-Day reads tonight\'s designation');
  assert(I['15'].availability === 0.5, 'injuries: undesignated Day-To-Day → 0.5');
  assert(I['16'].availability === 0.5, "injuries: a note about another day's game is ignored");
  assert(I['17'].availability === 0.5, 'injuries: "upgraded from doubtful to questionable" → questionable');
  assert(I['18'].availability === 0.5, "injuries: tonight's designation wins over an earlier one in the note");
  assert(I['19'].availability === 0, 'injuries: resting tonight → out');
  assert(Object.keys(I).length === 10, 'injuries: entries without a player id are skipped');

  // Fallback slate: three teams; player 7 moved from CCC to AAA.
  const prior = (abbr) => ({ abbr, name: abbr, city: abbr, logo: null, prior: { ortg: 115, drtg: 112, pace: 100, games: 82 },
    current: { ppg: 1, papg: 1, games: 99 }, rest: {}, players: [{ id: 'nb' }] });
  const priorTeams = { AAA: prior('AAA'), BBB: prior('BBB'), CCC: prior('CCC') };
  const G = (id, date, home, away, hs, as, hb, ab) => ({ id, date, home, away, homeScore: hs, awayScore: as, box: { [home]: hb, [away]: ab } });
  const P = (id, min, pts) => ({ id, name: 'P' + id, played: min > 0, line: { min, pts, reb: 4, ast: 2, tpm: 1, stl: 1, blk: 0, to: 1, fgm: 5, fga: 10, ftm: 2, fta: 2, tpa: 3 } });
  const games = [
    G('g1', '2026-10-28', 'AAA', 'BBB', 110, 100, [P('1', 30, 20), P('2', 20, 10)], [P('5', 32, 25)]),
    G('g2', '2026-10-29', 'CCC', 'BBB', 105, 108, [P('7', 28, 18)], [P('5', 30, 22)]),
    G('g3', '2026-10-31', 'AAA', 'CCC', 120, 101, [P('1', 34, 30), P('2', 0, 0), P('7', 25, 15)], [P('8', 30, 20)]),
  ];
  const tonight = [{ id: 'g9', tip: '2026-11-01T23:00Z', venue: 'Arena', home: 'AAA', away: 'BBB', market: m }, { id: 'gX', home: 'AAA', away: 'ZZZ' }];
  const s = c.adaptEspnSlate({ priorTeams, games, tonight, injuries: { '1': { availability: 0.5, status: 'Day-To-Day', note: 'Q' } }, date: '2026-11-01', fetchedAt: 'now' });
  assert(s.source === 'espn' && s.date === '2026-11-01' && s.modelVersion === null, 'slate: source espn, date, no feed version');
  assert(s.games.length === 1 && s.games[0].id === 'g9' && s.games[0].external === null && s.games[0].market === m, 'slate: tonight mapped, unknown team dropped, no NB.AI');
  assert(s.teams.AAA.prior === priorTeams.AAA.prior, 'slate: priors carried from the snapshot');
  near(s.teams.AAA.current.ppg, 115, 1e-9, 'slate: current ppg from this season\'s results');
  assert(s.teams.AAA.current.games === 2, 'slate: current games counted');
  const a = Object.fromEntries(s.teams.AAA.players.map(p => [p.id, p]));
  assert(a['7'] && !s.teams.CCC.players.find(p => p.id === '7'), 'slate: moved player counts only for his latest team');
  assert(a['1'].availability === 0.5 && a['1'].injury === 'Q', 'slate: injury report sets availability');
  assert(a['2'].availability === 1, 'slate: unlisted player is in even after a DNP');
  near(a['1'].avg.pts, 25, 1e-9, 'slate: season averages over games played');
  assert(a['2'].seasonGames === 1, 'slate: DNP does not count as a game played');
  assert(s.teams.AAA.rest.restDays === 0 && s.teams.AAA.rest.backToBack, 'slate: rest from the schedule');
  const s2 = c.adaptEspnSlate({ priorTeams, games, tonight, injuries: {}, rosters: { AAA: [{ id: '1', name: 'P1' }] }, date: '2026-11-01' });
  assert(s2.teams.AAA.players.map(p => p.id).join() === '1', 'slate: ESPN roster drops players no longer on the team');
  const s3 = c.adaptEspnSlate({ priorTeams, games, tonight, date: '2026-11-01',
    rosters: { AAA: [{ id: '1', name: 'P1' }, { id: '30', name: 'Returner' }, { id: '31', name: 'Benched' }] },
    injuries: { '30': { availability: 0.9, status: 'Day-To-Day', note: 'probable' } } });
  const ret = s3.teams.AAA.players.find(p => p.id === '30');
  assert(ret && ret.availability === 0.9 && ret.seasonGames === 0 && ret.avg.min === 0 && ret.name === 'Returner', 'slate: listed roster player with no games yet is added at his designation');
  assert(!s3.teams.AAA.players.find(p => p.id === '31'), 'slate: unlisted roster player with no games stays out');
  const proj = c.projectSeasonGame(s.games[0], s);
  assert(isFinite(proj.margin) && proj.pHome > 0 && proj.pHome < 1, 'slate: projects through the engine');

  // Ledger: source recorded; fallback rows replaceable before tip-off only.
  const blend = c.blendGameForecast({ pOurs: proj.pHome, mlHome: m.mlHome, mlAway: m.mlAway });
  const espnRow = c.buildLedgerEntry(s.games[0], proj, blend, s);
  assert(espnRow.source === 'espn' && espnRow.pFriend === null, 'ledger: fallback row marked espn, no NB.AI');
  const nb = { ...espnRow, source: 'nb.ai', pFriend: 0.6 };
  const before = new Date('2026-11-01T20:00Z'), after = new Date('2026-11-02T01:00Z');
  let rows = [espnRow];
  let r = c.mergeLedgerEntries(rows, [nb], before);
  assert(r.replaced === 1 && rows.length === 1 && rows[0].source === 'nb.ai', 'ledger: NB.AI replaces a fallback row before tip-off');
  r = c.mergeLedgerEntries(rows, [{ ...espnRow }], before);
  assert(r.replaced === 0 && rows[0].source === 'nb.ai', 'ledger: an NB.AI row is never replaced');
  rows = [{ ...espnRow }];
  r = c.mergeLedgerEntries(rows, [nb], after);
  assert(r.replaced === 0 && rows[0].source === 'espn', 'ledger: nothing replaced after tip-off');
  rows = [{ ...espnRow, result: { homeScore: 1, awayScore: 0 } }];
  r = c.mergeLedgerEntries(rows, [nb], before);
  assert(r.replaced === 0, 'ledger: a settled row is never replaced');
  rows = [];
  r = c.mergeLedgerEntries(rows, [nb, { ...nb, id: 'late', tip: '2026-11-01T19:00Z' }], before);
  assert(r.added === 1 && r.late === 1 && rows.length === 1, 'ledger: new rows added, tipped games skipped');

  // Browser: never replaces a committed row; a local row never erases a committed result.
  c.localStorage.removeItem(c.SEASON_LEDGER_STORAGE_KEY);
  const committedRow = { ...espnRow, id: 'c1' };
  c.SEASON_LEDGER = [committedRow];
  let br = c.recordSeasonEntries([{ ...nb, id: 'c1' }, { ...espnRow, id: 'l1' }]);
  assert(br.added === 1 && c.loadSeasonLedger().find(x => x.id === 'c1').source === 'espn', 'browser: committed fallback row is left for fetch-slate.js');
  br = c.recordSeasonEntries([{ ...nb, id: 'l1' }]);
  assert(br.added === 1 && c.loadSeasonLedger().find(x => x.id === 'l1').source === 'nb.ai', 'browser: its own fallback row is replaceable');
  br = c.recordSeasonEntries([{ ...espnRow, id: 'l1' }]);
  assert(br.added === 0, 'browser: an NB.AI row is final');
  c.localStorage.setItem(c.SEASON_LEDGER_STORAGE_KEY, JSON.stringify([{ ...committedRow, result: null }]));
  c.SEASON_LEDGER = [{ ...committedRow, result: { homeScore: 100, awayScore: 90 } }];
  assert((c.loadSeasonLedger().find(x => x.id === 'c1').result || {}).homeScore === 100, 'browser: a local null result never hides a committed result');
  c.localStorage.removeItem(c.SEASON_LEDGER_STORAGE_KEY);
}

// ── TEST 17: results by day ────────────────────────────────
console.log('TEST 17: results by day');
{
  const c = loadCtx(false, true);
  const row = (id, date, o) => ({ id, date, tip: date + 'T23:00Z', home: 'BOS', away: 'NY', pOurs: 0.6, marginOurs: 3, pFriend: null, pMarket: 0.55, spreadHome: -2, source: 'nb.ai', result: { homeScore: 104, awayScore: 100 }, ...o });
  const rows = [
    row('a', '2026-11-02', { pFriend: 0.4 }),                                                   // home by 4: ours off 1, market off 2, NB.AI wrong
    row('b', '2026-11-02', { result: { homeScore: 98, awayScore: 102 }, marginOurs: 2, spreadHome: -2, pFriend: 0.7 }), // away by 4: ours and market tie at off 6
    row('c', '2026-11-04', { source: 'espn', spreadHome: null, pMarket: 0.3 }),                // market margin implied from P
    row('d', '2026-11-04', { source: 'espn', result: null }),                                  // unsettled
  ];
  const R = c.seasonResultsByDay(rows);
  assert(R.days.length === 2 && R.days[0].date === '2026-11-04', 'days are newest first');
  const nov2 = R.days[1], nov4 = R.days[0];
  const [ga, gb] = nov2.games;
  assert(ga.calls.ours.correct && ga.calls.market.correct && !ga.calls.nbai.correct, 'winner checks follow each model\'s probability');
  near(ga.calls.ours.err, 1, 1e-9, 'ours margin miss');
  near(ga.calls.market.err, 2, 1e-9, 'market margin = minus the home spread');
  assert(ga.calls.nbai.implied && !ga.calls.ours.implied && !ga.calls.market.implied, 'only NB.AI margin is implied when a spread exists');
  near(ga.calls.nbai.margin, c.winProbToMargin(0.4), 1e-9, 'NB.AI margin implied from its P with the engine σ');
  assert(ga.closest.length === 1 && ga.closest[0] === 'ours', 'closest = smallest miss');
  assert(gb.closest.join() === 'ours,market', 'ties all count as closest');
  assert(!gb.calls.ours.correct && !gb.calls.market.correct && gb.calls.nbai.err === Math.abs(c.winProbToMargin(0.7) + 4), 'away win scored against every model');
  const s2 = nov2.summary;
  assert(s2.ours.n === 2 && s2.ours.winners === 1 && s2.ours.closest === 2 && s2.market.closest === 1 && s2.nbai.closest === 0, 'day summary tallies');
  assert(nov4.games.length === 1 && nov4.pending === 1 && nov4.source === 'espn', 'unsettled rows are counted, not scored');
  const gc = nov4.games[0];
  assert(gc.calls.nbai === null, 'no NB.AI call on a fallback row');
  assert(gc.calls.market.implied && gc.calls.market.margin < 0 && !gc.calls.market.correct, 'market without a spread: margin implied from P');
  assert(R.season.ours.n === 3 && R.season.nbai.n === 2 && R.season.market.n === 3, 'season counts only games each model forecast');
  near(R.season.ours.absErr / 3, (1 + 6 + Math.abs(3 - 4)) / 3, 1e-9, 'season margin miss');
  assert(c.seasonResultsByDay([row('x', '2026-11-05', { result: null })]).days.length === 0, 'a day with nothing settled is not shown');
  // Closest compares misses as displayed (0.1 pt): home won by 4; ours 8.04 (off 4.04) ties market 8 (off 4.0).
  const t = c.seasonResultsByDay([row('t', '2026-11-06', { marginOurs: 8.04, spreadHome: -8 })]).days[0].games[0];
  assert(t.calls.ours.errShown === 4 && t.calls.market.errShown === 4 && Math.abs(t.calls.ours.err - 4.04) < 1e-9 && t.closest.join() === 'ours,market', 'misses that display the same tie for closest');
  // A cell names the pick from P; if the margin favours the other side, the margin line names that team.
  const odd = c.seasonResultsByDay([row('o', '2026-11-06', { pMarket: 0.52, spreadHome: 0.5 })]).days[0].games[0];
  const oddHtml = c.seasonResultsGameRow(odd);
  assert(odd.calls.market.pickHome && odd.calls.market.correct, 'winner check uses the moneyline P even when the spread disagrees');
  assert(/<b>BOS<\/b> <span class="res-pct">52%<\/span>/.test(oddHtml) && /NY by 0\.5 · off 4\.5/.test(oddHtml), 'pick and margin are labelled separately when they disagree');
  const awayHtml = c.seasonResultsGameRow(gb);
  const flip = c.seasonResultsByDay([row('f', '2026-11-06', { pOurs: 0.5026, marginOurs: 0.08 })]).days[0].games[0];
  assert(/<b>BOS<\/b> <span class="res-pct">50\.3%<\/span>/.test(c.seasonResultsGameRow(flip)), 'a near coin-flip shows one decimal');
  assert(/<b>BOS<\/b> <span class="res-pct">70%<\/span>/.test(awayHtml) && /by ≈/.test(awayHtml) && /<b>NY by 4<\/b>/.test(awayHtml) && /NY 102 – BOS 98/.test(awayHtml), 'row shows the final, each pick with its %, and NB.AI\'s implied margin');
  // Rendering: one day at a time, arrows and a calendar to move between days.
  c.SEASON_LEDGER = rows.concat([row('e', '2026-11-05', { source: 'espn', result: null })]);   // recorded, not settled
  c.seasonState.tab = 'results';
  c.seasonState.results = { date: null, calOpen: false, calMonth: null };
  let hash = null;
  c.history = { replaceState: (a, b, u) => { hash = u; } };
  const games = h => (h.match(/class="res-game"/g) || []).length;
  const dayHtml = h => h.slice(h.indexOf('<section class="res-day">'), h.indexOf('</section>'));
  let html = c.renderResultsTab();
  assert(/Wednesday, Nov 4/.test(html) && games(html) === 1 && /ESPN fallback · no NB\.AI/.test(html) && /1 unsettled/.test(html) && /day 2 of 2/.test(html), 'opens on the latest day, showing only that day');
  assert(!/<th>NB\.AI<\/th>/.test(dayHtml(html)) && /<th>Market<\/th>/.test(dayHtml(html)), 'a day without NB.AI forecasts has no NB.AI column');
  assert(/seasonResultsStep\(1\)" disabled/.test(html) && !/seasonResultsStep\(-1\)" disabled/.test(html), 'next is disabled on the latest day, previous is not');
  assert(/Season to date/.test(html) && html.indexOf('Season to date') > html.indexOf('<section class="res-day">'), 'season totals sit below the day');
  c.seasonResultsStep(1);
  assert(c.seasonState.results.date === null && hash === null, 'next at the last day does nothing');
  c.seasonResultsStep(-1);
  html = c.renderResultsTab();
  assert(c.seasonState.results.date === '2026-11-02' && hash === '#results/2026-11-02', 'previous moves to the prior results day and updates the link');
  assert(/Monday, Nov 2/.test(html) && games(html) === 2 && /<th>NB\.AI<\/th>/.test(dayHtml(html)) && /seasonResultsStep\(-1\)" disabled/.test(html) && /day 1 of 2/.test(html), 'the earlier day shows its own games and NB.AI column');
  c.seasonResultsStep(-1);
  assert(c.seasonState.results.date === '2026-11-02', 'previous at the first day does nothing');
  c.seasonResultsStep(1);
  assert(c.seasonState.results.date === '2026-11-04', 'next moves to the following results day');
  c.seasonResultsToggleCal(true);
  html = c.renderResultsTab();
  assert(c.seasonState.results.calOpen && /November 2026/.test(html) && (html.match(/<button class="res-cal-day has/g) || []).length === 2, 'calendar lists the month with only results days clickable');
  assert(/res-cal-day has sel" onclick="seasonResultsGo\('2026-11-04'\)"/.test(html) && /<span class="res-cal-day wait"[^>]*>5</.test(html) && /<span class="res-cal-day">3</.test(html), 'calendar marks the selected day, an unsettled day and an off day');
  assert(/seasonResultsMonth\(-1\)" disabled/.test(html) && /seasonResultsMonth\(1\)" disabled/.test(html), 'month arrows stay inside the months with results');
  c.seasonResultsGo('2026-11-02');
  assert(!c.seasonState.results.calOpen && c.seasonState.results.date === '2026-11-02' && hash === '#results/2026-11-02', 'picking a calendar day selects it and closes the calendar');
  c.seasonState.results.date = '2026-11-03';
  assert(/Wednesday, Nov 4/.test(c.renderResultsTab()), 'a date without results falls back to the latest day');
  c.location = { hash: '#results/2026-11-02' };
  c.seasonState.results.date = null; c.seasonState.tab = 'tonight';
  c.seasonBoot();
  assert(c.seasonState.tab === 'results' && c.seasonState.results.date === '2026-11-02', 'a #results/<date> link opens that day');
  delete c.location; c.history = undefined;
  const sc = c.scoreForecasts(rows);
  assert(Math.round(sc.ours.accuracy * sc.ours.n) === R.season.ours.winners && Math.round(sc.market.accuracy * sc.market.n) === R.season.market.winners, 'winner tallies match the Ledger tab');
  c.SEASON_LEDGER = [];
  assert(/No settled games yet/.test(c.renderResultsTab()), 'empty ledger shows a note');
}

// ── TEST 18: committed season data files ───────────────────
console.log('TEST 18: team priors + user bet log');
{
  const c = loadCtx(false);
  const load = (rel) => vm.runInContext(fs.readFileSync(path.join(__dirname, rel), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  load('js/season/data/team-priors.js');
  const pri = c.SEASON_TEAM_PRIORS;
  assert(Object.keys(pri).length === 30, 'team-priors.js has all 30 teams');
  assert(Object.entries(pri).every(([k, t]) => t.abbr === k && t.prior.ortg > 95 && t.prior.ortg < 130 && t.prior.drtg > 95 && t.prior.drtg < 130 && t.prior.pace > 90 && t.prior.pace < 110), 'every prior is a sane rating');
  const lg = c.deriveLeagueAverages(pri);
  assert(lg.derived && lg.teams === 30, 'league averages derive from the priors table');
  load('js/season/data/user-bets.js');
  load('js/season/data/props-ledger.js');
  const byId = Object.fromEntries(c.SEASON_LEDGER.map(r => [r.id, r]));
  const dec = a => a > 0 ? 1 + a / 100 : 1 + 100 / -a;
  c.SEASON_USER_BETS.forEach(b => {
    // An open ticket (result null) is checked against its games and recorded P; a graded one against results too.
    const legsOk = b.legs.every(l => {
      // A leg bet before the daily run is checked against the night-before row it was made on.
      const nr = l.from === 'night-1' ? c.SEASON_NIGHT_LEDGER.find(x => x.id === l.gameId && x.date === b.date) : null;
      const r = nr ? { ...nr, pOurs: nr.ours.pHome, result: nr.result || (byId[l.gameId] || {}).result } : byId[l.gameId];
      if (r && l.market === 'knower') {
        // A ball-knower prop leg (one or more player lines in one game, priced as one leg): no model chance;
        // each part hits at its minimum or better, and the leg hits only if every part does.
        if (l.pOurs != null || !Array.isArray(l.parts) || !l.parts.length || !l.parts.every(p => [r.home, r.away].includes(p.team) && p.min > 0)) return false;
        if (!b.result) return l.hit === null && l.parts.every(p => p.actual === null && p.hit === null);
        return l.parts.every(p => (p.actual >= p.min) === p.hit) && l.hit === l.parts.every(p => p.hit);
      }
      if (!r || ![r.home, r.away].includes(l.team) || (l.side === 'home') !== (r.home === l.team)) return false;
      if (l.market === 'prop') {
        // A prop leg: the props ledger's recorded projection for that player and game, graded on his line.
        const pr = c.SEASON_PROPS_LEDGER.find(x => x.game === l.gameId && x.player === l.player);
        if (!pr || pr.team !== l.team || pr[l.stat] !== l.projection || pr.sd[l.stat] !== l.sd) return false;
        if (Math.abs(l.pOurs - c.probOver(l.projection, l.sd, l.line)) >= 1e-3) return false;
        if (!b.result) return l.hit === null;
        return !!pr.result && pr.result[l.stat] === l.actual && (pr.result[l.stat] > l.line) === l.hit;
      }
      if (Math.abs(l.pOurs - (l.side === 'home' ? r.pOurs : 1 - r.pOurs)) >= 1e-3) return false;
      if (!b.result) return l.hit === null && l.final === null;
      if (!r.result) return false;
      const won = l.side === 'home' ? r.result.homeScore > r.result.awayScore : r.result.awayScore > r.result.homeScore;
      return won === l.hit;
    });
    assert(legsOk, `${b.id}: every leg matches its ledger game, side, model P${b.result ? ' and result' : ' (open)'}`);
    const cashed = b.result && b.result.outcome === 'cashout';   // settled by the user before the legs finished: its outcome doesn't follow them
    if (b.result) assert((cashed ? b.result.cashOut > 0 : (b.result.outcome === 'win') === b.legs.every(l => l.hit) && b.result.cashOut === undefined) && b.result.legsHit === b.legs.filter(l => l.hit).length, `${b.id}: outcome follows its legs${cashed ? ' (cashed out)' : ''}`);
    const d = b.legs.reduce((p, l) => p * dec(l.odds), 1);
    assert(Math.abs(dec(b.americanOdds) - d) / d < 0.01, `${b.id}: parlay odds are the product of the legs`);
  });
}

// ── TEST 19: walk-forward replay core ──────────────────────
console.log('TEST 19: replay core (point-in-time rosters, report matching, leak guards)');
{
  const c = loadCtx(false);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/team-ratings.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/replay-core.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  // Names: report "Last[, Jr.], First" and ESPN "First Last Jr." meet in the middle.
  assert(c.replayNormName('Jackson Jr., Jaren') === c.replayNormName('Jaren Jackson Jr.') && c.replayNormName('Jaren Jackson Jr.') === 'jaren jackson', 'suffix and comma order normalize');
  assert(c.replayNormName('Udeh, Jr., Ernest') === 'ernest udeh', 'suffix between commas');
  assert(c.replayNormName('Nikola Jokić') === 'nikola jokic' && c.replayNormName('Gilgeous-Alexander, Shai') === 'shai gilgeous alexander', 'accents and hyphens');

  // Rosters: every event kind, in date order, strictly before the cutoff.
  const R = (events, cutoff) => { const r = c.replayRosterAsOf(events, cutoff); return Object.fromEntries(Object.entries(r).map(([t, m]) => [t, [...m.keys()].sort().join(',')])); };
  const seed = [{ at: '2026-06-30', kind: 'seed', team: 'OKC', id: 'a', name: 'A' }, { at: '2026-06-30', kind: 'seed', team: 'OKC', id: 'b', name: 'B' }];
  assert(R(seed, '2026-10-20').OKC === 'a,b', 'seed puts last season\'s players on their team');
  let ev = seed.concat([{ at: '2026-07-10', kind: 'join', team: 'MIA', id: 'b', name: 'B' }]);
  assert(R(ev, '2026-10-20').OKC === 'a' && R(ev, '2026-10-20').MIA === 'b', 'a signing moves a player');
  ev = seed.concat([{ at: '2026-10-14', kind: 'leave', team: 'OKC', id: 'a' }, { at: '2026-10-17', kind: 'appear-pre', team: 'OKC', id: 'a' }]);
  assert(R(ev, '2026-10-20').OKC === 'b', 'a preseason box score cannot undo the team\'s own waiver');
  ev = ev.concat([{ at: '2026-10-23', kind: 'appear', team: 'OKC', id: 'a' }]);
  assert(R(ev, '2026-10-24').OKC === 'a,b' && R(ev, '2026-10-23').OKC === 'b', 'a regular-season appearance re-adds him, from the next day only');
  ev = seed.concat([{ at: '2026-10-19', kind: 'leave', team: 'OKC', id: 'a' }, { at: '2026-10-21', kind: 'join', team: 'DAL', id: 'a' }, { at: '2026-10-23', kind: 'appear', team: 'OKC', id: 'a' }]);
  assert(R(ev, '2026-10-24').DAL === 'a' && R(ev, '2026-10-24').OKC === 'b', 'a stale box listing for the team that waived him does not pull him back once he joined another');
  ev = seed.concat([{ at: '2026-10-19', kind: 'leave', team: 'OKC', id: 'a' }, { at: '2026-10-23', kind: 'appear', team: 'OKC', id: 'a', dnp: true }]);
  assert(R(ev, '2026-10-24').OKC === 'b', 'a did-not-play listing after his waiver does not re-add him');
  ev = seed.concat([{ at: '2026-10-19', kind: 'leave', team: 'OKC', id: 'a' }, { at: '2026-10-23', kind: 'appear', team: 'OKC', id: 'a', dnp: false }]);
  assert(R(ev, '2026-10-24').OKC === 'a,b', 'actually playing after his waiver (re-signed) re-adds him');
  ev = seed.concat([{ at: '2026-10-05', kind: 'appear-pre', team: 'MIN', id: 'b' }]);
  assert(R(ev, '2026-10-20').MIN === 'b' && R(ev, '2026-10-20').OKC === 'a', 'a preseason appearance moves a traded player');
  ev = seed.concat([{ at: '2026-07-07', kind: 'retire', team: '*', id: 'a' }]);
  assert(R(ev, '2026-10-20').OKC === 'b', 'retirement removes him');
  ev = seed.concat([{ at: '2026-10-16T09:09:08.000Z', kind: 'snapshot', team: 'OKC', ids: { b: 'B', c: 'C' } }]);
  assert(R(ev, '2026-10-20').OKC === 'b,c' && R(ev, '2026-10-16').OKC === 'a,b', 'a roster snapshot sets the roster exactly, only after its capture time');
  ev = seed.concat([{ at: '2026-10-20', kind: 'leave', team: 'OKC', id: 'a' }]);
  assert(R(ev, '2026-10-20').OKC === 'a,b', 'an event on the day itself is not used');

  // Report matching: team roster first, family-name order, unique league-wide fallback.
  const roster = new Map([['1', 'Jaren Jackson Jr.'], ['2', 'Yang Hansen']]);
  const league = new Map([['ernest udeh', ['9']], ['john smith', ['5', '6']]]);
  const m = c.replayMatchReport([
    { player: 'Jackson Jr., Jaren', status: 'Questionable', reason: 'Knee' },
    { player: 'Yang, Hansen', status: 'Out', reason: '' },
    { player: 'Udeh, Jr., Ernest', status: 'Doubtful', reason: '' },
    { player: 'Smith, John', status: 'Out', reason: '' },
    { player: 'Jackson Jr., Jaren', status: 'Suspended', reason: '' },
  ], roster, league);
  assert(m.availability['1'] === 0.5 && m.availability['2'] === 0 && m.availability['9'] === 0.1, 'report statuses map to 0.5 / 0 / 0.1 by id');
  assert(m.unmatched.length === 2 && m.unmatched.some(e => e.player === 'Smith, John') && m.unmatched.some(e => e.status === 'Suspended'), 'ambiguous names and unknown statuses stay unmatched');

  // Teams: refuses same-day or later games; roster decides who is there; availability applied.
  const pri = c.SEASON_TEAM_RATINGS.teams;
  const past = [{ id: 'g1', date: '2026-10-21', home: 'OKC', away: 'MIA', homeScore: 110, awayScore: 100, box: { OKC: [{ id: '10', name: 'P10', played: true, line: { min: 30, pts: 20, reb: 5, ast: 5, tpm: 1, stl: 1, blk: 0, to: 2, fgm: 8, fga: 15, ftm: 3, fta: 4, tpa: 3 } }], MIA: [] } }];
  let threw = false;
  try { c.replayBuildTeams(pri, '2026-10-21', past, {}, {}, {}); } catch (e) { threw = /on or after the day/.test(e.message); }
  assert(threw, 'replayBuildTeams refuses a game from the day itself');
  const teams = c.replayBuildTeams(pri, '2026-10-22', past, { OKC: new Map([['11', 'P11']]) }, { 11: 0.5 }, { 11: 'Questionable — Ankle' });
  const okc = teams.OKC;
  assert(okc.players.length === 1 && okc.players[0].id === '11' && okc.players[0].availability === 0.5 && okc.players[0].seasonGames === 0 && okc.current.games === 1 && okc.current.ppg === 110, 'roster-only player gets zero lines; dropped player is gone; this season counted');
  // Preseason shift: after retention the net moves by exactly coef × margin per game.
  const shifted = c.replayPreseasonShift(teams, { OKC: { n: 4, diff: 40 } }, 0.099);
  const net = t => (t.prior.ortg - t.prior.drtg) * c.SEASON_PRIOR_RETENTION;
  near(net(shifted.OKC) - net(teams.OKC), 0.99, 1e-9, 'preseason shift = 0.099 × 10 per game after retention');
  assert(net(shifted.MIA) === net(teams.MIA), 'no preseason games, no shift');
  const rows = c.replayPredictDay({ date: '2026-10-22', games: [{ id: 'x', tip: '2026-10-22T23:00Z', home: 'OKC', away: 'MIA' }], teams, league: c.deriveLeagueAverages(pri) });
  assert(rows.length === 1 && rows[0].pHome > 0 && rows[0].pHome < 1 && !('result' in rows[0]), 'one prediction per game, no result attached');
}

// ── TEST 20: Results tab, replay mode ──────────────────────
console.log('TEST 20: Results tab — replay mode stays apart from the ledger');
{
  const c = loadCtx(false, true);
  const rr = (id, date, o) => ({ id, date, tip: date + 'T23:00Z', home: 'BOS', away: 'NY', pOurs: 0.6, marginOurs: 3, pOursPre: 0.55, marginOursPre: 2, pFriend: null,
    pMarket: 0.5, spreadHome: -1, source: 'replay', result: { homeScore: 104, awayScore: 100 }, provenance: { report: 'Injury-Report_2026-10-20_05_30PM.pdf', inputsHash: 'abc' }, ...o });
  c.SEASON_REPLAY = { spec: { engine: 'E', reportLeadMinutes: 60, preseasonCoef: 0.099 }, rows: [rr('r1', '2026-10-20'), rr('r2', '2026-10-21', { result: { homeScore: 90, awayScore: 99 } })] };
  c.SEASON_LEDGER = [{ id: 'l1', date: '2026-11-02', tip: '2026-11-02T23:00Z', home: 'MIA', away: 'LAC', pOurs: 0.4, marginOurs: -2, pFriend: 0.45, pMarket: 0.5, spreadHome: 0, result: { homeScore: 100, awayScore: 99 } }];
  let hash = null;
  c.history = { replaceState: (a, b, u) => { hash = u; } };
  c.seasonState.tab = 'results';
  c.seasonResultsMode('replay');
  let html = c.renderResultsTab();
  assert(/res-banner/.test(html) && /<th>Ours \+ preseason<\/th>/.test(html) && !/<th>NB\.AI<\/th>/.test(html) && /Wednesday, Oct 21/.test(html) && !/MIA/.test(html), 'replay mode shows replay rows only, with the preseason column and banner');
  assert(/report 5:30 PM ET/.test(html), 'each replay game shows the injury report it used');
  assert(hash === '#results/replay', 'switching to replay updates the link');
  c.seasonResultsStep(-1);
  assert(hash === '#results/replay/2026-10-20', 'links carry the mode and the day');
  c.seasonResultsMode('live');
  html = c.renderResultsTab();
  assert(/Monday, Nov 2/.test(html) && /<th>NB\.AI<\/th>/.test(html) && !/Ours \+ preseason/.test(html) && !/res-banner/.test(html), 'live mode shows the ledger only');
  c.location = { hash: '#results/replay/2026-10-20' };
  c.seasonState.results = { mode: 'live', date: null, calOpen: false, calMonth: null };
  c.seasonBoot();
  assert(c.seasonState.results.mode === 'replay' && c.seasonState.results.date === '2026-10-20', 'a #results/replay/<date> link opens that replay day');
  c.seasonState.results.mode = 'replay';
  c.SEASON_REPLAY = { spec: null, rows: [] };
  assert(/No replay rows yet/.test(c.renderResultsTab()), 'replay mode without data says how to make it');
  delete c.location; c.history = undefined;
}

// ── TEST 21: both ratings sets recorded side by side ──────────
console.log('TEST 21: predictions under the feed ratings and last season\'s ratings');
{
  const c = loadCtx(true, true);
  const S = c.SEASON_SLATE_SNAPSHOT;
  assert(c.seasonCleanSlate(S) === null, 'no clean slate until team-ratings.js is loaded');
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/team-ratings.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const clean = c.seasonCleanSlate(S);
  const ab = S.games[0].home;
  assert(clean.teams[ab].prior === c.SEASON_TEAM_RATINGS.teams[ab].prior && clean.teams[ab].players === S.teams[ab].players && S.teams[ab].prior !== clean.teams[ab].prior, 'clean slate swaps only the priors');
  assert(clean.league.teams === 30 && clean.league.derived, 'clean league average comes from all 30 last-season ratings');
  const g = S.games[0];
  const proj = c.projectSeasonGame(g, S), cp = c.projectSeasonGame(g, clean);
  const blend = c.blendGameForecast({ pOurs: proj.pHome, pFriend: null, mlHome: (g.market || {}).mlHome, mlAway: (g.market || {}).mlAway });
  const row = c.buildLedgerEntry(g, proj, blend, S, cp);
  assert(row.pOursClean === cp.pHome && row.marginOursClean === cp.margin && row.pOurs === proj.pHome, 'ledger row stores both predictions');
  assert(c.buildLedgerEntry(g, proj, blend, S).pOursClean === null, 'rows without the second prediction keep null');
  c.seasonState.slate = S;
  assert(c.seasonGameForecast(g).clean && Math.abs(c.seasonGameForecast(g).clean.pHome - cp.pHome) < 1e-12, 'tonight cards compute the same second prediction');
  const res = (id, o) => ({ id, date: '2026-11-05', tip: '2026-11-05T23:00Z', home: 'GS', away: 'MIA', pOurs: 0.66, marginOurs: 5, pFriend: null, pMarket: 0.7, spreadHome: -7.5, result: { homeScore: 110, awayScore: 100 }, ...o });
  c.SEASON_LEDGER = [res('a', { pOursClean: 0.62, marginOursClean: 3.9 })];
  c.seasonState.results = { mode: 'live', date: null, calOpen: false, calMonth: null };
  assert(/<th>Ours · 2025-26<\/th>/.test(c.renderResultsTab()), 'Results shows the 2025-26 column when rows carry it');
  c.SEASON_LEDGER = [res('b')];
  assert(!/<th>Ours · 2025-26<\/th>/.test(c.renderResultsTab()), 'and hides it for days recorded before it existed');

  // The card's pick comes from the replay-tested setup (last season's ratings), not the blend.
  const card = c.renderGameCard(g);
  const vPick = cp.pHome >= 0.5 ? g.home : g.away, vP = cp.pHome >= 0.5 ? cp.pHome : 1 - cp.pHome;
  assert(card.includes(`<div class="sg-pick">${vPick} <small>${(vP * 100).toFixed(1)}% · replay-tested engine</small>`), 'pick = engine on last season\'s ratings');
  assert(card.includes(`Proj ${g.home} ${cp.homeScore} – ${g.away} ${cp.awayScore}`), 'score line from the same setup');
  const strong = { ...g, market: { ...(g.market || {}), mlHome: cp.pHome > 0.5 ? 400 : -600, mlAway: cp.pHome > 0.5 ? -600 : 400 } };
  const flagHtml = (c.renderGameCard(strong).match(/<span class="flag flag-edge">[^<]*/) || [''])[0];
  assert(/vs market · unproven \(\d+\/150 settled\)/.test(flagHtml), `edge flag says unproven until 150 settled games (got "${flagHtml}")`);
}

console.log('TEST 22: opponent-adjusted line (tracked beside the picks engine)');
{
  const c = loadCtx(false);
  const slate = makeSlate(c);
  const T = slate.teams;
  T.AAA.current = { ppg: 115, papg: 105, games: 1 }; T.BBB.current = { ppg: 105, papg: 115, games: 1 };
  const results = [{ date: '2026-10-25', home: 'AAA', away: 'BBB', homeScore: 115, awayScore: 105 }];
  const adj = c.seasonOpponentAdjust(T, slate.league, results);
  // Equal teams: AAA's +10 at home counts as +10 − home court + BBB's rating (0).
  near(adj.AAA.current.ppg - adj.AAA.current.papg, 10 - c.SEASON_HCA, 1e-9, 'home win adjusted for home court');
  near(adj.BBB.current.ppg - adj.BBB.current.papg, -(10 - c.SEASON_HCA), 1e-9, 'road loss adjusted the same way');
  near(adj.AAA.current.ppg + adj.AAA.current.papg, 220, 1e-9, 'points sum kept (totals unchanged)');
  assert(adj.AAA.current.oppAdjusted.raw === 10 && adj.AAA.current.oppAdjusted.games === 1, 'raw and adjusted margins itemised');
  assert(T.AAA.current.ppg === 115, 'input teams not mutated');
  // A stronger opponent makes the same result worth more.
  const strong = { ...T, BBB: { ...T.BBB, prior: { ...T.BBB.prior, ortg: T.BBB.prior.ortg + 6 } } };
  const adj2 = c.seasonOpponentAdjust(strong, slate.league, results);
  assert(adj2.AAA.current.ppg - adj2.AAA.current.papg > adj.AAA.current.ppg - adj.AAA.current.papg, 'beating a stronger team counts for more');
  // Unknown teams and unfinished games are ignored; a team with no games is unchanged.
  const adj3 = c.seasonOpponentAdjust(T, slate.league, [...results, { date: '2026-10-26', home: 'AAA', away: 'ZZZ', homeScore: 200, awayScore: 0 }, { date: '2026-10-27', home: 'AAA', away: 'BBB', homeScore: null, awayScore: null }]);
  near(adj3.AAA.current.ppg - adj3.AAA.current.papg, 10 - c.SEASON_HCA, 1e-9, 'unknown opponents and unfinished games ignored');
  const idle = c.seasonOpponentAdjust({ ...T, AAA: { ...T.AAA, current: { ppg: null, papg: null, games: 0 } } }, slate.league, results);
  assert(idle.AAA.current.ppg === null, 'no games this season → unchanged');
}
{
  const c = loadCtx(true, true);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/team-ratings.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const S = c.SEASON_SLATE_SNAPSHOT, g = S.games[0];
  assert(c.seasonOppAdjSlate({ ...S, results: undefined }) === null, 'no adjusted line without this season\'s results');
  assert(c.seasonOppAdjSlate({ ...S, results: [{ date: '2026-10-21', home: g.home, away: 'ZZZ', homeScore: 120, awayScore: 100 }] }) === null, 'no adjusted line when the slate lacks teams in the results (NB.AI: tonight\'s teams only)');
  const withRes = { ...S, results: [{ date: '2026-10-21', home: g.home, away: g.away, homeScore: 120, awayScore: 100 }] };
  const A = c.seasonOppAdjSlate(withRes), clean = c.seasonCleanSlate(withRes);
  assert(A.teams[g.home].prior === clean.teams[g.home].prior && A.teams[g.home].current.oppAdjusted, 'adjusted slate = last season\'s ratings + adjusted form');
  const pa = c.projectSeasonGame(g, A);
  const blend = c.blendGameForecast({ pOurs: 0.5, pFriend: null, mlHome: -110, mlAway: -110 });
  const row = c.buildLedgerEntry(g, c.projectSeasonGame(g, S), blend, withRes, c.projectSeasonGame(g, clean), pa);
  assert(row.pOursAdj === pa.pHome && row.marginOursAdj === pa.margin, 'ledger row stores the adjusted line');
  c.seasonState.slate = withRes;
  const card = c.renderGameCard(g), cp = c.projectSeasonGame(g, clean);
  assert(card.includes('Ours · opp-adj') && card.includes('tracked · not picks'), 'card shows the adjusted line as tracked');
  assert(card.includes(`${cp.pHome >= 0.5 ? g.home : g.away} <small>${((cp.pHome >= 0.5 ? cp.pHome : 1 - cp.pHome) * 100).toFixed(1)}% · replay-tested engine`), 'pick still from the replay-tested engine');
  c.SEASON_LEDGER = [{ id: 'x', date: '2026-11-05', tip: '2026-11-05T23:00Z', home: 'GS', away: 'MIA', pOurs: 0.66, marginOurs: 5, pOursAdj: 0.6, marginOursAdj: 3, pMarket: 0.7, spreadHome: -7.5, result: { homeScore: 110, awayScore: 100 } }];
  c.seasonState.results = { mode: 'live', date: null, calOpen: false, calMonth: null };
  assert(/<th>Ours · opp-adj<\/th>/.test(c.renderResultsTab()), 'Results shows the adjusted column when rows carry it');
  const R = (() => { const x = {}; vm.createContext(x); vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/season-replay.js'), 'utf8').replace(/^const /m, 'var '), x); return x.SEASON_REPLAY; })();
  assert(R.rows.every(r => typeof r.pOursAdj === 'number'), 'every replay row carries the adjusted variant');
}

// ── TEST 22b: feed team stats that miss part of the season ─────
console.log('TEST 22b: feed team stats short of the season use the real totals');
{
  const c = loadCtx(false);
  const slate = { ...makeSlate(c), date: '2026-12-31' };
  const T = slate.teams;
  T.AAA.current = { ppg: 130, papg: 100, games: 1 }; T.BBB.current = { ppg: 111, papg: 109, games: 3 };
  const results = [
    { date: '2026-10-25', home: 'AAA', away: 'BBB', homeScore: 100, awayScore: 110 },
    { date: '2026-11-25', home: 'BBB', away: 'AAA', homeScore: 120, awayScore: 104 },
    { date: '2026-12-25', home: 'AAA', away: 'BBB', homeScore: 130, awayScore: 100 },
    { date: '2026-12-30', home: 'AAA', away: 'ZZZ', homeScore: null, awayScore: null },
    { date: '2026-12-31', home: 'AAA', away: 'ZZZ', homeScore: 200, awayScore: 0 },
  ];
  const r = c.seasonFullTeamStats(slate, results), A = r.slate.teams.AAA.current;
  assert(A.games === 3, 'short team gets its real game count (unfinished and same-day games left out)');
  near(A.ppg, 334 / 3, 1e-9, 'points for over the whole season, home and away');
  near(A.papg, 110, 1e-9, 'points against over the whole season');
  assert(r.slate.teams.BBB === T.BBB, 'a team the feed has in full keeps the feed stats');
  assert(r.fixed.length === 1 && r.fixed[0].team === 'AAA' && r.fixed[0].feedGames === 1 && r.fixed[0].games === 3, 'the correction is reported');
  assert(T.AAA.current.ppg === 130 && r.slate.teams.AAA.players === T.AAA.players, 'input not mutated, players untouched');
  assert(c.seasonFullTeamStats(slate, []).slate === slate, 'no results → slate unchanged');
  const none = c.seasonFullTeamStats({ ...slate, teams: { ...T, AAA: { ...T.AAA, current: { ppg: null, papg: null, games: 0 } } } }, results);
  assert(none.slate.teams.AAA.current.games === 3 && none.slate.teams.AAA.current.ppg != null, 'a feed that starts over at 0 games is filled in too');
  const src = fs.readFileSync(path.join(__dirname, 'fetch-slate.js'), 'utf8');
  assert(/async function nbaiSlate[\s\S]*?seasonFullTeamStats\(slate, await seasonResults\(slate\.date\)\)[\s\S]*?return full\.slate/.test(src), 'the daily loader applies it to the NB.AI feed');
}

console.log('TEST 23: frozen trust rules (edge, driver, closing-line value)');
{
  const c = loadCtx(true, true);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/team-ratings.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const S = c.SEASON_SLATE_SNAPSHOT, clean = c.seasonCleanSlate(S);
  for (const g of S.games) {
    const p = c.projectSeasonGame(g, clean), k = c.seasonEdgeComponents(p);
    near(Object.values(k).reduce((a, b) => a + b, 0), p.margin, 0.06, `${g.away}@${g.home}: steps add up to the margin`);
  }
  assert(c.SEASON_TRUST.frozen === '2026-11-05' && c.SEASON_TRUST.judgedFrom === '2026-11-06', 'rules dated: frozen Nov 5, judged from Nov 6');
  // Edge and side: model 60% home vs an even −110/−110 price → home, edge 0.60 − 0.5238.
  const comps = { prior: 0, current: 0, absent: 0, change: 3, aging: 0, fit: 0, rest: 0, hca: 2 };
  const t = c.seasonTrustCheck({ pHome: 0.6, margin: 3.2 }, { mlHome: -110, mlAway: -110, spreadHome: 0 }, comps);
  near(t.edge, 0.6 - 110 / 210, 1e-4, 'edge = model − implied (vig included)');
  assert(t.side === 'home' && t.ml === -110 && t.driver === 'change' && t.rule === 'R2', 'roster-change gap → R2 on the home side');
  const away = c.seasonTrustCheck({ pHome: 0.35, margin: -4 }, { mlHome: -150, mlAway: 130, spreadHome: -3 }, { ...comps, change: 0, rest: -4 });
  assert(away.side === 'away' && away.driver === 'rest' && away.rule === 'R3', 'rest-driven gap on the away side → R3');
  const small = c.seasonTrustCheck({ pHome: 0.53, margin: 1 }, { mlHome: -110, mlAway: -110, spreadHome: 0 }, comps);
  assert(small.edge < c.SEASON_TRUST.minEdge && small.rule === null, 'edge under the minimum → no rule');
  assert(c.seasonTrustCheck({ pHome: 0.6, margin: 3 }, { mlHome: null, mlAway: -110 }, comps) === null, 'no moneyline → no check');
  // Driver = the step whose removal closes most of the gap; a step pointing the other way never drives.
  const d = c.seasonTrustCheck({ pHome: 0.6, margin: 5 }, { mlHome: -110, mlAway: -110, spreadHome: 0 }, { prior: 6, current: -1, absent: 0, change: 0, aging: 0, fit: 0, rest: 0, hca: 0 });
  assert(d.driver === 'prior' && d.rule === 'R1', 'driver = the step whose removal closes most of the gap');
  // Record: units at the recorded price; closing-line value from recorded → close.
  const row = (o) => ({ date: '2026-11-06', home: 'A', away: 'B', mlHome: -110, mlAway: -110, trust: t, ...o });
  const rec = c.seasonTrustRecord([
    row({ book: 'DraftKings', result: { homeScore: 100, awayScore: 90 }, close: { mlHome: -150, mlAway: 130, book: 'DraftKings' } }),
    row({ book: 'DraftKings', result: { homeScore: 90, awayScore: 100 }, close: { mlHome: 105, mlAway: -125, book: 'draftkings' } }),
    row({ date: '2026-11-05', result: { homeScore: 100, awayScore: 90 } }),
    row({ trust: small, result: { homeScore: 100, awayScore: 90 } }),
  ]);
  assert(rec.R2.n === 2 && rec.R2.won === 1 && rec.ALL.n === 2, 'counts only judged dates and edges ≥ minimum');
  near(rec.R2.units, 100 / 110 - 1, 0.01, 'units at the recorded price');
  assert(rec.R2.clvN === 2 && rec.R2.toward === 1 && rec.R2.against === 1, 'line moving toward / against our side');
  assert(rec.R1.n === 0 && rec.R1.move === null, 'empty rule stays empty');
  const recBook = c.seasonTrustRecord([row({ book: 'DraftKings', result: { homeScore: 100, awayScore: 90 }, close: { mlHome: -150, mlAway: 130, book: 'FanDuel' } })]);
  assert(recBook.R2.n === 1 && recBook.R2.clvN === 0 && recBook.R2.clvSkipped === 1, 'close from another book is not used for CLV');
  const recOld = c.seasonTrustRecord([row({ trust: { ...t, minEdge: 0.01, edge: 0.02, rule: 'R9' }, result: { homeScore: 100, awayScore: 90 } })]);
  assert(recOld.ALL.n === 1 && recOld.R9 && recOld.R9.n === 1, 'judged with the threshold and rule stored at record time');
  // Ledger row and card carry the check from the picks engine.
  const g = S.games[0], cp = c.projectSeasonGame(g, clean);
  const blend = c.blendGameForecast({ pOurs: 0.5, pFriend: null, mlHome: (g.market || {}).mlHome, mlAway: (g.market || {}).mlAway });
  const entry = c.buildLedgerEntry(g, c.projectSeasonGame(g, S), blend, S, cp);
  assert(entry.trust && JSON.stringify(entry.trust) === JSON.stringify(c.seasonTrustCheck(cp, g.market)), 'ledger row stores the trust check of the picks engine');
  assert(c.buildLedgerEntry(g, c.projectSeasonGame(g, S), blend, S).trust === null, 'no picks-engine projection → no trust check');
  c.seasonState.slate = S;
  const forced = { ...g, market: { ...(g.market || {}), mlHome: cp.pHome > 0.5 ? 300 : -900, mlAway: cp.pHome > 0.5 ? -900 : 300 } };
  const tc = c.seasonTrustCheck(cp, forced.market);
  const card = c.renderGameCard(forced);
  assert(!tc.rule || card.includes(`${tc.rule === 'AVOID' ? 'AVOID' : tc.rule} · `), 'card flags the rule that fires');
  const lt = c.renderLedgerTab();
  assert(/Trust rules — frozen 2026-11-05/.test(lt) && /Replay \(description only\)/.test(lt), 'Ledger tab shows the rules, replay marked description only');
  const R = (() => { const x = {}; vm.createContext(x); vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/season-replay.js'), 'utf8').replace(/^const /m, 'var '), x); return x.SEASON_REPLAY; })();
  assert(R.rows.every(r => r.compsMorning && typeof r.pOursMorning === 'number' && r.provenance.reportMorningAt < r.provenance.reportAt), 'replay rows carry the morning variant from an earlier report');
  assert(R.rows.every(r => new Date(r.provenance.reportMorningAt).getTime() <= Date.parse(r.tip) - 6 * 36e5 + 1), 'morning reports are at least 6 hours before tip');
  assert(R.rows.every(r => r.compsEve && typeof r.pOursEve === 'number' && r.provenance.reportEveAt < r.provenance.reportMorningAt && r.provenance.boxCutoff), 'eve variant: an earlier report still');
  assert(R.rows.every(r => { const e = new Date(r.provenance.reportEveAt); return new Date(e.getTime() + 864e5).toISOString().slice(0, 10) >= r.date || e.toISOString().slice(0, 10) < r.date; }), 'eve reports come from before game day');
  // Local rows cannot rewrite committed evidence.
  c.SEASON_LEDGER = [{ id: 'k1', date: '2026-11-06', home: 'A', away: 'B', pOurs: 0.6, mlHome: -110, mlAway: -110, trust: t, result: null }];
  c.localStorage.setItem(c.SEASON_LEDGER_STORAGE_KEY, JSON.stringify([{ id: 'k1', date: '2026-11-06', home: 'A', away: 'B', pOurs: 0.9, mlHome: 300, mlAway: -400, trust: null, result: { homeScore: 1, awayScore: 0 } }]));
  const merged = c.loadSeasonLedger().find(r => r.id === 'k1');
  assert(merged.pOurs === 0.6 && merged.mlHome === -110 && merged.trust === t && merged.result && merged.result.homeScore === 1, 'committed prices/trust kept; local can only add a result');
  c.localStorage.removeItem(c.SEASON_LEDGER_STORAGE_KEY);
}

console.log('TEST 24: late-injury-flip rule (evening-before vs latest-report pick)');
{
  const c = loadCtx(true, true);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/team-ratings.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const L = c.SEASON_LATE_FLIP;
  assert(L.id === 'LATE' && L.frozen === '2026-11-06' && L.judgedFrom === '2026-11-07', 'frozen with its own dates');
  const row = (date, side, flip, homeWon, extra) => ({ date, home: 'A', away: 'B', mlHome: 150, mlAway: -170, book: 'DraftKings', late: { flip, side, pEve: side === 'home' ? 0.55 : 0.45, pNow: 0.5 }, result: homeWon == null ? null : { homeScore: homeWon ? 101 : 99, awayScore: 100 }, ...extra });
  const rows = [row('2026-11-06', 'home', true, true), row('2026-11-07', 'home', true, true, { close: { mlHome: 120, mlAway: -140, book: 'DraftKings' } }),
    row('2026-11-07', 'away', true, true), row('2026-11-07', 'home', false, false), row('2026-11-08', 'home', true, null), { date: '2026-11-08', home: 'C', away: 'D', late: null }];
  const g = c.seasonLateFlipRecord(rows);
  assert(g.checked === 4 && g.flips === 3 && g.n === 2 && g.won === 1, 'judged from Nov 7: unflipped and unsettled games counted as checked, not judged');
  near(g.units, 1.5 - 1, 1e-9, 'units at the recorded price on the earlier side (home +150 won, away −170 lost)');
  assert(g.clvN === 1 && g.toward === 1 && g.against === 0, 'line movement judged on the earlier side (home +150 → +120 closes toward home)');
  const gl = c.seasonLateFlipRecord(rows, { side: 'later' });
  assert(gl.n === 2 && gl.won === 1 && gl.toward === 0 && gl.against === 1, 'later side scored on the same flips for comparison');
  assert(c.seasonLateFlipRecord(rows, { from: '0000' }).n === 3, 'from: earlier rows on request');
  const S = c.SEASON_SLATE_SNAPSHOT, sg = S.games[0], cp = c.projectSeasonGame(sg, c.seasonCleanSlate(S));
  const blend = c.blendGameForecast({ pOurs: 0.5, pFriend: null, mlHome: -110, mlAway: -110 });
  const lf = { home: sg.home, away: sg.away, pEve: 0.56, pNow: 0.47, flip: true, side: 'home', reportEve: 'x', reportNow: 'y' };
  assert(c.buildLedgerEntry(sg, c.projectSeasonGame(sg, S), blend, S, cp, null, lf).late === lf, 'ledger row stores the late-flip check');
  assert(c.buildLedgerEntry(sg, c.projectSeasonGame(sg, S), blend, S, cp).late === null, 'no check → late null');
  c.SEASON_LEDGER = [{ id: sg.id, date: S.date, tip: sg.tip, home: sg.home, away: sg.away, pOurs: 0.5, mlHome: -110, mlAway: -110, late: lf, result: null }];
  c.seasonState.slate = S;
  assert(c.renderGameCard(sg).includes(`LATE · evening-before pick ${sg.home} 56.0%`), 'card flags a recorded late flip');
  const recP = cp.pHome >= 0.5 ? 0.3 : 0.7, recRow = { id: sg.id, date: S.date, tip: sg.tip, home: sg.home, away: sg.away, pOurs: 0.5, pOursClean: recP, recordedAt: '2026-11-06T19:57:08Z', mlHome: -110, mlAway: -110, result: null };
  c.SEASON_LEDGER = [recRow];
  const rc = c.renderGameCard(sg);
  assert(rc.includes('>Recorded<') && rc.includes('Ours · 2025-26 now') && rc.includes(`RECORDED PICK ${recP >= 0.5 ? sg.home : sg.away} 70.0%`), 'card shows the recorded pick beside the recalculation and flags a different side');
  c.SEASON_LEDGER = [{ ...recRow, pOursClean: cp.pHome }];
  const same = c.renderGameCard(sg);
  assert(same.includes('>Recorded<') && !same.includes('RECORDED PICK'), 'same side: recorded chip, no flag');
  c.SEASON_LEDGER = [];
  assert(!c.renderGameCard(sg).includes('>Recorded<'), 'unrecorded game: no recorded chip');
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/season-replay.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  // The replay file is now replay-9: it describes LATE2 (6 flips, earlier side 3 — no support), and none of it counts for LATE.
  assert(c.SEASON_REPLAY.spec.version === 'replay-9', 'replay data is replay-9');
  const rep = c.seasonLateFlipRecord(c.seasonReplayLateRows(), { rule: 'LATE2', from: '0000' });
  assert(rep.id === 'LATE2' && rep.flips === 6 && rep.n === 6 && rep.won === 3, 'LATE2 replay description: 6 flips, earlier side won 3');
  assert(c.seasonLateFlipRecord(c.seasonReplayLateRows(), { from: '0000' }).checked === 0, 'replay-8 rows never count for LATE');
  // Live rows are judged by the pipeline they were checked on.
  const L2 = c.SEASON_LATE_FLIP2;
  assert(L2.id === 'LATE2' && L2.frozen === '2026-11-07' && L2.judgedFrom === '2026-11-08' && L2.spec === 'replay-9', 'LATE2 frozen with its own dates and pipeline (re-pinned to replay-9 before its first game)');
  const mixed = [row('2026-11-08', 'home', true, true), { ...row('2026-11-08', 'away', true, false), late: { flip: true, side: 'away', pEve: 0.45, pNow: 0.55, spec: 'replay-9' } },
    { ...row('2026-11-07', 'home', true, false), late: { flip: true, side: 'home', pEve: 0.55, pNow: 0.45, spec: 'replay-9' } },
    { ...row('2026-11-08', 'home', true, true), late: { flip: true, side: 'home', pEve: 0.55, pNow: 0.45, spec: 'replay-8' } }];
  const r1 = c.seasonLateFlipRecord(mixed, { from: '0000' }), r2 = c.seasonLateFlipRecord(mixed, { rule: 'LATE2' });
  assert(r1.checked === 1 && r1.n === 1 && r2.checked === 1 && r2.n === 1 && r2.won === 1, 'LATE counts replay-7 rows only; LATE2 replay-9 rows from Nov 8');
  assert(c.seasonLateRuleFor(mixed[0]).id === 'LATE' && c.seasonLateRuleFor(mixed[1]).id === 'LATE2' && c.seasonLateRuleFor(mixed[3]) === null, 'a row picks its rule by pipeline; a replay-8 row has none');
  c.SEASON_LEDGER = [{ id: sg.id, date: S.date, tip: sg.tip, home: sg.home, away: sg.away, pOurs: 0.5, mlHome: -110, mlAway: -110, late: { ...lf, spec: 'replay-9' }, result: null }];
  assert(c.renderGameCard(sg).includes(`LATE2 · evening-before pick ${sg.home} 56.0%`), 'card names LATE2 for a replay-9 row');
  c.SEASON_LEDGER = [];
  const lt = c.renderLedgerTab();
  assert(lt.includes('Late injury flip (LATE, LATE2)') && lt.includes('drafted on replay-7, since superseded') && lt.includes('6 flips in 132 checked'), 'Ledger tab: LATE with its frozen text, LATE2 with the replay-9 description');
}

console.log('TEST 25: official injury report over a slate (fetch-slate.js --injuries)');
{
  const c = vm.createContext({ console, Math, Array, Object, Set, Map, JSON, String, Number, RegExp, Date });
  for (const f of ['js/season/replay-core.js', 'js/season/injury-report.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const pl = (id, name, status, availability) => ({ id, name, status, availability, injury: null });
  const slate = { date: '2026-11-06', games: [{ home: 'CLE', away: 'PHI' }], teams: {
    CLE: { players: [pl('1', 'Jarrett Allen', 'Questionable', 0.5), pl('2', 'Peyton Watson', 'Questionable', 0.5), pl('3', 'Evan Mobley', 'Available', 1), pl('4', 'Max Strus', 'Out', 0)] },
    PHI: { players: [pl('5', 'Joel Embiid', 'Questionable', 0.5)] },
    MIL: { players: [pl('6', 'Giannis Antetokounmpo', 'Questionable', 0.5)] } } };
  const e = (team, player, status, gameDate) => ({ gameDate: gameDate || '11/06/2026', team, player, status, reason: 'Injury/Illness - Knee' });
  const r = c.seasonApplyInjuryReport(slate, { name: 'Injury-Report_2026-11-06_07_00PM.pdf', at: Date.UTC(2026, 10, 7, 0, 0), entries: [
    e('Cleveland Cavaliers', 'Allen, Jarrett', 'Out'), e('Cleveland Cavaliers', 'Watson, Peyton', 'Available'), e('Cleveland Cavaliers', 'Tomlin, Nae\'Qwan', 'Out'),
    e('Philadelphia 76ers', 'Embiid, Joel', 'Out', '11/07/2026'), e('Milwaukee Bucks', 'Antetokounmpo, Giannis', 'Out')] });
  const cle = Object.fromEntries(r.slate.teams.CLE.players.map(p => [p.name, p]));
  assert(cle['Jarrett Allen'].status === 'Out' && cle['Jarrett Allen'].availability === 0 && cle['Jarrett Allen'].injury === 'Injury/Illness - Knee', 'listed player takes the report status');
  assert(cle['Peyton Watson'].availability === 1 && cle['Evan Mobley'] === slate.teams.CLE.players[2], 'listed Available → 1; an available unlisted player is untouched');
  assert(cle['Max Strus'].status === 'Available' && cle['Max Strus'].availability === 1, 'feed Out but omitted by a team the report lists → Available');
  assert(r.slate.teams.PHI === slate.teams.PHI, 'a team listed only for another date is untouched');
  assert(r.slate.teams.MIL === slate.teams.MIL, 'a team not playing tonight is untouched');
  assert(r.changes.length === 3 && r.unmatched.length === 1 && r.unmatched[0].player === 'Tomlin, Nae\'Qwan', 'changes and unmatched names reported');
  assert(r.slate.injuryReport.name === 'Injury-Report_2026-11-06_07_00PM.pdf' && r.slate.injuryReport.changes === 3 && slate.teams.CLE.players[0].status === 'Questionable', 'stamped on a copy; input slate unchanged');
  // Trades: Dec 30 2026, Davis (WSH → GS) and Green (GS → WSH) still listed under their old teams.
  const nwt = (p) => ({ ...p, injury: 'Not With Team' });
  const deal = { date: '2026-12-30', games: [{ home: 'TOR', away: 'WSH' }, { home: 'GS', away: 'HOU' }], teams: {
    WSH: { players: [nwt(pl('1', 'Draymond Green', 'Out', 0)), pl('2', 'Moses Moody', 'Available', 1), pl('3', 'Kyshawn George', 'Questionable', 0.5), pl('4', 'Trae Young', 'Out', 0)] },
    GS: { players: [nwt(pl('5', 'Anthony Davis', 'Out', 0)), pl('6', 'Stephen Curry', 'Questionable', 0.5)] },
    TOR: { players: [pl('7', 'RJ Barrett', 'Available', 1), pl('8', 'Jakob Poeltl', 'Out', 0)] }, HOU: { players: [pl('9', 'Amen Thompson', 'Available', 1)] } } };
  const d = (team, player, status, reason) => ({ gameDate: '12/30/2026', team, player, status, reason });
  const lists = [d('Washington Wizards', 'Davis, Anthony', 'Out', 'Not With Team'), d('Washington Wizards', 'George, Kyshawn', 'Questionable', 'Injury/Illness - Groin'),
    d('Golden State Warriors', 'Green, Draymond', 'Out', 'Not With Team'), d('Golden State Warriors', 'Moody, Moses', 'Out', 'Trade Pending'), d('Golden State Warriors', 'Curry, Stephen', 'Out', 'Injury/Illness - Knee'),
    d('Houston Rockets', 'Poeltl, Jakob', 'Out', 'Injury/Illness - Back'), d('Toronto Raptors', 'Barnes, Scottie', 'Out', 'Injury/Illness - Knee')];
  const overlay = (entries) => { const x = c.seasonApplyInjuryReport(deal, { name: 'r', at: 0, entries }); return { av: (n) => Object.values(x.slate.teams).flatMap(t => t.players).find(p => p.name === n), x }; };
  const t1 = overlay(lists);
  assert(t1.av('Anthony Davis').availability === 0 && t1.av('Draymond Green').availability === 0, 'traded player listed under his old team is not made Available by his new team omitting him');
  assert(t1.av('Moses Moody').availability === 0 && t1.av('Moses Moody').status === 'Out' && t1.av('Moses Moody').injury === 'Trade Pending', 'feed Available but the old team lists him as Trade Pending → Out');
  assert(t1.av('Trae Young').availability === 1 && t1.av('Kyshawn George').availability === 0.5 && t1.av('Stephen Curry').availability === 0, 'the rest of both teams follow their own listings as before');
  assert(t1.av('Jakob Poeltl').availability === 0 && t1.av('RJ Barrett') === deal.teams.TOR.players[0], 'listed by another team for an injury → the feed status stands');
  assert(t1.x.changes.map(q => q.name).sort().join() === 'Moses Moody,Stephen Curry,Trae Young', 'only real changes are reported');
  const t2 = overlay(lists.filter(q => q.team !== 'Golden State Warriors'));
  assert(t2.av('Draymond Green').availability === 0 && t2.av('Trae Young').availability === 1, 'old team not on the report: a feed "Not With Team" mark still stands');
  const t3 = overlay(lists.filter(q => q.team !== 'Washington Wizards'));
  assert(t3.av('Moses Moody').availability === 0 && t3.av('Kyshawn George').availability === 0.5 && t3.av('Trae Young').availability === 0, 'new team not filed yet: only the traded player changes');
}

console.log('TEST 26: props ledger (record, merge, settle, calibration)');
{
  const c = loadCtx(true, true);
  const S = c.SEASON_SLATE_SNAPSHOT, g = S.games[0];
  const rows = c.buildPropRows(g, S, { engine: 'e', recordedAt: 't' });
  const proj = c.projectTeamProps(g.home, g.away, S).filter(p => p.min >= c.SEASON_PROPS_MIN_MINUTES);
  assert(rows.length > 10 && rows.filter(r => r.team === g.home).length === proj.length, 'both teams\' rotation recorded (8+ min)');
  const r0 = rows.find(r => r.team === g.home && r.player === proj[0].id);
  assert(r0.id === `${g.id}:${proj[0].id}` && r0.pra === proj[0].pra && r0.sd.pra === proj[0].sd.pra && r0.opp === g.away && r0.result === null, 'row keeps the projection and its spreads');
  assert(rows.filter(r => r.team === g.home).map(r => r.rank).join() === proj.map((_, i) => i + 1).join(), 'rank by projected minutes within the team');
  const future = new Date(Date.parse(g.tip) - 3600e3), after = new Date(Date.parse(g.tip) + 60e3);
  const espnRows = rows.map(r => ({ ...r, source: 'espn' })), ledger = [];
  let m = c.mergePropRows(ledger, espnRows, future);
  assert(m.added === rows.length && ledger.length === rows.length, 'new game recorded');
  m = c.mergePropRows(ledger, rows.map(r => ({ ...r, source: 'nb.ai', recordedAt: 't2' })), future);
  assert(m.replaced === rows.length && ledger.length === rows.length && ledger.every(r => r.source === 'nb.ai'), 'an unsettled ESPN-fallback game is replaced whole');
  m = c.mergePropRows(ledger, rows.map(r => ({ ...r, source: 'nb.ai', recordedAt: 't3' })), future);
  assert(m.added === 0 && m.replaced === 0 && ledger.every(r => r.recordedAt === 't2'), 'a recorded NB.AI game is final');
  m = c.mergePropRows([], rows, after);
  assert(m.late === rows.length && m.added === 0, 'never after tip-off');
  // Settle against a box: first player plays his projection +1 sd in PRA, second does not play,
  // third is listed under another id (matched by name), the rest are absent.
  const [a, b, d] = ledger.filter(r => r.team === g.home);
  const box = { [g.home]: [
    { id: a.player, name: a.name, played: true, line: { min: a.min, pts: a.pts + a.sd.pra, reb: a.reb, ast: a.ast, tpm: 1 } },
    { id: b.player, name: b.name, played: false, reason: 'COACH\'S DECISION', line: { min: 0 } },
    { id: 'other-id', name: d.name.toUpperCase() + ' Jr.', played: true, line: { min: 20, pts: 10, reb: 5, ast: 2, tpm: 0 } }] };
  assert(c.settlePropRows(ledger, g.id, {}, 's0') === 0 && ledger.every(r => !r.result), 'no box score yet → left open');
  const n = c.settlePropRows(ledger, g.id, box, 's');
  assert(n === ledger.filter(r => r.team === g.home).length && a.result.played && !a.result.matchedBy && Math.abs(a.result.pra - (a.pra + a.sd.pra)) < 1e-9 && !b.result.played && b.result.reason === 'COACH\'S DECISION', 'played / did not play settled by id');
  assert(d.result.played && d.result.matchedBy === 'name' && d.result.pra === 17, 'a different id is matched by name within the team');
  assert(ledger.filter(r => r.team === g.away).every(r => !r.result), 'a team without a box score stays open');
  c.settlePropRows(ledger, g.id, { [g.away]: [{ id: 'x', name: 'Someone Else', played: true, line: { min: 30, pts: 1, reb: 1, ast: 1, tpm: 0 } }] }, 's');
  assert(ledger.filter(r => r.team === g.away).every(r => !r.result.played && r.result.reason === 'not in box score'), 'absent from a posted box → did not play');
  assert(c.settlePropRows(ledger, g.id, box, 's2') === 0, 'settled rows are not settled again');
  // Check lines: highest half-point the model gives ≥ 90% / ≥ 75%, nearest to the projection; none below 0.5.
  assert(c.propCheckLine(37.4, 11.66, 'floor') === 21.5 && c.probOver(37.4, 11.66, 21.5) >= 0.9 && c.probOver(37.4, 11.66, 22.5) < 0.9, '90% floor = highest half-point line at ≥ 90%');
  assert(c.propCheckLine(37.4, 11.66, 'p75') === 29.5 && c.probOver(37.4, 11.66, 30.5) < 0.75, '75% line');
  assert(c.propCheckLine(4.8, 2.45, 'proj') === 4.5 && c.propCheckLine(1.2, 1.08, 'floor') === null, 'projection line; no floor below 0.5');
  const rec = c.seasonPropsRecord(ledger);
  assert(rec.n === ledger.length && rec.played === 2 && rec.games === 1 && rec.stats.pra.n === 2, 'only players who played are scored');
  const fa = c.propCheckLine(a.pra, a.sd.pra, 'floor'), fd = c.propCheckLine(d.pra, d.sd.pra, 'floor');
  const fl = [[a, fa], [d, fd]].filter(([, l]) => l != null);
  assert(rec.stats.pra.floor.n === fl.length && Math.abs(rec.stats.pra.floor.over - fl.filter(([r, l]) => r.result.pra > l).length / fl.length) < 1e-3, 'floor: share over the line');
  near(rec.stats.pra.floor.expected, fl.reduce((s, [r, l]) => s + c.probOver(r.pra, r.sd.pra, l), 0) / fl.length, 1e-3, 'floor: model expectation at the same lines');
  near(rec.stats.pra.bias, (a.sd.pra + (17 - d.pra)) / 2, 0.01, 'PRA bias = mean actual − projection');
  near(rec.minutes.dnp, (ledger.length - 2) / ledger.length, 1e-3, 'did-not-play share');
  near(rec.minutes.dnpExpected, ledger.reduce((s, r) => s + 1 - r.avail, 0) / ledger.length, 1e-3, 'did-not-play implied by listed availability');
  assert(c.seasonPropsRecord(ledger, { filter: r => r.player === b.player }).played === 0, 'filter applies');
  c.SEASON_PROPS_LEDGER = ledger;
  const html = c.renderLedgerTab();
  assert(html.includes('Props ledger — pre-tip projections graded from box scores') && html.includes('PRA · top 5 minutes'), 'Ledger tab shows the props record');
  const old = ledger.map(r => ({ ...r, id: 'old' + r.id, props: undefined }));
  const mixed = c.renderPropsRecord(ledger.concat(old));
  assert(mixed.includes(`Model ${c.SEASON_PROP.version}: ${ledger.length} settled`) && mixed.includes(`${old.length} rows from earlier props models not counted`), 'record counts the current props model only');
  assert(c.propRowVersion(old[0]) === '2026-11-05.v1' && ledger[0].props === c.SEASON_PROP.version, 'rows carry the props version; unversioned rows are the first model');
  assert(c.SEASON_PROP.redistribution === 0 && c.SEASON_PROP.version === '2026-11-07.sdscale', 'live props model: no redistribution, scaled spreads');
  const html0 = c.renderPropsRecord([]);
  assert(html0.includes('nothing settled yet'), 'empty props ledger renders');
}

console.log('TEST 27: prop distributions (prop-dist.js) and calibrated spreads');
{
  const c = loadCtx(false);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/prop-dist.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  near(c.lnGamma(0.5), Math.log(Math.sqrt(Math.PI)), 1e-12, 'lnΓ(½)');
  near(c.lnGamma(10), Math.log(362880), 1e-10, 'lnΓ(10)');
  for (const x of [0.1, 2, 25]) near(c.gammaP(1, x), 1 - Math.exp(-x), 1e-12, `P(1, ${x}) = 1 − e^−x`);
  for (const [df, x, p] of [[1, 3.841459, 0.95], [10, 18.307038, 0.95], [30, 43.772972, 0.95], [4, 0.710723, 0.05]]) near(c.gammaP(df / 2, x / 2), p, 2e-7, `χ² df ${df} at ${x}`);
  for (const a of [0.3, 7.5, 50]) near(c.gammaP(a, a + 1 - 1e-9), c.gammaP(a, a + 1 + 1e-9), 1e-8, `series / continued fraction meet at a + 1 (a = ${a})`);
  assert(c.gammaP(5, 0) === 0 && c.gammaP(0, 1) === 1, 'gammaP edges');
  // The normal family is props.js probOver at every line from 0.5, half and whole.
  let maxd = 0;
  for (const [m, sd] of [[0.4, 0.7], [3.2, 2.1], [12, 5.1], [37.4, 11.66]]) for (let L = 0.5; L <= 60; L += 0.5) maxd = Math.max(maxd, Math.abs(c.propDistOver({ family: 'normal', mean: m, sd }, L) - c.probOver(m, sd, L)));
  near(maxd, 0, 1e-12, 'normal propDistOver = probOver');
  for (const [m, sd] of [[37.4, 11.66], [4.8, 2.45], [12, 5.1]]) for (const [k, t] of [['floor', 0.9], ['p75', 0.75]]) assert(c.propDistLineAtLeast({ family: 'normal', mean: m, sd }, t) === c.propCheckLine(m, sd, k), `line search = closed form (${m}, ${k})`);
  const nodes = [0.3, 0.8, 0.95, 1.05, 1.2, 1.7].map(x => x / 1);
  const nm = nodes.reduce((a, b) => a + b) / nodes.length, nn = nodes.map(x => x / nm);
  for (const d of [{ family: 'gamma', mean: 22.4, sd: 7.3 }, { family: 'compound', mean: 24, min: 30, nodes: nn, phi: 2.2, k: 13 }, { family: 'normal', mean: 1.1, sd: 1.2 }]) {
    let sum = 0, mean = 0;
    for (let n = 0; n < 300; n++) { const p = c.propDistPmf(d, n); sum += p; mean += n * p; }
    near(sum, 1, 1e-9, `${d.family}: whole-number outcomes sum to 1`);
    if (d.family !== 'normal') near(mean, d.mean, 0.03, `${d.family}: mean kept`);
  }
  const g = { family: 'gamma', mean: 6.2, sd: 3.1 }, L = c.propDistLineAtLeast(g, 0.9);
  assert(L != null && c.propDistOver(g, L) >= 0.9 && c.propDistOver(g, L + 1) < 0.9, 'line search: highest half-point line at ≥ 90%');
  assert(c.propDistLineAtLeast({ family: 'gamma', mean: 0.4, sd: 0.7 }, 0.9) === null, 'no 90% line below 0.5');
  assert(c.propDistOver({ family: 'gamma', mean: 0, sd: 0 }, 0.5) === 0 && c.propDistPmf({ family: 'gamma', mean: 0, sd: 0 }, 0) === 1, 'zero projection: all mass on 0');
  assert(c.propDistOver({ family: 'compound', mean: 5, min: 0, nodes: nn, phi: 1, k: 10 }, 0.5) === 0, 'compound with no minutes: 0');
  near(c.propDistOver({ family: 'normal', mean: 10, sd: 3 }, 10), 0.5, 1e-12, 'whole line at the mean: push split evenly');
  // Calibrated spreads (props-2): each sd × its scale, PRA formed from the unscaled parts first.
  const slate = makeSlate(c), A = slate.teams.AAA, B = slate.teams.BBB, star = A.players[0];
  const pr = c.projectPlayerProps(star, A, B, slate);
  const S = c.SEASON_PROP.sdScale;
  c.SEASON_PROP.sdScale = null;
  const raw = c.projectPlayerProps(star, A, B, slate);
  c.SEASON_PROP.sdScale = S;
  for (const s of ['pts', 'reb', 'ast', 'tpm']) near(pr.sd[s], +(raw.sd[s] * S[s]).toFixed(2), 1e-9, `${s} sd × ${S[s]}`);
  near(pr.sd.pra, +(+(0.85 * (raw.sd.pts + raw.sd.reb + raw.sd.ast)).toFixed(2) * S.pra).toFixed(2), 1e-9, 'PRA sd from the unscaled parts, then × its scale');
  assert(pr.sd.stl === raw.sd.stl && pr.pts === raw.pts, 'unscaled stats and every mean unchanged');
}

console.log('TEST 28: unfiled injury reports carry forward the previous filing (replay-8)');
{
  const c = vm.createContext({ console, Math, Array, Object, Set, Map, JSON, String, Number, RegExp, Date });
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/replay-core.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const e = (day, team, player, status) => ({ gameDate: day, team, player, status, reason: 'x' });
  const CLE = 'Cleveland Cavaliers', NYK = 'New York Knicks';
  const early = { name: 'r-1830', at: 1830, entries: [e('11/06/2026', CLE, 'Allen, Jarrett', 'Questionable'), e('11/06/2026', CLE, 'Tyson, Jaylon', 'Out')], notSubmitted: [] };
  const late = { name: 'r-2030', at: 2030, entries: [e('11/06/2026', CLE, 'Allen, Jarrett', 'Out'), e('11/06/2026', CLE, 'Tyson, Jaylon', 'Out'), e('11/06/2026', NYK, 'Hart, Josh', 'Out')],
    notSubmitted: [{ gameDate: '11/07/2026', team: CLE }] };
  let r = c.replayCarriedEntries([early, late], 'CLE', '2026-11-06');
  assert(r.from === 'r-2030' && r.entries.length === 2 && r.entries.find(x => x.player === 'Allen, Jarrett').status === 'Out', 'newest covering report wins (Allen Questionable → Out)');
  assert(r.entries.every(x => x.team === CLE), 'only the team\'s own entries');
  const unfiledThen = { name: 'r-2100', at: 2100, entries: [e('11/06/2026', NYK, 'Hart, Josh', 'Out')], notSubmitted: [{ gameDate: '11/06/2026', team: CLE }] };
  assert(c.replayCarriedEntries([early, unfiledThen], 'CLE', '2026-11-06').from === 'r-1830', 'a report where the team was unfiled for that day is skipped');
  const healthy = { name: 'r-1900', at: 1900, entries: [e('11/06/2026', NYK, 'Hart, Josh', 'Out')], notSubmitted: [] };
  r = c.replayCarriedEntries([early, healthy], 'CLE', '2026-11-06');
  assert(r.from === 'r-1900' && r.entries.length === 0, 'filed with nobody to list → carried as all healthy');
  const otherDay = { name: 'r-0900', at: 900, entries: [e('11/05/2026', CLE, 'Allen, Jarrett', 'Out')], notSubmitted: [] };
  assert(c.replayCarriedEntries([otherDay], 'CLE', '2026-11-06') === null, 'no report covering the previous game day → null');
  assert(c.replayCarriedEntries([early], 'CLE', null) === null && c.replayCarriedEntries([null, early], 'CLE', '2026-11-06').from === 'r-1830', 'no previous game → null; missing reports ignored');
  // Shortened first names (replay-8): same family name + initial, unique on the team.
  const roster = new Map([['5142621', 'Chris Cenac Jr.'], ['1', 'Jaylen Brown'], ['2', 'Josh Minott'], ['3', 'Jordan Walsh']]);
  const m = c.replayMatchReport([e('11/06/2026', 'Boston Celtics', 'Cenac Jr., Christopher', 'Out'), e('11/06/2026', 'Boston Celtics', 'Brown, Jay', 'Out'), e('11/06/2026', 'Boston Celtics', 'Walker, Jordan', 'Out')], roster, new Map());
  assert(m.availability['5142621'] === 0, '"Cenac Jr., Christopher" matches "Chris Cenac Jr."');
  assert(m.availability['1'] === 0 && m.unmatched.length === 1 && m.unmatched[0].player === 'Walker, Jordan', 'initial + family name must both match; a different family name stays unmatched');
  const two = new Map([['1', 'Jalen Williams'], ['2', 'Jaylin Williams']]);
  assert(c.replayMatchReport([e('11/06/2026', 'Oklahoma City Thunder', 'Williams, J.', 'Out')], two, new Map()).unmatched.length === 1, 'two players share family name and initial → no guess');
}

console.log('TEST 29: trust rules scored per engine era');
{
  const c = loadCtx(true, true);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/team-ratings.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const E = c.SEASON_TRUST_ENGINES;
  assert(E.some(e => e.engine === c.SEASON_ENGINE_VERSION), 'the live engine has a judged era (add one with any engine bump)');
  assert(new Set(E.map(e => e.engine)).size === E.length && E.every((e, i) => i === 0 || e.judgedFrom > E[i - 1].judgedFrom), 'eras distinct, in date order');
  assert(E[0].engine === '2026-11-05.b2b2' && E[0].judgedFrom === c.SEASON_TRUST.judgedFrom, 'first era is the engine the rules were frozen on, from their judged date');
  const t = (side, rule) => ({ side, p: 0.6, ml: 150, implied: 0.4, edge: 0.08, gap: 3, driver: 'prior', rule, minEdge: 0.03, book: 'DraftKings' });
  const row = (date, engine, homeWon) => ({ date, engine, home: 'A', away: 'B', mlHome: 150, mlAway: -170, book: 'DraftKings', trust: t('home', 'R1'), result: { homeScore: homeWon ? 101 : 99, awayScore: 100 } });
  const rows = [row('2026-11-05', '2026-11-05.b2b2', true), row('2026-11-06', '2026-11-05.b2b2', true), row('2026-11-07', '2026-11-05.b2b2', false),
    row('2026-11-07', '2026-11-07.rotcap', true), row('2026-11-08', '2026-11-07.rotcap', false), row('2026-11-08', '2026-11-02.aging-v2', true)];
  const by = c.seasonTrustRecordByEngine(rows);
  assert(by['2026-11-05.b2b2'].R1.n === 2 && by['2026-11-05.b2b2'].R1.won === 1, 'old engine: its rows from Nov 6 (Nov 5 before the start)');
  assert(by['2026-11-07.rotcap'].R1.n === 1 && by['2026-11-07.rotcap'].R1.won === 0, 'new engine: its rows from Nov 8 only');
  assert(!('2026-11-02.aging-v2' in by) && Object.values(by).reduce((s, g) => s + g.ALL.n, 0) === 3, 'an engine from before the rules is never judged; no row counts twice');
  // On the real ledger (the new engine's rows are judged from Nov 8): the old era is the single record
  // over its own rows, and the eras add up to the whole record — no row lost or counted twice.
  const L = c.loadSeasonLedger(), eras = c.seasonTrustRecordByEngine(L);
  assert(JSON.stringify(eras['2026-11-05.b2b2']) === JSON.stringify(c.seasonTrustRecord(L.filter(r => r.engine === '2026-11-05.b2b2'))) &&
    Object.values(eras).reduce((s, g) => s + g.ALL.n, 0) === c.seasonTrustRecord(L).ALL.n, 'real ledger: the old era is its own rows\' record, and the eras add up to the whole');
  const lt = c.renderLedgerTab();
  assert(lt.includes('scored separately per engine') && E.every(e => lt.includes(`${e.engine}, from ${e.judgedFrom}`)), 'Ledger tab: one live column per engine era');
  const sg = c.SEASON_SLATE_SNAPSHOT.games.find(g => { const cl = c.seasonCleanSlate(c.SEASON_SLATE_SNAPSHOT); const ch = c.seasonTrustCheck(c.projectSeasonGame(g, cl), g.market || {}); return ch && ch.rule && ch.rule !== 'AVOID'; });
  if (sg) { c.seasonState.slate = c.SEASON_SLATE_SNAPSHOT; assert(c.renderGameCard(sg).includes('judged on this engine'), 'card counts the rule on the live engine only'); }
}

console.log('TEST 30: parlay checker (parlay.js)');
{
  const c = loadCtx(false);
  // Odds math
  near(c.parlayDecimal(150), 2.5, 1e-12, '+150 → 2.5'); near(c.parlayDecimal(-200), 1.5, 1e-12, '−200 → 1.5'); near(c.parlayDecimal(-110), 1 + 100 / 110, 1e-12, '−110');
  assert([100, 120, 450, 1007, -105, -110, -150, -1180].every(a => c.parlayAmerican(c.parlayDecimal(a)) === a || (a === 100 && c.parlayAmerican(2) === 100)), 'American ↔ decimal round trip');
  let threw = 0; for (const bad of [50, 0, -99, 'x']) { try { c.parlayDecimal(bad); } catch (e) { threw++; } } assert(threw === 4, 'odds between −100 and +100 rejected');
  const slate = makeSlate(c), g = slate.games[0], A = slate.teams.AAA;
  const proj = c.projectSeasonGame(g, slate);
  // Moneyline legs: model, DraftKings' default price, no-vig market
  const home = c.parlayLeg({ type: 'ml', game: g.id, side: 'home' }, slate), away = c.parlayLeg({ type: 'ml', game: g.id, side: 'away' }, slate);
  near(home.p, proj.pHome, 1e-12, 'ML home: picks engine probability'); near(away.p, 1 - proj.pHome, 1e-12, 'ML away: the complement');
  assert(home.odds === -150 && away.odds === 130, 'ML odds default to DraftKings on the slate');
  near(home.pMarket + away.pMarket, 1, 1e-12, 'no-vig market sums to 1'); near(home.pMarket, (150 / 250) / (150 / 250 + 100 / 230), 1e-12, 'no-vig home');
  near(home.pImplied, 0.6, 1e-12, 'price implied (vig in)'); assert(c.parlayLeg({ type: 'ml', game: g.id, side: 'home', odds: -120 }, slate).odds === -120, 'entered odds win');
  // Rule flags, through a controlled trust check (the real one is restored after).
  const realTrust = c.seasonTrustCheck;
  c.seasonTrustCheck = () => ({ rule: 'AVOID', side: 'home', edge: 0.06 });
  assert(c.parlayLeg({ type: 'ml', game: g.id, side: 'home' }, slate).flags.some(f => f.level === 'warn' && /^AVOID/.test(f.text)), 'AVOID on the leg\'s side: warned');
  c.seasonTrustCheck = () => ({ rule: 'R1', side: 'away', edge: 0.06 });
  assert(c.parlayLeg({ type: 'ml', game: g.id, side: 'home' }, slate).flags.some(f => /R1 fires on the other side \(BBB\)/.test(f.text)), 'rule on the other side: warned');
  assert(c.parlayLeg({ type: 'ml', game: g.id, side: 'away' }, slate).flags.some(f => f.level === 'info' && /R1 .* fires on this side .* unproven/.test(f.text)), 'rule on this side: noted, unproven');
  c.seasonTrustCheck = realTrust;
  // The recorded pick on the other side (later news moved it).
  c.SEASON_LEDGER = [{ id: 'r', date: slate.date, home: g.home, away: g.away, pOursClean: proj.pHome >= 0.5 ? 0.4 : 0.6, result: null }];
  const recSide = proj.pHome >= 0.5 ? 'home' : 'away';
  assert(c.parlayLeg({ type: 'ml', game: g.id, side: recSide }, slate).flags.some(f => /recorded pick .* had the other side/.test(f.text)), 'recorded pick disagrees: warned');
  c.SEASON_LEDGER = [];
  // No price on the slate and none entered.
  const bare = { ...slate, games: [{ ...g, market: {} }] };
  assert(/no price for/.test(c.parlayLeg({ type: 'ml', game: g.id, side: 'home' }, bare).error) && c.parlayLeg({ type: 'ml', game: g.id, side: 'home', odds: -125 }, bare).odds === -125, 'no market price: entered odds required');
  // Props
  const star = A.players[0], pr = c.projectPlayerProps(star, A, slate.teams.BBB, slate);
  const prop = (dir, line, extra) => c.parlayLeg({ type: 'prop', game: g.id, player: star.id, stat: 'pra', dir, line, odds: -110, ...extra }, slate);
  const near0 = Math.round(pr.pra - 0.5) + 0.5, over = prop('over', near0), under = prop('under', near0);
  near(over.p, c.probOver(pr.pra, pr.sd.pra, near0), 1e-12, 'prop over = probOver'); near(over.p + under.p, 1, 1e-12, 'over + under = 1 (half line)');
  near(prop('over', 30).p + prop('under', 30).p, 1, 1e-12, 'over + under = 1 (whole line, push split)');
  assert(prop('over', 30).flags.some(f => /whole-number line/.test(f.text)) && !prop('over', 30.5).flags.some(f => /whole-number line/.test(f.text)), 'whole-number prop line flagged (a push voids the leg); half line not');
  assert(over.flags.some(f => f.level === 'warn' && /near the projection/.test(f.text)) && under.flags.some(f => f.level === 'info' && /unders there won/.test(f.text)), 'near the projection: over warned, under noted');
  const deep = c.propCheckLine(pr.pra, pr.sd.pra, 'floor');
  assert(prop('over', deep).flags.some(f => f.level === 'good' && /90% lines held/.test(f.text)), 'deep PRA line: calibrated on the replay');
  const mid = prop('over', c.propCheckLine(pr.pra, pr.sd.pra, 'p75'));
  assert(mid.p > 0.6 && mid.p < 0.85 && mid.flags.some(f => /mid line/.test(f.text)), 'mid PRA line flagged');
  assert(!over.flags.some(f => /minutes/.test(f.text)) && pr.min >= 24, 'starter: no minutes flag');
  const bench = A.players.find(p => p.avg.min < 24);
  const bl = c.parlayLeg({ type: 'prop', game: g.id, player: bench.id, stat: 'pts', dir: 'over', line: 0.5, odds: -500 }, slate);
  assert(bl.flags.some(f => /projected \d+ minutes/.test(f.text)), 'bench player: minutes flag');
  const q = { ...slate, teams: { ...slate.teams, AAA: { ...A, players: A.players.map(p => p.id === star.id ? { ...p, availability: 0.5, status: 'Questionable' } : p) } } };
  assert(c.parlayLeg({ type: 'prop', game: g.id, player: star.id, stat: 'pts', dir: 'over', line: 10.5, odds: -150 }, q).flags.some(f => /voids the leg/.test(f.text)), 'questionable: void warning');
  near(prop('over', near0, { oddsOther: -110 }).pMarket, 0.5, 1e-12, 'both sides priced → no-vig market');
  assert(prop('over', deep, { odds: 150 }).flags.some(f => /prop edges are unproven/.test(f.text)) && !prop('over', deep, { odds: -2000 }).flags.some(f => /prop edges are unproven/.test(f.text)), 'big prop edge over the price flagged; none when the price agrees');
  // Ticket
  const legs = [{ type: 'ml', game: g.id, side: 'home' }, { type: 'prop', game: g.id, player: star.id, stat: 'pra', dir: 'over', line: deep, odds: -400 }];
  const t = c.evaluateParlay(legs, slate);
  assert(t.ok && t.sameGame.length === 1 && t.legs.every(l => l.flags.some(f => /same game as leg/.test(f.text))), 'same-game legs flagged on both');
  near(t.p, t.legs[0].p * t.legs[1].p, 1e-12, 'combined = product'); near(t.decimal, c.parlayDecimal(-150) * c.parlayDecimal(-400), 1e-12, 'price from the legs');
  near(t.ev, t.p * t.decimal - 1, 1e-12, 'expected return per unit'); assert(t.fairAmerican === c.parlayAmerican(1 / t.p) && t.pMarket === null, 'fair odds; no market parlay when a leg has one side priced');
  const t2 = c.evaluateParlay(legs, slate, 250);
  assert(t2.offered === 250 && t2.decimal === 3.5 && t2.legsAmerican === t.american, 'quoted parlay price overrides the legs');
  // Errors
  const e = c.evaluateParlay([{ type: 'ml', game: 'nope', side: 'home' }, { type: 'prop', game: g.id, player: 'zz', stat: 'pra', dir: 'over', line: 5, odds: -110 },
    { type: 'prop', game: g.id, player: star.id, stat: 'stl', dir: 'over', line: 1, odds: 100 }, { type: 'prop', game: g.id, player: star.id, stat: 'pra', dir: 'over', line: 5 }], slate);
  assert(!e.ok && e.p === undefined && e.legs.every(l => l.error), 'unknown game, unknown player, bad stat, missing odds → errors, no ticket math');
}
{
  // The Parlay tab renders a ticket from the committed slate.
  const c = loadCtx(true, true);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/team-ratings.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const S = c.SEASON_SLATE_SNAPSHOT, g = S.games[0];
  c.seasonState.slate = S;
  c.seasonState.parlay = { date: S.date, legs: [], offered: '', draft: { game: g.id, type: 'prop', side: 'home', player: '', stat: 'pra', dir: 'over', line: '', odds: '', oddsOther: '' } };
  const empty = c.renderParlayTab();
  assert(empty.includes('No legs yet') && empty.includes('Add leg') && c.seasonState.parlay.draft.player !== '', 'empty ticket renders; prop builder picks a player');
  const pl = c.seasonState.parlay.draft.player;
  c.seasonState.parlay.legs = [{ type: 'ml', game: g.id, side: 'away', odds: null }, { type: 'prop', game: g.id, player: pl, stat: 'pra', dir: 'over', line: 5.5, odds: -900, oddsOther: null }];
  const html = c.renderParlayTab();
  assert(html.includes('Model chance') && html.includes('fair odds') && html.includes('same game as leg 2') && html.includes('legs multiplied') && !html.includes('as quoted ·'), 'ticket summary, same-game flag, price from the legs');
  c.seasonState.parlay.offered = '300';
  assert(c.renderParlayTab().includes('as quoted ·'), 'quoted price shown');
  assert(c.SEASON_TABS.some(([id]) => id === 'parlay'), 'Parlay tab listed');
  // Saved ticket: kept for the same slate date, dropped when the slate moves on.
  c.seasonState.parlay = null;
  c.localStorage.setItem(c.SEASON_PARLAY_KEY, JSON.stringify({ date: '2026-01-01', legs: [{ type: 'ml', game: 'old', side: 'home' }], offered: '', draft: {} }));
  const fresh = c.seasonParlayState();
  assert(fresh.date === S.date && fresh.legs.length === 0 && fresh.draft.game === g.id, 'a ticket from another day is not restored');
  fresh.legs.push({ type: 'ml', game: g.id, side: 'home', odds: null }); c._seasonParlaySave(); c.seasonState.parlay = null;
  assert(c.seasonParlayState().legs.length === 1, 'same-day ticket restored from this browser');
  // Copy ticket: complete, parseable JSON (prompt fallback when the clipboard is unavailable).
  let copied = null; c.prompt = (title, text) => { copied = text; };
  c.seasonState.parlay.offered = '';
  c.seasonParlayCopy();
  const tk = JSON.parse(copied);
  assert(tk.date === S.date && tk.engine === c.SEASON_ENGINE_VERSION && tk.props === c.SEASON_PROP.version && tk.legs.length === 1 && typeof tk.pModel === 'number' && Array.isArray(tk.legs[0].flags) && tk.price != null,
    'copied ticket carries date, engine, props model, legs with flag text, model chance and price');
  c.localStorage.removeItem(c.SEASON_PARLAY_KEY);
}

console.log('TEST 31: parlay-check.js leg parser');
{
  const c = loadCtx(false);
  const { parseLeg, teamAliases } = require('./parlay-check.js');
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/replay-core.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const al = teamAliases(c.REPLAY_TEAM_BY_NAME);
  assert(al.knicks === 'NY' && al['new york knicks'] === 'NY' && al.nyk === 'NY' && al['new york'] === 'NY' && al['76ers'] === 'PHI' && al.sixers === 'PHI' &&
    al['trail blazers'] === 'POR' && al.blazers === 'POR' && al.gsw === 'GS' && al.warriors === 'GS' && al.uta === 'UTAH' && al.was === 'WSH', 'team names, nicknames and other abbreviations');
  assert(!('los angeles' in al) && al.lakers === 'LAL' && al.clippers === 'LAC', 'ambiguous city left out; nicknames resolve');
  const alFix = { ...al, aaa: 'AAA', home: 'AAA' };
  const slate = makeSlate(c), g = slate.games[0];
  const ml = parseLeg('AAA', slate, slate), ml2 = parseLeg('ml BBB +135', slate, slate);
  assert(ml.type === 'ml' && ml.side === 'home' && ml.odds === null && ml2.side === 'away' && ml2.odds === 135 && ml.game === g.id, 'team → moneyline, odds optional');
  const pr = parseLeg('a Player 0 pra o20.5 -110 -110', slate, slate);
  assert(pr.type === 'prop' && pr.player === slate.teams.AAA.players[0].id && pr.stat === 'pra' && pr.dir === 'over' && pr.line === 20.5 && pr.odds === -110 && pr.oddsOther === -110, 'player prop parsed');
  assert(parseLeg('ml home -140', slate, slate, alFix).side === 'home' && parseLeg('ml home -140', slate, slate, alFix).odds === -140, 'alias with odds');
  let notPlaying = null; try { parseLeg('Knicks', slate, slate, al); } catch (e) { notPlaying = e.message; }
  assert(/NY is not playing/.test(notPlaying), 'a real team off the slate says so');
  assert(parseLeg('b Player 3 3pm u1.5 +120', slate, slate).stat === 'tpm' && parseLeg('b Player 3 3pm u1.5 +120', slate, slate).dir === 'under', '3pm → tpm, under');
  const err = (t) => { try { parseLeg(t, slate, slate); return null; } catch (e) { return e.message; } };
  assert(/2 players match/.test(err('Player 0 pra o20.5 -110')) && /odds .* missing/.test(err('a Player 0 pra o20.5')) && /o or u/.test(err('a Player 0 pra 20.5 -110')) && /expected a team/.test(err('ZZZ')),
    'ambiguous name, missing odds, missing o/u, unknown team → errors');
}

console.log('TEST 32: pitched tickets (pitch.js, spec pitch-1)');
{
  const c = loadCtx(false, true);
  // Three games of the fixture's two teams, re-labelled so each game has its own teams and players.
  const base = makeSlate(c);
  const clone = (t, ab) => ({ ...t, abbr: ab, players: t.players.map(p => ({ ...p, id: ab + p.id, name: ab + ' ' + p.name })) });
  const teams = {}, games = [];
  const later = '2099-01-0', earlier = '2000-01-0';
  [['H1', 'A1'], ['H2', 'A2'], ['H3', 'A3']].forEach(([h, a], i) => {
    teams[h] = clone(base.teams.AAA, h); teams[a] = clone(base.teams.BBB, a);
    games.push({ id: 'g' + (i + 1), tip: `${later}${i + 1}T00:00Z`, venue: null, home: h, away: a, market: { mlHome: -150, mlAway: 130, spreadHome: -3, total: 228, book: 'DraftKings' }, external: null });
  });
  for (const t of Object.values(teams)) for (const p of t.players) c.SEASON_PLAYER_PRIORS.players[p.id] = priorEntry(c, p, { [t.abbr]: 82 });
  c._priorsByTeamCache = null;
  const slate = { ...base, date: '2026-11-08', teams, games, source: 'nb.ai' };
  const now = Date.parse('2026-11-08T12:00:00Z');
  const S = c.SEASON_PITCH_SPEC;
  assert(S.version === 'pitch-1' && S.firstNight === '2026-11-08' && S.floor.legs === 3 && S.floor.minMinutes === 28 && S.edge.minEdge === 0.08 && S.edge.share === 0.45, 'spec constants as written in PITCH_SPEC.md');
  // Floor candidates: rules applied exactly.
  const cands = c.pitchFloorCandidates(slate, now);
  assert(cands.length > 0 && cands.every(l => l.rank <= 5 && l.min >= 28 && ['pra', 'pts'].includes(l.stat) && l.line === c.propCheckLine(l.mean, l.sd, 'floor') && l.line >= 0.5 * l.mean && Math.abs(l.p - c.probOver(l.mean, l.sd, l.line)) < 1e-4), 'floor legs: top-5, 28+ min, points/PRA, the 90% line, not below half the projection');
  const fl = c.buildFloorTicket(slate, now);
  assert(fl.status === 'pitched' && fl.legs.length === 3 && new Set(fl.legs.map(l => l.game)).size === 3, 'floor ticket: 3 legs from 3 games');
  const sorted = cands.slice().sort((a, b) => b.min - a.min || b.line - a.line);
  assert(fl.legs[0].player === sorted[0].player && fl.legs[0].stat === sorted[0].stat && fl.legs.every((l, i) => i === 0 || l.min <= fl.legs[i - 1].min), 'legs taken by projected minutes, then the higher line');
  near(fl.p, fl.legs.reduce((s2, l) => s2 * l.p, 1), 1e-4, 'combined = product'); assert(fl.fairAmerican === c.parlayAmerican(1 / fl.p) && fl.price === null && fl.quote === null, 'fair odds; floor price comes from a quote');
  // Questionable players and tipped games are out.
  const q = { ...slate, teams: { ...teams, H1: { ...teams.H1, players: teams.H1.players.map(p => ({ ...p, availability: 0.5 })) } } };
  assert(!c.pitchFloorCandidates(q, now).some(l => l.team === 'H1'), 'questionable players excluded');
  const tipped = { ...slate, games: games.map((g, i) => i === 0 ? { ...g, tip: earlier + '1T00:00Z' } : g) };
  const ft = c.buildFloorTicket(tipped, now);
  assert(ft.status === 'no ticket' && /2 games/.test(ft.reason) && !c.pitchFloorCandidates(tipped, now).some(l => l.game === 'g1'), 'a tipped game is skipped; fewer than 3 games → no ticket');
  // Edge ticket: DraftKings makes the away side a big favourite where the model sees a coin flip.
  const proj = c.projectSeasonGame(games[0], slate);
  const mk = (mlHome, mlAway) => ({ mlHome, mlAway, spreadHome: 0, total: 228, book: 'DraftKings' });
  const edgeSlate = { ...slate, games: games.map((g, i) => ({ ...g, market: i < 2 ? mk(400, -550) : mk(-150, 130) })) };
  const realTrust = c.seasonTrustCheck;
  c.seasonTrustCheck = () => null;
  const ed = c.buildEdgeTicket(edgeSlate, now);
  assert(ed.status === 'pitched' && ed.legs.length === 2 && ed.legs.every(l => l.side === 'home' && l.pModel - l.pMarket >= 0.08), 'edge ticket: the two 8+ pp games');
  const l0 = ed.legs[0];
  near(l0.pMarket, c._noVigHome(400, -550), 1e-4, 'DraftKings no-vig'); near(l0.p, l0.pMarket + 0.45 * (l0.pModel - l0.pMarket), 1e-4, 'shown = DK + 45% of the gap');
  assert(ed.price === c.parlayAmerican(c.parlayDecimal(400) ** 2), 'price = legs multiplied');
  c.seasonTrustCheck = (() => { let k = 0; return () => (k++ === 0 ? { rule: 'AVOID' } : null); })();
  const av = c.buildEdgeTicket(edgeSlate, now);
  assert(av.status === 'no ticket' && /1 game/.test(av.reason), 'AVOID in a game removes it; fewer than 2 → no ticket');
  c.seasonTrustCheck = realTrust;
  // Merge
  const night = c.buildPitches(slate, { engine: 'e', props: 'p', recordedAt: 't', now });
  const espn = { ...night, source: 'espn' }, rows = [];
  assert(c.mergePitch(rows, espn, now) === 'added' && c.mergePitch(rows, night, now) === 'replaced' && rows[0].source === 'nb.ai', 'ESPN-fallback night replaced by a later NB.AI record before tip');
  assert(c.mergePitch(rows, { ...night, recordedAt: 't2' }, now) === 'kept' && rows[0].recordedAt === 't', 'a recorded night is final');
  assert(c.mergePitch([], night, Date.parse('2099-02-01T00:00:00Z')) === 'late', 'never after a leg tips');
  // Grade: leg 1 hits, leg 2 misses, leg 3 did not play.
  const t1 = JSON.parse(JSON.stringify(rows[0])), F = t1.tickets[0];
  const results = new Map(F.legs.map(l => [l.game, { homeScore: 100, awayScore: 90 }]));
  const box = (l, pts, played) => ({ [l.team]: [{ id: l.player, name: l.name, played, line: { min: 30, pts, reb: 0, ast: 0, tpm: 0 } }] });
  const boxes = new Map([[F.legs[0].game, box(F.legs[0], F.legs[0].line + 5, true)], [F.legs[1].game, box(F.legs[1], 0, true)], [F.legs[2].game, box(F.legs[2], 0, false)]]);
  assert(c.settlePitches([t1], new Map(), boxes, 's') === 0 && !F.result, 'no final score yet → not graded');
  const n = c.settlePitches([t1], results, boxes, 's');
  assert(n === 1 && F.legs.map(l => l.result.outcome).join() === 'hit,miss,void' && F.result.outcome === 'loss' && F.result.legsVoid === 1 && F.result.units === null, 'hit / miss / void graded; a miss loses; no units without a price');
  const t2 = JSON.parse(JSON.stringify(rows[0])); t2.tickets[0].quote = 600;
  c.settlePitches([t2], results, new Map(F.legs.map(l => [l.game, box(l, l.line + 1, true)])), 's');
  assert(t2.tickets[0].result.outcome === 'win' && t2.tickets[0].result.units === 6, 'all hit at a quote of +600 → +6 units');
  // Record (from the first night), with line movement for edge legs from the game ledger's close.
  const er = { id: '2026-11-09', date: '2026-11-09', spec: 'pitch-1', tickets: [{ recipe: 'floor', status: 'no ticket', reason: 'x', legs: [] },
    { recipe: 'edge', status: 'pitched', p: 0.2, price: 500, legs: [{ type: 'ml', game: 'z1', side: 'home', odds: 120, pMarket: 0.44, pModel: 0.55, p: 0.49, result: { outcome: 'hit' } }, { type: 'ml', game: 'z2', side: 'away', odds: 150, pMarket: 0.38, pModel: 0.5, p: 0.43, result: { outcome: 'miss' } }], result: { outcome: 'loss', legsHit: 1, legsVoid: 0, units: -1 } }] };
  const led = [{ id: 'z1', book: 'DraftKings', close: { mlHome: -110, mlAway: -110, book: 'DraftKings' } }, { id: 'z2', book: 'DraftKings', close: { mlHome: -200, mlAway: 170, book: 'DraftKings' } }];
  const old = { ...er, id: '2026-11-07', date: '2026-11-07' };
  const R = c.seasonPitchRecord([t2, er, old], led);
  assert(R.floor.nights === 2 && R.floor.tickets === 1 && R.floor.noTicket === 1 && R.floor.won === 1 && R.floor.units === 6 && R.floor.legs === 3, 'floor record counts its nights, tickets and graded legs from the first night');
  const RE = c.seasonPitchRecord([er, old], led).edge;
  assert(RE.nights === 1 && RE.tickets === 1 && RE.won === 0 && RE.units === -1 && RE.legs === 2 && RE.legsHit === 1 && Math.abs(RE.legsShown - 0.92) < 1e-9, 'edge record; Nov 7 (before the first night) not counted');
  assert(RE.clvN === 2 && RE.clvToward === 1, 'line movement from the pitch price to the close (z1 moved toward home, z2 away from the away side)');
  assert(R.edge.nights === 2, 'a night counts for a recipe whether it pitched or recorded no ticket');
  // Tab: preview vs recorded
  c.seasonState.slate = slate;
  c.SEASON_PITCH_LEDGER = [];
  assert(c.renderPitchTab().includes('Preview from the current slate'), 'unrecorded night shows a labelled preview');
  c.SEASON_PITCH_LEDGER = [rows[0]];
  const html = c.renderPitchTab();
  assert(html.includes('Recorded') && html.includes('Floor ticket — main recipe') && html.includes('Edge ticket — experiment') && html.includes('Record — from 2026-11-08'), 'recorded night and the record table render');
  assert(c.SEASON_TABS.some(([id]) => id === 'pitch'), 'Pitch tab listed');
}

console.log('TEST 33: favourites ticket (pitch2.js, spec pitch-2)');
{
  const c = loadCtx(false, true);
  const base = makeSlate(c);
  const clone = (t, ab) => ({ ...t, abbr: ab, players: t.players.map(p => ({ ...p, id: ab + p.id, name: ab + ' ' + p.name })) });
  const teams = {}, games = [];
  const mk = (mlHome, mlAway, book) => ({ mlHome, mlAway, spreadHome: 0, total: 228, book: book || 'DraftKings', open: { mlHome: -150, mlAway: 130 } });
  // g1 home −600 · g2 away −400 · g3 home −250 · g4 home −400 (FanDuel) · g5 no price · g6 tipped home −1000
  const mkts = [mk(-600, 450), mk(320, -400), mk(-250, 205), mk(-400, 320, 'FanDuel'), { mlHome: null, mlAway: null }, mk(-1000, 650)];
  mkts.forEach((m, i) => {
    const h = 'H' + (i + 1), a = 'A' + (i + 1);
    teams[h] = clone(base.teams.AAA, h); teams[a] = clone(base.teams.BBB, a);
    games.push({ id: 'g' + (i + 1), tip: i === 5 ? '2000-01-01T00:00Z' : `2099-01-01T0${i}:00Z`, venue: null, home: h, away: a, market: m, external: null });
  });
  for (const t of Object.values(teams)) for (const p of t.players) c.SEASON_PLAYER_PRIORS.players[p.id] = priorEntry(c, p, { [t.abbr]: 82 });
  c._priorsByTeamCache = null;
  const slate = { ...base, date: '2026-11-09', teams, games, source: 'nb.ai' };
  const now = Date.parse('2026-11-09T12:00:00Z');
  const S = c.SEASON_PITCH2_SPEC;
  assert(S.version === 'pitch-2' && S.frozen === '2026-11-08' && S.firstNight === '2026-11-09' && S.legs === 3 && S.safeFloor === 0.75 && S.newsDrop === 0.05 && S.closeLoss === 5 && S.topMinutes === 5, 'spec constants as written in PITCH2_SPEC.md');
  // Power de-vig: the two sides sum to 1, and it gives the favourite more than the proportional no-vig.
  near(c.pitchPowerFair(-400, 320) + c.pitchPowerFair(320, -400), 1, 1e-9, 'power chances sum to 1');
  assert(c.pitchPowerFair(-400, 320) > 1 - c._noVigHome(320, -400), 'power gives the favourite more than proportional');
  near(c.pitchPowerFair(-110, -110), 0.5, 1e-9, 'a pick\'em stays 50%');
  const T = c.buildFavouritesTicket(slate, now);
  assert(T.status === 'pitched' && T.legs.map(l => l.game).join() === 'g1,g2,g4' && T.gamesTipped === 1 && T.gamesPriced === 4, 'top 3 by no-vig from untipped priced games (g6 tipped, g5 unpriced)');
  assert(T.legs[1].side === 'away' && T.legs[1].team === 'A2' && T.legs[1].odds === -400 && T.legs[1].oddsOther === 320, 'away favourite taken with its price');
  near(T.legs[0].pNoVig, c._noVigHome(-600, 450), 1e-4, 'proportional no-vig stored'); near(T.legs[0].p, c.pitchPowerFair(-600, 450), 1e-4, 'shown = power chance');
  assert(T.legs[2].flagBook && T.legs[2].book === 'FanDuel' && !T.legs[0].flagBook, 'a non-DraftKings price is used and flagged');
  assert(T.label === (T.legs[2].pNoVig >= 0.75 ? 'safe' : 'lean') && T.label === 'safe', 'safe when the third leg is 75%+');
  near(T.p, T.legs.reduce((x, l) => x * l.p, 1), 1e-4, 'ticket = product of shown'); assert(T.price === c.parlayAmerican(c.parlayDecimal(-600) * c.parlayDecimal(-400) * c.parlayDecimal(-400)) && T.fairAmerican === c.parlayAmerican(1 / T.p), 'price = legs multiplied; fair from the product');
  assert(T.legs.every(l => l.pEngine != null && l.top.length === 5 && l.top.every(p => p.min >= 0) && l.open && l.minToTip > 0 && l.priceSource === 'slate'), 'engine chance, top 5 by minutes, open price, minutes to tip, price source recorded');
  // Lean when the third is under 75%; ties go to the earlier tip.
  const leanSlate = { ...slate, games: games.map((g, i) => i === 3 ? { ...g, market: mk(-200, 170) } : g) };
  const L = c.buildFavouritesTicket(leanSlate, now);
  assert(L.label === 'lean' && L.legs[2].game === 'g3' && L.legs[2].pNoVig < 0.75, 'lean when the third-strongest is under 75%');
  const tie = { ...slate, games: games.map((g, i) => i === 2 ? { ...g, market: mk(-300, 245) } : i === 3 ? { ...g, market: mk(-300, 245) } : g) };
  assert(c.buildFavouritesTicket(tie, now).legs[2].game === 'g3', 'tie broken by the earlier tip');
  const few = { ...slate, games: games.slice(3) };
  const N = c.buildFavouritesTicket(few, now);
  assert(N.status === 'no ticket' && /1 untipped game/.test(N.reason) && N.legs.length === 0, 'fewer than 3 priced untipped games → no ticket');
  // Merge: re-recordable until a leg tips.
  const rows = [];
  const n1 = c.buildPitch2(slate, { engine: 'e', recordedAt: 't1', now });
  assert(c.mergePitch2(rows, n1, now) === 'added' && rows.length === 1, 'added');
  assert(c.mergePitch2(rows, c.buildPitch2(slate, { engine: 'e', recordedAt: 't2', now }), now) === 'unchanged' && rows[0].recordedAt === 't1', 'same legs and prices → unchanged');
  rows[0].ticket.quote = 150;
  const moved = { ...slate, games: games.map((g, i) => i === 0 ? { ...g, market: mk(-700, 500) } : g) };
  assert(c.mergePitch2(rows, c.buildPitch2(moved, { engine: 'e', recordedAt: 't3', now }), now) === 'replaced' && rows[0].recordedAt === 't3' && rows[0].superseded.length === 1 && rows[0].superseded[0].recordedAt === 't1' && rows[0].superseded[0].legs[0].odds === -600, 'a price change replaces it and keeps the old version');
  assert(rows[0].ticket.quote === null && rows[0].ticket.quotePrev === 150, 'a quote for the old legs is not carried to the new ones');
  const afterTip = Date.parse('2099-01-01T00:30:00Z');
  assert(c.mergePitch2(rows, { ...n1, recordedAt: 't5', ticket: { ...n1.ticket, legs: n1.ticket.legs.slice(1).concat(n1.ticket.legs[0]) } }, afterTip) === 'late', 'a recording with a tipped leg is never written');
  const other = { ...n1, ticket: L, recordedAt: 't6' };
  assert(c.mergePitch2(rows, other, afterTip) === 'late' && c.mergePitch2([rows[0]], { ...other, ticket: { ...L, legs: L.legs.map(l => ({ ...l, tip: '2099-02-01T00:00Z' })) } }, afterTip) === 'kept', 'once a recorded leg has tipped the row is kept');
  const p1Row = { id: '2026-11-09', date: '2026-11-09', spec: 'pitch-1', tickets: [] }, mixed = [p1Row];
  assert(c.mergePitch2(mixed, c.buildPitch2(slate, { now }), now) === 'added' && mixed.length === 2, 'a row of another spec on the same date is not touched');
  // Grade with tags.
  const fresh = () => JSON.parse(JSON.stringify(c.buildPitch2(slate, { engine: 'e', recordedAt: 't1', now })));
  const R0 = fresh(), legs = R0.ticket.legs;   // g1 H1 home, g2 A2 away, g4 H4 home
  const res = new Map([['g1', { homeScore: 110, awayScore: 100 }], ['g2', { homeScore: 104, awayScore: 101 }]]);
  assert(c.settlePitch2([R0], res, new Set(), new Map(), new Map(), 's') === 0 && !R0.ticket.result, 'a leg without a final → not graded');
  res.set('g4', { homeScore: 90, awayScore: 99 });
  legs[1].pEngine = 0.45; legs[2].trustRule = 'R2';
  const closes = new Map([['g1', { mlHome: -600, mlAway: 450, book: 'DraftKings' }], ['g2', { mlHome: -150, mlAway: 130, book: 'DraftKings' }], ['g4', { mlHome: -400, mlAway: 320, book: 'DraftKings' }]]);
  const boxOf = (l, satIdx) => ({ [l.team]: l.top.map((p, i) => ({ id: p.id, name: p.name, played: i !== satIdx, line: { min: i === satIdx ? 0 : 30 } })) });
  const boxes = new Map([['g1', boxOf(legs[0], -1)], ['g2', boxOf(legs[1], 2)]]);
  assert(c.settlePitch2([R0], res, new Set(), closes, boxes, 's') === 1, 'graded once every leg is final');
  const [x1, x2, x3] = legs.map(l => l.result);
  assert(x1.outcome === 'hit' && x1.tags.length === 0 && x1.margin === 10, 'hit, no tags');
  assert(x2.outcome === 'miss' && x2.margin === -3 && ['news', 'starter-out', 'engine-against', 'close-loss'].every(k => x2.tags.includes(k)) && !x2.tags.includes('beaten') && legs[1].sat.length === 1, 'away leg lost by 3: price fell, a starter sat, engine against → tags');
  assert(x3.outcome === 'miss' && x3.tags.includes('beaten') && x3.tags.includes('trust-flag') && !x3.tags.includes('news') && x3.unknown.includes('news') && x3.unknown.includes('starter-out'), 'FanDuel leg vs a DraftKings close: news unknown; no box: starter-out unknown; lost by 9: beaten');
  assert(R0.ticket.result.outcome === 'loss' && R0.ticket.result.legsHit === 1 && R0.ticket.result.units === -1, 'a miss loses −1 at the legs\' price');
  const W = fresh();
  c.settlePitch2([W], new Map([['g1', { homeScore: 2, awayScore: 1 }], ['g2', { homeScore: 1, awayScore: 2 }], ['g4', { homeScore: 2, awayScore: 1 }]]), new Set(), new Map(), new Map(), 's');
  near(W.ticket.result.units, c.parlayDecimal(W.ticket.price) - 1, 1e-3, 'all hit → units at the legs\' price');
  const V = fresh();
  c.settlePitch2([V], new Map([['g1', { homeScore: 2, awayScore: 1 }], ['g2', { homeScore: 1, awayScore: 2 }]]), new Set(['g4']), new Map(), new Map(), 's');
  assert(V.ticket.legs[2].result.outcome === 'void' && V.ticket.result.outcome === 'win' && V.ticket.result.legsVoid === 1 && V.ticket.result.units === null, 'postponed leg is void; no units on a repriced ticket');
  // Record by label from the first night.
  const old = { ...JSON.parse(JSON.stringify(W)), date: '2026-11-08', id: '2026-11-08' };
  const lean = JSON.parse(JSON.stringify(c.buildPitch2({ ...leanSlate, date: '2026-11-10' }, { now })));
  const noT = c.buildPitch2({ ...few, date: '2026-11-11' }, { now });
  const rec = c.seasonPitch2Record([R0, W, V, old, lean, noT, p1Row]);
  assert(rec.safe.nights === 3 && rec.safe.settled === 2 && rec.safe.won === 1 && rec.safe.voidLeg === 1 && rec.lean.nights === 1 && rec.lean.settled === 0 && rec.noTicket === 1, 'nights per label; Nov 8 not counted; void-leg ticket kept out of the ticket counts; no-ticket night counted');
  near(rec.safe.shown, R0.ticket.p + W.ticket.p, 1e-3, 'shown chance summed over graded tickets');
  assert(rec.safe.legs === 8 && rec.safe.legsHit === 6 && rec.safe.units === +(-1 + W.ticket.result.units).toFixed(2) && rec.safe.priced === 2, 'legs (void excluded) and units');
  assert(rec.safe.tags['close-loss'].miss === 1 && rec.safe.tags.beaten.miss === 1 && rec.safe.tags['engine-against'].miss === 1 && rec.safe.clvN === 2 && rec.safe.clvToward === 0 && rec.safe.clvMove < 0, 'tags counted on lost legs; line movement only where the close is the same book (FanDuel leg skipped)');
  // Scoreboard: postponed status read.
  const sb = c.adaptEspnScoreboard({ events: [{ id: 9, date: 'd', competitions: [{ status: { type: { name: 'STATUS_POSTPONED' } }, competitors: [{ homeAway: 'home', team: { abbreviation: 'H' }, score: '0' }, { homeAway: 'away', team: { abbreviation: 'A' }, score: '0' }] }] }] });
  assert(sb[0].postponed === true && sb[0].final === false, 'scoreboard marks a postponed game');
  // Tab
  c.seasonState.slate = slate;
  c.SEASON_PITCH_LEDGER = []; c.SEASON_PITCH2_LEDGER = [];
  let html = c.renderPitchTab();
  assert(html.includes('Favourites ticket — spec pitch-2') && html.includes('Preview at the slate') && html.includes('Safe ticket tonight') && html.includes('Floor and edge tickets — spec pitch-1') && html.includes('Floor ticket — main recipe'), 'preview: pitch-2 safe ticket above pitch-1');
  c.SEASON_PITCH2_LEDGER = [R0];
  html = c.renderPitchTab();
  assert(html.includes('Recorded') && html.includes('LOST') && html.includes('lost by 1–5') && html.includes('Why legs lost'), 'recorded and graded night shows result and tags');
  c.seasonState.slate = { ...leanSlate };
  c.SEASON_PITCH2_LEDGER = [];
  assert(c.renderPitchTab().includes('No safe ticket tonight'), 'lean night says no safe ticket');
}

console.log('TEST 34: flat $25 moneylines (flat.js, spec flat-1)');
{
  const c = loadCtx(false, true);
  const S = c.SEASON_FLAT_SPEC;
  assert(S.version === 'flat-1' && S.stake === 25 && S.above === -300 && S.firstNight === '2026-11-09', 'spec constants');
  near(c.flatProfit(118, true), 29.5, 1e-9, 'plus-money win pays odds/100 × stake');
  near(c.flatProfit(-438, true), 2500 / 438, 1e-9, 'favourite win pays 100/|odds| × stake');
  assert(c.flatProfit(-438, false) === -25 && c.flatProfit(150, false, 10) === -10, 'a miss loses the stake');
  assert(!c.flatInRule(-300) && c.flatInRule(-299) && c.flatInRule(150) && !c.flatInRule(-1400) && !c.flatInRule(50) && !c.flatInRule(null), 'rule: above −300, a real price');
  assert(c.flatFavInRule(-299) && c.flatFavInRule(-100) && c.flatFavInRule(100) && !c.flatFavInRule(120) && !c.flatFavInRule(-300), 'ledger rule: favourites −299 to −100');
  const r = c.flatRecord([{ odds: -200, hit: true }, { odds: 150, hit: false }, { odds: -150, hit: null }, { odds: null, hit: true }]);
  assert(r.n === 2 && r.won === 1 && r.open === 1 && r.staked === 50 && r.profit === -12.5 && r.margin === -0.25, 'record: open and unpriced bets left out of the totals');
  near(r.beWins, 2 / 3 + 0.4, 0.01, 'break-even wins = sum of implied chances');
  assert(c.flatRecord([]).z === null && c.flatRecord([]).margin === null, 'empty record');
  // Ledger: one bet per game on the favourite, at the recorded price, with the same side's close.
  const res = (h, a) => ({ homeScore: h, awayScore: a });
  const rows = [
    { id: 'a', date: '2026-11-08', home: 'H1', away: 'A1', mlHome: -250, mlAway: 200, result: res(100, 90), close: { mlHome: -280, mlAway: 230 } },
    { id: 'b', date: '2026-11-09', home: 'H2', away: 'A2', mlHome: 130, mlAway: -150, result: res(100, 90), close: { mlHome: 120, mlAway: -140 } },
    { id: 'c', date: '2026-11-09', home: 'H3', away: 'A3', mlHome: -400, mlAway: 320, result: res(110, 90) },
    { id: 'd', date: '2026-11-10', home: 'H4', away: 'A4', mlHome: -110, mlAway: -110, result: res(90, 100) },
    { id: 'e', date: '2026-11-10', home: 'H5', away: 'A5', mlHome: null, mlAway: -150, result: res(90, 100) },
    { id: 'f', date: '2026-11-10', home: 'H6', away: 'A6', mlHome: -200, mlAway: 170, result: null },
  ];
  const lb = c.flatLedgerBets(rows);
  assert(lb.length === 5 && lb[0].team === 'H1' && lb[0].hit === true && lb[0].close === -280 && lb[1].team === 'A2' && lb[1].hit === false && lb[1].close === -140, 'favourite, its result and its close');
  assert(lb[3].side === 'home' && lb[3].hit === false && lb[3].close === null && lb[4].hit === null, "pick'em counts the home side; no close → null; unsettled → open; missing price skipped");
  const legs = [
    { date: '2026-11-09', gameId: 'b', team: 'H2', side: 'home', odds: 140, book: 'FanDuel' },
    { date: '2026-11-09', gameId: 'c', team: 'H3', side: 'home', odds: -380, book: 'FanDuel' },
    { date: '2026-11-08', gameId: 'a', team: 'H1', side: 'home', odds: -240, book: 'FanDuel' },
    { date: '2026-11-11', gameId: 'zz', team: 'X', side: 'home', odds: -120, book: 'FanDuel' },
  ];
  const mkP2 = (date, spec, legsP2) => ({ date, spec, ticket: { status: 'pitched', legs: legsP2 } });
  const p2 = [
    mkP2('2026-11-08', 'pitch-2', [{ team: 'Q', odds: -200, result: { outcome: 'hit' } }]),
    mkP2('2026-11-09', 'pitch-2', [{ team: 'R', odds: -350, result: { outcome: 'hit' } }, { team: 'T', odds: -250, result: { outcome: 'miss' } }, { team: 'U', odds: -320, result: { outcome: 'void' } }]),
    mkP2('2026-11-10', 'pitch-3', [{ team: 'V', odds: -200, result: { outcome: 'hit' } }]),
    mkP2('2026-11-10', 'pitch-2', [{ team: 'W', odds: -310, result: null }]),
  ];
  const sum = c.seasonFlatSummary(rows, legs, p2);
  assert(sum.ledger.clean.n === 2 && sum.ledger.clean.won === 0 && sum.ledger.clean.open === 1 && sum.ledger.all.n === 3 && sum.ledger.all.won === 1, 'ledger rule: clean from the first night (b, d; f open) vs all recorded games (a too)');
  assert(sum.ledger.heavyClean.n === 1 && sum.ledger.heavyClean.won === 1 && sum.ledger.first === '2026-11-08', '−300 or heavier kept apart');
  assert(sum.ledger.cleanClose.n === 1 && sum.ledger.cleanClose.profit === -25 && sum.ledger.allClose.n === 2, 'at the close only where the row has one');
  near(sum.ledger.all.profit, 25 * 100 / 250 - 25 - 25, 0.006, 'ledger profit at recorded prices (cents)');
  assert(sum.yours.rule.n === 2 && sum.yours.rule.won === 2 && sum.yours.rule.open === 1 && sum.yours.dogs.n === 1 && sum.yours.dogs.won === 1 && sum.yours.heavy.n === 1 && sum.yours.heavy.won === 1 && sum.yours.all.n === 3, 'your legs graded by game id (your underdog won where the ledger favourite lost); unknown game stays open');
  near(sum.yours.favs.profit, 25 * 100 / 240, 0.006, 'your favourites at your price (cents)');
  assert(sum.pitch2.all.n === 2 && sum.pitch2.all.open === 1 && sum.pitch2.all.won === 1 && sum.pitch2.rule.n === 1 && sum.pitch2.rule.won === 0, 'pitch-2 legs from its first night, own spec only, void skipped');
  // Tonight's list from a slate.
  const tn = c.flatTonight({ games: [
    { id: 1, home: 'H', away: 'A', market: { mlHome: -180, mlAway: 150 } },
    { id: 2, home: 'H', away: 'A', market: { mlHome: 300, mlAway: -380 } },
    { id: 3, home: 'H', away: 'A', market: { mlHome: 105, mlAway: -125 } },
    { id: 4, home: 'H', away: 'A', market: { mlHome: null, mlAway: -125 } },
  ] });
  assert(tn.length === 2 && tn[0].team === 'H' && tn[0].odds === -180 && tn[1].team === 'A' && tn[1].odds === -125, "tonight: favourites −299 to −100 only");
  // The committed legs: each is a real ledger game, on the right side, at a real price, once a night.
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/user-legs.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const byId = Object.fromEntries(c.SEASON_LEDGER.map(x => [x.id, x]));
  const seen = new Set();
  const ok = c.SEASON_USER_LEGS.every(l => {
    const g = byId[l.gameId] || c.SEASON_NIGHT_LEDGER.find(x => x.id === l.gameId), k = l.date + '|' + l.team;   // a bet can come before the daily run
    if (!g || g.date !== l.date || (l.side === 'home' ? g.home : g.away) !== l.team || (l.side === 'home' ? g.away : g.home) !== l.opponent) return false;
    if (seen.has(k) || l.book !== 'FanDuel' || !(Math.abs(l.odds) >= 100)) return false;
    seen.add(k); return true;
  });
  assert(c.SEASON_USER_LEGS.length >= 29 && ok, 'user-legs.js: every leg matches its ledger game and side, FanDuel, one per team a night');
  // Pitch tab section
  c.seasonState.slate = { ...makeSlate(c), date: '2026-11-09' };
  c.SEASON_PITCH_LEDGER = []; c.SEASON_PITCH2_LEDGER = [];
  const html = c.renderPitchTab();
  assert(html.includes('Flat $25 moneylines above -300 — spec flat-1') && html.includes('Rule bets for 2026-11-09') && html.includes('AAA -150') && html.includes('Your legs (FanDuel') && html.indexOf('spec pitch-2') < html.indexOf('spec flat-1') && html.indexOf('spec flat-1') < html.indexOf('spec pitch-1'), 'section between pitch-2 and pitch-1, with tonight\'s bets');
}

console.log('TEST 35: fade NB.AI on moderate favourites (fade.js, spec fade-1)');
{
  const c = loadCtx(false, true);
  const S = c.SEASON_FADE_SPEC;
  assert(S.version === 'fade-1' && S.firstNight === '2026-11-10' && S.favMin === 0.5 && S.favMax === 0.7 && S.gap === 0.08, 'spec constants');
  const r = (o) => ({ id: 'g', date: '2026-11-10', home: 'AAA', away: 'BBB', mlHome: -150, mlAway: 130, pMarket: 0.6, pFriend: 0.5, result: { homeScore: 101, awayScore: 99 }, close: { mlHome: -160, mlAway: 140 }, ...o });
  const f = c.fadeClassify(r());
  assert(f.group === 'fade' && f.team === 'AAA' && f.odds === -150 && f.close === -160 && f.hit === true, 'home favourite at 60%, NB.AI 10 points lower: a fade bet at the recorded price, close kept');
  assert(c.fadeClassify(r({ pFriend: 0.52 })).group === 'fade', 'exactly 8 points lower counts');
  assert(c.fadeClassify(r({ pFriend: 0.53 })).group === 'control', '7 points lower is control');
  assert(c.fadeClassify(r({ pFriend: 0.7 })).group === 'control', 'NB.AI higher than the market is control');
  assert(c.fadeClassify(r({ pMarket: 0.7 })) === null && c.fadeClassify(r({ pMarket: 0.5 })) === null, '70% and a pick\'em are outside the band');
  assert(c.fadeClassify(r({ pFriend: null })) === null, 'an ESPN-fallback row (no NB.AI) is never a bet');
  const aw = c.fadeClassify(r({ pMarket: 0.35, pFriend: 0.5, mlHome: 160, mlAway: -185 }));
  assert(aw.group === 'fade' && aw.team === 'BBB' && aw.odds === -185 && Math.abs(aw.pFav - 0.65) < 1e-9 && aw.hit === false, 'away favourite: its side, its price, graded from the away score');
  const rows = [r({ id: '1' }), r({ id: '2', date: '2026-11-09' }), r({ id: '3', pFriend: 0.58, result: { homeScore: 90, awayScore: 99 } }), r({ id: '4', result: null })];
  const sum = c.seasonFadeSummary(rows);
  assert(sum.clean.fade.n === 1 && sum.clean.fade.open === 1 && sum.all.fade.n === 2 && sum.clean.control.n === 1 && sum.clean.control.won === 0, 'clean line from Nov 10; open bets counted apart; control graded');
  assert(sum.clean.fadeClose.n === 1 && Math.abs(sum.clean.fadeClose.profit - 25 * 100 / 160) < 0.01, 'at the close: the close price');
  assert(c.fadeTonight(rows, '2026-11-10').map(b => b.gameId).join() === '1,4', 'tonight: that date\'s fade bets');
  c.seasonState.slate = { ...makeSlate(c), date: '2026-11-09' };
  c.SEASON_PITCH_LEDGER = []; c.SEASON_PITCH2_LEDGER = [];
  const html = c.renderPitchTab();
  assert(html.includes('spec fade-1') && html.indexOf('spec flat-1') < html.indexOf('spec fade-1') && html.indexOf('spec fade-1') < html.indexOf('spec pitch-1'), 'Pitch tab: fade section between flat-1 and pitch-1');
}

console.log('TEST 36: the model with the official injury report beside the feed-only number');
{
  const c = loadCtx(false);
  const slate = makeSlate(c);
  const g = slate.games[0];
  const proj = c.projectSeasonGame(g, slate);
  const blend = c.blendGameForecast({ pOurs: proj.pHome, pFriend: null, mlHome: -150, mlAway: 130 });
  const rp = { ...proj, pHome: proj.pHome - 0.05, margin: proj.margin - 1.5 };
  const changes = [{ team: g.home, name: 'Someone', from: 'Questionable', to: 'Out' }];
  const row = c.buildLedgerEntry(g, proj, blend, slate, null, null, null, { name: 'Injury-Report_2026-11-12_06_30PM.pdf', proj: rp, changes });
  assert(row.pOurs === proj.pHome && row.pOursReport === rp.pHome, 'pOurs stays feed-only; pOursReport recorded beside it');
  assert(row.report.name === 'Injury-Report_2026-11-12_06_30PM.pdf' && row.report.margin === rp.margin && row.report.changes === changes, 'report name, margin and the two teams\' changes stored');
  const bare = c.buildLedgerEntry(g, proj, blend, slate);
  assert(bare.pOursReport === null && bare.report === null, 'no report run → null');
  const res = (o) => ({ result: { homeScore: 110, awayScore: 100 }, pOurs: 0.6, pMarket: 0.6, ...o });
  const sc = c.scoreForecasts([res({ pOursReport: 0.7 }), res({})]);
  assert(sc.report.n === 1 && sc.ours.n === 2 && Math.abs(sc.report.brier - 0.09) < 1e-9, 'scored only on rows that carry it');
}

console.log('TEST 37: back-to-back split shadow (b2b.js + b2b-shadow.js, spec b2b-1)');
{
  const c = loadCtx(false);
  const S = c.SEASON_B2B_SPEC;
  assert(S.version === 'b2b-1' && S.k === 5 && S.minPrior === 4 && S.slope === 0.28 && S.threshold === 2.9 && S.firstNight === '2026-11-16' && S.retireCheckAt === 150 && S.holdout.slope === 0.4319 && S.holdout.se === 0.172 && S.pooledT === 3, 'spec constants');
  // Entry: only a team on a back-to-back contributes; shift = slope · F; pOurs shifted through Φ(·/12.5).
  const side = (b2b, split, n = 10) => ({ b2b, split, nB2b: 3, nRest: n - 3, n });
  const p0 = c.marginToWinProb(3);
  const e = c.seasonB2bEntry(side(true, -6), side(false, 4), p0);
  assert(e.feature === -6 && Math.abs(e.shift - (-1.68)) < 1e-9 && Math.abs(e.pOurs - c.marginToWinProb(3 - 1.68)) < 1e-4 && e.spec === 'b2b-1', 'home on a back-to-back: F = home split, shift −1.68 on pOurs\'s margin');
  assert(c.seasonB2bEntry(side(true, -6), side(true, -2), 0.5).feature === -4, 'both on back-to-backs: home split − away split');
  const none = c.seasonB2bEntry(side(false, -6), side(false, 5), 0.6123);
  assert(none.feature === 0 && none.shift === 0 && none.pOurs === 0.6123, 'neither: F = 0 and pOurs unchanged');
  assert(c.seasonB2bEntry(side(true, -6, 3), side(false, 0), 0.5) === null && c.seasonB2bEntry(null, side(false, 0), 0.5) === null, 'fewer than 4 prior games or no split → null');
  // Ledger row stores it; without it, null.
  const slate = makeSlate(c), g = slate.games[0], proj = c.projectSeasonGame(g, slate);
  const blend = c.blendGameForecast({ pOurs: proj.pHome, pFriend: null, mlHome: -150, mlAway: 130 });
  assert(c.buildLedgerEntry(g, proj, blend, slate, null, null, null, null, e).b2b === e && c.buildLedgerEntry(g, proj, blend, slate).b2b === null, 'row stores b2b; none → null');
  // Record: from firstNight, F ≠ 0, settled with a close; ATS at |F| ≥ 2.9; pushes apart.
  const row = (date, f, hs, as, spread, o = {}) => ({ date, b2b: { feature: f, pOurs: 0.55 }, pOurs: 0.5, pMarket: 0.5, result: hs == null ? null : { homeScore: hs, awayScore: as }, close: { spreadHome: spread }, ...o });
  const rows = [row('2026-11-15', 5, 120, 100, -2), row('2026-11-16', 0, 100, 90, -2),
    row('2026-11-16', 4, 110, 100, -5), row('2026-11-16', -3, 100, 110, 2), row('2026-11-17', 3, 100, 100, 0), row('2026-11-17', 1, 105, 100, -3), row('2026-11-17', 6, null)];
  const rec = c.seasonB2bRecord(rows);
  // Residuals: +5 (F 4), −8 (F −3), 0 (F 3), +2 (F 1).
  assert(rec.n === 4 && rec.open === 1, 'counts settled rows from firstNight with F ≠ 0; open apart');
  assert(rec.ats.w === 2 && rec.ats.l === 0 && rec.ats.p === 1, 'ATS: |F| ≥ 2.9 only (F 4 won, F −3 won, F 3 pushed; F 1 not counted)');
  const fx = [4, -3, 3, 1], ry = [5, -8, 0, 2], mf = 1.25, mr = -0.25;
  const sxx = fx.reduce((a, f) => a + (f - mf) ** 2, 0), sxy = fx.reduce((a, f, i) => a + (f - mf) * (ry[i] - mr), 0);
  assert(Math.abs(rec.slope - sxy / sxx) < 1e-3, 'live slope is OLS of residual on F');
  const ry2 = ry.map((y, i) => y - (mr - (sxy / sxx) * mf) - (sxy / sxx) * fx[i]), se = Math.sqrt(ry2.reduce((a, x) => a + x * x, 0) / 2 / sxx);
  const wh = 1 / 0.172 ** 2, wl = 1 / se ** 2, pb = (wh * 0.4319 + wl * sxy / sxx) / (wh + wl);
  assert(Math.abs(rec.se - se) < 1e-3 && Math.abs(rec.pooled.slope - pb) < 1e-3 && Math.abs(rec.pooled.t - pb * Math.sqrt(wh + wl)) < 0.01, 'pooled: inverse-variance mean of the live and 2025-26 slopes');
  assert(rec.brier.n === 4 && rec.brier.b2b != null && rec.brier.ours != null, 'Brier on the same rows');
  // Splits from box-score games: a team that loses its back-to-backs gets a negative split.
  const { splitsFromGames } = require('./b2b-shadow.js');
  const line = (pts) => ({ fgm: 30, fga: 80, tpm: 10, tpa: 30, ftm: 15, fta: 20, oreb: 10, dreb: 35, tov: 12, pip: 40, fb: 10, pts, q: [pts, 0, 0, 0] });
  const games = [];
  const add = (date, home, away, hs, as) => games.push({ id: String(games.length + 1), date, home, away, hs, as, H: line(hs), A: line(as) });
  // AAA: wins by 10, losses by 20 on Nov 2 and 6; Nov 2, 5, 6 and 9 are the day after a game.
  const sched = [['2026-11-01', 110, 100], ['2026-11-02', 90, 110], ['2026-11-04', 110, 100], ['2026-11-05', 110, 100], ['2026-11-06', 90, 110], ['2026-11-08', 110, 100]];
  sched.forEach(([d, a, b], i) => add(d, 'AAA', ['BBB', 'CCC', 'DDD'][i % 3], a, b));
  for (let i = 0; i < 8; i++) add(`2026-11-0${1 + (i % 8)}`, ['BBB', 'CCC'][i % 2], ['DDD', 'EEE'][i % 2], 100, 100);
  add('2026-11-09', 'BBB', 'AAA', 100, 100);   // the day after Nov 8, and the day before tonight
  const sp = splitsFromGames(games, '2026-11-10', [{ id: 'x', home: 'AAA', away: 'EEE' }]).get('x');
  const poss = 80 - 10 + 12 + 0.44 * 20, net = (m) => 100 * m / poss;
  const nets = [10, -20, 10, 10, -20, 10, 0].map(net), b2bN = [-20, 10, -20, 0].map(net), restN = [10, 10, 10].map(net);
  const k = 5, sh = (xs, p) => (xs.reduce((a, x) => a + x, 0) + k * p) / (xs.length + k), all = sh(nets, 0);
  assert(sp.home.b2b === true && sp.home.n === 7 && sp.home.nB2b === 4 && sp.home.nRest === 3, 'AAA: 7 games, 4 back-to-backs (Nov 2, 5, 6, 9), on one tonight');
  assert(Math.abs(sp.home.split - (sh(b2bN, all) - sh(restN, all))) < 1e-3 && sp.home.split < 0, 'split = shrunk back-to-back net − shrunk rested net, both to the overall (k 5)');
  assert(sp.away.b2b === false, 'EEE did not play yesterday');
}

console.log('TEST 38: edge straights and pair (pitch3.js, spec pitch-3)');
{
  const c = loadCtx(false);
  const S = c.SEASON_PITCH3_SPEC;
  assert(S.version === 'pitch-3' && S.firstNight === '2026-11-16' && S.minEdge === 0.05 && S.tier === 0.08 && S.pairLegs === 2 && S.readAt === 100, 'spec constants');
  const res = (h, a) => ({ homeScore: h, awayScore: a });
  const row = (o) => Object.assign({ id: 'g' + Math.random().toString(36).slice(2, 8), date: '2026-11-16', tip: '2026-11-17T00:00Z', recordedAt: '2026-11-16T18:00Z', home: 'HHH', away: 'AAA',
    pOurs: 0.5, pMarket: 0.5, mlHome: -110, mlAway: -110, book: 'DraftKings', source: 'nb.ai' }, o);
  // Home leg from the report-aware chance (0.62 − 0.55 = 7 pp, tier 5–8); feed only shown beside it.
  const a = c.pitch3Leg(row({ id: 'a', pOurs: 0.60, pOursReport: 0.62, pMarket: 0.55, mlHome: -130, mlAway: 110, close: { mlHome: -150, mlAway: 130, book: 'DraftKings' }, result: res(110, 100) }));
  assert(a && a.side === 'home' && a.team === 'HHH' && a.tier === '5–8' && Math.abs(a.edge - 0.07) < 1e-9 && a.pModel === 0.62 && a.pFeed === 0.6 && a.odds === -130 && a.close === -150 && a.hit === true && a.hours === 6,
    'home leg: report chance, tier 5–8, price, close, hit, hours before tip');
  assert(Math.abs(a.pClose - c._noVigHome(-150, 130)) < 1e-4, 'close no-vig chance for the side');
  // Away leg: the model has the home side 10 points under the market, so the away side is 10 over (8+).
  const b = c.pitch3Leg(row({ id: 'b', pOurs: 0.30, pMarket: 0.40, mlHome: -150, mlAway: 130, result: res(100, 104) }));
  assert(b && b.side === 'away' && b.team === 'AAA' && b.tier === '8+' && Math.abs(b.pModel - 0.7) < 1e-9 && Math.abs(b.pMarket - 0.6) < 1e-9 && b.odds === 130 && b.hit === true && b.close === null && b.pClose === null,
    'away leg: 8+ tier, the away price, no close');
  assert(c.pitch3Leg(row({ pOurs: 0.55, pMarket: 0.50 })) !== null, 'a gap of exactly 5 points qualifies');
  assert(c.pitch3Leg(row({ pOurs: 0.54, pMarket: 0.50 })) === null, 'under 5 points: no leg');
  assert(c.pitch3Leg(row({ pOurs: 0.70, pMarket: 0.50, trust: { rule: 'AVOID' } })) === null, 'AVOID game left out');
  assert(c.pitch3Leg(row({ pOurs: 0.70, pMarket: 0.50, mlHome: null })) === null && c.pitch3Leg(row({ pOurs: 0.70, pMarket: null })) === null, 'missing price or market chance: no leg');
  assert(c.pitch3Leg(row({ pOurs: 0.70, pMarket: 0.50, close: { mlHome: -200, mlAway: 170, book: 'ESPN BET' } })).pClose === null, 'a close from another book is not compared');
  // Pair: the two largest gaps, priced as the product.
  const legs = [a, b, c.pitch3Leg(row({ id: 'd', pOurs: 0.61, pMarket: 0.55, result: res(90, 100) }))];
  const pair = c.pitch3Pair(legs);
  const dec = c.parlayDecimal(130) * c.parlayDecimal(-130);
  assert(pair && pair.legs.map(l => l.gameId).join() === 'b,a' && pair.odds === c.parlayAmerican(dec) && pair.hit === true && Math.abs(pair.pModel - 0.7 * 0.62) < 1e-4 && Math.abs(pair.pMarket - 0.6 * 0.55) < 1e-4,
    'pair = two largest gaps (10 and 7 over 6), legs multiplied, won when both hit');
  assert(c.pitch3Pair([a]) === null, 'one leg: no pair');
  assert(c.pitch3Pair([legs[2], a]).hit === false, 'a pair with a lost leg lost');
  assert(c.pitch3Pair([a, c.pitch3Leg(row({ id: 'e', pOurs: 0.75, pMarket: 0.60 }))]).hit === null, 'a pair with an open leg is open');
  // Tonight: legs and pair from the night's rows only.
  const rows = [row({ id: 'a', pOurs: 0.62, pMarket: 0.55, result: res(110, 100) }), row({ id: 'b', pOurs: 0.30, pMarket: 0.40, result: res(100, 104) }),
    row({ id: 'z', date: '2026-11-15', pOurs: 0.80, pMarket: 0.50, result: res(90, 100) }), row({ id: 'n', pOurs: 0.52, pMarket: 0.50 })];
  const tn = c.pitch3Tonight(rows, '2026-11-16');
  assert(tn.legs.length === 2 && tn.pair && tn.pair.legs.length === 2, 'tonight: 2 legs and a pair, the Nov 15 row and the 2-point gap left out');
  // Summary: clean from firstNight, before it kept apart; market expected = sum of no-vig chances.
  const sm = c.seasonPitch3Summary(rows);
  assert(sm.clean.all.market.n === 2 && sm.clean.all.market.won === 2 && Math.abs(sm.clean.all.market.expected - (0.55 + 0.6)) < 1e-9, 'clean straights vs the market');
  assert(sm.clean.big.market.n === 1 && sm.clean.small.market.n === 1 && sm.clean.all.price.n === 2 && sm.clean.pairs.price.n === 1 && sm.clean.pairs.price.won === 1, 'tiers and pair counted');
  assert(sm.before.all.market.n === 1 && sm.before.all.market.won === 0 && sm.before.nights === 1, 'Nov 15 counted as before the spec');
  assert(sm.read === '2 of 100 settled straights', 'read waits for 100 straights');
  // The read at 100: retire at or below the market, edge at z ≥ 2 against the break-even, else keep logging.
  const many = (wins) => Array.from({ length: 100 }, (_, i) => row({ id: 'm' + i, pOurs: 0.62, pMarket: 0.55, mlHome: -130, mlAway: 110, result: i < wins ? res(110, 100) : res(100, 110) }));
  assert(c.seasonPitch3Summary(many(55)).read.startsWith('retire'), '55 of 100 at 55% expected: retire');
  assert(c.seasonPitch3Summary(many(58)).read.startsWith('keep logging'), '58 of 100: above the market, under the vig');
  assert(c.seasonPitch3Summary(many(67)).read.startsWith('edge'), '67 of 100 at −130 (56.5% break-even): z ≥ 2');
  // Line movement: mean and standard error of close − recorded no-vig chance.
  const clv = c.seasonPitch3Summary([row({ id: 'c1', pOurs: 0.62, pMarket: 0.55, close: { mlHome: -150, mlAway: 130, book: 'DraftKings' } }),
    row({ id: 'c2', pOurs: 0.62, pMarket: 0.55, close: { mlHome: -110, mlAway: -110, book: 'DraftKings' } })]).clean.all.clv;
  const d1 = c._noVigHome(-150, 130) - 0.55, d2 = 0.5 - 0.55, m = (d1 + d2) / 2;
  assert(clv.n === 2 && Math.abs(clv.mean - m) < 1e-4 && Math.abs(clv.se - Math.sqrt(((d1 - m) ** 2 + (d2 - m) ** 2) / 1 / 2)) < 1e-4, 'line movement mean and SE');
}

console.log('TEST 39: morning information test (morning.js, spec morning-1)');
{
  const c = loadCtx(false);
  const S = c.SEASON_MORNING_SPEC;
  assert(S.version === 'morning-1' && S.firstNight === '2026-11-17' && S.window.from === 660 && S.window.to === 780 && S.clip[0] === 0.01 && S.clip[1] === 0.99 &&
    S.minN === 30 && S.retireCheckAt === 300 && S.holdT === 2, 'spec constants');
  // Window: 11:00 AM–1:00 PM ET on the slate's own date, EST in November and EDT in April.
  assert(c.seasonMorningInWindow('2026-11-17T16:00:00Z', '2026-11-17') && c.seasonMorningInWindow('2026-11-17T17:59:00Z', '2026-11-17'), '11:00 and 12:59 EST are inside');
  assert(!c.seasonMorningInWindow('2026-11-17T15:59:00Z', '2026-11-17') && !c.seasonMorningInWindow('2026-11-17T18:00:00Z', '2026-11-17'), '10:59 and 1:00 PM EST are outside');
  assert(!c.seasonMorningInWindow('2026-11-17T16:30:00Z', '2026-11-18'), 'another slate date is outside');
  assert(c.seasonMorningInWindow('2027-04-01T15:30:00Z', '2027-04-01') && !c.seasonMorningInWindow('2027-04-01T17:30:00Z', '2027-04-01'), 'EDT: 11:30 inside, 1:30 PM outside');
  // A row: our two numbers, DraftKings now and at the open, no-vig.
  const slate = { date: '2026-11-17', source: 'nb.ai' }, g = { id: 401, tip: '2026-11-18T00:30:00Z', home: 'NY', away: 'BOS' };
  const pc = { mlHome: -150, mlAway: 130, spreadHome: -3.5, book: 'Draft Kings', open: { mlHome: -130, mlAway: 110 } };
  const now = '2026-11-17T16:30:00Z';
  const e = c.buildMorningEntry(g, { pHome: 0.61234 }, { name: 'Injury-Report_2026-11-17_11_00AM', proj: { pHome: 0.58 }, changes: [{}, {}] }, pc, slate, now, now);
  near(e.market.pHome, c.noVigHomeProb(-150, 130), 1e-4, 'morning no-vig home chance');
  near(e.market.open.pHome, c.noVigHomeProb(-130, 110), 1e-4, 'opening no-vig home chance');
  assert(e.id === '401' && e.spec === 'morning-1' && e.ours.pFeed === 0.6123 && e.ours.pReport === 0.58 && e.ours.changes === 2 && e.ours.report.startsWith('Injury') &&
    Date.parse(e.recordedAt) === Date.parse(now) && Date.parse(e.market.at) === Date.parse(now) && e.source === 'nb.ai' && e.result === null && e.close === null, 'row fields');
  const bare = c.buildMorningEntry(g, { pHome: 0.6 }, null, null, slate, now);
  assert(bare.ours.pReport === null && bare.ours.report === null && bare.market === null, 'no report and no price → nulls');
  // Merge: inside the window, before tip, never replacing.
  const rows = [];
  assert(c.mergeMorningEntries(rows, [e], now).added === 1 && rows.length === 1, 'first morning run adds the row');
  const later = c.buildMorningEntry(g, { pHome: 0.7 }, null, pc, slate, '2026-11-17T17:00:00Z');
  const m2 = c.mergeMorningEntries(rows, [later], '2026-11-17T17:00:00Z');
  assert(m2.added === 0 && m2.kept === 1 && rows[0].ours.pFeed === 0.6123, 'a second run in the window never replaces it');
  const g2 = { ...g, id: 402 }, eve = c.buildMorningEntry(g2, { pHome: 0.6 }, null, pc, slate, '2026-11-17T22:00:00Z');
  assert(c.mergeMorningEntries(rows, [eve], '2026-11-17T22:00:00Z').outside === 1 && rows.length === 1, 'an evening run writes nothing');
  const tipped = c.buildMorningEntry({ ...g, id: 403, tip: '2026-11-17T16:00:00Z' }, { pHome: 0.6 }, null, pc, slate, now);
  assert(c.mergeMorningEntries(rows, [tipped], now).late === 1 && rows.length === 1, 'a game already tipped is skipped');
  // Settle: result and close copied from the season ledger row with the same id.
  const ledger = [{ id: '401', result: { homeScore: 110, awayScore: 100 }, close: { mlHome: -170, mlAway: 145, book: 'Draft Kings' } }];
  assert(c.settleMorningRows(rows, ledger) === 1 && rows[0].result.homeScore === 110 && Math.abs(rows[0].close.pHome - c.noVigHomeProb(-170, 145)) < 1e-4, 'settled from the ledger');
  assert(c.settleMorningRows(rows, ledger) === 0, 'settling again changes nothing');
  // The record: a deterministic sample where results follow the morning price plus 0.5 × our disagreement.
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const lgt = (p) => Math.log(p / (1 - p)), sig = (x) => 1 / (1 + Math.exp(-x));
  const mk = (i, bD) => {
    const pm = 0.2 + 0.6 * rnd(), d = (rnd() - 0.5) * 1.2, po = sig(lgt(pm) + d), y = rnd() < sig(lgt(pm) + bD * d) ? 1 : 0;
    const t = new Date(Date.parse('2026-11-18T00:30:00Z') + 86400e3 * (i % 100)).toISOString(), date = t.slice(0, 10);
    const rec = new Date(Date.parse(date + 'T16:30:00Z') - 86400e3).toISOString();
    return { id: 'x' + i, spec: 'morning-1', date: rec.slice(0, 10), tip: t, recordedAt: rec, ours: { pFeed: po, pReport: i % 10 ? po : null },
      market: { pHome: pm, open: { pHome: pm }, at: rec }, result: { homeScore: y ? 100 : 90, awayScore: y ? 90 : 100 }, close: { pHome: pm } };
  };
  const sample = Array.from({ length: 3000 }, (_, i) => mk(i, 0.5));
  const rec = c.seasonMorningRecord(sample);
  assert(rec.n === 3000 && rec.used.report === 2700 && rec.used.feed === 300, 'all rows scored; the report used where present, else feed-only');
  assert(rec.coef > 0.5 - 3 * rec.se && rec.coef < 0.5 + 3 * rec.se && rec.se > 0.05 && rec.se < 0.2, `disagreement coefficient recovers 0.5 (got ${rec.coef} ± ${rec.se})`);
  near(rec.beta[1], 1, 4 * 0.06, 'the morning price keeps a slope near 1');
  near(rec.weight, rec.beta[2] / rec.beta[1], 1e-3, 'implied weight b2 / b1');
  // The fitted coefficients solve the score equations X'(y − p) = 0.
  const X = sample.map(r => { const lm = lgt(r.market.pHome); return [1, lm, lgt(r.ours.pReport != null ? r.ours.pReport : r.ours.pFeed) - lm]; });
  const grad = [0, 1, 2].map(j => X.reduce((s, x, i) => s + x[j] * ((sample[i].result.homeScore > sample[i].result.awayScore ? 1 : 0) - sig(x[0] * rec.beta[0] + x[1] * rec.beta[1] + x[2] * rec.beta[2])), 0));
  assert(grad.every(v => Math.abs(v) < 0.5), `score equations near zero (got ${grad.map(v => v.toFixed(3))})`);
  assert(rec.moved.n === 3000 && rec.scores.market.n === 3000 && rec.scores.close.n === 3000, 'scores and move on the same rows');
  const nul = c.seasonMorningRecord(Array.from({ length: 3000 }, (_, i) => mk(i, 0)));
  assert(Math.abs(nul.t) < 3, `no information → t near 0 (got ${nul.t})`);
  // Rows outside the window, after tip, without a price or before firstNight are left out and counted.
  const odd = [{ ...sample[0], id: 'o1', recordedAt: sample[0].recordedAt.replace('16:30', '20:00') }, { ...sample[1], id: 'o2', market: null },
    { ...sample[2], id: 'o3', tip: sample[2].recordedAt }, { ...sample[3], id: 'o4', result: null }, { ...sample[4], id: 'o5', date: '2026-11-16' }];
  const ro = c.seasonMorningRecord(odd);
  assert(ro.n === 0 && ro.excluded.outsideWindow === 1 && ro.excluded.noMarket === 1 && ro.excluded.afterTip === 1 && ro.excluded.open === 1, 'exclusions counted');
  assert(ro.read.startsWith('too few'), 'too few to fit');
  // Retire at the 300-game check when the coefficient is ≤ 0.
  const neg = Array.from({ length: 400 }, (_, i) => mk(i, -1.5));
  const rn = c.seasonMorningRecord(neg);
  assert(rn.coef <= 0 ? rn.read.startsWith('RETIRE') : rn.read.startsWith('keep logging'), 'retire read follows the coefficient at 300+');
  assert(c.seasonMorningRecord(neg.slice(0, 200)).read.startsWith('keep logging'), 'before 300 games: keep logging');
}

console.log('TEST 40: $25 on every parlay and leg (all25.js, spec all25-1)');
{
  const c = loadCtx(false, true);
  const S = c.SEASON_ALL25_SPEC;
  assert(S.version === 'all25-1' && S.firstNight === '2026-11-08' && S.stake === 25, 'spec constants');
  const prop = (player, line, p, outcome) => ({ type: 'prop', game: 'g' + player, player, name: 'P' + player, stat: 'pra', line, p, result: { outcome } });
  const ml = (game, side, team, odds, outcome) => ({ type: 'ml', game, side, team, odds, result: { outcome } });
  const pitch = [
    { date: '2026-11-07', tickets: [{ recipe: 'floor', status: 'pitched', legs: [prop(9, 10.5, 0.9, 'hit')], p: 0.9, result: { outcome: 'win' } }] },   // before firstNight
    { date: '2026-11-08', tickets: [{ recipe: 'floor', status: 'pitched', p: 0.7695, legs: [prop(1, 15.5, 0.9, 'hit'), prop(2, 18.5, 0.9, 'hit'), prop(3, 12.5, 0.95, 'void')], result: { outcome: 'win', legsVoid: 1 } },
      { recipe: 'edge', status: 'no ticket', legs: [] }] },
  ];
  const pitch2 = [
    { date: '2026-11-08', ticket: { status: 'pitched', price: -150, legs: [ml('a1', 'home', 'AAA', -300, 'hit'), ml('b1', 'away', 'BBB', -200, 'hit')], result: { outcome: 'win' } } },
    { date: '2026-11-09', ticket: { status: 'pitched', price: 120, legs: [ml('a2', 'home', 'CCC', -250, 'hit'), ml('b2', 'away', 'DDD', -180, 'miss')], result: { outcome: 'loss' } } },
    { date: '2026-11-16', ticket: { status: 'pitched', price: 200, legs: [ml('r1', 'home', 'R1H', -160, 'hit'), ml('r3', 'home', 'R3H', -400, 'hit'), ml('r4', 'away', 'R4A', -130, 'miss')], result: { outcome: 'loss' } } },
  ];
  // Two ledger rows on Nov 16 make pitch-3 legs: R1 home (also a pitch-2 leg: counted once) and R2 away, and their pair.
  const rows = [
    { id: 'r1', date: '2026-11-16', home: 'R1H', away: 'R1A', pOursReport: 0.70, pMarket: 0.60, mlHome: -160, mlAway: 140, result: { homeScore: 110, awayScore: 100 } },
    { id: 'r2', date: '2026-11-16', home: 'R2H', away: 'R2A', pOursReport: 0.30, pMarket: 0.42, mlHome: -140, mlAway: 120, result: { homeScore: 110, awayScore: 100 } },
  ];
  const backfill = { nights: [{ date: '2026-11-20', pitch1: [], pitch2: { status: 'pitched', price: -110, legs: [ml('z1', 'home', 'ZZZ', -110, 'hit')], result: { outcome: 'win' } }, pitch3: { legs: [], pair: null } }] };
  const s = c.seasonAll25Summary(rows, pitch, pitch2, backfill), L = s.live;
  const near = (a, b) => Math.abs(a - b) < 0.01;
  assert(L.nights === 3 && s.backfill.nights === 1, 'three recorded nights from Nov 8 (Nov 7 left out), one backfilled night apart');
  // A recorded night with no bets (recorded after tip) gives way to its backfilled night; one with bets never does.
  {
    const empty = pitch2.concat([{ date: '2026-11-20', ticket: { status: 'no ticket', legs: [] } }]);
    const se = c.seasonAll25Summary(rows, pitch, empty, backfill);
    assert(se.live.nights === 3 && se.backfill.nights === 1 && near(se.live.all.profit, L.all.profit) && se.nights.filter(n => n.date === '2026-11-20').map(n => n.source).join() === 'backfill',
      'an empty recorded night yields to its backfilled night; the recorded total is unchanged');
    const both = c.seasonAll25Summary(rows, pitch, pitch2, { nights: [{ ...backfill.nights[0], date: '2026-11-09' }] });
    assert(both.backfill.nights === 0 && both.nights.filter(n => n.date === '2026-11-09').map(n => n.source).join() === 'live', 'a recorded night with bets keeps its record over a backfilled one');
  }
  // Parlays: Nov 8 −150 win +16.67; Nov 9 +120 loss; Nov 16 +200 loss; pair (−160 × +120 = +258) loss.
  assert(L.parlays.n === 4 && L.parlays.won === 1 && near(L.parlays.profit, 25 / 1.5 - 75), 'priced parlays: 1/4, +$16.67 − $75');
  // Legs: −300 ✓ +8.33, −200 ✓ +12.50, −250 ✓ +10, −180 ✗, −160 ✓ +15.63, −400 ✓ +6.25, −130 ✗, R2 +120 ✗.
  assert(L.legs.n === 8 && L.legs.won === 5 && near(L.legs.profit, 25 / 3 + 12.5 + 10 + 15.625 + 6.25 - 75), 'priced legs: 8 distinct (R1 once), 5 won, −$22.29');
  assert(L.legsBy.favourites.n === 7 && L.legsBy['pitch-3'].n === 1 && L.legsBy['pitch-3'].won === 0, 'a leg on two tickets counts under the first recipe');
  // Floors: unpriced, at our fair price. The ticket's chance excludes the void leg (0.9 × 0.9); the void leg isn't a bet.
  assert(L.parlays.unpriced.n === 1 && near(L.parlays.unpriced.atFair, 25 * (1 / 0.81 - 1)), 'floor ticket kept out of the dollars, +$5.86 at our price (void leg excluded)');
  assert(L.legs.unpriced.n === 2 && near(L.legs.unpriced.atFair, 2 * 25 * (1 / 0.9 - 1)), 'two floor legs at our price; the void leg is no bet');
  assert(near(L.all.profit, L.parlays.profit + L.legs.profit) && L.all.staked === 300, 'all = parlays + legs, $300 staked on 12 priced bets');
  const last = s.perNight.find(n => n.date === '2026-11-16');
  assert(near(last.running, L.all.profit) && s.perNight.find(n => n.date === '2026-11-20').running === null, 'the running total covers recorded nights only');
  assert(s.backfill.all.n === 2 && near(s.backfill.all.profit, 2 * 25 / 1.1), 'backfilled night: its parlay and leg, kept apart');
  // Market expectation and luck (display only). Expected = Σ $25 × (market chance × decimal − 1) over priced bets with a chance.
  const one = c.all25Night('2026-11-20', 'live', [], { status: 'pitched', price: -150, result: { outcome: 'win' },
    legs: [{ type: 'ml', game: 'q1', side: 'home', team: 'Q', odds: -300, pNoVig: 0.73, result: { outcome: 'hit' } }, { type: 'ml', game: 'q2', side: 'away', team: 'W', odds: -200, pNoVig: 0.64, result: { outcome: 'hit' } }] }, null);
  const t1 = c.all25Tally(one.parlays.concat(one.legs));
  const dec = (a) => (a > 0 ? 1 + a / 100 : 1 + 100 / -a);
  assert(near(t1.expected, 25 * (0.73 * 0.64 * dec(-150) - 1) + 25 * (0.73 * dec(-300) - 1) + 25 * (0.64 * dec(-200) - 1)) && t1.expN === 3, 'expected profit at the market\'s chances, parlay chance = product of legs');
  const lk = c.all25Luck([one], 20000, 3);
  // Exact distribution: both legs win (0.4672) → +16.67+8.33+12.50 = +37.50; only q1 → −25+8.33−25; only q2 → −25−25+12.5; neither → −75.
  const pA = 0.73 * 0.64, pB = 0.73 * 0.36, pC = 0.27 * 0.64, pD = 0.27 * 0.36, vals = [37.5, -41.6667, -37.5, -75];
  const mu = pA * vals[0] + pB * vals[1] + pC * vals[2] + pD * vals[3];
  assert(lk.n === 3 && lk.games === 2 && near(lk.actual, 37.5) && Math.abs(lk.mean - mu) < 1.5 && Math.abs(lk.share - pA) < 0.015, 'luck simulation: parlay and its legs share outcomes; mean and P(at least this good) match the exact values');
  assert(c.all25Luck([one], 2000, 9).share === c.all25Luck([one], 2000, 9).share, 'seeded: the same number every load');
  // The Pitch tab section.
  c.SEASON_PITCH_LEDGER = pitch; c.SEASON_PITCH2_LEDGER = pitch2; c.SEASON_BACKFILL = backfill; c.loadSeasonLedger = () => rows;
  const html = c.renderAll25Section();
  assert(html.includes('$25 on every parlay and leg — spec all25-1') && html.includes('Recorded nights (3)') && html.includes('−$80.63') && html.includes('backfilled'), 'section renders the totals and the running profit');
}

console.log('TEST 41: main pages and the models-vs-market scoreboard (pages.js, scoreboard.js)');
{
  const c = loadCtx(true, true);
  // Navigation: five main tabs; every older tab lives under Research and old links still open it.
  assert(c.SEASON_MAIN_TABS.map(t => t[0]).join() === 'today,profit,models,ball,research' && c.seasonState.tab === 'today', 'five main tabs; Today is the landing page');
  // Ball knower: the live record counts only live nights' graded calls; retro nights and voids never count; the tab renders every night.
  {
    const cols = [
      { date: '2026-01-02', kind: 'live', title: 'A', written: '', pricesAt: '', read: [], notes: [], review: [], userBets: [],
        parlay: { named: true, legs: ['x', 'y'], why: 'w', outcome: 'miss', result: '' }, bets: ['1', '2', '4', 'nope'],
        games: [{ matchup: 'A at B', line: 'B -3', calls: [
          { id: '1', type: 'game', call: 'A +3', conf: 'lean', why: '', result: '', outcome: 'hit' },
          { id: '2', type: 'player', call: 'P 20+', conf: 'like', why: '', result: '', outcome: 'miss' },
          { id: '3', type: 'player', call: 'Q 10+', conf: 'like', why: '', result: '', outcome: 'void' },
          { id: '4', type: 'player', call: 'R 5+', conf: 'lean', why: '', result: '', outcome: 'pending' }], passes: [{ call: 'S', why: '', result: '' }] }] },
      { date: '2026-01-01', kind: 'retro', title: 'R', written: '', pricesAt: '', read: [], notes: [], review: [], userBets: [], parlay: { named: false, legs: [], why: '' },
        games: [{ matchup: 'C at D', line: '', calls: [{ id: '5', type: 'game', call: 'C', conf: 'lean', why: '', result: '', outcome: 'hit' }], passes: [] }] },
    ];
    const s = c.seasonBallSummary(cols);
    assert(s.all.hit === 1 && s.all.miss === 1 && s.all.voids === 1 && s.all.pending === 1 && s.game.hit === 1 && s.player.miss === 1 && s.parlay.lost === 1 && s.retro.all.hit === 1 && s.nights === 1, 'ball knower record: live graded calls only, void and pending apart, retro kept separate');
    assert(s.straights.won === 1 && s.straights.lost === 1 && s.straights.pending === 1 && s.straights.voids === 0, 'straight bets: named call ids counted by their outcome, unknown ids dropped');
    const sl = (function () { const keep = c.BALL_KNOWER_COLUMNS; c.BALL_KNOWER_COLUMNS = [{ ...cols[0], parlay: { named: false, legs: [], why: '' } }]; const h = c.renderBallTab(); c.BALL_KNOWER_COLUMNS = keep; return h; })();
    assert(sl.includes('Straight bets') && /A \+3<\/b>.*HIT/.test(sl) && !sl.includes('Prop parlay</b> <span'), 'a night with bets and no parlay shows a straight-bets ticket graded from its calls');
    const real = c.seasonBallSummary();
    assert(real.all.hit + real.all.miss > 0 && real.retro.all.n > 0, 'ball knower data file has graded live and retro nights');
    const latest = c.BALL_KNOWER_COLUMNS.map(x => x.date).sort().pop();
    let html = c.renderBallTab();
    assert(html.includes('Ball knower') && /Prop parlay|Straight bets/.test(html) && html.includes(`night ${c.BALL_KNOWER_COLUMNS.length} of ${c.BALL_KNOWER_COLUMNS.length}`) && !html.includes('undefined'), 'Ball knower tab opens on the latest night with its parlay and game cards');
    assert(c.seasonBallSelected().date === latest && !html.includes('bk-card-open'), 'latest night selected; game cards start collapsed');
    c.seasonBallStep(-1); html = c.renderBallTab();
    assert(c.seasonBallSelected().date < latest && /class="res-tag[^"]*">(live|retro)/.test(html), 'the left arrow steps to the previous night and shows its live or retro tag');
    c.seasonBallToggle(`${c.seasonBallSelected().date}:0`); html = c.renderBallTab();
    assert(html.includes('bk-card-open') && html.includes('Call and why'), 'clicking a game card opens its calls with reasons and results');
    c.seasonState.tab = 'ball'; c.seasonWriteHash(); c.seasonState.tab = 'today';
  }
  c.seasonSetTab('research');
  assert(c.seasonState.tab === 'results', 'Research opens Results by Day first');
  c.seasonSetTab('pitch'); c.seasonSetTab('today'); c.seasonSetTab('research');
  assert(c.seasonState.tab === 'pitch', 'Research returns to the sub-tab last opened');
  assert(c.renderResearchNav().includes('Ledger &amp; Scoring') || c.renderResearchNav().includes('Ledger & Scoring'), 'the Research sub-nav lists the older tabs');
  assert(c.renderResearchNav().includes('Older tickets'), 'Research has the Older tickets sub-tab');
  // Scoreboard by hand: three settled games, close no-vig from DraftKings' close.
  const imp = (a) => (a < 0 ? -a / (-a + 100) : 100 / (a + 100)), nv = (h, a) => imp(h) / (imp(h) + imp(a));
  const g = (id, pOurs, close, home, away) => ({ id, date: '2026-11-10', home: 'H', away: 'A', pOurs, pMarket: 0.5, close: { mlHome: close[0], mlAway: close[1] }, result: { homeScore: home, awayScore: away } });
  const rows = [g('1', 0.7, [-200, 170], 100, 90), g('2', 0.6, [-150, 130], 90, 100), g('3', 0.3, [120, -140], 95, 100)];
  const v = c.seasonModelVsClose(rows, r => r.pOurs);
  const c1 = nv(-200, 170), c2 = nv(-150, 130), c3 = nv(120, -140);
  const d = [(0.7 - 1) ** 2 - (c1 - 1) ** 2, (0.6 - 0) ** 2 - (c2 - 0) ** 2, (0.3 - 0) ** 2 - (c3 - 0) ** 2], m = (d[0] + d[1] + d[2]) / 3;
  assert(v.n === 3 && Math.abs(v.winners - 2 / 3) < 1e-9 && Math.abs(v.diff - m) < 1e-12 && v.verdict === 'too few games', 'paired Brier difference by hand; under 30 games says so');
  assert(Math.abs(c.seasonCloseHome(rows[0]) - c1) < 1e-12 && c.seasonCloseHome({ pMarket: 0.61 }) === 0.61, 'the benchmark is DraftKings\' close, else the recorded market');
  const cal = c.seasonCalibration(rows, r => r.pOurs);
  assert(cal[0].n === 0 && cal[1].n === 1 && cal[1].wins === 0 && cal[2].n === 2 && cal[2].wins === 2, 'calibration buckets the favourite\'s chance (0.6 → 60–70%, lost; 0.7 and 0.3 → 70–80%, both won)');
  // A clear miss over 40 games reads "worse than the market".
  const bad = Array.from({ length: 40 }, (_, i) => g(String(i), i % 2 ? 0.05 : 0.95, [-150, 130], i % 2 ? 100 : 90, i % 2 ? 90 : 100));
  assert(c.seasonModelVsClose(bad, r => r.pOurs).verdict === 'worse than the market', 'a model wrong at 95% is worse than the market');
  // The pages render: one pitched night for Profit, three settled games for Models, the snapshot slate for Today.
  c.SEASON_PITCH_LEDGER = []; c.SEASON_BACKFILL = null;
  c.SEASON_PITCH2_LEDGER = [{ date: '2026-11-10', ticket: { status: 'pitched', price: -150, legs: [{ type: 'ml', game: '1', side: 'home', team: 'H', odds: -300, pNoVig: 0.73, result: { outcome: 'hit' } }], result: { outcome: 'win' } } }];
  c.loadSeasonLedger = () => rows;
  const profit = c.renderOlderTicketsTab();
  assert(profit.includes('Older tickets') && profit.includes('on every parlay and leg since') && profit.includes('Read this before the number') && profit.includes('+$16.67'), 'Older tickets renders the all25 total (−150 win = +$16.67) with the expectation note');
  assert(!profit.includes('Backfilled nights —'), 'no backfill section without backfilled nights');
  // Every bet, day by day: the parlay (−150, won +$16.67) and its −300 leg (won +$8.33) listed under their night.
  assert(profit.includes('Every bet, day by day') && profit.includes('Favourites parlay') && profit.includes('H to win') && profit.includes('Leg · Favourites')
    && profit.includes('+$8.33') && profit.includes('class="pg-res won"') && (profit.match(/<details class="pg-day"/g) || []).length === 1 && !profit.includes('undefined'),
    'day-by-day list shows each bet with its ticket, price, result and profit');
  // An open night lists its bets as open and the night as pending; an unpriced floor parlay shows no dollars.
  {
    const keep = c.SEASON_PITCH_LEDGER;
    c.SEASON_PITCH_LEDGER = [{ date: '2026-11-12', tickets: [{ recipe: 'floor', status: 'pitched', result: null, legs: [{ type: 'prop', player: '9', name: 'P Nine', stat: 'pra', line: 20.5, p: 0.9 }] }] }];
    const po = c.renderOlderTicketsTab();
    assert(po.includes('P Nine PRA over 20.5') && po.includes('Floor parlay') && po.includes('not priced') && po.includes('class="pg-res open"') && po.includes('pending'),
      'open night: bets marked open, floor parlay unpriced, night pending');
    c.SEASON_PITCH_LEDGER = keep;
  }
  // A backfilled night: a +120 ticket won (+$30) and its −110 leg won (+$22.73) → +$52.73 apart; combined with the recorded +$16.67 + leg.
  c.SEASON_BACKFILL = { nights: [{ date: '2026-11-21', pitch1: [], pitch3: { legs: [], pair: null },
    pitch2: { status: 'pitched', price: 120, legs: [{ type: 'ml', game: 'b1', side: 'home', team: 'B', odds: -110, pNoVig: 0.5, result: { outcome: 'hit' } }], result: { outcome: 'win' } } }] };
  const pb = c.renderOlderTicketsTab(), recTotal = c.seasonAll25Summary(rows, [], c.SEASON_PITCH2_LEDGER, null).live.all.profit;
  const combined = (recTotal + 30 + 250 / 11).toFixed(2);
  assert(pb.includes('Backfilled nights — ') && pb.includes('not in the total above') && pb.includes('+$52.73') && pb.includes(`+$${combined}`), `backfill section: its own total (+$52.73) and the combined total (+$${combined})`);
  c.SEASON_BACKFILL = null;
  // Profit is pitch-4's record now: no calls in these rows, so no graded calls, and the older total is a pointer.
  {
    const pp = c.renderProfitTab();
    assert(pp.includes('Model upsets — $25 on each call since') && pp.includes('no graded calls yet') && pp.includes('Research → Older tickets') && !pp.includes('Every bet, day by day') && !pp.includes('undefined'),
      'Profit shows the upset-call record and points to the older tickets');
  }
  assert(c.renderModelsTab().includes('Models vs market') && c.renderModelsTab().includes('Our model'), 'Models page renders the scoreboard');
  c.seasonState.slate = c.SEASON_SLATE_SNAPSHOT;
  const today = c.renderTodayTab();
  assert(today.includes("Today's bets"), 'Today page renders (tickets, or the not-loaded-yet note for an old slate)');
}

console.log('TEST 42: model upset calls (pitch4.js, spec pitch-4)');
{
  const c = loadCtx(false, true);
  const S = c.SEASON_PITCH4_SPEC;
  assert(S.version === 'pitch-4' && S.firstNight === '2026-11-29' && S.minGap === 0.08 && S.stake === 25 && S.readAt === 100 && S.extendTo === 200, 'spec constants');
  const row = (id, o) => ({ id, date: '2026-11-29', home: 'H' + id, away: 'A' + id, mlHome: 130, mlAway: -150, ...o });
  const rows = [
    row('a', { pMarket: 0.42, pOursReport: 0.55, pOurs: 0.50, result: { homeScore: 100, awayScore: 90 } }),                  // home dog, report 55% vs 42%: call, won
    row('b', { pMarket: 0.45, pOurs: 0.52, result: { homeScore: 100, awayScore: 90 } }),                                     // gap 7: no call
    row('c', { pMarket: 0.70, pOurs: 0.40, mlHome: -280, mlAway: 240, trust: { rule: 'AVOID', side: 'away' }, result: { homeScore: 110, awayScore: 100 } }),  // away dog 60% vs 30%: AVOID call, lost
    row('d', { pMarket: 0.40, pOursReport: 0.48, pOurs: 0.60, pOursClean: 0.55, result: { homeScore: 90, awayScore: 100 } }),  // report under 50%: no call; shadow calls home
    { ...row('e', { pMarket: 0.40, pOurs: 0.60, result: { homeScore: 100, awayScore: 90 } }), date: '2026-11-28' },           // before firstNight
    row('f', { pMarket: 0.40, pOurs: 0.60 }),                                                                                // call, still open
  ];
  const ca = c.pitch4Call(rows[0]);
  assert(ca && ca.team === 'Ha' && ca.side === 'home' && ca.odds === 130 && Math.abs(ca.gap - 0.13) < 1e-9 && ca.hit === true, 'the report model (55%) makes the 42% home underdog the favourite by 13 points');
  assert(c.pitch4Call(rows[1]) === null, 'a 7-point gap is not a call');
  const cc = c.pitch4Call(rows[2]);
  assert(cc && cc.side === 'away' && cc.avoid && Math.abs(cc.gap - 0.30) < 1e-9 && cc.hit === false, 'AVOID-flagged calls are kept and tagged');
  assert(c.pitch4Call(rows[3]) === null && c.pitch4Call(rows[3], r => r.pOursClean).team === 'Hd', 'the primary uses the report model; the shadow uses 2025-26 ratings');
  const s = c.seasonPitch4Summary(rows), A = s.all;
  assert(A.n === 2 && A.open === 1 && A.won === 1 && Math.abs(A.expected - 0.72) < 1e-9 && Math.abs(A.profit - (32.5 - 25)) < 1e-9, 'record from Nov 29: 1 of 2 graded (+$32.50 − $25), one open, Nov 28 left out');
  assert(s.avoid.n === 1 && s.avoid.won === 0 && s.clean.n === 1 && s.clean.won === 1 && s.shadow.n === 1 && s.shadow.won === 0, 'AVOID split and shadow kept apart');
  assert(s.read === '2 of 100 graded calls', 'read waits for 100 calls');
  const many = Array.from({ length: 100 }, (_, i) => row('m' + i, { pMarket: 0.40, pOurs: 0.65, result: i < 80 ? { homeScore: 100, awayScore: 90 } : { homeScore: 90, awayScore: 100 } }));
  assert(c.seasonPitch4Summary(many).read.startsWith('KEEP'), '80 of 100 at 40% expected: keep');
  const few = many.map((r, i) => ({ ...r, result: i < 30 ? { homeScore: 100, awayScore: 90 } : { homeScore: 90, awayScore: 100 } }));
  assert(c.seasonPitch4Summary(few).read.startsWith('RETIRE'), '30 of 100 at 40% expected: retire');
  assert(c.pitch4Tonight(rows, '2026-11-29').calls.length === 3, 'tonight lists every call, graded or not');
  // The Today page with calls on the night (one AVOID-flagged, one with another rule) renders the card.
  const slate = { date: '2026-11-29', games: [], teams: {}, league: { ortg: 112, pace: 100, derived: true } };
  c.seasonState.slate = slate; c.seasonTodayIso = () => '2026-11-29'; c.SEASON_PITCH_LEDGER = [{ date: '2026-11-29', tickets: [{ recipe: 'floor', status: 'no ticket', reason: 'x', legs: [] }, { recipe: 'edge', status: 'no ticket', reason: 'x', legs: [] }] }];
  c.SEASON_PITCH2_LEDGER = [{ date: '2026-11-29', ticket: { status: 'no ticket', reason: 'x', legs: [] } }];
  c.loadSeasonLedger = () => rows.map(r => (r.id === 'f' ? { ...r, trust: { rule: 'R2', side: 'home' } } : r));
  slate.games = [{ id: 'a' }];   // non-empty so the page renders; rows come from the ledger
  const html = c.renderTodayTab();
  assert(html.includes('Model upsets') && html.includes('Ha to win +130') && html.includes('AVOID-flagged: bet and tracked anyway') && html.includes('Roster changes rule'), 'Today shows the night\'s upset calls with their AVOID and rule tags');
  assert(!html.includes('Floor ticket') && html.includes('Research → Older tickets'), 'Today leaves the older tickets to Research → Older tickets');
  // Profit: one won call (+130, +$32.50) and one lost AVOID call (−$25) graded, one open; the Nov 28 call is before the freeze.
  c.SEASON_USER_BETS = []; c.SEASON_USER_LEGS = [];
  const pp = c.renderProfitTab();
  assert(pp.includes('+$7.50') && pp.includes('1 of 2 won') && pp.includes('1 open') && pp.includes('Ha to win') && pp.includes('Every call') && pp.includes('2 of 100 graded calls'),
    'Profit: the record from Nov 29 with every call, +$32.50 − $25 = +$7.50');
  assert(pp.includes('it went 1 of 1') && !pp.includes('Your bets'), 'the pre-freeze call is shown as seen data; no user bets, no section');
  // Your bets: a two-leg ticket graded from the ledger (one leg final, one open → open), a lost ticket, and a straight.
  c.SEASON_USER_BETS = [
    { date: '2026-11-29', americanOdds: 250, oddsSource: 'FanDuel prices the user took', result: null, legs: [{ gameId: 'a', team: 'Ha', side: 'home', hit: null, pOurs: 0.55, pMarket: 0.42 }, { gameId: 'f', team: 'Hf', side: 'home', hit: null, pOurs: 0.6, pMarket: 0.4 }] },
    { date: '2026-11-29', americanOdds: 300, oddsSource: 'DraftKings closing moneylines', result: null, legs: [{ gameId: 'a', team: 'Ha', side: 'home', hit: null, pOurs: 0.55, pMarket: 0.42 }, { gameId: 'c', team: 'Ac', side: 'away', hit: null, pOurs: 0.65, pMarket: 0.3 }] },
  ];
  c.SEASON_USER_LEGS = [{ date: '2026-11-29', gameId: 'a', team: 'Ha', side: 'home', odds: 140, book: 'FanDuel', straight: true }, { date: '2026-11-29', gameId: 'c', team: 'Hc', side: 'home', odds: -280, book: 'FanDuel' }];
  const u = c.seasonUserBetsSummary(c.loadSeasonLedger(), c.SEASON_USER_BETS, c.SEASON_USER_LEGS);
  assert(u.tickets.n === 1 && u.tickets.won === 0 && u.tickets.open === 1 && u.tickets.profit === -25, 'tickets: the one with a lost leg is lost, the one with an open leg stays open');
  assert(u.straights.n === 1 && u.straights.won === 1 && u.straights.profit === 35, 'straights: only legs marked straight, +140 won = +$35');
  assert(u.legs.n === 2 && u.legs.won === 1 && Math.abs(u.legs.market - 0.7) < 1e-9 && Math.abs(u.legs.ours - 1.2) < 1e-9, 'legs: each graded leg once a night (Ha won once, Ac lost), against the market and our model');
  // A cashed-out ticket is neither won nor lost, even with a losing leg; its money counts only with a stake.
  const cash = (stake) => ({ date: '2026-11-29', americanOdds: 190, oddsSource: 'FanDuel', stake, result: { outcome: 'cashout', cashOut: 50, legsHit: 1 }, legs: [{ gameId: 'a', label: 'P 10+ rebounds', market: 'knower', hit: true, pOurs: null, pMarket: null }, { gameId: 'c', team: 'Ac', side: 'away', hit: false, pOurs: 0.65, pMarket: 0.3 }] });
  const t0 = c.seasonUserBetsSummary(c.loadSeasonLedger(), c.SEASON_USER_BETS.concat(cash(null)), c.SEASON_USER_LEGS).tickets, t1 = c.seasonUserBetsSummary(c.loadSeasonLedger(), c.SEASON_USER_BETS.concat(cash(40)), c.SEASON_USER_LEGS).tickets;
  assert(t0.n === 1 && t0.open === 1 && t0.cashed === 1 && t0.profit === -25 && t0.staked === 25, 'cash-out without a stake: counted apart, no money');
  assert(t1.n === 1 && t1.won === 0 && t1.staked === 50 && t1.profit === -18.75, 'cash-out with a stake: $50 back on $40 is +$6.25 at $25');
  const saved = c.SEASON_USER_BETS; c.SEASON_USER_BETS = saved.concat(cash(null));
  assert(c.renderProfitTab().includes('>Cashed</span>') && c.renderProfitTab().includes('$50.00 back') && c.renderProfitTab().includes('1 cashed out'), 'Profit shows a cash-out as its own result');
  c.SEASON_USER_BETS = saved;
  const pu = c.renderProfitTab();
  assert(pu.includes('Your bets') && pu.includes('your own track') && pu.includes('Ha <span class="pos">✓</span> + Hf') && pu.includes('DraftKings') && pu.includes('+$35.00') && !pu.includes('undefined'), 'Profit lists your bets on their own track');
}

// ── TEST 43: your choices vs the site (choices.js, choices-1) ──────────
console.log('TEST 43: your choices vs the site (choices.js, spec choices-1)');
{
  const c = loadCtx(true, true);
  const R = (id, date, pMarket, pOurs, homeWon, o) => ({ id, date, tip: `${date}T23:59Z`, home: 'H' + id, away: 'A' + id, mlHome: -150, mlAway: 130, pMarket, pOurs, source: 'espn',
    result: homeWon == null ? null : homeWon ? { homeScore: 100, awayScore: 90 } : { homeScore: 90, awayScore: 100 }, ...o });
  const rows = [
    R('a', '2026-11-09', 0.6, 0.62, true), R('b', '2026-11-09', 0.6, 0.62, false), R('c', '2026-11-09', 0.6, 0.7, true),   // bet night: took a, left b, own pick c; c is 10 points off but pitch-3 hadn't started
    R('d', '2026-11-10', 0.6, 0.62, true),                                                                                  // sat out
    R('e', '2026-11-15', 0.6, 0.62, true),                                                                                  // not reported: left out
    R('f', '2026-11-15', 0.6, 0.62, true, { source: 'backfill' }), R('g', '2026-11-07', 0.6, 0.62, true),                   // backfilled, and before the tickets: never counted
    R('h', '2026-11-30', 0.4, 0.55, true, { mlHome: 130, mlAway: -150 }),                                                   // on pitch-3 and pitch-4: one recommended pick
    R('i', '2026-12-18', 0.6, 0.62, null),                                                                                  // bet, still open
  ];
  const p2 = (date, ...ids) => ({ date, ticket: { legs: ids.map(id => ({ type: 'ml', game: id, side: 'home', team: 'H' + id, odds: -150 })) } });
  const pitch2 = [p2('2026-11-07', 'g'), p2('2026-11-09', 'a', 'b'), p2('2026-11-10', 'd'), p2('2026-11-15', 'e'), p2('2026-12-18', 'i')];
  const leg = (id, side) => ({ gameId: id, team: (side === 'home' ? 'H' : 'A') + id, side, market: 'moneyline' });
  const bets = [{ date: '2026-11-09', loggedAt: '2026-11-09T20:00:00Z', legs: [leg('a', 'home'), { gameId: 'a', market: 'knower', hit: true }] }, { date: '2026-11-30', loggedAt: '2026-12-01T09:00:00Z', legs: [leg('h', 'home')] }];
  const legs = [leg('a', 'home'), leg('c', 'home'), leg('g', 'home'), leg('i', 'home')];
  const x = c.seasonChoices(rows, bets, legs, pitch2, [{ date: '2026-11-10', choice: 'sat out' }]);
  assert(x.you.n === 3 && x.you.won === 3 && x.you.open === 1, 'you: each moneyline once a night (a on a ticket and straight counts once), props left out, the open one waits');
  assert(x.recommended.n === 4 && x.recommended.won === 3 && x.every.n === 5 && x.every.won === 4, 'recommended: live tickets only, a pick on two tickets once; every: the model\'s pick in each recorded game');
  assert(x.took.n === 2 && x.took.won === 2 && x.turnedDown.n === 1 && x.turnedDown.won === 0 && x.satOut.n === 1 && x.own.n === 1, 'took, turned down, sat out and own picks');
  assert(x.took.n + x.turnedDown.n + x.satOut.n === x.recommended.n && x.took.n + x.own.n === x.you.n, 'the splits add up to their groups');
  assert(x.unreported.join() === '2026-11-15' && x.bet === 3 && x.satNights === 1, 'a night with no bet and no sat-out row is not reported and counts nowhere');
  assert(Math.abs(x.you.expected - 1.6) < 1e-9 && Math.abs(x.you.profit - (2 * 25 / 1.5 + 32.5)) < 0.01, 'every group is priced at the recorded DraftKings moneyline');
  assert(x.early.n === 1 && x.since.took.n === 0 && x.since.took.open === 1, 'only bets logged before tip are early; the test counts nights from Dec 17');
  // The real files: every sat-out night is a recorded night without a moneyline bet, listed once.
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/season/data/user-nights.js'), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  for (const f of ['user-bets', 'user-legs', 'pitch2-ledger']) vm.runInContext(fs.readFileSync(path.join(__dirname, `js/season/data/${f}.js`), 'utf8').replace(/^(const|let) /gm, 'var '), c);
  const N = c.SEASON_USER_NIGHTS, dates = new Set(c.SEASON_LEDGER.filter(r => r.source !== 'backfill').map(r => r.date)), bd = new Set(c.SEASON_USER_LEGS.map(l => l.date).concat(c.SEASON_USER_BETS.map(b => b.date)));
  assert(new Set(N.map(n => n.date)).size === N.length && N.every(n => n.choice === 'sat out' && n.said >= n.date && dates.has(n.date) && !bd.has(n.date)), 'user-nights.js: each sat-out night was recorded, has no bet, and is listed once');
  const html = c._pgChoices(c.SEASON_LEDGER);
  assert(html.includes('What the site recommended') && html.includes('You turned down') && !/undefined|NaN/.test(html), 'Profit shows the three groups and what you did with the recommended picks');
  assert(c.seasonChoices(rows, [], [], pitch2, []).nights.length === 0, 'nothing reported, nothing shown');
}

console.log('TEST 44: night-before prices (night.js, spec night-1)');
{
  const c = loadCtx(false, true), S = c.SEASON_NIGHT_SPEC;
  assert(S.version === 'night-1' && S.frozen === '2026-12-27' && S.window.from === 1200 && S.window.to === 600 && S.rules.map(r => `${r.id}:${r.gap}:${r.readAt}`).join() === 'fav2:0.02:150,upset8:0.08:50,road8:0.08:50', 'spec constants');
  const T = c.seasonNightTarget;
  assert(T('2026-12-28T01:00:00Z') === '2026-12-28' && T('2026-12-28T00:59:00Z') === null, '8:00 PM ET records tomorrow; 7:59 PM is outside');
  assert(T('2026-12-28T14:59:00Z') === '2026-12-28' && T('2026-12-28T15:00:00Z') === null, '9:59 AM ET records today; 10:00 AM is outside');
  assert(T('2027-01-01T03:00:00Z') === '2027-01-01' && T('2027-04-02T00:00:00Z') === '2027-04-02', 'the year turns over; daylight time moves the window');
  near(c.nightFair(-110, -110), 0.5, 1e-9, 'even prices are 50%');
  near(c.nightFair(-200, 170) + c.nightFair(170, -200), 1, 1e-9, 'both sides add to 1');
  assert(c.nightFair(300, -400) < c.noVigHomeProb(300, -400) && c.nightFair(null, 100) === null, 'the power method trims the longshot; a missing price is no price');
  const now = '2026-12-28T06:00:00Z', g = (id, tip) => ({ id, date: '2026-12-28', tip: tip || '2026-12-29T00:00Z', home: 'H' + id, away: 'A' + id });
  const pc = (h, a) => ({ book: 'DraftKings', mlHome: h, mlAway: a, open: { mlHome: h, mlAway: a } }), E = (id, p, h, a, n, tip) => c.buildNightEntry(g(id, tip), { pHome: p, report: 'R', engine: 'e' }, pc(h, a), now, n || 5);
  assert(E(1, 0.6, -150, 130).ours.pHome === 0.6 && E(1, 0.6, null, 130) === null && c.buildNightEntry(g(1), null, pc(-150, 130), now, 5) === null, 'a row needs both prices and our number');
  const rows = [], M = c.mergeNightEntries;
  assert(M(rows, [E(1, 0.6, -150, 130)], now).added === 1 && M(rows, [E(1, 0.9, -150, 130)], now).kept === 1 && rows[0].ours.pHome === 0.6, 'the first row stays');
  assert(M(rows, [E(2, 0.6, -150, 130)], '2026-12-28T20:00:00Z').outside === 1 && M(rows, [E(3, 0.6, -150, 130, 5, '2026-12-28T05:00Z')], now).late === 1 && rows.length === 1, 'outside the window or tipped: not written');
  // Rules: fair chance at −150/+130 is about 58% home.
  const B = (p, h, a) => c.nightBets(E(9, p, h, a)).map(b => `${b.rule} ${b.side}`).join();
  assert(B(0.62, -150, 130) === 'fav2 home' && B(0.59, -150, 130) === '', 'favourite: 2+ points higher only');
  assert(B(0.45, -150, 130) === 'upset8 away,road8 away' && B(0.52, -150, 130) === '', 'road upset pick fits two rules; 8 points short fits none');
  assert(B(0.30, 200, -240) === '' && B(0.52, 200, -240) === 'upset8 home' && B(0.45, 200, -240) === '', 'a home upset has to be our pick to win');
  assert(B(0.15, 200, -240) === 'fav2 away,road8 away' && B(0.24, 400, -550) === '', 'road favourite 8+ higher fits both');
  const led = [{ id: '1', result: { homeScore: 90, awayScore: 100 }, close: { mlHome: -130, mlAway: 110 } }];
  assert(c.settleNightRows(rows, [led, null]) === 1 && rows[0].result.awayScore === 100 && rows[0].close.pHome < rows[0].market.pHome && c.settleNightRows(rows, [led]) === 0, 'settled once, from either file');
  // Record: a home favourite that wins, one that loses, and an away upset that wins.
  const done = (e, h, a) => ({ ...e, result: { homeScore: h, awayScore: a }, close: { mlHome: -170, mlAway: 145, pHome: c.nightFair(-170, 145) } });
  const rec = c.seasonNightRecord([done(E(11, 0.65, -150, 130, 9), 100, 90), done(E(12, 0.65, -150, 130, 3), 90, 100), done(E(13, 0.45, -150, 130, 3), 90, 100), E(14, 0.65, -150, 130)]);
  const [F, U, D] = rec.rules;
  assert(rec.n === 3 && rec.open === 1 && rec.weight === null && rec.winners.ours === 2 && rec.winners.market === 1, 'games, open rows and winners');
  near(F.profit, 25 / 1.5 - 25, 0.01, 'favourites: one win at −150, one loss'); near(U.profit, 32.5, 1e-9, 'upset pick won at +130');
  assert(F.n === 2 && F.won === 1 && F.open === 1 && U.n === 1 && D.n === 1 && F.busy.n === 1 && F.quiet.n === 1 && F.move > 0 && U.move < 0, 'busy and quiet split; line movement is toward our side');
  const late = { ...E(15, 0.65, -150, 130), recordedAt: '2026-12-28T20:00:00Z' }, bad = { ...E(16, 0.65, -150, 130), spec: 'x' };
  assert(c.seasonNightRecord([late, bad]).open === 0, 'rows from outside the window or another spec are left out');
  // The weight: results drawn from a mix of the price and our number come back near the mix.
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, lg = p => Math.log(p / (1 - p)), many = [];
  for (let i = 0; i < 6000; i++) { const h = -110 - Math.floor(rnd() * 200), e = E('m' + i, 0.2 + 0.7 * rnd(), h, Math.max(100, -h - 10 - Math.floor(rnd() * 5))), m = lg(e.market.pHome), q = 1 / (1 + Math.exp(-(m + 0.5 * (lg(e.ours.pHome) - m)))); many.push(done(e, rnd() < q ? 2 : 0, 1)); }
  const w = c.seasonNightRecord(many).weight; assert(Math.abs(w.coef - 0.5) < 4 * w.se && w.se < 0.06, `planted weight 0.5 comes back (${w.coef} ± ${w.se})`);
  const L = c.SEASON_NIGHT_LEDGER;
  assert(new Set(L.map(r => r.id)).size === L.length && L.every(r => r.spec === 'night-1' && T(r.recordedAt) === r.date && new Date(r.recordedAt) < new Date(r.tip) && Math.abs(c.nightFair(r.market.mlHome, r.market.mlAway) - r.market.pHome) < 1e-4), 'every committed row is in the window, before tip, once');
  c.SEASON_NIGHT_LEDGER = [];
  assert(c.renderNightTab().includes('None yet') && c.renderNightTab().includes('Night-before prices'), 'the page opens with no rows');
  c.SEASON_NIGHT_LEDGER = [done(E(13, 0.45, -150, 130, 3), 90, 100), E(14, 0.65, -150, 130)]; const html = c.renderNightTab();
  assert(html.includes('Upset pick + Road team') && html.includes('+$32.50') && html.includes('Open') && !/undefined|NaN|null/.test(html), 'a bet on two rules shows once; open bets show');
}

console.log('TEST 45: night-before parlay (pitch5.js, spec pitch-5)');
{
  const c = loadCtx(false, true), S = c.SEASON_PITCH5_SPEC, P = c.pitch5Ticket;
  assert(S.version === 'pitch-5' && S.firstNight === '2026-12-27' && S.legs === 2 && S.rule === 'fav2' && S.readAt === 50 && S.extendTo === 150, 'spec constants');
  const d = '2026-12-28', at = '2026-12-28T06:00:00Z';
  const E = (id, p, h, a, o) => ({ ...c.buildNightEntry({ id, date: d, tip: '2026-12-29T00:00Z', home: 'H' + id, away: 'A' + id }, { pHome: p }, { mlHome: h, mlAway: a, open: null }, at, 9), ...o });
  // Three favourites qualify; the two likeliest are 1 (80%) and 3 (away, 72%). 4 is a favourite we rate lower, 5 an upset pick.
  const rows = [E('1', 0.80, -250, 205), E('2', 0.66, -150, 130), E('3', 0.28, 170, -200), E('4', 0.60, -250, 205), E('5', 0.60, 130, -150)];
  const t = P(rows, d, [{ id: '1', date: d, mlHome: -300, mlAway: 240 }, { id: '3', date: d, mlHome: 180, mlAway: -220 }]);
  assert(t.status === 'pitched' && t.legs.map(l => l.team).join() === 'H1,A3', 'the two likeliest favourites rated 2+ higher');
  assert(t.odds === c.parlayAmerican(1.4 * 1.5) && t.later === c.parlayAmerican((4 / 3) * (1 + 1 / 2.2)) && t.hit === null, 'priced at the night before; the midday price is only carried along');
  near(t.pModel, 0.8 * 0.72, 1e-4, 'our chance is the product');
  assert(P(rows, d, [{ id: '1', date: d, source: 'backfill', mlHome: -300, mlAway: 240 }]).later === null, 'a backfilled price is never a midday price');
  assert(P(rows.concat(E('6', 0.95, -400, 310, { recordedAt: '2026-12-28T09:00:00Z' })), d).legs.map(l => l.team).join() === 'H1,A3', 'a row added by a later run cannot change the parlay');
  assert(P(rows.slice(0, 1), d).status === 'none' && P(rows.slice(3), d).reason.startsWith('no favourite') && P([], d).reason.includes('no night-before'), 'fewer than two: no parlay, with the reason');
  assert(P([E('1', 0.8, -250, 205, { recordedAt: '2026-12-28T18:00:00Z' }), E('2', 0.66, -150, 130, { recordedAt: '2026-12-28T18:00:00Z' })], d).status === 'none', 'rows from outside the window never make a parlay');
  const fin = (id, h, a) => { rows.find(r => r.id === id).result = { homeScore: h, awayScore: a }; };
  fin('1', 100, 90); assert(P(rows, d).hit === null, 'one leg won, one open: open');
  fin('3', 90, 100); const s = c.seasonPitch5Summary(rows, [{ id: '1', date: d, mlHome: -300, mlAway: 240 }, { id: '3', date: d, mlHome: 180, mlAway: -220 }]);
  assert(s.n === 1 && s.won === 1 && Math.abs(s.profit - 27.5) < 0.01 && s.compare.n === 1 && s.compare.later < s.compare.night && s.read === '1 of 50 graded parlays', 'a win pays 1.4 × 1.5 on $25; the midday price paid less');
  fin('3', 100, 90); assert(c.seasonPitch5Summary(rows, []).profit === -25 && c.seasonPitch5Summary(rows, []).compare.n === 0, 'one leg lost: lost');
  c.SEASON_NIGHT_LEDGER = rows; const html = c._pgParlay(d) + c.renderNightTab();
  assert(html.includes('H1 to win') && html.includes('LOST') && html.includes('H1 + A3') && !/undefined|NaN|null/.test(html), 'the Today card and the record page show it');
  c.SEASON_NIGHT_LEDGER = []; assert(c._pgParlay(d).includes('no night-before prices were saved'), 'no rows: the card says why');
  c.seasonTodayIso = () => '2026-12-28'; c.SEASON_NIGHT_LEDGER = rows; assert(c._pgParlay('2026-12-27').includes('Parlay — ' + c.seasonFmtDay(d)), "today's parlay shows before today's slate is recorded");
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
