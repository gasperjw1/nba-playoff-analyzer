// ============================================================
// SEASON PAGES — the three main views: Today, Profit, Models vs market
// ============================================================
// Today: the night's model upset calls (pitch-4, the one recommended record) and every game in one
// table; the older tickets are recorded but shown under Research → Older tickets.
// Profit: pitch-4's record from Nov 29, call by call, the user's own bets on their own track, and
// their choices against the site's (choices-1).
// Older tickets (Research): all25-1, $25 on every parlay and leg of pitch-1/2/3 since Nov 8.
// Night-before prices (Research): night-1, our number beside DraftKings' price the evening before.
// Models vs market: every model against DraftKings' close on settled games.
// Everything else lives under Research (ui.js). Never a stake size.
//
// Uses (globals): seasonState, loadSeasonLedger, buildPitches, buildFavouritesTicket, pitch3Tonight,
// projectSeasonGame, seasonCleanSlate, seasonTrustCheck, seasonTrustRecord, SEASON_TRUST, _noVigHome,
// seasonAll25Summary, SEASON_ALL25_SPEC, seasonFlatSummary, seasonScoreboard, seasonCalibration,
// seasonWeekly, seasonCloseHome, parlayFmtOdds, seasonFmtDay, seasonFmtTime, seasonTodayIso, pitch4Tonight,
// pitch4Call, seasonPitch4Summary, _p4Record, SEASON_PITCH4_SPEC, SEASON_USER_BETS, SEASON_USER_LEGS,
// seasonChoices, SEASON_CHOICES_SPEC, SEASON_USER_NIGHTS, seasonNightRecord, SEASON_NIGHT_SPEC, SEASON_NIGHT_LEDGER,
// pitch5Ticket, seasonPitch5Summary, SEASON_PITCH5_SPEC.
// ============================================================

const _pgPct = (p) => (p == null ? '—' : `${(p * 100).toFixed(1)}%`);
const _pgOdds = (a) => (a == null ? '—' : typeof parlayFmtOdds === 'function' ? parlayFmtOdds(a) : (a > 0 ? '+' : '') + a);
const _pgMoney = (x) => `<span class="${x > 0 ? 'pos' : x < 0 ? 'neg' : ''}">${x >= 0 ? '+' : '−'}$${Math.abs(x).toFixed(2)}</span>`;
const _pgRoi = (r) => (r == null ? '—' : `${r >= 0 ? '+' : '−'}${Math.abs(r * 100).toFixed(1)}%`);
const _pgDay = (d) => (typeof seasonFmtDay === 'function' ? seasonFmtDay(d) : d);
const _pgDayLink = (d) => `<a href="#results/${d}" onclick="seasonState.tab='results';seasonResultsMode('live');seasonResultsGo('${d}');return false;">${_pgDay(d)}</a>`;

// ---------- Today ----------

// The night's rows: the recorded ledger rows for the slate's date, or preview rows built from the slate
// the way the daily record builds them (pOurs on the feed's ratings, trust on the 2025-26 picks engine).
function seasonTodayRows(slate) {
  const recorded = (typeof loadSeasonLedger === 'function' ? loadSeasonLedger() : []).filter(r => r.date === slate.date);
  if (recorded.length) return { rows: recorded, recorded: true };
  const clean = typeof seasonCleanSlate === 'function' ? seasonCleanSlate(slate) : null;
  const rows = slate.games.map(g => {
    const m = g.market || {}, proj = projectSeasonGame(g, slate), pc = clean ? projectSeasonGame(g, clean) : null;
    const ok = typeof m.mlHome === 'number' && typeof m.mlAway === 'number';
    return { id: String(g.id), date: slate.date, tip: g.tip, home: g.home, away: g.away, pOurs: proj.pHome, pOursClean: pc ? pc.pHome : null,
      pMarket: ok ? _noVigHome(m.mlHome, m.mlAway) : null, mlHome: m.mlHome, mlAway: m.mlAway, spreadHome: m.spreadHome, book: m.book || 'DraftKings',
      trust: ok && pc && typeof seasonTrustCheck === 'function' ? seasonTrustCheck(pc, m) : null };
  });
  return { rows, recorded: false };
}

// A trust rule's warning with its live record, e.g. "Roster changes rule — 2 of 7 live".
function seasonRuleNote(ruleId, record) {
  if (!ruleId || typeof SEASON_TRUST === 'undefined') return '';
  const rule = SEASON_TRUST.rules.find(r => r.id === ruleId), g = record && record[ruleId];
  if (!rule) return '';
  if (rule.avoid) return `<span class="pg-warn">AVOID — ${rule.label.toLowerCase()} drive the gap; those have lost</span>`;
  return `<span class="pg-warn">${rule.label} rule${g && g.n ? ` — ${g.won} of ${g.n} live` : ''}</span>`;
}

function _pgTicket(title, t, sub) {
  if (!t || t.status !== 'pitched') return `<div class="pg-ticket muted"><div class="pg-ticket-h"><b>${title}</b></div><div>No ticket tonight${t && t.reason ? `: ${t.reason}` : ''}.</div></div>`;
  const res = t.result ? ` · <b class="${t.result.outcome === 'win' ? 'pos' : t.result.outcome === 'loss' ? 'neg' : ''}">${t.result.outcome === 'win' ? 'WON' : t.result.outcome === 'loss' ? 'LOST' : 'VOID'}</b>` : '';
  const mark = (l) => !l.result ? '' : l.result.outcome === 'hit' ? ' <span class="pos">✓</span>' : l.result.outcome === 'miss' ? ' <span class="neg">✗</span>' : ' <span class="muted">void</span>';
  const legs = t.legs.map(l => `<li><b>${l.type === 'prop' ? `${l.name} over ${l.line} PRA` : `${l.team} to win ${_pgOdds(l.odds)}`}</b>${mark(l)}
    <span class="muted">${l.matchup || `${l.team} vs ${l.opp}`} · ${l.type === 'prop' ? `projection ${l.mean.toFixed(1)}, ${l.min.toFixed(0)} min · ${_pgPct(l.p)}` : `ours ${_pgPct(l.pModel != null ? l.pModel : l.pEngine)} · market ${_pgPct(l.pMarket != null ? l.pMarket : l.pNoVig)}`}</span></li>`).join('');
  const price = t.price != null ? `price ${_pgOdds(t.price)}` : t.fairAmerican != null ? `fair ${_pgOdds(t.fairAmerican)} (check your book's price)` : '';
  return `<div class="pg-ticket"><div class="pg-ticket-h"><b>${title}</b>${t.label ? ` <span class="res-tag">${t.label}</span>` : ''}</div>
    <ul class="pg-legs">${legs}</ul><div class="pg-ticket-f">Chance ${_pgPct(t.p)} · ${price}${res}</div>${sub ? `<div class="muted pg-small">${sub}</div>` : ''}</div>`;
}

// The night-before parlay (pitch-5). It is made before the day's slate is recorded, so it shows for today as
// soon as the night-before rows exist, even while the page still holds an earlier slate.
function _pgParlay(slateDate) {
  const night = typeof SEASON_NIGHT_LEDGER !== 'undefined' ? SEASON_NIGHT_LEDGER : [], today = typeof seasonTodayIso === 'function' ? seasonTodayIso() : slateDate;
  const date = night.some(r => r.date === today) ? today : slateDate, t = pitch5Ticket(night, date, loadSeasonLedger());
  const mark = (h) => (h == null ? '' : h ? ' <span class="pos">✓</span>' : ' <span class="neg">✗</span>');
  const body = t.status === 'pitched' ? `<ul class="pg-legs">${t.legs.map(l => `<li><b>${l.team} to win ${_pgOdds(l.odds)}</b>${mark(l.hit)}
      <span class="muted">${l.matchup} · ours ${_pgPct(l.p)} · market ${_pgPct(l.pMarket)}${_flatMl(l.later) && l.later !== l.odds ? ` · ${_pgOdds(l.later)} at the daily run` : ''}</span></li>`).join('')}</ul>
    <div class="pg-ticket-f">Pays ${_pgOdds(t.odds)} · our chance ${_pgPct(t.pModel)} · market ${_pgPct(t.pMarket)}${t.later != null && t.later !== t.odds ? ` · ${_pgOdds(t.later)} at the daily run` : ''}${t.hit == null ? '' : ` · <b class="${t.hit ? 'pos' : 'neg'}">${t.hit ? 'WON' : 'LOST'}</b>`}</div>`
    : `<div class="muted">No parlay: ${t.reason}.</div>`;
  return `<div class="pg-ticket"><div class="pg-ticket-h"><b>Parlay — ${_pgDay(date)}</b> <span class="res-tag replay">pitch-5</span> <span class="muted">the two likeliest favourites we rate 2+ points above the market</span></div>
    ${body}<div class="muted pg-small">Built from the night-before price. In past seasons the advantage shrank as the price moved, so if your odds are clearly worse than these, most of the reason for the bet is gone. Not proven to make money.</div></div>`;
}

function renderTodayTab() {
  const s = seasonState.slate;
  if (!s || !s.games.length) return `<div class="home-empty">No games on this slate.</div>`;
  const now = Date.now(), stale = typeof seasonTodayIso === 'function' && s.date !== seasonTodayIso();
  const p1 = (typeof SEASON_PITCH_LEDGER !== 'undefined' ? SEASON_PITCH_LEDGER : []).find(r => r.date === s.date);
  // A slate from an earlier day that the daily run never recorded has nothing left to bet: say so plainly
  // instead of mixing tipped games into a preview.
  if (stale && s.date < seasonTodayIso() && !p1) {
    return `<div class="ledger pg"><div class="pg-head"><h2>Today's bets</h2></div>
      <div class="pg-note"><b>Today's slate isn't loaded yet.</b> The site still holds ${_pgDay(s.date)}'s slate, which was never recorded. Run <code>./season-daily.sh</code> to fetch and record today — if NB.AI hasn't refreshed, it switches to the ESPN slate automatically from 5 PM ET. Then commit the data files and this page shows tonight's tickets.</div>
      <div class="pg-tickets">${_pgParlay(s.date)}</div>
      <p class="muted">Meanwhile: <a href="#profit" onclick="seasonSetTab('profit');return false;">Profit</a> has the running total, <a href="#models" onclick="seasonSetTab('models');return false;">Models vs market</a> the scoreboard.</p></div>`;
  }
  const { rows, recorded } = seasonTodayRows(s);
  const trustRec = typeof seasonTrustRecord === 'function' ? seasonTrustRecord(loadSeasonLedger()) : {};
  const p4 = typeof pitch4Tonight === 'function' ? pitch4Tonight(rows, s.date) : { calls: [], shadow: [] };
  const upsets = `<div class="pg-ticket pg-main"><div class="pg-ticket-h"><b>Model upsets</b> <span class="res-tag replay">pitch-4</span> <span class="muted">our model makes the underdog the favourite by 8+ points</span></div>
    ${p4.calls.length ? `<ul class="pg-legs">${p4.calls.map(c => `<li><b>${c.team} to win ${_pgOdds(c.odds)}</b> ${c.avoid ? '<span class="pg-warn">AVOID-flagged: bet and tracked anyway</span>' : c.rule ? seasonRuleNote(c.rule, trustRec) : ''}
      <span class="muted">${c.matchup} · ours ${_pgPct(c.pModel)} · market ${_pgPct(c.pMarket)} · gap ${(c.gap * 100).toFixed(0)} pts</span></li>`).join('')}</ul>`
      : '<div class="muted">No upset call tonight — most nights have none.</div>'}
    <div class="muted pg-small">$25 straight on each, at the recorded price. Tracked from Nov 29 and read at 100 calls; 11 past seasons of the engine's ratings alone showed no edge, so this tests the injury-aware live model. ${p4.shadow.length ? `2025-26-ratings shadow: ${p4.shadow.map(c => c.team).join(', ')}.` : ''}</div></div>`;
  const games = rows.slice().sort((a, b) => String(a.tip).localeCompare(String(b.tip))).map(r => {
    const pm = r.pMarket, po = r.pOursReport != null ? r.pOursReport : r.pOurs, homeFav = pm != null ? pm >= 0.5 : po >= 0.5;
    const fav = homeFav ? r.home : r.away, favP = (p) => (p == null ? null : homeFav ? p : 1 - p), odds = homeFav ? r.mlHome : r.mlAway;
    const gap = po != null && pm != null ? po - pm : null, agrees = po == null || (po >= 0.5) === homeFav;
    const tipped = r.tip && Date.parse(r.tip) <= now;
    const flag = r.trust && r.trust.rule ? seasonRuleNote(r.trust.rule, trustRec) : gap != null && Math.abs(gap) >= 0.05 ? `<span class="pg-warn">model ${gap > 0 ? r.home : r.away} by ${(Math.abs(gap) * 100).toFixed(0)} pts</span>` : '';
    const both = r.pOursReport != null && r.pOurs != null && Math.abs(r.pOursReport - r.pOurs) >= 0.01 ? ` <span class="muted">(feed only ${_pgPct(favP(r.pOurs))})</span>` : '';
    return `<tr${tipped ? ' class="muted"' : ''}><td>${r.away} @ ${r.home}<div class="muted pg-small">${r.tip ? seasonFmtTime(r.tip) : ''}${tipped ? ' · tipped' : ''}</div></td>
      <td><b>${fav}</b> ${_pgOdds(odds)}</td><td class="num">${_pgPct(favP(pm))}</td><td class="num">${_pgPct(favP(po))}${both}${agrees ? '' : ' <span class="pg-warn">disagrees</span>'}</td><td>${flag}</td></tr>`;
  }).join('');
  return `<div class="ledger pg">
    <div class="pg-head"><h2>Today's bets — ${_pgDay(s.date)}</h2>
      <p class="muted">${p1 ? `Recorded ${p1.recordedAt ? seasonFmtTime(p1.recordedAt) : ''} by the daily run.` : '<span class="warn">Preview from the current slate — the daily run hasn\'t recorded tonight yet.</span>'}${stale ? ` <span class="warn">This slate is ${_pgDay(s.date)}, not today — run your daily routine.</span>` : ''}
      From the frozen rules; no proven edge, never a stake size. Before placing anything, run the hour-before odds pull: it checks prices against Pinnacle's fair line and names the better of FanDuel and DraftKings.</p></div>
    <div class="pg-tickets">${upsets}${_pgParlay(s.date)}</div>
    <p class="muted pg-small">The older tickets (floor, favourites, edge and pitch-3 picks) still record every night for their own records: <a href="#tickets" onclick="seasonSetTab('tickets');return false;">Research → Older tickets</a>.</p>
    <h3>Every game</h3>
    <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Game</th><th>Market favourite</th><th class="num">Market</th><th class="num">Our model${recorded ? '' : ' <span class="muted">(preview)</span>'}</th><th>Notes</th></tr>${games}</table></div>
    <p class="muted pg-small">Market = DraftKings' no-vig chance. Our model uses the official injury report when the daily run recorded it (the feed-only number shows beside it when they differ). Season so far, our model is level with the closing line, not ahead of it — see Models vs market.</p>
  </div>`;
}

// Tonight's older tickets (pitch-1 floor and edge, pitch-2 favourites, pitch-3 picks): recorded when the
// daily run has recorded them, else a preview. Shown on Research → Older tickets.
function _pgOlderTonight(s) {
  if (!s || !s.games.length) return '';
  const now = Date.now();
  const p1 = (typeof SEASON_PITCH_LEDGER !== 'undefined' ? SEASON_PITCH_LEDGER : []).find(r => r.date === s.date);
  const p2 = (typeof SEASON_PITCH2_LEDGER !== 'undefined' ? SEASON_PITCH2_LEDGER : []).find(r => r.date === s.date);
  if (!p1 && typeof seasonTodayIso === 'function' && s.date < seasonTodayIso()) return '';
  const pitch = p1 || buildPitches(s, { now }), fav = p2 ? p2.ticket : buildFavouritesTicket(s, now);
  const { rows } = seasonTodayRows(s), p3 = pitch3Tonight(rows, s.date);
  const trustRec = typeof seasonTrustRecord === 'function' ? seasonTrustRecord(loadSeasonLedger()) : {};
  const floor = pitch.tickets.find(t => t.recipe === 'floor'), edge = pitch.tickets.find(t => t.recipe === 'edge');
  const straights = p3.legs.length ? `<div class="pg-ticket"><div class="pg-ticket-h"><b>Single picks</b> <span class="muted">model 5+ points off the market (pitch-3)</span></div><ul class="pg-legs">${p3.legs.map(l => {
    const r = rows.find(x => String(x.id) === String(l.gameId));
    return `<li><b>${l.team} to win ${_pgOdds(l.odds)}</b> <span class="muted">${l.matchup} · ours ${_pgPct(l.pModel)} · market ${_pgPct(l.pMarket)}</span> ${r && r.trust ? seasonRuleNote(r.trust.rule, trustRec) : ''}</li>`; }).join('')}</ul>
    ${p3.pair ? `<div class="pg-ticket-f">Pair: ${p3.pair.legs.map(l => l.team).join(' + ')} ${_pgOdds(p3.pair.odds)}</div>` : ''}</div>` : '';
  return `<h3>Tonight's older tickets — ${_pgDay(s.date)}</h3>
    <p class="muted pg-small">${p1 ? 'Recorded by the daily run.' : 'Preview from the current slate.'} Kept running so their records stay complete; not the main bets. Player props are left to the ball-knower work.</p>
    <div class="pg-tickets">
      ${_pgTicket('Floor ticket', floor, 'Three props at the model\'s 90% line. Calibrated so far; FanDuel rarely offers these exact lines.')}
      ${_pgTicket('Favourites ticket', fav, fav && fav.label === 'safe' ? 'All three legs 75%+ by the market. It still pays the book\'s margin on every leg.' : 'Not all three legs reach 75% by the market.')}
      ${edge && edge.status === 'pitched' ? _pgTicket('Edge ticket', edge, 'Moneylines 8+ points off the market — an experiment; no edge against the closing line so far.') : ''}
      ${straights}
    </div>`;
}

// ---------- Profit ----------

// One series: the running profit over recorded nights, zero line, native hover titles per night.
function _pgRunningChart(perNight) {
  const pts = perNight.filter(n => n.running != null);
  if (pts.length < 2) return '';
  const W = 640, H = 200, L = 52, R = 12, T = 12, B = 28;
  const ys = pts.map(n => n.running).concat(0), lo = Math.min(...ys), hi = Math.max(...ys), pad = (hi - lo) * 0.1 || 10;
  const y0 = lo - pad, y1 = hi + pad, x = (i) => L + (i * (W - L - R)) / (pts.length - 1), y = (v) => T + ((y1 - v) * (H - T - B)) / (y1 - y0);
  const path = pts.map((n, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(n.running).toFixed(1)}`).join(' ');
  const ticks = [y0 + pad, (y0 + y1) / 2, y1 - pad].map(v => Math.round(v / 10) * 10);
  const col = (W - L - R) / (pts.length - 1);
  return `<svg class="pg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Running profit by night">
    ${[...new Set(ticks)].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="pg-grid"/><text x="${L - 6}" y="${(y(v) + 4).toFixed(1)}" class="pg-axis" text-anchor="end">${v < 0 ? '−' : ''}$${Math.abs(v)}</text>`).join('')}
    <line x1="${L}" x2="${W - R}" y1="${y(0).toFixed(1)}" y2="${y(0).toFixed(1)}" class="pg-zero"/>
    <path d="${path}" class="pg-line"/>
    ${pts.map((n, i) => `<g class="pg-pt"><rect x="${(x(i) - col / 2).toFixed(1)}" y="${T}" width="${col.toFixed(1)}" height="${H - T - B}" fill="transparent"><title>${_pgDay(n.date)}: night ${n.profit >= 0 ? '+' : '−'}$${Math.abs(n.profit).toFixed(2)}, running ${n.running >= 0 ? '+' : '−'}$${Math.abs(n.running).toFixed(2)}</title></rect><circle cx="${x(i).toFixed(1)}" cy="${y(n.running).toFixed(1)}" r="4"/></g>`).join('')}
    <text x="${L}" y="${H - 8}" class="pg-axis">${_pgDay(pts[0].date)}</text><text x="${W - R}" y="${H - 8}" class="pg-axis" text-anchor="end">${_pgDay(pts[pts.length - 1].date)}</text>
  </svg>`;
}

// The main record: pitch-4's model upset calls from Nov 29 (recorded before tip, $25 straight at the
// recorded price), call by call, then the user's own bets on their own track. Display only.
function renderProfitTab() {
  const rows = loadSeasonLedger(), P4 = SEASON_PITCH4_SPEC, sum = seasonPitch4Summary(rows), A = sum.all;
  const pre = _p4Record(rows.filter(r => r.date < P4.firstNight && r.source !== 'backfill').map(r => pitch4Call(r)).filter(Boolean));
  const calls = sum.calls.slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  let run = 0;
  const perNight = [...new Set(calls.map(c => c.date))].map(d => {
    const g = calls.filter(c => c.date === d && c.hit != null);
    if (!g.length) return null;
    const profit = +g.reduce((s, c) => s + flatProfit(c.odds, c.hit, P4.stake), 0).toFixed(2);
    run += profit;
    return { date: d, profit, running: +run.toFixed(2) };
  }).filter(Boolean);
  const res = (h) => (h == null ? '<span class="pg-res open">Open</span>' : h ? '<span class="pg-res won">Won</span>' : '<span class="pg-res lost">Lost</span>');
  const move = (c) => (c.pClose == null ? '—' : `${c.pClose >= c.pMarket ? '+' : '−'}${Math.abs((c.pClose - c.pMarket) * 100).toFixed(1)} pts`);
  const callRows = calls.slice().reverse().map(c => `<tr><td>${_pgDayLink(c.date)}</td><td><b>${c.team} to win</b>${c.avoid ? ' <span class="pg-warn">AVOID</span>' : ''}<div class="muted pg-small">${c.matchup} · ours ${_pgPct(c.pModel)} · market ${_pgPct(c.pMarket)}</div></td>
    <td class="num">${_pgOdds(c.odds)}</td><td class="num">${move(c)}</td><td>${res(c.hit)}</td><td class="num">${c.hit == null ? '—' : _pgMoney(+flatProfit(c.odds, c.hit, P4.stake).toFixed(2))}</td></tr>`).join('');
  const split = (t) => (t.n ? `${t.won} of ${t.n} won` : 'none yet');
  const older = typeof seasonAll25Summary === 'function' ? seasonAll25Summary(rows, typeof SEASON_PITCH_LEDGER !== 'undefined' ? SEASON_PITCH_LEDGER : [],
    typeof SEASON_PITCH2_LEDGER !== 'undefined' ? SEASON_PITCH2_LEDGER : [], null).live.all : null;
  return `<div class="ledger pg">
    <div class="pg-hero"><div class="pg-hero-t">Model upsets — $${P4.stake} on each call since ${_pgDay(P4.firstNight)}</div>
      <div class="pg-hero-v">${A.n ? _pgMoney(A.profit) : '—'}</div>
      <div class="pg-hero-s">${A.n ? `${A.won} of ${A.n} won · the market expected ${A.expected} · $${A.staked} staked` : 'no graded calls yet'}${A.open ? ` · ${A.open} open` : ''} · ${sum.read}</div></div>
    ${_pgRunningChart(perNight)}
    <div class="pg-note"><b>Read this before the number.</b> A call is a game where our model, with the official injury report, makes the market's underdog the favourite by 8+ points; $${P4.stake} goes on that team at the price recorded before tip. The rule was set after a hot run, so those earlier calls don't count: on the recorded nights before ${_pgDay(P4.firstNight)} it went ${pre.won} of ${pre.n} (the market expected ${pre.expected}), ${_pgMoney(pre.profit)}. Eleven past seasons of the engine's ratings alone found nothing in these calls, so this tests the injury-aware live model. It is read at ${P4.readAt} calls: keep at z ≥ 2 with a profit, retire at z ≤ 0. Until then the number is mostly luck, and nothing here is a recommendation.</div>
    <h3>Every call</h3>
    ${calls.length ? `<div style="overflow-x:auto"><table class="parlay-legs pg-bets"><tr><th>Night</th><th>Bet</th><th class="num">Odds</th><th class="num">Line moved</th><th>Result</th><th class="num">Profit</th></tr>${callRows}</table></div>` : '<p class="muted">No calls yet — most nights have none.</p>'}
    <p class="muted pg-small">Line moved = DraftKings' closing chance for the team minus the recorded one (a positive number means the market moved toward our call). AVOID-flagged calls are bet and tracked anyway: ${split(sum.avoid)}. The same rule on 2025-26 ratings (shadow, never bet): ${split(sum.shadow)}. Spec ${P4.version}; never a stake size.</p>
    ${_pgUserBets(rows)}
    ${_pgChoices(rows)}
    <p class="muted pg-small">The older tickets (floor, favourites, edge, pitch-3) still record nightly${older && older.n ? `: $25 on every parlay and leg since Nov 8 is ${_pgMoney(older.profit)} on $${older.staked}` : ''}. Their full record and day-by-day list: <a href="#tickets" onclick="seasonSetTab('tickets');return false;">Research → Older tickets</a>.</p>
  </div>`;
}

// The user's own bets, kept apart from the model's record: tickets from user-bets.js and straights from
// user-legs.js, each shown at $25 (stakes weren't logged) at the price recorded for it. Open legs are graded
// from the ledger's finals. Their legs are compared with the market's and our model's chances.
function seasonUserBetsSummary(rows, bets, legsIn) {
  const byId = new Map((rows || []).map(r => [String(r.id), r]));
  const legHit = (l) => {
    if (l.hit === true || l.hit === false) return l.hit;
    const r = byId.get(String(l.gameId));
    if (!r || !r.result || r.result.homeScore == null) return null;
    return l.side === 'home' ? r.result.homeScore > r.result.awayScore : r.result.awayScore > r.result.homeScore;
  };
  const book = (b) => (/^FanDuel/i.test(b.oddsSource || '') ? 'FanDuel' : 'DraftKings');
  const tickets = (bets || []).map(b => {
    const hits = b.legs.map(legHit), out = b.result && b.result.outcome ? b.result.outcome : hits.some(h => h === false) ? 'loss' : hits.every(h => h === true) ? 'win' : null;
    return { kind: 'parlay', date: b.date, legs: b.legs.map((l, i) => ({ team: l.label || l.team, hit: hits[i] })), odds: b.americanOdds, book: book(b), hit: out === 'win' ? true : out === 'loss' ? false : null, void: out === 'void',
      // Cashed out: neither won nor lost. Its money is known only when the stake is.
      cash: out === 'cashout' ? b.result.cashOut : null, cashProfit: out === 'cashout' && b.stake ? +(25 * (b.result.cashOut / b.stake - 1)).toFixed(2) : null };
  });
  const straights = (legsIn || []).filter(l => l.straight).map(l => ({ kind: 'straight', date: l.date, legs: [{ team: l.team, hit: legHit(l) }], odds: l.odds, book: l.book || 'FanDuel', hit: legHit(l), void: false }));
  const tally = (list) => { const g = list.filter(b => b.hit != null && !b.void && _flatMl(b.odds)), cashed = list.filter(b => b.cash != null), paid = cashed.filter(b => b.cashProfit != null);
    return { n: g.length, won: g.filter(b => b.hit).length, open: list.filter(b => b.hit == null && !b.void && b.cash == null).length, cashed: cashed.length, staked: (g.length + paid.length) * 25,
      profit: +(g.reduce((s, b) => s + flatProfit(b.odds, b.hit, 25), 0) + paid.reduce((s, b) => s + b.cashProfit, 0)).toFixed(2) }; };
  const seen = new Set(), legs = { n: 0, won: 0, market: 0, ours: 0 };
  for (const b of bets || []) for (const l of b.legs) {
    const k = `${b.date}|${l.gameId}|${l.side}`, h = legHit(l);
    if (seen.has(k) || h == null || l.pMarket == null || l.pOurs == null) continue;
    seen.add(k); legs.n++; legs.won += h ? 1 : 0; legs.market += l.pMarket; legs.ours += l.pOurs;
  }
  legs.market = +legs.market.toFixed(1); legs.ours = +legs.ours.toFixed(1);
  const all = tickets.concat(straights).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.kind === b.kind ? 0 : a.kind === 'parlay' ? -1 : 1));
  return { tickets: tally(tickets), straights: tally(straights), legs, all };
}

function _pgUserBets(rows) {
  const bets = typeof SEASON_USER_BETS !== 'undefined' ? SEASON_USER_BETS : [], ul = typeof SEASON_USER_LEGS !== 'undefined' ? SEASON_USER_LEGS : [];
  if (!bets.length && !ul.some(l => l.straight)) return '';
  const u = seasonUserBetsSummary(rows, bets, ul), T = u.tickets, St = u.straights, L = u.legs;
  const mark = (h) => (h == null ? '' : h ? ' <span class="pos">✓</span>' : ' <span class="neg">✗</span>');
  const res = (b) => (b.cash != null ? '<span class="pg-res">Cashed</span>' : b.void ? '<span class="pg-res">Void</span>' : b.hit == null ? '<span class="pg-res open">Open</span>' : b.hit ? '<span class="pg-res won">Won</span>' : '<span class="pg-res lost">Lost</span>');
  const list = u.all.map(b => `<tr><td>${_pgDay(b.date)}</td><td>${b.kind === 'parlay' ? b.legs.map(l => `${l.team}${mark(l.hit)}`).join(' + ') : `${b.legs[0].team} to win`}</td>
    <td class="muted">${b.kind === 'parlay' ? `Parlay · ${b.legs.length} legs` : 'Straight'}</td><td class="num">${_pgOdds(b.odds)}</td><td class="muted">${b.book}</td><td>${res(b)}</td>
    <td class="num">${b.cashProfit != null ? _pgMoney(b.cashProfit) : b.cash != null ? `$${b.cash.toFixed(2)} back` : b.hit == null || b.void ? '—' : _pgMoney(+flatProfit(b.odds, b.hit, 25).toFixed(2))}</td></tr>`).join('');
  const tile = (t, label, n) => `<div class="score-tile"><div class="t">${label}</div><div class="v">${t.n ? _pgMoney(t.profit) : '—'}</div><div class="s">${t.n ? `${t.won} of ${t.n} won · $${t.staked} at $25 each` : 'none graded'}${t.open ? ` · ${t.open} open` : ''}${t.cashed ? ` · ${t.cashed} cashed out` : ''}</div></div>`;
  return `<h3>Your bets <span class="res-tag">your own track</span></h3>
    <p class="muted">The bets you placed, kept out of the model's record: they mix your judgement with the site's picks, so they answer a different question — whether your picks beat the price. You didn't log stakes, so each is shown at $25 like the model's calls.</p>
    <div class="scorecard">${tile(T, 'Your parlays')}${tile(St, 'Your straight bets')}
      <div class="score-tile"><div class="t">Your legs against the price</div><div class="v">${L.n ? `${L.won} of ${L.n}` : '—'}</div><div class="s">${L.n ? `the market expected ${L.market}, our model ${L.ours}` : 'no graded legs yet'} · each leg once a night</div></div></div>
    <details class="pg-details"><summary>Every bet you logged (${u.all.length})</summary>
      <div style="overflow-x:auto"><table class="parlay-legs pg-bets"><tr><th>Night</th><th>Bet</th><th>Kind</th><th class="num">Odds</th><th>Price from</th><th>Result</th><th class="num">At $25</th></tr>${list}</table></div>
      <p class="muted pg-small">Prices: FanDuel where you gave the price you took; DraftKings (the close, or our record that day) where you didn't. Straight bets come from the legs you said you also bet on their own. A cashed-out ticket counts as neither won nor lost, and its money counts only when you gave the stake.</p></details>`;
}

// Your choices: what you bet vs what the tickets recommended vs every recorded game, then the
// recommended picks split by what you did with them (choices.js). Display only.
function _pgChoices(rows) {
  if (typeof seasonChoices !== 'function') return '';
  const or = (f) => { try { return f() || []; } catch (e) { return []; } };
  const c = seasonChoices(rows, or(() => SEASON_USER_BETS), or(() => SEASON_USER_LEGS), or(() => SEASON_PITCH2_LEDGER), or(() => SEASON_USER_NIGHTS));
  if (!c.you.n) return '';
  const S = SEASON_CHOICES_SPEC;
  const line = (label, sub, t) => `<tr><td><b>${label}</b><div class="muted pg-small">${sub}</div></td><td class="num">${t.n ? `${t.won} of ${t.n}` : '—'}</td><td class="num">${t.n ? t.expected.toFixed(1) : '—'}</td><td class="num">${t.n ? `${_pgMoney(t.profit)}<div class="muted pg-small">${_pgRoi(t.roi)}</div>` : '—'}</td></tr>`;
  const head = (label) => `<tr><th style="white-space:normal">${label}</th><th class="num">Won</th><th class="num">Expected</th><th class="num">$${S.stake} each</th></tr>`;
  const list = (ps) => ps.length ? ps.map(p => `${p.team}${p.hit == null ? '' : p.hit ? ' <span class="pos">✓</span>' : ' <span class="neg">✗</span>'}`).join(', ') : '<span class="muted">—</span>';
  const nights = c.nights.slice().reverse().map(n => `<tr><td>${_pgDayLink(n.date)}</td><td>${n.status === 'bet' ? 'Bet' : '<span class="muted">Sat out</span>'}</td><td>${list(n.took)}</td><td>${list(n.own)}</td><td>${list(n.left)}</td><td class="num">${n.every.n ? `${n.every.won}/${n.every.n}` : '—'}</td></tr>`).join('');
  const T = c.since;
  return `<h3>Your choices <span class="res-tag">you vs the site</span></h3>
    <p class="muted">Winner picks on the ${c.nights.length} nights recorded before tip since ${_pgDay(S.firstNight)}: you bet ${c.bet} and sat out ${c.satNights}. Backfilled nights don't count. All three groups use DraftKings' recorded price, so they compare like with like.</p>
    <div style="overflow-x:auto"><table class="parlay-legs pg-bets">${head('Group')}
      ${line('What you bet', 'each moneyline once a night', c.you)}
      ${line('What the site recommended', 'moneylines on that night\'s tickets, older ones included', c.recommended)}
      ${line('Every recorded game', 'our model\'s winner pick', c.every)}
      ${head('Our recommended picks')}
      ${line('You took', 'alone or in a parlay', c.took)}
      ${line('You turned down', 'on nights you bet', c.turnedDown)}
      ${line('You sat out', 'nights with no bets', c.satOut)}</table></div>
    <p class="muted pg-small">Expected = the wins the market's price implied. These nights gave us the idea, so they can't prove it. The test is nights from ${_pgDay(S.testFrom)}: ${T.took.n || T.turnedDown.n || T.satOut.n ? `took ${T.took.won} of ${T.took.n}, turned down ${T.turnedDown.won} of ${T.turnedDown.n}, sat out ${T.satOut.won} of ${T.satOut.n}` : 'none graded yet'}. Bets reported before tip: ${c.early.won} of ${c.early.n} won; the rest were reported after the games.${c.unreported.length ? ` Not reported yet, so not counted: ${c.unreported.map(_pgDay).join(', ')}.` : ''}</p>
    <details class="pg-details"><summary>Night by night (${c.nights.length})</summary>
      <div style="overflow-x:auto"><table class="parlay-legs pg-bets"><tr><th>Night</th><th>You</th><th>Took</th><th>Your own picks</th><th>Left</th><th class="num">Every game</th></tr>${nights}</table></div>
      <p class="muted pg-small">Your own picks = moneylines you bet that weren't on a ticket that night. Left = recommended picks you didn't bet. Spec ${S.version}.</p></details>`;
}

// pitch-5's record for the Night-before prices page.
function _pgParlayRecord() {
  const S = SEASON_PITCH5_SPEC, P = seasonPitch5Summary(typeof SEASON_NIGHT_LEDGER !== 'undefined' ? SEASON_NIGHT_LEDGER : [], loadSeasonLedger()), C = P.compare;
  const res = (h) => (h == null ? '<span class="pg-res open">Open</span>' : h ? '<span class="pg-res won">Won</span>' : '<span class="pg-res lost">Lost</span>');
  const rows = P.tickets.slice().reverse().map(t => `<tr><td>${_pgDay(t.date)}</td><td><b>${t.legs.map(l => l.team).join(' + ')}</b><div class="muted pg-small">our chance ${_pgPct(t.pModel)} · market ${_pgPct(t.pMarket)}</div></td>
    <td class="num">${_pgOdds(t.odds)}</td><td class="num">${_pgOdds(t.later)}</td><td>${res(t.hit)}</td><td class="num">${t.hit == null ? '—' : _pgMoney(+flatProfit(t.odds, t.hit, S.stake).toFixed(2))}</td></tr>`).join('');
  return `<h3>The parlay</h3>
    <p class="muted">Each night's two likeliest favourites that we rate 2+ points above the market, $${S.stake} at the night-before price. ${P.n ? `Won ${P.won} of ${P.n}, ${_pgMoney(P.profit)}; the market expected ${P.expected}. ` : ''}${P.read}.${C.n ? ` At the daily run's price instead, the same ${C.n} would be ${_pgMoney(C.later)}, against ${_pgMoney(C.night)}.` : ''}</p>
    ${rows ? `<div style="overflow-x:auto"><table class="parlay-legs pg-bets"><tr><th>Night</th><th>Legs</th><th class="num">Odds</th><th class="num">At daily run</th><th>Result</th><th class="num">Profit</th></tr>${rows}</table></div>` : ''}`;
}

// Research → Night-before prices: night-1's record, the three bets it follows and every bet.
function renderNightTab() {
  const S = SEASON_NIGHT_SPEC, R = seasonNightRecord(typeof SEASON_NIGHT_LEDGER !== 'undefined' ? SEASON_NIGHT_LEDGER : []), W = R.weight;
  const short = Object.fromEntries(S.rules.map(r => [r.id, { fav2: 'Favourite', upset8: 'Upset pick', road8: 'Road team' }[r.id]]));
  const res = (h) => (h == null ? '<span class="pg-res open">Open</span>' : h ? '<span class="pg-res won">Won</span>' : '<span class="pg-res lost">Lost</span>');
  const pts = (x) => (x == null ? '—' : `${x >= 0 ? '+' : '−'}${Math.abs(x * 100).toFixed(1)}`);
  const line = (r) => `<tr><td><b>${r.name}</b><div class="muted pg-small">${r.read}${r.open ? ` · ${r.open} open` : ''}</div></td><td class="num">${r.n ? `${r.won} of ${r.n}` : '—'}</td><td class="num">${r.n ? r.expected.toFixed(1) : '—'}</td>
    <td class="num">${r.n ? `${_pgMoney(r.profit)}<div class="muted pg-small">${_pgRoi(r.roi)}</div>` : '—'}</td><td class="num">${pts(r.move)}</td></tr>`;
  // A game can fit two rules on the same side; it shows once, with both names.
  const bets = new Map();
  for (const b of R.bets) { const k = `${b.id}|${b.side}`; if (bets.has(k)) bets.get(k).rules.push(short[b.rule]); else bets.set(k, { ...b, rules: [short[b.rule]] }); }
  const list = [...bets.values()].reverse().map(b => `<tr><td>${_pgDay(b.date)}</td><td><b>${b.team} to win</b><div class="muted pg-small">vs ${b.opp} · ${b.rules.join(' + ')} · ours ${_pgPct(b.p)} · market ${_pgPct(b.pMarket)}</div></td>
    <td class="num">${_pgOdds(b.odds)}</td><td class="num">${pts(b.move)}</td><td>${res(b.hit)}</td><td class="num">${b.hit == null ? '—' : _pgMoney(+flatProfit(b.odds, b.hit, S.stake).toFixed(2))}</td></tr>`).join('');
  return `<div class="ledger pg">
    <div class="pg-head"><h2>Night-before prices</h2><p class="muted">In past seasons our number added something to the opening price and nothing by game time. This records both the night before, at prices you could really have taken, to see if that holds and if it pays.</p></div>
    <div class="scorecard">
      <div class="score-tile"><div class="t">Weight on our number</div><div class="v">${W ? W.coef.toFixed(2) : '—'}</div><div class="s">${W ? `± ${W.se.toFixed(2)} · 0 = the price has it all, 1 = trust us` : `needs ${S.minN} graded games`}</div></div>
      <div class="score-tile"><div class="t">Winners picked</div><div class="v">${R.n ? `${R.winners.ours} of ${R.n}` : '—'}</div><div class="s">${R.n ? `the night-before favourite: ${R.winners.market}` : 'none graded yet'}</div></div>
      <div class="score-tile"><div class="t">Games recorded</div><div class="v">${R.n + R.open}</div><div class="s">${R.nights} night${R.nights === 1 ? '' : 's'}${R.open ? ` · ${R.open} open` : ''}</div></div></div>
    <div class="pg-note"><b>Read this before the numbers.</b> This is a test, not a recommendation. In past seasons these bets beat the opening price, but not by enough to be sure they beat the sportsbook's cut. ${R.read}.</div>
    <h3>The three bets it follows</h3>
    <div style="overflow-x:auto"><table class="parlay-legs pg-bets"><tr><th>$${S.stake} on</th><th class="num">Won</th><th class="num">Expected</th><th class="num">Profit</th><th class="num">Line moved</th></tr>${R.rules.map(line).join('')}</table></div>
    <p class="muted pg-small">Expected = the wins the night-before price implied. Line moved = points the closing price moved toward our side, on average. A game can count for two rules, so don't add the profits together.${R.rules[0].n ? ` Busy nights (${S.busy}+ games) looked better in past seasons; here favourites have won ${R.rules[0].busy.won} of ${R.rules[0].busy.n} on busy nights and ${R.rules[0].quiet.won} of ${R.rules[0].quiet.n} on quieter ones.` : ''}</p>
    ${_pgParlayRecord()}
    <h3>Every bet</h3>
    ${list ? `<div style="overflow-x:auto"><table class="parlay-legs pg-bets"><tr><th>Night</th><th>Bet</th><th class="num">Odds</th><th class="num">Line moved</th><th>Result</th><th class="num">Profit</th></tr>${list}</table></div>` : '<p class="muted">None yet. Run <code>./season-daily.sh --night</code> after the last game ends and before 10 AM ET.</p>'}
    <p class="muted pg-small">Spec ${S.version}, frozen ${_pgDay(S.frozen)}. Never a stake size.</p>
  </div>`;
}

// Research → Older tickets: tonight's older tickets, then all25-1's record ($25 on every parlay and leg).
function renderOlderTicketsTab() {
  const S = SEASON_ALL25_SPEC, rows = loadSeasonLedger();
  const sum = seasonAll25Summary(rows, typeof SEASON_PITCH_LEDGER !== 'undefined' ? SEASON_PITCH_LEDGER : [], typeof SEASON_PITCH2_LEDGER !== 'undefined' ? SEASON_PITCH2_LEDGER : [],
    typeof SEASON_BACKFILL !== 'undefined' ? SEASON_BACKFILL : null);
  const L = sum.live, B = sum.backfill, A = L.all;
  const tonight = typeof seasonState !== 'undefined' && seasonState.slate ? _pgOlderTonight(seasonState.slate) : '';
  if (!L.nights) return `<div class="ledger pg">${tonight}<div class="home-empty">No pitched nights yet.</div></div>`;
  const NAME = { floor: 'Floor', edge: 'Edge', favourites: 'Favourites', 'pitch-3 pair': 'pitch-3 pairs', 'pitch-3': 'pitch-3 single picks' };
  const row = (label, t, bold) => `<tr><td>${bold ? `<b>${label}</b>` : label}</td><td class="num">${t.n ? `${t.won}/${t.n}` : '—'}</td><td class="num">${t.staked ? '$' + t.staked : '—'}</td><td class="num">${t.n ? _pgMoney(t.profit) : '—'}</td><td class="num">${_pgRoi(t.roi)}</td></tr>`;
  const by = (o) => Object.entries(o).filter(([, t]) => t.n).map(([k, t]) => row(`&nbsp;&nbsp;${NAME[k] || k}`, t)).join('');
  const flat = typeof seasonFlatSummary === 'function' ? seasonFlatSummary(rows, typeof SEASON_USER_LEGS !== 'undefined' ? SEASON_USER_LEGS : [], typeof SEASON_PITCH2_LEDGER !== 'undefined' ? SEASON_PITCH2_LEDGER : []).ledger.clean : null;
  const nights = sum.perNight.filter(n => n.source === 'live').map(n => `<tr><td>${_pgDayLink(n.date)}</td>
    <td class="num">${n.parlays.n ? `${n.parlays.won}/${n.parlays.n}` : '—'}</td><td class="num">${n.legs.n ? `${n.legs.won}/${n.legs.n}` : '—'}</td><td class="num">${_pgMoney(n.profit)}</td><td class="num">${n.running == null ? '—' : _pgMoney(n.running)}</td></tr>`).join('');
  const expPct = A.expN && A.staked ? A.expected / (A.expN * S.stake) : null;
  const luck = all25Luck(sum.nights.filter(n => n.source === 'live'), 5000, 7);
  const odds1in = luck.share > 0 ? Math.round(1 / luck.share) : null;
  const luckLine = luck.n ? (luck.z >= 1.5
      ? ` Simulating every game at those same chances (parlays and their legs share results), a run this good came up in ${(luck.share * 100).toFixed(1)}% of trials${odds1in ? ` — about 1 in ${odds1in}` : ''}, ${luck.z.toFixed(1)} standard errors above expectation. That is a lucky stretch, not evidence of an edge: heavy favourites have won more often than their prices said this season, and past seasons don't show that lasting.`
      : ` Simulating every game at those same chances, the result is ${luck.z >= 0 ? luck.z.toFixed(1) + ' standard errors above' : Math.abs(luck.z).toFixed(1) + ' standard errors below'} expectation — inside ordinary luck.`)
    : '';
  return `<div class="ledger pg">
    <div class="pg-head"><h2>Older tickets</h2><p class="muted">The floor, favourites and edge parlays and the pitch-3 picks, pitched from Nov 8 and still recorded every night so their records stay complete. Since Nov 29 the main bet is the model's upset calls (Profit); these are kept here, not recommended.</p></div>
    ${tonight}
    <h3>Their record</h3>
    <div class="pg-hero"><div class="pg-hero-t">$${S.stake} on every parlay and leg since ${_pgDay(S.firstNight)}</div>
      <div class="pg-hero-v">${_pgMoney(A.profit)}</div>
      <div class="pg-hero-s">${A.won} of ${A.n} bets won · $${A.staked} staked · ROI ${_pgRoi(A.roi)} · ${L.nights} recorded nights</div></div>
    ${_pgRunningChart(sum.perNight)}
    <div class="pg-note"><b>Read this before the number.</b> At the prices we took, the market's own chances expected ${_pgMoney(A.expected)}${expPct != null ? ` (${_pgRoi(expPct)})` : ''} on these bets, and the price check against Pinnacle's sharper line (shop-2, Nov 8–18) put the same bets about 4% below fair.${luckLine}</div>
    <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Recorded nights</th><th class="num">Won</th><th class="num">Staked</th><th class="num">Profit</th><th class="num">ROI</th></tr>
      ${row('Parlays', L.parlays, true)}${by(L.parlaysBy)}${row('Legs', L.legs, true)}${by(L.legsBy)}${row('All', A, true)}</table></div>
    <p class="muted pg-small">Floor tickets and prop legs aren't in the dollars — no price was recorded (FanDuel's ladder doesn't reach our floor lines): ${A.unpriced.won} of ${A.unpriced.n} won${A.unpriced.n ? `, ${_pgMoney(A.unpriced.atFair)} at our own fair price` : ''}; a real book would pay less.
      ${flat && flat.n ? ` Benchmark — $${S.stake} on every favourite (flat-1): ${flat.won}/${flat.n}, ${_pgMoney(flat.profit)} on $${flat.staked}.` : ''}
      ${B.nights ? ' The backfilled nights have their own section below.' : ''}
      A leg on two tickets counts once. Spec ${S.version}; never a stake size.</p>
    ${_pgBetsByDay(sum, rows)}
    <details class="pg-details"><summary>Night by night (counts only)</summary>
      <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Night</th><th class="num">Parlays won</th><th class="num">Legs won</th><th class="num">Night</th><th class="num">Running</th></tr>${nights}</table></div></details>
    ${B.nights ? _pgBackfillSection(sum, row, by) : ''}
  </div>`;
}

// Every bet, day by day, newest first: what the $25 went on, at what price, and what came back.
// The same bets and dollars as the totals above (all25-1). Display only.
const _PG_TICKET = { floor: 'Floor parlay', edge: 'Edge parlay', favourites: 'Favourites parlay', 'pitch-3 pair': 'pitch-3 pair', 'pitch-3': 'Single pick' };
function _pgBetRow(b, ticket) {
  const S = SEASON_ALL25_SPEC, priced = b.odds != null && _flatMl(b.odds);
  const what = b.kind === 'parlay' ? b.label : b.odds != null ? `${b.label.split(' ')[0]} to win` : b.label;
  const res = b.void ? '<span class="pg-res">Void</span>' : b.hit == null ? '<span class="pg-res open">Open</span>' : b.hit ? '<span class="pg-res won">Won</span>' : '<span class="pg-res lost">Lost</span>';
  const profit = !priced ? '<span class="muted">not priced</span>' : b.void ? _pgMoney(0) : b.hit == null ? '—' : _pgMoney(+flatProfit(b.odds, b.hit, S.stake).toFixed(2));
  return `<tr><td>${what}</td><td class="muted">${ticket}</td><td class="num">${priced ? _pgOdds(b.odds) : '—'}</td><td class="num">${priced ? '$' + S.stake : '—'}</td><td>${res}</td><td class="num">${profit}</td></tr>`;
}
function _pgBetsByDay(sum, rows) {
  const S = SEASON_ALL25_SPEC, per = new Map(sum.perNight.map(n => [n.date + '|' + n.source, n]));
  const days = sum.nights.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  if (!days.length) return '';
  const html = days.map((n, i) => {
    const t = per.get(n.date + '|' + n.source), bets = n.parlays.concat(n.legs), priced = bets.filter(b => b.odds != null && _flatMl(b.odds) && !b.void);
    const open = bets.filter(b => b.hit == null && !b.void).length, staked = priced.length * S.stake;
    const head = `<span class="pg-day-d">${_pgDay(n.date)}</span>${n.source === 'backfill' ? '<span class="res-tag replay">backfilled</span>' : ''}
      <span class="pg-day-s">${bets.length ? `${bets.length} bet${bets.length === 1 ? '' : 's'} · $${staked} staked${open ? ` · ${open} open` : ''}` : 'no tickets'}</span>
      <span class="pg-day-p">${t && (t.parlays.n || t.legs.n) ? _pgMoney(t.profit) : open ? '<span class="muted">pending</span>' : '—'}</span>`;
    return `<details class="pg-day"${i === 0 ? ' open' : ''}><summary>${head}</summary>
      <div style="overflow-x:auto"><table class="parlay-legs pg-bets"><tr><th>Bet</th><th>Ticket</th><th class="num">Odds</th><th class="num">Stake</th><th>Result</th><th class="num">Profit</th></tr>
      ${bets.map(b => _pgBetRow(b, _PG_TICKET[b.recipe] ? (b.kind === 'leg' && b.recipe !== 'pitch-3' ? `Leg · ${_PG_TICKET[b.recipe].replace(' parlay', '')}` : _PG_TICKET[b.recipe]) : b.recipe)).join('') || '<tr><td colspan="6" class="muted">No tickets this night.</td></tr>'}
      </table></div></details>`;
  }).join('');
  return `<h3>Every bet, day by day</h3>
    <p class="muted pg-small">$${S.stake} on each priced bet at the price recorded before tip. The night's figure is the profit on that night's settled bets; floor parlays and prop legs had no price, so they show won or lost but no dollars. A leg on two tickets is listed once.</p>
    ${html}`;
}

// The nights the daily run missed, rebuilt afterwards by the same frozen rules (season-backfill.js):
// their own table and running total, kept out of the recorded total, plus the two combined.
function _pgBackfillSection(sum, row, by) {
  const S = SEASON_ALL25_SPEC, B = sum.backfill, A = sum.live.all;
  const bn = sum.perNight.filter(n => n.source === 'backfill');
  let run = 0;
  const nights = bn.map(n => { run += n.profit; return `<tr><td>${_pgDayLink(n.date)}</td><td class="num">${n.parlays.n ? `${n.parlays.won}/${n.parlays.n}` : '—'}</td>
    <td class="num">${n.legs.n ? `${n.legs.won}/${n.legs.n}` : '—'}</td><td class="num">${_pgMoney(n.profit)}</td><td class="num">${_pgMoney(+run.toFixed(2))}</td></tr>`; }).join('');
  const tp = +(A.profit + B.all.profit).toFixed(2), ts = A.staked + B.all.staked, tw = A.won + B.all.won, tn = A.n + B.all.n;
  return `<h3>Backfilled nights — ${_pgDay(bn[0].date)} to ${_pgDay(bn[bn.length - 1].date)} <span class="res-tag replay">not in the total above</span></h3>
    <p class="muted">The daily run didn't record these nights. Their tickets were rebuilt afterwards by the same frozen rules, from information available before each game (box scores from earlier days, the official injury report 60+ minutes before tip), priced at DraftKings' closing line and graded from the finals. Not recorded before tip, so they stay out of the recorded total.</p>
    <div class="scorecard"><div class="score-tile"><div class="t">Backfilled nights</div><div class="v">${_pgMoney(B.all.profit)}</div><div class="s">${B.all.won} of ${B.all.n} bets won · $${B.all.staked} staked · ROI ${_pgRoi(B.all.roi)} · ${B.nights} nights</div></div>
      <div class="score-tile"><div class="t">Including the backfilled nights</div><div class="v">${_pgMoney(tp)}</div><div class="s">${tw} of ${tn} bets won · $${ts} staked · ROI ${_pgRoi(ts ? tp / ts : null)} since ${_pgDay(S.firstNight)}</div></div></div>
    <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Backfilled nights</th><th class="num">Won</th><th class="num">Staked</th><th class="num">Profit</th><th class="num">ROI</th></tr>
      ${row('Parlays', B.parlays, true)}${by(B.parlaysBy)}${row('Legs', B.legs, true)}${by(B.legsBy)}${row('All', B.all, true)}</table></div>
    <p class="muted pg-small">Floor tickets and prop legs (unpriced): ${B.all.unpriced.won} of ${B.all.unpriced.n} won${B.all.unpriced.n ? `, ${_pgMoney(B.all.unpriced.atFair)} at our own fair price` : ''}. Click a night for its games and tickets on Results by Day.</p>
    <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Night</th><th class="num">Parlays won</th><th class="num">Legs won</th><th class="num">Night</th><th class="num">Running (backfilled)</th></tr>${nights}</table></div>`;
}

// ---------- Models vs market ----------

function renderModelsTab() {
  const rows = loadSeasonLedger(), sb = seasonScoreboard(rows), C = sb.close;
  if (!C.n) return '<div class="home-empty">No settled games yet.</div>';
  const diff = (m) => (m.n ? `${m.diff >= 0 ? '+' : '−'}${Math.abs(m.diff).toFixed(4)} <span class="muted">± ${m.se.toFixed(4)}</span>` : '—');
  const tone = (m) => (/worse/.test(m.verdict) ? 'neg' : /better/.test(m.verdict) ? 'pos' : '');
  const models = sb.models.filter(m => m.n).map(m => `<tr><td><b>${m.label}</b></td><td class="num">${m.n}</td>
    <td class="num">${_pgPct(m.winners)} <span class="muted">vs ${_pgPct(m.winnersClose)}</span></td><td class="num">${m.brier.toFixed(4)} <span class="muted">vs ${m.brierClose.toFixed(4)}</span></td>
    <td class="num">${diff(m)}</td><td class="${tone(m)}">${m.verdict}</td></tr>`).join('');
  const calM = seasonCalibration(rows, seasonCloseHome), calO = seasonCalibration(rows, r => r.pOurs);
  const cal = calM.map((b, i) => { const o = calO[i]; return `<tr><td>${Math.round(b.lo * 100)}–${Math.round(b.hi * 100)}%</td>
    <td class="num">${b.n ? `${_pgPct(b.won)} <span class="muted">said ${_pgPct(b.said)} · ${b.n}</span>` : '—'}</td><td class="num">${o.n ? `${_pgPct(o.won)} <span class="muted">said ${_pgPct(o.said)} · ${o.n}</span>` : '—'}</td></tr>`; }).join('');
  const wO = seasonWeekly(rows, r => r.pOurs), wN = seasonWeekly(rows, r => r.pFriend);
  const weeks = wO.map(w => { const n = wN.find(x => x.week === w.week); return `<tr><td>Week of ${_pgDay(w.week)}</td><td class="num">${w.n}</td><td class="num">${diff(w)}</td><td class="num">${n && n.n ? diff(n) : '—'}</td></tr>`; }).join('');
  return `<div class="ledger pg">
    <div class="pg-head"><h2>Models vs market</h2>
      <p class="muted">Every settled game recorded before tip, scored against DraftKings' closing line (no-vig) on the same games. Brier is the squared error of the win chance — lower is better. A difference inside about two standard errors is noise, so it reads "level".</p></div>
    <div class="scorecard"><div class="score-tile"><div class="t">Market (closing line)</div><div class="v">${_pgPct(C.winners)}</div><div class="s">winners picked · Brier ${C.brier.toFixed(4)} · ${C.n} games</div></div></div>
    <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Model</th><th class="num">Games</th><th class="num">Winners · close</th><th class="num">Brier · close</th><th class="num">Model − close</th><th>Verdict</th></tr>${models}</table></div>
    <h3>When a side was favoured, how often did it win?</h3>
    <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Favourite's chance</th><th class="num">Market (close)</th><th class="num">Our model</th></tr>${cal}</table></div>
    <h3>Week by week: Brier, model − close</h3>
    <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Week</th><th class="num">Games</th><th class="num">Our model</th><th class="num">NB.AI</th></tr>${weeks}</table></div>
    <p class="muted pg-small">The leak-free replay of the whole season (Research → Results by Day → Replay) tells the same story: the model is level with the close. It often agrees early with where the line ends up, but most of that comes from seeing injury news the opening price didn't have, not from knowing more than the market.</p>
  </div>`;
}
