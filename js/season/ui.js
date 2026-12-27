// ============================================================
// SEASON UI — tonight's slate, matchup lab, props, ledger
// ============================================================
// Same conventions as the playoff UI: template strings, globals,
// inline handlers, no framework. State lives in `seasonState`.
// ============================================================

const seasonState = {
  slate: null,
  slateOrigin: 'snapshot',
  tab: 'today',
  lastResearch: null,   // the Research sub-tab last opened, so the Research button returns to it
  expanded: {},
  lab: { home: null, away: null, rest: { home: {}, away: {} }, avail: {} },
  results: { mode: 'live', date: null, calOpen: false, calMonth: null },
  propCache: {},
  parlay: null,   // { date, legs, offered, draft } — loaded from this browser by seasonParlayState()
};

function seasonBoot() {
  let slate = null, origin = 'snapshot';
  try {
    const raw = localStorage.getItem(SEASON_SLATE_STORAGE_KEY);
    if (raw) { const parsed = JSON.parse(raw); if (parsed && parsed.games && parsed.teams) { slate = parsed; origin = 'imported'; } }
  } catch (e) { /* storage unavailable */ }
  if (!slate && typeof SEASON_SLATE_SNAPSHOT !== 'undefined') slate = SEASON_SLATE_SNAPSHOT;
  seasonState.slate = slate;
  seasonState.slateOrigin = origin;
  const parts = (typeof location !== 'undefined' ? location.hash.slice(1) : '').split('/');
  if (SEASON_TABS.some(([id]) => id === parts[0]) || SEASON_MAIN_TABS.some(([id]) => id === parts[0] && id !== 'research')) seasonState.tab = parts[0];
  else if (parts[0] === 'research') seasonState.tab = 'results';
  if (parts[0] === 'ball' && /^\d{4}-\d{2}-\d{2}$/.test(parts[1] || '')) seasonState.ball = { date: parts[1], open: {} };
  if (parts[0] === 'results') {
    if (parts[1] === 'replay') { seasonState.results.mode = 'replay'; parts.splice(1, 1); }
    if (/^\d{4}-\d{2}-\d{2}$/.test(parts[1] || '')) seasonState.results.date = parts[1];
  }
  seasonBindKeys();
  if (slate && slate.games.length) {
    seasonState.lab.home = slate.games[0].home;
    seasonState.lab.away = slate.games[0].away;
  }
  renderSeasonApp();
}

function renderSeasonApp() {
  renderSeasonStatus();
  renderSeasonTabs();
  const main = document.getElementById('seasonMain');
  if (!seasonState.slate) { main.innerHTML = renderImportPanel(true); return; }
  const sub = SEASON_TABS.some(([id]) => id === seasonState.tab) ? renderResearchNav() : '';
  switch (seasonState.tab) {
    case 'profit': main.innerHTML = renderProfitTab(); break;
    case 'models': main.innerHTML = renderModelsTab(); break;
    case 'ball': main.innerHTML = renderBallTab(); break;
    case 'tonight': main.innerHTML = sub + renderTonight(); break;
    case 'results': main.innerHTML = sub + renderResultsTab(); break;
    case 'lab': main.innerHTML = sub + renderLab(); break;
    case 'ledger': main.innerHTML = sub + renderLedgerTab(); break;
    case 'parlay': main.innerHTML = sub + renderParlayTab(); break;
    case 'pitch': main.innerHTML = sub + renderPitchTab(); break;
    case 'tickets': main.innerHTML = sub + renderOlderTicketsTab(); break;
    case 'night': main.innerHTML = sub + renderNightTab(); break;
    case 'data': main.innerHTML = sub + renderImportPanel(false); break;
    default: main.innerHTML = renderTodayTab();
  }
}

function seasonSetTab(tab) {
  if (tab === 'research') tab = seasonState.lastResearch || 'results';
  if (SEASON_TABS.some(([id]) => id === tab)) seasonState.lastResearch = tab;
  seasonState.tab = tab;
  seasonWriteHash();
  renderSeasonApp();
}

// #tab, #results[/replay][/YYYY-MM-DD] on the results tab, #ball/YYYY-MM-DD on the ball knower tab — linkable and bookmarkable.
function seasonWriteHash() {
  if (typeof history === 'undefined' || !history.replaceState) return;
  const r = seasonState.results, res = seasonState.tab === 'results';
  const ball = seasonState.tab === 'ball' && seasonState.ball && seasonState.ball.date ? '/' + seasonState.ball.date : '';
  history.replaceState(null, '', '#' + seasonState.tab + (res && r.mode === 'replay' ? '/replay' : '') + (res && r.date ? '/' + r.date : '') + ball);
}

// ← / → step through results days (or ball knower nights); Esc closes the calendar. Bound once.
function seasonBindKeys() {
  if (seasonState.keysBound || typeof document === 'undefined' || !document.addEventListener) return;
  seasonState.keysBound = true;
  document.addEventListener('keydown', e => {
    if ((seasonState.tab !== 'results' && seasonState.tab !== 'ball') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (seasonState.tab === 'ball') { if (e.key === 'ArrowLeft') { seasonBallStep(-1); e.preventDefault(); } else if (e.key === 'ArrowRight') { seasonBallStep(1); e.preventDefault(); } return; }
    if (e.key === 'ArrowLeft') { seasonResultsStep(-1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { seasonResultsStep(1); e.preventDefault(); }
    else if (e.key === 'Escape' && seasonState.results.calOpen) seasonResultsToggleCal(false);
  });
}

// ---------- status + tabs ----------

function renderSeasonStatus() {
  const el = document.getElementById('seasonStatus');
  const s = seasonState.slate;
  if (!s) { el.innerHTML = `<span class="warn">No slate loaded — run <code>node fetch-slate.js</code> or paste the NB.AI feed under Data.</span>`; return; }
  const teams = Object.keys(s.teams).length;
  const stale = s.date && s.date !== seasonTodayIso();
  el.innerHTML = `
    <span>Feed ${s.source === 'espn' ? '<b>ESPN fallback</b> <span class="warn">(NB.AI not refreshed — no NB.AI probabilities)</span>' : `<b>NB.AI</b> ${s.modelVersion ? 'v' + s.modelVersion : ''}`} · ${seasonState.slateOrigin === 'imported' ? 'pasted import' : 'committed snapshot'}</span>
    <span>Slate <b>${s.date || '?'}</b>${stale ? ' <span class="warn">(not today — re-run fetch-slate.js)</span>' : ''}</span>
    <span>Fetched <b>${s.fetchedAt ? seasonFmtTime(s.fetchedAt) : '?'}</b></span>
    ${s.injuryReport ? `<span>Injuries <b>official report ${seasonFmtTime(s.injuryReport.at)}</b> · ${s.injuryReport.changes} changes over the feed</span>` : ''}
    <span><b>${s.games.length}</b> games · <b>${teams}</b> teams</span>
    <span>League avg ORtg <b>${s.league.ortg.toFixed(1)}</b> pace <b>${s.league.pace.toFixed(1)}</b>${s.league.derived ? '' : ' <span class="muted">(fallback)</span>'}</span>`;
}

// The main views plus Research, which holds every older tab (SEASON_TABS) as a sub-tab.
const SEASON_MAIN_TABS = [['today', 'Today'], ['profit', 'Profit'], ['models', 'Models vs market'], ['ball', 'Ball knower'], ['research', 'Research']];
const SEASON_TABS = [['tickets', 'Older tickets'], ['night', 'Night-before prices'], ['tonight', 'Game cards'], ['results', 'Results by Day'], ['lab', 'Matchup Lab'], ['parlay', 'Parlay'], ['pitch', 'Pitch'], ['ledger', 'Ledger & Scoring'], ['data', 'Data']];

function renderSeasonTabs() {
  const inResearch = SEASON_TABS.some(([id]) => id === seasonState.tab);
  document.getElementById('seasonTabs').innerHTML = SEASON_MAIN_TABS.map(([id, label]) => {
    const active = id === 'research' ? inResearch : seasonState.tab === id;
    return `<button class="season-tab${active ? ' active' : ''}" onclick="seasonSetTab('${id}')">${label}</button>`;
  }).join('');
}

function renderResearchNav() {
  return `<div class="pg-subnav"><span class="muted">Research:</span>${SEASON_TABS.map(([id, label]) =>
    `<button class="pg-subtab${seasonState.tab === id ? ' active' : ''}" onclick="seasonSetTab('${id}')">${label}</button>`).join('')}</div>`;
}

// ---------- tonight ----------

function seasonGameForecast(game, opts) {
  const slate = seasonState.slate;
  const proj = projectSeasonGame(game, slate, opts);
  const m = game.market || {};
  const pFriend = game.external && game.external.nbai ? game.external.nbai.pHome : null;
  const blend = blendGameForecast({ pOurs: proj.pHome, pFriend, mlHome: m.mlHome, mlAway: m.mlAway, spreadHome: m.spreadHome });
  const cleanSlate = typeof seasonCleanSlate === 'function' ? seasonCleanSlate(slate) : null;
  const clean = cleanSlate ? projectSeasonGame(game, cleanSlate, opts) : null;
  const adjSlate = typeof seasonOppAdjSlate === 'function' ? seasonOppAdjSlate(slate) : null;
  const adj = adjSlate ? projectSeasonGame(game, adjSlate, opts) : null;
  return { proj, blend, pFriend, clean, adj };
}

function renderTonight() {
  const s = seasonState.slate;
  if (!s.games.length) return `<div class="home-empty">No games on this slate.</div>`;
  const cards = s.games.map(g => renderGameCard(g)).join('');
  return `<div class="season-grid">${cards}</div>
    <p class="muted" style="margin-top:18px">Picks come from Ours · 2025-26 — this engine on last season's ratings, the setup tested leak-free in the replay (Results by Day → Replay), where it still trails the closing line; edge flags stay "unproven" until the ledger holds ${SEASON_ENSEMBLE.stackTrustN} settled games. Ours · opp-adj = the picks engine with this season's results corrected for opponent strength (better on past seasons by a small margin; tracked side by side, not used for picks until the ledger shows it). Ours = the same engine on the feed's ratings, which already include this season (not tested). The engine = (net rating × pace + home court + rest ± roster vs rating, players valued by Box Plus/Minus ± aging of last season's rating ± roster fit (continuity, rebounding overlap); aging and fit measured on 330 team-seasons; P = Φ(margin/${SEASON_MARGIN_SIGMA})). NB.AI = your friend's 10,000-path Monte Carlo. Market = no-vig moneyline. Blend = equal log-odds average of the two models; the market is shown for comparison, not blended, until the ledger justifies a weight.</p>`;
}

function renderGameCard(g) {
  const { proj, blend, pFriend, clean, adj } = seasonGameForecast(g);
  const open = !!seasonState.expanded[g.id];
  // The pick, score line, edge and waterfall come from the replay-tested setup:
  // this engine on last season's ratings. The NB.AI-ratings engine and the
  // blend are shown, not used — neither has been tested without leakage.
  const v = clean || proj;
  const pickHome = v.pHome >= 0.5;
  const pick = pickHome ? g.home : g.away;
  const pPick = pickHome ? v.pHome : 1 - v.pHome;
  const m = g.market || {};
  const flags = [];
  if (blend.modelsAgree === true) flags.push(`<span class="flag flag-agree">MODELS AGREE</span>`);
  else if (blend.modelsAgree === false) flags.push(`<span class="flag flag-disagree">MODELS SPLIT</span>`);
  else flags.push(`<span class="flag flag-none">NB.AI N/A</span>`);
  const edge = blend.pMarket != null ? v.pHome - blend.pMarket : null;
  if (edge != null && Math.abs(edge) >= SEASON_ENSEMBLE.edgeFlagPts) {
    const n = seasonValidatedSettled();
    flags.push(`<span class="flag flag-edge">${edge > 0 ? g.home : g.away} +${(Math.abs(edge) * 100).toFixed(1)}pp vs market${n < SEASON_ENSEMBLE.stackTrustN ? ` · unproven (${n}/${SEASON_ENSEMBLE.stackTrustN} settled)` : ''}</span>`);
  }
  const trust = clean && typeof seasonTrustCheck === 'function' ? seasonTrustCheck(clean, m) : null;
  if (trust && trust.rule) {
    // Judged count on the live engine's own era (trust.js SEASON_TRUST_ENGINES).
    const rule = SEASON_TRUST.rules.find(r => r.id === trust.rule), era = seasonTrustRecordByEngine(loadSeasonLedger())[SEASON_ENGINE_VERSION];
    const live = era ? era[trust.rule] : null;
    const team = trust.side === 'home' ? g.home : g.away;
    flags.push(`<span class="flag ${rule.avoid ? 'flag-none' : 'flag-edge'}" title="${rule.why}">${rule.avoid ? 'AVOID' : rule.id} · ${team} +${(trust.edge * 100).toFixed(1)}pp over the price at ${trust.ml > 0 ? '+' : ''}${trust.ml} · driven by ${rule.label.toLowerCase()} · frozen rule, ${live ? `${live.n} judged on this engine` : 'this engine is not judged'}</span>`);
  }
  const lateRow = typeof SEASON_LATE_FLIP !== 'undefined' ? loadSeasonLedger().find(r => r.date === seasonState.slate.date && r.home === g.home && r.away === g.away && r.late && r.late.flip) : null;
  const lateRule = lateRow && seasonLateRuleFor(lateRow);   // LATE or LATE2, by the pipeline the row was checked on
  if (lateRule) {
    const L = lateRow.late, team = L.side === 'home' ? g.home : g.away, pE = L.side === 'home' ? L.pEve : 1 - L.pEve;
    flags.push(`<span class="flag flag-edge" title="${lateRule.why}">${lateRule.id} · evening-before pick ${team} ${(pE * 100).toFixed(1)}%, flipped by the later report · frozen rule, ${seasonLateFlipRecord(loadSeasonLedger(), { rule: lateRule.id }).n} judged</span>`);
  }
  // The pre-tip prediction the ledger grades (pOursClean), beside the card's recalculation from the
  // current slate, which may carry later injury news (fetch-slate.js --injuries).
  const recRow = loadSeasonLedger().find(r => r.date === seasonState.slate.date && r.home === g.home && r.away === g.away && r.pOursClean != null);
  if (recRow && clean && (recRow.pOursClean >= 0.5) !== (clean.pHome >= 0.5)) {
    const rt = recRow.pOursClean >= 0.5 ? g.home : g.away, rp = recRow.pOursClean >= 0.5 ? recRow.pOursClean : 1 - recRow.pOursClean;
    flags.push(`<span class="flag flag-disagree">RECORDED PICK ${rt} ${(rp * 100).toFixed(1)}% at ${seasonFmtTime(recRow.recordedAt)} · the ledger grades that one; this recalculation (${pick}) has later news</span>`);
  }
  const absences = [...v.availability.home.missing.map(x => `${g.home}: ${x.name}`), ...v.availability.away.missing.map(x => `${g.away}: ${x.name}`)];

  return `<div class="sg-card${open ? ' open' : ''}" onclick="seasonToggleGame('${g.id}')">
    <div class="sg-head">
      <div class="sg-matchup">${g.away} @ ${g.home}</div>
      <div class="sg-when">${g.tip ? seasonFmtTime(g.tip) : ''}${g.venue ? ' · ' + g.venue : ''}</div>
    </div>
    <div class="sg-pick">${pick} <small>${(pPick * 100).toFixed(1)}% · ${clean ? 'replay-tested engine' : 'engine'}</small></div>
    <div class="sg-score">Proj ${g.home} ${v.homeScore} – ${g.away} ${v.awayScore} · ${seasonFmtMargin(g.home, v.margin)} · total ${v.total.toFixed(0)}${m.spreadHome != null ? ` · line ${g.home} ${m.spreadHome > 0 ? '+' : ''}${m.spreadHome}${m.total != null ? ' / ' + m.total : ''}` : ''}</div>
    <div class="sg-chips">
      ${recRow ? seasonChip('Recorded', recRow.pOursClean, g.home, g.away, '', `graded · ${seasonFmtTime(recRow.recordedAt)}`) : ''}
      ${clean ? seasonChip(recRow ? 'Ours · 2025-26 now' : 'Ours · 2025-26', clean.pHome, g.home, g.away, '', recRow ? 'recalculated · current slate' : 'replay-tested · picks') : ''}
      ${adj ? seasonChip('Ours · opp-adj', adj.pHome, g.home, g.away, '', 'tracked · not picks') : ''}
      ${seasonChip('Ours', proj.pHome, g.home, g.away, '', clean ? 'NB.AI ratings · untested' : '')}
      ${seasonChip('NB.AI', pFriend, g.home, g.away)}
      ${seasonChip('Market', blend.pMarket, g.home, g.away, 'market', blend.pMarketSource)}
      ${seasonChip('Blend', blend.pBlend, g.home, g.away, 'blend')}
    </div>
    <div class="sg-flags">${flags.join('')}${absences.length ? `<span class="flag flag-none">OUT/Q: ${absences.slice(0, 4).join(', ')}${absences.length > 4 ? ' +' + (absences.length - 4) : ''}</span>` : ''}</div>
    ${open ? renderGameDetail(g, v) : ''}
  </div>`;
}

// Settled live-ledger games with a prediction from the replay-tested setup.
function seasonValidatedSettled() {
  return loadSeasonLedger().filter(r => r.result && r.pOursClean != null).length;
}

function seasonChip(label, pHome, homeAbbr, awayAbbr, cls, sub) {
  if (pHome == null) return `<div class="chip missing ${cls || ''}"><span class="chip-label">${label}</span><span class="chip-value">—</span></div>`;
  const home = pHome >= 0.5;
  return `<div class="chip ${cls || ''}"><span class="chip-label">${label}</span><span class="chip-value">${home ? homeAbbr : awayAbbr} ${((home ? pHome : 1 - pHome) * 100).toFixed(1)}%</span><span class="chip-sub">${homeAbbr} ${(pHome * 100).toFixed(1)}%${sub ? ' · ' + sub : ''}</span></div>`;
}

function seasonToggleGame(id) { seasonState.expanded[id] = !seasonState.expanded[id]; renderSeasonApp(); }

function renderGameDetail(g, proj) {
  const s = seasonState.slate;
  const hs = proj.homeStrength, as = proj.awayStrength;
  return `<div class="sg-detail" onclick="event.stopPropagation()">
    <h4>Margin waterfall (${g.home} perspective)</h4>
    <table class="lineage">
      ${proj.lineage.map(l => `<tr><td>${l.label}</td><td class="num ${l.delta >= 0 ? 'pos' : 'neg'}">${l.delta >= 0 ? '+' : ''}${l.delta.toFixed(1)}</td><td class="num">${l.running >= 0 ? '+' : ''}${l.running.toFixed(1)}</td><td class="detail">${l.detail || ''}</td></tr>`).join('')}
      <tr><td><b>Win probability</b></td><td class="num"></td><td class="num"><b>${(proj.pHome * 100).toFixed(1)}%</b></td><td class="detail">Φ(${proj.margin.toFixed(1)} / ${SEASON_MARGIN_SIGMA})</td></tr>
    </table>
    ${seasonUnmodeledNote(g, proj)}
    <h4>Team strength (per 100 poss.)</h4>
    <table class="lineage">
      <tr><td></td><td class="num">ORtg</td><td class="num">DRtg</td><td class="num">Net</td><td class="detail">blend</td></tr>
      ${[[g.home, hs], [g.away, as]].map(([ab, t]) => `<tr><td><b>${ab}</b></td><td class="num">${t.ortg.toFixed(1)}</td><td class="num">${t.drtg.toFixed(1)}</td><td class="num ${t.net >= 0 ? 'pos' : 'neg'}">${t.net >= 0 ? '+' : ''}${t.net.toFixed(1)}</td><td class="detail">${t.currentGames ? `${Math.round(t.currentWeight * 100)}% this season (${t.currentGames} g, net ${t.currentNet >= 0 ? '+' : ''}${t.currentNet}) · ${100 - Math.round(t.currentWeight * 100)}% last season (${t.priorNet >= 0 ? '+' : ''}${t.priorNet} → shrunk ${t.priorNetShrunk >= 0 ? '+' : ''}${t.priorNetShrunk})` : `last season only (${t.priorNet >= 0 ? '+' : ''}${t.priorNet} → shrunk ${t.priorNetShrunk >= 0 ? '+' : ''}${t.priorNetShrunk})`}</td></tr>`).join('')}
    </table>
    <h4>${g.away} props</h4>${renderPropsTable(g.away, g.home)}
    <h4>${g.home} props</h4>${renderPropsTable(g.home, g.away)}
    <p class="muted" style="margin-top:8px">P(over) from props model ${SEASON_PROP.version}. On the replay its 75% and 90% lines held for points and PRA (floors 90–91% cleared vs 91% shown); lines near the projection went over only 42–45% where it shows about 50% — stat lines are skewed low, so an over near the projection is worse than it looks.</p>
  </div>`;
}

function seasonUnmodeledNote(g, proj) {
  const parts = [];
  if (proj.availability.home.unmodeled.length) parts.push(`${g.home}: ${proj.availability.home.unmodeled.join(', ')}`);
  if (proj.availability.away.unmodeled.length) parts.push(`${g.away}: ${proj.availability.away.unmodeled.join(', ')}`);
  if (!parts.length) return '';
  return `<p class="muted" style="margin-top:8px">Out but <b>not valued</b> (no NBA minutes in 2024-25, 2025-26 or this season — rookies and two-ways): ${parts.join(' · ')}</p>`;
}

// ---------- props ----------

function renderPropsTable(teamAbbr, oppAbbr, opts) {
  const rows = projectTeamProps(teamAbbr, oppAbbr, seasonState.slate, opts).filter(p => p.min >= 8);
  if (!rows.length) return `<div class="muted">No projectable rotation.</div>`;
  rows.forEach(p => { seasonState.propCache[p.id] = p; });
  return `<table class="props">
    <tr><th>Player</th><th>Min</th><th>Pts</th><th>Reb</th><th>Ast</th><th>PRA</th><th>3PM</th><th>Line (stat)</th><th>P(over)</th></tr>
    ${rows.map(p => `<tr class="${p.availability < 1 ? 'doubt' : ''}">
      <td class="name">${p.name}<small>${p.pos}${p.starter ? ' · S' : ''}${p.availability < 1 ? ' · ' + Math.round(p.availability * 100) + '%' : ''}</small></td>
      <td>${p.min.toFixed(0)}</td><td>${p.pts.toFixed(1)}</td><td>${p.reb.toFixed(1)}</td><td>${p.ast.toFixed(1)}</td><td>${p.pra.toFixed(1)}</td><td>${p.tpm.toFixed(1)}</td>
      <td class="linecell"><input class="line" type="number" step="0.5" placeholder="${p.pts.toFixed(1)}" oninput="seasonPropLine('${p.id}', this)">
          <select onchange="seasonPropLine('${p.id}', this.previousElementSibling)" style="font-size:11px;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:5px">
            <option value="pts">pts</option><option value="reb">reb</option><option value="ast">ast</option><option value="pra">pra</option><option value="tpm">3pm</option></select></td>
      <td><span class="pov" id="pov-${p.id}">—</span></td>
    </tr>`).join('')}
  </table>`;
}

function seasonPropLine(playerId, input) {
  const p = seasonState.propCache[playerId];
  const out = document.getElementById('pov-' + playerId);
  if (!p || !out) return;
  const stat = input.nextElementSibling ? input.nextElementSibling.value : 'pts';
  const line = parseFloat(input.value);
  if (!isFinite(line)) { out.textContent = '—'; out.className = 'pov'; return; }
  const pOver = probOver(p[stat], p.sd[stat], line);
  out.textContent = `${(pOver * 100).toFixed(0)}% o`;
  out.className = 'pov ' + (pOver >= 0.58 ? 'pos' : pOver <= 0.42 ? 'neg' : '');
  out.title = `${stat} proj ${p[stat]} ± ${p.sd[stat]}`;
}

// ---------- parlay checker (parlay.js) ----------
// The ticket being built is a per-viewer convenience kept in this browser (it can come back empty).

const SEASON_PARLAY_KEY = 'season-parlay-v1';
function seasonParlayState() {
  const date = seasonState.slate.date;
  if (seasonState.parlay && seasonState.parlay.date === date) return seasonState.parlay;
  let saved = null;
  try { const raw = localStorage.getItem(SEASON_PARLAY_KEY); saved = raw ? JSON.parse(raw) : null; } catch (e) { saved = null; }
  const g0 = seasonState.slate.games[0];
  seasonState.parlay = saved && saved.date === date ? saved
    : { date, legs: [], offered: '', draft: { game: g0 ? g0.id : '', type: 'ml', side: 'home', player: '', stat: 'pra', dir: 'over', line: '', odds: '', oddsOther: '' } };
  return seasonState.parlay;
}
function _seasonParlaySave() { try { localStorage.setItem(SEASON_PARLAY_KEY, JSON.stringify(seasonState.parlay)); } catch (e) { /* storage unavailable */ } }
function seasonParlaySet(field, value) {
  const P = seasonParlayState();
  P.draft[field] = value;
  if (field === 'game' || field === 'type') { P.draft.player = ''; P.draft.odds = ''; P.draft.oddsOther = ''; }
  _seasonParlaySave(); renderSeasonApp();
}
function seasonParlayAdd() {
  const P = seasonParlayState(), d = P.draft;
  const leg = d.type === 'ml' ? { type: 'ml', game: d.game, side: d.side, odds: d.odds === '' ? null : Number(d.odds) }
    : { type: 'prop', game: d.game, player: d.player, stat: d.stat, dir: d.dir, line: d.line === '' ? null : Number(d.line), odds: d.odds === '' ? null : Number(d.odds), oddsOther: d.oddsOther === '' ? null : Number(d.oddsOther) };
  const check = parlayLeg(leg, seasonState.slate);
  if (check.error) { alert(check.error); return; }
  P.legs.push(leg); P.draft.odds = ''; P.draft.oddsOther = ''; P.draft.line = '';
  _seasonParlaySave(); renderSeasonApp();
}
function seasonParlayRemove(i) { const P = seasonParlayState(); P.legs.splice(i, 1); _seasonParlaySave(); renderSeasonApp(); }
function seasonParlayClear() { const P = seasonParlayState(); P.legs = []; P.offered = ''; _seasonParlaySave(); renderSeasonApp(); }
function seasonParlayOffered(v) { const P = seasonParlayState(); P.offered = v; _seasonParlaySave(); renderSeasonApp(); }
function seasonParlayCopy() {
  const P = seasonParlayState(), t = evaluateParlay(P.legs, seasonState.slate, P.offered === '' ? null : Number(P.offered));
  const json = JSON.stringify({ date: P.date, engine: SEASON_ENGINE_VERSION, props: SEASON_PROP.version, offered: t.offered, price: t.ok ? t.american : null,
    pModel: t.ok ? +t.p.toFixed(4) : null, legs: t.legs.map(l => ({ ...l, flags: (l.flags || []).map(f => f.text) })) }, null, 1);
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).then(() => alert('Ticket copied — paste it in chat to log it.'));
  else prompt('Ticket JSON', json);
}

function renderParlayTab() {
  const s = seasonState.slate, P = seasonParlayState(), d = P.draft;
  const clean = (typeof seasonCleanSlate === 'function' && seasonCleanSlate(s)) || s;
  const g = s.games.find(x => String(x.id) === String(d.game)) || s.games[0];
  const pct = (x) => x == null ? '—' : `${(x * 100).toFixed(1)}%`;
  const opt = (v, label, sel) => `<option value="${v}"${String(v) === String(sel) ? ' selected' : ''}>${label}</option>`;
  const sel = (field, options) => `<select onchange="seasonParlaySet('${field}', this.value)">${options}</select>`;
  const inp = (field, ph, w) => `<input type="number" step="${field === 'line' ? 0.5 : 1}" placeholder="${ph}" value="${d[field] === '' || d[field] == null ? '' : d[field]}" style="width:${w || 80}px" onchange="seasonParlaySet('${field}', this.value)">`;
  let builder = '';
  if (g) {
    const m = g.market || {};
    const players = d.type === 'prop' ? [g.away, g.home].flatMap(ab => projectTeamProps(ab, ab === g.home ? g.away : g.home, clean).filter(p => p.min >= SEASON_PROPS_MIN_MINUTES).map(p => ({ ...p, team: ab }))) : [];
    if (d.type === 'prop' && !players.some(p => String(p.id) === String(d.player)) && players[0]) d.player = players[0].id;
    const pl = players.find(p => String(p.id) === String(d.player));
    builder = `<div class="lab-row">
      ${sel('game', s.games.map(x => opt(x.id, `${x.away} @ ${x.home}`, g.id)).join(''))}
      ${sel('type', opt('ml', 'Moneyline', d.type) + opt('prop', 'Player prop', d.type))}
      ${d.type === 'ml'
        ? `${sel('side', opt('away', `${g.away}${m.mlAway != null ? ' ' + parlayFmtOdds(m.mlAway) : ''}`, d.side) + opt('home', `${g.home}${m.mlHome != null ? ' ' + parlayFmtOdds(m.mlHome) : ''}`, d.side))}
           ${inp('odds', 'odds (DK default)', 120)}`
        : `${sel('player', players.map(p => opt(p.id, `${p.name} (${p.team})`, d.player)).join(''))}
           ${sel('stat', Object.entries(PARLAY_STATS).map(([k, v]) => opt(k, v, d.stat)).join(''))}
           ${sel('dir', opt('over', 'over', d.dir) + opt('under', 'under', d.dir))}
           ${inp('line', 'line')} ${inp('odds', 'odds')} ${inp('oddsOther', 'other side', 90)}`}
      <button class="btn btn-primary btn-sm" onclick="seasonParlayAdd()">Add leg</button>
    </div>
    ${pl ? `<p class="muted">${pl.name}: projected ${pl.min.toFixed(0)} min · ${PARLAY_STATS[d.stat]} ${pl[d.stat].toFixed(1)} ± ${pl.sd[d.stat].toFixed(1)}${d.line !== '' && isFinite(+d.line) ? ` · P(${d.dir} ${d.line}) ${pct(d.dir === 'over' ? probOver(pl[d.stat], pl.sd[d.stat], +d.line) : 1 - probOver(pl[d.stat], pl.sd[d.stat], +d.line))}` : ''}</p>` : ''}`;
  }
  const t = evaluateParlay(P.legs, s, P.offered === '' ? null : Number(P.offered));
  const cls = { good: 'flag-agree', warn: 'flag-disagree', info: 'flag-none' };
  const legRows = t.legs.map((l, i) => `<tr>
      <td>${i + 1}</td><td>${l.error ? `<span class="warn">${l.error}</span>` : `<b>${l.label}</b> <span class="muted">${l.odds != null ? parlayFmtOdds(l.odds) : ''}</span><div class="muted">${l.matchup}${l.mean != null ? ` · projection ${l.mean.toFixed(1)} ± ${l.sd.toFixed(1)}, ${l.min.toFixed(0)} min` : ''}</div>`}</td>
      <td class="num">${pct(l.p)}</td>
      <td class="num">${l.pMarket != null ? pct(l.pMarket) + '<div class="muted">no-vig</div>' : l.pImplied != null ? pct(l.pImplied) + '<div class="muted">vig in</div>' : '—'}</td>
      <td><button class="btn btn-secondary btn-sm" onclick="seasonParlayRemove(${i})">✕</button></td></tr>
    ${(l.flags || []).length ? `<tr><td></td><td colspan="4" style="white-space:normal">${l.flags.map(f => `<span class="flag ${cls[f.level]}" style="white-space:normal;display:inline-block;margin:2px 0">${f.text}</span>`).join(' ')}</td></tr>` : ''}`).join('');
  const summary = t.ok ? `<div class="scorecard">
      <div class="score-tile"><div class="t">Model chance</div><div class="v">${pct(t.p)}</div><div class="s">fair odds ${t.fairAmerican != null ? parlayFmtOdds(t.fairAmerican) : '—'}${t.sameGame.length ? ' · same-game legs: approximate' : ''}</div></div>
      <div class="score-tile"><div class="t">Price</div><div class="v">${parlayFmtOdds(t.american)}</div><div class="s">${t.offered != null ? 'as quoted' : 'legs multiplied'} · needs ${pct(t.pBook)} to break even</div></div>
      <div class="score-tile"><div class="t">DraftKings, no vig</div><div class="v">${pct(t.pMarket)}</div><div class="s">${t.pMarket != null ? 'every leg priced both ways' : 'needs both sides of every leg'}</div></div>
      <div class="score-tile"><div class="t">Expected return</div><div class="v">${t.ev >= 0 ? '+' : ''}${(t.ev * 100).toFixed(1)}%</div><div class="s">per unit, if the model is right — unproven</div></div>
    </div>` : '';
  return `<div class="ledger">
    <p class="muted">Build a ticket from tonight's slate (${s.date}). Each leg shows the model's chance (picks engine ${SEASON_ENGINE_VERSION} for moneylines, props model ${SEASON_PROP.version} for props), DraftKings' price, and flags from what the ledger, the replay and the props backtests have measured. The combined chance treats legs as independent. It measures a ticket; it does not size a stake, and the model's edges are unproven.</p>
    ${builder}
    ${P.legs.length ? `<div style="overflow-x:auto"><table class="parlay-legs"><tr><th>#</th><th>Leg · odds</th><th class="num">Model</th><th class="num">DK</th><th></th></tr>${legRows}</table></div>
      <div class="lab-row" style="margin-top:10px"><span>Parlay price as quoted (optional — same-game parlays are priced on their own):</span>
        <input type="number" placeholder="${t.ok ? parlayFmtOdds(t.legsAmerican) : ''}" value="${P.offered}" style="width:90px" onchange="seasonParlayOffered(this.value)">
        <button class="btn btn-secondary btn-sm" onclick="seasonParlayCopy()">Copy ticket</button>
        <button class="btn btn-secondary btn-sm" onclick="seasonParlayClear()">Clear</button></div>
      ${summary}` : '<p class="muted">No legs yet.</p>'}
  </div>`;
}

// ---------- pitched tickets (pitch2.js, PITCH2_SPEC.md; pitch.js, PITCH_SPEC.md) ----------

const PITCH2_TAG_NAMES = { news: 'price fell 5+ pp after the pitch', 'starter-out': 'a top-5 minutes player sat', 'engine-against': 'engine had it below 50%',
  'trust-flag': 'a trust rule fired', 'close-loss': 'lost by 1–5', beaten: 'lost by 6+' };

function renderPitch2Section() {
  if (typeof SEASON_PITCH2_SPEC === 'undefined') return '';
  const s = seasonState.slate, S = SEASON_PITCH2_SPEC;
  const ledger = typeof SEASON_PITCH2_LEDGER !== 'undefined' && Array.isArray(SEASON_PITCH2_LEDGER) ? SEASON_PITCH2_LEDGER : [];
  const recorded = ledger.find(r => r.date === s.date && r.spec === S.version);
  const night = recorded || buildPitch2(s, { now: Date.now() });
  const t = night.ticket;
  const pct = (x) => x == null ? '—' : `${(x * 100).toFixed(1)}%`;
  const odds = (a) => a == null ? '—' : parlayFmtOdds(a);
  const when = recorded ? `Recorded ${recorded.recordedAt ? seasonFmtTime(recorded.recordedAt) : ''} for ${recorded.date}${recorded.superseded && recorded.superseded.length ? ` (re-priced ${recorded.superseded.length}×; the last recording before the first leg's tip counts)` : ''}.`
    : '<span class="warn">Preview at the slate\'s prices — not recorded yet; your daily run records it at DraftKings\' current prices.</span>';
  let body;
  if (t.status !== 'pitched') body = `<p class="muted">No ticket tonight: ${t.reason}.</p>`;
  else {
    const mark = (l) => !l.result ? '' : l.result.outcome === 'hit' ? ' <span class="pos">✓</span>' : l.result.outcome === 'miss' ? ' <span class="neg">✗</span>' : ' <span class="muted">void (postponed)</span>';
    const tags = (l) => l.result && l.result.tags && l.result.tags.length ? `<div class="muted">tags: ${l.result.tags.map(k => PITCH2_TAG_NAMES[k] || k).join(' · ')}${l.sat ? ` (${l.sat.join(', ')})` : ''}</div>` : '';
    const rows = t.legs.map((l, i) => `<tr><td>${i + 1}</td><td><b>${l.team} to win</b>${mark(l)}<div class="muted">${l.matchup} · ${odds(l.odds)}${l.flagBook ? ` <span class="warn">(${l.book || 'no book'})</span>` : ''} · no-vig ${pct(l.pNoVig)} · engine ${pct(l.pEngine)}${l.trustRule ? ` · <span class="warn">${l.trustRule}</span>` : ''}</div>${tags(l)}</td><td class="num">${pct(l.p)}</td></tr>`).join('');
    const res = t.result ? ` · <b>${t.result.outcome === 'win' ? 'WON' : t.result.outcome === 'loss' ? 'LOST' : 'VOID'}</b> (${t.result.legsHit} hit${t.result.legsVoid ? `, ${t.result.legsVoid} void` : ''})${t.result.units != null ? ` · ${t.result.units >= 0 ? '+' : ''}${t.result.units}u` : ''}` : '';
    const head = t.label === 'safe' ? '<p><b class="pos">Safe ticket tonight</b> — all three legs are 75%+ favourites.</p>'
      : `<p><b class="warn">No safe ticket tonight</b> — the third-strongest favourite is ${pct(t.legs[2].pNoVig)} (safe needs 75%+). Shown as a lean ticket.</p>`;
    body = `${head}<div style="overflow-x:auto"><table class="parlay-legs"><tr><th>#</th><th>Leg</th><th class="num">Shown</th></tr>${rows}</table></div>
      <p>Combined ${pct(t.p)} · fair ${odds(t.fairAmerican)} · legs' prices multiplied ${odds(t.price)}${t.quote != null ? ` · quoted ${odds(t.quote)}` : ''}${res}</p>`;
  }
  const rec = seasonPitch2Record(ledger);
  const recRow = (k, label) => { const g = rec[k]; return `<tr><td><b>${label}</b></td><td class="num">${g.nights}</td><td class="num">${g.settled ? `${g.won}/${g.settled} <span class="muted">vs ${pct(g.shown / g.settled)} shown</span>` : '—'}</td><td class="num">${g.legs ? `${pct(g.legsHit / g.legs)} <span class="muted">vs ${pct(g.legsShown / g.legs)} · ${g.legs}</span>` : '—'}</td><td class="num">${g.priced ? `${g.units >= 0 ? '+' : ''}${g.units}u <span class="muted">(${g.priced})</span>` : '—'}</td><td class="num">${g.clvN ? `${g.clvToward}/${g.clvN} <span class="muted">avg ${(g.clvMove * 100).toFixed(1)} pp</span>` : '—'}</td></tr>`; };
  const tagRows = S.tags.map(k => { const a = rec.safe.tags[k], b = rec.lean.tags[k], hit = a.hit + b.hit, miss = a.miss + b.miss; return hit + miss ? `<tr><td>${PITCH2_TAG_NAMES[k]}</td><td class="num">${miss}</td><td class="num">${hit}</td></tr>` : ''; }).join('');
  return `<h3 style="margin-top:4px">Favourites ticket — spec ${S.version}</h3>
    <p class="muted">The market's three strongest favourites tonight, one per game, labelled safe when all three are ${S.safeFloor * 100}%+ on DraftKings' no-vig price (frozen ${S.frozen}, judged from ${S.firstNight}). Shown chances are DraftKings' own with the vig removed by the power method; the engine is shown, not used to pick. On three past seasons a safe ticket existed on 44% of nights and its prices said about 65% — expect one in three to lose, and about −4% at the close after the vig. Re-run the record after the late injury report to re-price it; the last recording before the first leg tips counts. Unproven; it never sizes a stake.</p>
    <p class="muted">${when}</p>
    ${body}
    <h4 style="margin-top:14px">Record — from ${S.firstNight}</h4>
    <div style="overflow-x:auto"><table><tr><th>Label</th><th class="num">Nights</th><th class="num">Tickets won</th><th class="num">Legs hit</th><th class="num">Units</th><th class="num" title="did DraftKings' price move toward the leg between the pitch and the close">Line moved</th></tr>${recRow('safe', 'Safe')}${recRow('lean', 'Lean')}</table></div>
    <p class="muted">${rec.noTicket} no-ticket night${rec.noTicket === 1 ? '' : 's'}${rec.safe.voidLeg + rec.lean.voidLeg ? ` · ${rec.safe.voidLeg + rec.lean.voidLeg} ticket(s) with a postponed leg, left out of the ticket counts` : ''}.</p>
    ${tagRows ? `<h4 style="margin-top:14px">Why legs lost — tags on lost vs won legs</h4><div style="overflow-x:auto"><table><tr><th>Tag</th><th class="num">Lost legs</th><th class="num">Won legs</th></tr>${tagRows}</table></div><p class="muted">A tag becomes a filter only through a new spec, once it is measured against won legs.</p>` : ''}
    <hr style="margin:20px 0">`;
}

function renderFadeSection() {
  if (typeof SEASON_FADE_SPEC === 'undefined') return '';
  const S = SEASON_FADE_SPEC, rows = typeof loadSeasonLedger === 'function' ? loadSeasonLedger() : [];
  const sum = seasonFadeSummary(rows), stake = SEASON_FLAT_SPEC.stake;
  const usd = (x) => `${x < 0 ? '−' : '+'}$${Math.abs(x).toFixed(2)}`;
  const row = (label, g, note) => `<tr><td><b>${label}</b>${note ? `<div class="muted">${note}</div>` : ''}</td><td class="num">${g.n ? `${g.won}/${g.n}` : '—'}${g.open ? ` <span class="muted">+${g.open} open</span>` : ''}</td><td class="num">${g.n ? g.beWins.toFixed(1) : '—'}</td><td class="num">${g.n ? `<span class="${g.profit >= 0 ? 'pos' : 'neg'}">${usd(g.profit)}</span>` : '—'}</td><td class="num">${g.margin != null ? `${(g.margin * 100).toFixed(1)}%` : '—'}</td><td class="num">${g.z != null ? g.z.toFixed(2) : '—'}</td></tr>`;
  const head = '<tr><th>Bets</th><th class="num">Won</th><th class="num" title="wins the prices need to break even (their implied chances, vig included)">Break-even wins</th><th class="num">Profit</th><th class="num">Margin</th><th class="num" title="(won − break-even) ÷ its standard deviation; inside ±2 is within luck">z</th></tr>';
  const date = seasonState.slate && seasonState.slate.date;
  const tonight = date ? fadeTonight(rows, date) : [];
  const tn = tonight.length ? tonight.map(b => `${b.team} ${parlayFmtOdds(b.odds)} (market ${Math.round(b.pFav * 100)}%, NB.AI ${Math.round(b.pNbai * 100)}%)`).join(' · ') : 'none recorded';
  const C = sum.clean, A = sum.all;
  return `<h3 style="margin-top:4px">Fade NB.AI on moderate favourites — spec ${S.version}</h3>
    <p class="muted">Market favourites priced 50–70% when NB.AI rates them at least 8 points lower, against the other 50–70% favourites on NB.AI nights (frozen ${S.frozen}; counts from ${S.firstNight}). Found after the fact on 19 games (8 of 8 vs 5 of 11), so it is only tracked. It has to beat its control, not just its price: favourites have beaten their prices all season. $${stake} a bet at DraftKings; unproven, never a suggestion.</p>
    <p>Fade bets for ${date || 'tonight'}: <b>${tn}</b></p>
    <div style="overflow-x:auto"><table>${head}
      ${row(`Fade, from ${S.firstNight}`, C.fade, 'at the price recorded before tip')}
      ${row('… at the close', C.fadeClose)}
      ${row(`Control, from ${S.firstNight}`, C.control, 'other 50–70% favourites: NB.AI under 8 points lower, or higher')}
      ${row('… at the close', C.controlClose)}
      ${row(`Fade, all recorded games (from ${sum.first || '—'})`, A.fade, 'includes the games the split was found on')}
      ${row('Control, all recorded games', A.control)}
    </table></div>
    <hr style="margin:20px 0">`;
}

function renderPitch3Section() {
  if (typeof SEASON_PITCH3_SPEC === 'undefined') return '';
  const S = SEASON_PITCH3_SPEC, rows = typeof loadSeasonLedger === 'function' ? loadSeasonLedger() : [];
  const sum = seasonPitch3Summary(rows), stake = SEASON_FLAT_SPEC.stake;
  const usd = (x) => `${x < 0 ? '−' : '+'}$${Math.abs(x).toFixed(2)}`;
  const pc = (p) => `${Math.round(p * 100)}%`;
  const row = (label, g, note) => { const r = g.price, m = g.market || null;
    return `<tr><td><b>${label}</b>${note ? `<div class="muted">${note}</div>` : ''}</td><td class="num">${r.n ? `${r.won}/${r.n}` : '—'}${r.open ? ` <span class="muted">+${r.open} open</span>` : ''}</td><td class="num">${m && m.n ? `${m.expected.toFixed(1)} <span class="muted">(z ${m.z})</span>` : g.expected != null && r.n ? g.expected.toFixed(1) : '—'}</td><td class="num">${r.n ? r.beWins.toFixed(1) : '—'}</td><td class="num">${r.n ? `<span class="${r.profit >= 0 ? 'pos' : 'neg'}">${usd(r.profit)}</span>` : '—'}</td><td class="num">${r.margin != null ? `${(r.margin * 100).toFixed(1)}%` : '—'}</td><td class="num">${r.z != null ? r.z.toFixed(2) : '—'}</td></tr>`; };
  const head = '<tr><th>Bets</th><th class="num">Won</th><th class="num" title="the market\'s own no-vig chances added up: are the gaps real before the vig?">Market expected</th><th class="num" title="wins the prices need to break even (their implied chances, vig included)">Break-even wins</th><th class="num">Profit</th><th class="num">Margin</th><th class="num" title="(won − break-even) ÷ its standard deviation; inside ±2 is within luck">z</th></tr>';
  const date = seasonState.slate && seasonState.slate.date;
  const tn = date ? pitch3Tonight(rows, date) : { legs: [], pair: null };
  const leg = (l) => `${l.team} ${parlayFmtOdds(l.odds)} (model ${pc(l.pModel)} vs market ${pc(l.pMarket)}, ${l.tier})`;
  const C = sum.clean, B = sum.before, clv = C.all.clv;
  return `<h3 style="margin-top:4px">Edge straights and pair — spec ${S.version}</h3>
    <p class="muted">Every moneyline where the model (with the official injury report when recorded) is ${S.minEdge * 100}+ points above DraftKings' no-vig price, as the ledger recorded it: one straight bet each, in tiers of 5–8 and 8+ points, and a 2-leg pair of the night's two largest gaps (frozen ${S.frozen}; counts from ${S.firstNight}). AVOID games are left out. When it was written (Nov 2–15, 5 games still open), 5+ point gaps had won 25 of 45 against 24.4 the market expected: no sign of an edge yet. Read at ${S.readAt} settled straights: retired if no better than the market. $${stake} a bet at DraftKings; unproven, never a suggestion.</p>
    <p>Straights for ${date || 'tonight'}: <b>${tn.legs.length ? tn.legs.map(leg).join(' · ') : 'none recorded'}</b>${tn.pair ? `<br>Pair: <b>${tn.pair.legs.map(l => l.team).join(' + ')} ${parlayFmtOdds(tn.pair.odds)}</b> (model ${pc(tn.pair.pModel)} vs market ${pc(tn.pair.pMarket)})` : ''}</p>
    <p class="muted">${sum.read}${clv.n ? ` · line moved ${clv.mean >= 0 ? '+' : '−'}${Math.abs(clv.mean * 100).toFixed(1)} pp toward the legs on average (± ${(clv.se * 100).toFixed(1)}, ${clv.n} legs)` : ''}</p>
    <div style="overflow-x:auto"><table>${head}
      ${row(`Straights, from ${S.firstNight}`, C.all, 'at the price recorded before tip')}
      ${row('… 8+ points', C.big)}
      ${row('… 5–8 points', C.small)}
      ${row('Pairs', C.pairs, 'two largest gaps a night')}
      ${row('Straights, before the spec', B.all, 'seen when it was written')}
      ${row('Pairs, before the spec', B.pairs)}
    </table></div>
    <hr style="margin:20px 0">`;
}

function renderFlatSection() {
  if (typeof SEASON_FLAT_SPEC === 'undefined') return '';
  const S = SEASON_FLAT_SPEC;
  const legs = typeof SEASON_USER_LEGS !== 'undefined' && Array.isArray(SEASON_USER_LEGS) ? SEASON_USER_LEGS : [];
  const p2 = typeof SEASON_PITCH2_LEDGER !== 'undefined' && Array.isArray(SEASON_PITCH2_LEDGER) ? SEASON_PITCH2_LEDGER : [];
  const sum = seasonFlatSummary(typeof loadSeasonLedger === 'function' ? loadSeasonLedger() : [], legs, p2);
  const usd = (x) => `${x < 0 ? '−' : '+'}$${Math.abs(x).toFixed(2)}`;
  const row = (label, g, note) => `<tr><td><b>${label}</b>${note ? `<div class="muted">${note}</div>` : ''}</td><td class="num">${g.n ? `${g.won}/${g.n}` : '—'}${g.open ? ` <span class="muted">+${g.open} open</span>` : ''}</td><td class="num">${g.n ? g.beWins.toFixed(1) : '—'}</td><td class="num">${g.n ? `$${g.staked}` : '—'}</td><td class="num">${g.n ? `<span class="${g.profit >= 0 ? 'pos' : 'neg'}">${usd(g.profit)}</span>` : '—'}</td><td class="num">${g.margin != null ? `${(g.margin * 100).toFixed(1)}%` : '—'}</td><td class="num">${g.z != null ? g.z.toFixed(2) : '—'}</td></tr>`;
  const head = '<tr><th>Bets</th><th class="num">Won</th><th class="num" title="wins the prices need to break even (their implied chances, vig included)">Break-even wins</th><th class="num">Staked</th><th class="num">Profit</th><th class="num">Margin</th><th class="num" title="(won − break-even) ÷ its standard deviation; inside ±2 is within luck">z</th></tr>';
  const L = sum.ledger, Y = sum.yours, P = sum.pitch2;
  const tonight = flatTonight(seasonState.slate);
  const tn = tonight.length ? tonight.map(b => `${b.team} ${parlayFmtOdds(b.odds)}`).join(' · ') : 'none on the slate';
  return `<h3 style="margin-top:4px">Flat $${S.stake} moneylines above ${parlayFmtOdds(S.above)} — spec ${S.version}</h3>
    <p class="muted">What $${S.stake} on every moneyline priced above ${parlayFmtOdds(S.above)} would have made, as straight bets (frozen ${S.frozen}; the ledger line counts from ${S.firstNight}). A tracker, not a pick: on three past seasons every closing favourite from −299 to −100 lost −3.0%, −3.6% and −4.9% a season (2,259 bets, about the vig), so expect a small loss unless the prices you get beat the close. Unproven; $${S.stake} is your own unit, never a suggestion.</p>
    <p>Rule bets for ${seasonState.slate && seasonState.slate.date ? seasonState.slate.date : 'tonight'} (every game's favourite at −299 to −100, slate price): <b>${tn}</b></p>
    <h4 style="margin-top:12px">Every game's favourite, −299 to −100 (DraftKings)</h4>
    <div style="overflow-x:auto"><table>${head}
      ${row(`From ${S.firstNight}`, L.clean, 'at the price recorded before tip')}
      ${row(`From ${S.firstNight}, at the close`, L.cleanClose)}
      ${row(`All recorded games (from ${L.first || '—'})`, L.all, 'includes the nights the rule was chosen on')}
      ${row('… at the close', L.allClose)}
      ${row(`Favourites −300 or heavier, from ${S.firstNight}`, L.heavyClean, 'for comparison')}
      ${row('… all recorded games', L.heavyAll)}
    </table></div>
    <h4 style="margin-top:12px">Your legs (FanDuel, the price you took)</h4>
    <div style="overflow-x:auto"><table>${head}
      ${row(`Above ${parlayFmtOdds(S.above)}`, Y.rule, 'the rule, underdogs included')}
      ${row('… favourites only (−299 to −100)', Y.favs)}
      ${row('… underdogs only', Y.dogs)}
      ${row('−300 or heavier', Y.heavy)}
      ${row('Every leg', Y.all)}
    </table></div>
    <p class="muted">A team on two tickets the same night is one leg. Graded from the ledger, so a leg stays open until your settle records its game. Send your FanDuel price with each bet to log it.</p>
    <h4 style="margin-top:12px">Favourites-ticket legs as straight bets (spec pitch-2, from its first night)</h4>
    <div style="overflow-x:auto"><table>${head}
      ${row(`Above ${parlayFmtOdds(S.above)}`, P.rule)}
      ${row('Every leg', P.all, 'mostly −300 or heavier: its safe legs are 75%+ favourites')}
    </table></div>
    <hr style="margin:20px 0">`;
}

function renderPitchTab() {
  const s = seasonState.slate, S = SEASON_PITCH_SPEC;
  const ledger = typeof SEASON_PITCH_LEDGER !== 'undefined' && Array.isArray(SEASON_PITCH_LEDGER) ? SEASON_PITCH_LEDGER : [];
  const recorded = ledger.find(r => r.date === s.date);
  const night = recorded || buildPitches(s, { now: Date.now() });
  const pct = (x) => x == null ? '—' : `${(x * 100).toFixed(1)}%`;
  const odds = (a) => a == null ? '—' : parlayFmtOdds(a);
  const mark = (l) => !l.result ? '' : l.result.outcome === 'hit' ? ` <span class="pos">✓${l.result.actual != null ? ' ' + l.result.actual : ''}</span>` : l.result.outcome === 'miss' ? ` <span class="neg">✗${l.result.actual != null ? ' ' + l.result.actual : ''}</span>` : ' <span class="muted">void (did not play)</span>';
  const ticket = (t) => {
    const title = t.recipe === 'floor' ? 'Floor ticket — main recipe' : 'Edge ticket — experiment';
    if (t.status !== 'pitched') return `<h4 style="margin-top:14px">${title}</h4><p class="muted">No ticket tonight: ${t.reason}.</p>`;
    const rows = t.legs.map((l, i) => `<tr><td>${i + 1}</td><td><b>${l.type === 'ml' ? `${l.team} to win` : `${l.name} over ${l.line} ${PARLAY_STATS[l.stat]}`}</b>${mark(l)}<div class="muted">${l.matchup}${l.type === 'prop' ? ` · projection ${l.mean.toFixed(1)} ± ${l.sd.toFixed(1)}, ${l.min.toFixed(0)} min (rank ${l.rank})` : ` · ${odds(l.odds)} · model ${pct(l.pModel)}, DraftKings no-vig ${pct(l.pMarket)}`}</div></td><td class="num">${pct(l.p)}</td></tr>`).join('');
    const res = t.result ? ` · <b>${t.result.outcome === 'win' ? 'WON' : t.result.outcome === 'loss' ? 'LOST' : 'VOID'}</b> (${t.result.legsHit} hit${t.result.legsVoid ? `, ${t.result.legsVoid} void` : ''})${t.result.units != null ? ` · ${t.result.units >= 0 ? '+' : ''}${t.result.units}u` : ''}` : '';
    const price = t.recipe === 'edge' ? `legs' prices multiplied ${odds(t.price)}` : t.quote != null ? `quoted ${odds(t.quote)}` : 'price: your DraftKings quote (send it in chat to log it)';
    const note = t.recipe === 'edge'
      ? `Each leg is shown at DraftKings' chance plus ${S.edge.share * 100}% of the model's gap — the share that showed up against the opening line on the replay; against the close none of it did, so this depends on an early price.`
      : 'Each leg is the props model\'s 90% line, which the replay holdout found calibrated for points and PRA with season-average minutes; on NB.AI\'s minutes it is still being measured. Its known risk is the player\'s team getting blown out, which cannot be seen before tip.';
    return `<h4 style="margin-top:14px">${title}</h4>
      <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>#</th><th>Leg</th><th class="num">Shown</th></tr>${rows}</table></div>
      <p>Combined ${pct(t.p)} · fair ${odds(t.fairAmerican)} · ${price}${res}</p><p class="muted">${note}</p>`;
  };
  const rec = seasonPitchRecord(ledger, typeof loadSeasonLedger === 'function' ? loadSeasonLedger() : []);
  const recRow = (k, label) => { const g = rec[k]; return `<tr><td><b>${label}</b></td><td class="num">${g.nights}</td><td class="num">${g.tickets}</td><td class="num">${g.settled ? `${g.won}/${g.settled}` : '—'}</td><td class="num">${g.legs ? `${pct(g.legsHit / g.legs)} <span class="muted">vs ${pct(g.legsShown / g.legs)} shown · ${g.legs}</span>` : '—'}</td><td class="num">${g.priced ? `${g.units >= 0 ? '+' : ''}${g.units}u <span class="muted">(${g.priced})</span>` : '—'}</td><td class="num">${g.clvN ? `${g.clvToward}/${g.clvN} <span class="muted">avg ${(g.clvMove * 100).toFixed(1)} pp</span>` : '—'}</td></tr>`; };
  return `<div class="ledger">
    ${renderPitch2Section()}
    ${renderPitch3Section()}
    ${renderFlatSection()}
    ${renderFadeSection()}
    ${renderBackfillSummary()}
    <h3>Floor and edge tickets — spec ${S.version}</h3>
    <p class="muted">Two tickets a night under spec ${S.version} (frozen ${S.frozen}, judged from ${S.firstNight}): a floor ticket, the main recipe, and an edge ticket, an experiment. Your daily run records them before any leg tips and grades them the next morning, so each recipe earns its own record. Shown chances are the calibrated or evidence-adjusted ones, not the model's raw claims. Unproven; it never sizes a stake.</p>
    <p class="muted">${recorded ? `Recorded ${recorded.recordedAt ? seasonFmtTime(recorded.recordedAt) : ''} for ${recorded.date} (${recorded.source || 'slate'}).` : `<span class="warn">Preview from the current slate — not recorded yet; your daily run records tonight's pitch.</span>`}</p>
    ${night.tickets.map(ticket).join('')}
    <h4 style="margin-top:18px">Record — from ${S.firstNight}</h4>
    <div style="overflow-x:auto"><table><tr><th>Recipe</th><th class="num">Nights</th><th class="num">Tickets</th><th class="num">Won</th><th class="num">Legs hit</th><th class="num">Units</th><th class="num" title="edge legs: did DraftKings' price move toward our side between the pitch and the close">Line moved</th></tr>${recRow('floor', 'Floor')}${recRow('edge', 'Edge')}</table></div>
  </div>`;
}

// ---------- matchup lab ----------

function renderLab() {
  const s = seasonState.slate, lab = seasonState.lab;
  const abbrs = Object.keys(s.teams).sort();
  // The feed carries only the teams playing that day, so a day off leaves nobody to compare.
  if (abbrs.length < 2) return `<div class="home-empty">No games on this slate, so there are no teams to compare. The Lab is back with the next slate that has games.</div>`;
  if (!lab.home || !s.teams[lab.home]) lab.home = abbrs[0];
  if (!lab.away || !s.teams[lab.away]) lab.away = abbrs.find(a => a !== lab.home) || abbrs[0];
  const game = makeCustomGame(lab.home, lab.away);
  const opts = { restOverride: lab.rest, availabilityOverride: lab.avail };
  const proj = projectSeasonGame(game, s, opts);
  const friendInput = lab.friendP != null ? lab.friendP : '';
  const blend = blendGameForecast({ pOurs: proj.pHome, pFriend: lab.friendP != null ? lab.friendP / 100 : null, mlHome: lab.mlHome, mlAway: lab.mlAway, spreadHome: null });

  const teamSel = (side) => `<select onchange="seasonLabSet('${side}', this.value)">${abbrs.map(a => `<option value="${a}"${lab[side] === a ? ' selected' : ''}>${a} — ${s.teams[a].city} ${s.teams[a].name}</option>`).join('')}</select>`;
  const restSel = (side) => {
    const r = { ...s.teams[lab[side]].rest, ...(lab.rest[side] || {}) };
    const v = r.backToBack ? 'b2b' : r.threeInFour ? '3in4' : r.restDays >= SEASON_REST.longRestDays ? 'long' : 'normal';
    return `<select onchange="seasonLabRest('${side}', this.value)">
      <option value="normal"${v === 'normal' ? ' selected' : ''}>1-2 days rest</option>
      <option value="b2b"${v === 'b2b' ? ' selected' : ''}>back-to-back</option>
      <option value="3in4"${v === '3in4' ? ' selected' : ''}>3 in 4 nights</option>
      <option value="long"${v === 'long' ? ' selected' : ''}>3+ days rest</option></select>`;
  };
  const playerList = (side) => s.teams[lab[side]].players.filter(p => p.avg && p.avg.min >= 8).sort((a, b) => b.avg.min - a.avg.min).map(p => {
    const av = p.id in lab.avail ? lab.avail[p.id] : p.availability;
    return `<div class="lab-player"><span>${p.name} <span class="muted">${p.pos}</span></span>
      <select onchange="seasonLabAvail('${p.id}', this.value)">
        ${[[1, 'in'], [0.9, 'probable'], [0.5, 'questionable'], [0.1, 'doubtful'], [0, 'OUT']].map(([v, l]) => `<option value="${v}"${Math.abs(av - v) < 0.01 ? ' selected' : ''}>${l}</option>`).join('')}
      </select><span class="mins">${p.avg.min.toFixed(0)} min · ${p.avg.pts.toFixed(1)} pts</span></div>`;
  }).join('');

  return `<div class="lab">
    <div class="lab-col"><h3>Home</h3><div class="lab-row"><label>Team</label>${teamSel('home')}</div><div class="lab-row"><label>Rest</label>${restSel('home')}</div><div class="lab-players">${playerList('home')}</div></div>
    <div class="lab-col"><h3>Away</h3><div class="lab-row"><label>Team</label>${teamSel('away')}</div><div class="lab-row"><label>Rest</label>${restSel('away')}</div><div class="lab-players">${playerList('away')}</div></div>
    <div class="lab-col lab-result">
      <div class="sg-pick">${proj.pHome >= 0.5 ? lab.home : lab.away} <small>${((proj.pHome >= 0.5 ? proj.pHome : 1 - proj.pHome) * 100).toFixed(1)}% · ${seasonFmtMargin(lab.home, proj.margin)} · ${lab.home} ${proj.homeScore} – ${lab.away} ${proj.awayScore} · total ${proj.total.toFixed(0)}</small></div>
      <div class="lab-row"><label>NB.AI %</label><input type="number" min="1" max="99" step="0.1" value="${friendInput}" placeholder="${lab.home} win %" oninput="seasonLabFriend(this.value)">
        <label>ML</label><input type="number" step="5" value="${lab.mlHome ?? ''}" placeholder="${lab.home}" oninput="seasonLabMl('mlHome', this.value)"><input type="number" step="5" value="${lab.mlAway ?? ''}" placeholder="${lab.away}" oninput="seasonLabMl('mlAway', this.value)"></div>
      <div class="sg-chips" style="margin:10px 0">${seasonChip('Ours', proj.pHome, lab.home, lab.away)}${seasonChip('NB.AI', lab.friendP != null ? lab.friendP / 100 : null, lab.home, lab.away)}${seasonChip('Market', blend.pMarket, lab.home, lab.away, 'market')}${seasonChip('Blend', blend.pBlend, lab.home, lab.away, 'blend')}</div>
      <table class="lineage">${proj.lineage.map(l => `<tr><td>${l.label}</td><td class="num ${l.delta >= 0 ? 'pos' : 'neg'}">${l.delta >= 0 ? '+' : ''}${l.delta.toFixed(1)}</td><td class="num">${l.running >= 0 ? '+' : ''}${l.running.toFixed(1)}</td><td class="detail">${l.detail || ''}</td></tr>`).join('')}</table>
      <h4 style="margin-top:14px;font-size:11px;text-transform:uppercase;color:var(--text-dim)">${lab.away} props</h4>${renderPropsTable(lab.away, lab.home, opts)}
      <h4 style="margin-top:14px;font-size:11px;text-transform:uppercase;color:var(--text-dim)">${lab.home} props</h4>${renderPropsTable(lab.home, lab.away, opts)}
    </div>
  </div>`;
}

function seasonLabSet(side, abbr) { seasonState.lab[side] = abbr; seasonState.lab.rest[side] = {}; renderSeasonApp(); }
function seasonLabRest(side, v) {
  seasonState.lab.rest[side] = v === 'b2b' ? { backToBack: true, threeInFour: false, restDays: 0 }
    : v === '3in4' ? { backToBack: false, threeInFour: true, restDays: 1 }
    : v === 'long' ? { backToBack: false, threeInFour: false, restDays: 3 }
    : { backToBack: false, threeInFour: false, restDays: 1 };
  renderSeasonApp();
}
function seasonLabAvail(id, v) { seasonState.lab.avail[id] = parseFloat(v); renderSeasonApp(); }
function seasonLabFriend(v) { const n = parseFloat(v); seasonState.lab.friendP = isFinite(n) && n > 0 && n < 100 ? n : null; seasonLabRefreshResult(); }
function seasonLabMl(key, v) { const n = parseFloat(v); seasonState.lab[key] = isFinite(n) && n !== 0 ? n : null; seasonLabRefreshResult(); }
function seasonLabRefreshResult() {
  // Re-render only the result column so the number inputs keep focus.
  const main = document.getElementById('seasonMain');
  const tmp = document.createElement('div'); tmp.innerHTML = renderLab();
  const fresh = tmp.querySelector('.lab-result .sg-chips');
  const cur = main.querySelector('.lab-result .sg-chips');
  if (fresh && cur) cur.innerHTML = fresh.innerHTML;
}

// ---------- results by day ----------

// Live = the ledger (recorded before tip-off). Replay = replay-season.js's walk-forward rows,
// predicted after the fact from data published before each game; never mixed with the ledger.
const SEASON_RESULT_MODELS_LIVE = [['ours', 'Ours'], ['oursClean', 'Ours · 2025-26'], ['oursAdj', 'Ours · opp-adj'], ['nbai', 'NB.AI'], ['walk', 'Claude (walk)'], ['market', 'Market']];
const SEASON_RESULT_MODELS_REPLAY = [['ours', 'Ours'], ['oursPre', 'Ours + preseason'], ['oursAdj', 'Ours · opp-adj'], ['market', 'Market']];
function seasonResultModels() { return seasonState.results.mode === 'replay' ? SEASON_RESULT_MODELS_REPLAY : SEASON_RESULT_MODELS_LIVE; }
function seasonResultsRows() {
  if (seasonState.results.mode !== 'replay') { const live = loadSeasonLedger(); return live.concat(seasonBackfillRows(live)); }
  return typeof SEASON_REPLAY !== 'undefined' && SEASON_REPLAY && Array.isArray(SEASON_REPLAY.rows) ? SEASON_REPLAY.rows : [];
}

// Days the daily record did not run, rebuilt after the fact (js/season/data/season-backfill.js):
// the leak-free replay's prediction, DraftKings' close and the final, with each night's tickets
// rebuilt by the frozen ticket code. Shown on the results page tagged "Backfilled"; never counted in
// the season totals, the Ledger tab or any ticket record (those read only the recorded ledgers).
function seasonBackfillRows(live) {
  if (typeof SEASON_BACKFILL === 'undefined' || !SEASON_BACKFILL || !Array.isArray(SEASON_BACKFILL.rows)) return [];
  const have = new Set((live || []).map(r => String(r.id)));
  return SEASON_BACKFILL.rows.filter(r => !have.has(String(r.id)));
}
function seasonBackfillNight(date) {
  return typeof SEASON_BACKFILL !== 'undefined' && SEASON_BACKFILL && Array.isArray(SEASON_BACKFILL.nights) ? SEASON_BACKFILL.nights.find(n => n.date === date) || null : null;
}
const _bfMoney = (v) => `${v >= 0 ? '+' : '−'}$${Math.abs(v).toFixed(2)}`;
const _bfMl = (o) => o == null ? '—' : o > 0 ? '+' + o : String(o);
const _bfOut = (hit) => hit == null ? '<span class="muted">open</span>' : hit ? '<span class="res-mark ok">✓</span>' : '<span class="res-mark bad">✗</span>';

// One backfilled night's tickets, graded: what the daily record would have pitched.
function renderBackfillTickets(n) {
  if (!n) return '';
  const stake = typeof SEASON_FLAT_SPEC !== 'undefined' ? SEASON_FLAT_SPEC.stake : 25;
  const profit = (odds, hit) => typeof flatProfit === 'function' ? flatProfit(odds, hit, stake) : 0;
  const line = [];
  for (const t of n.pitch1 || []) {
    const name = t.recipe === 'floor' ? 'Floor ticket (pitch-1)' : 'Edge ticket (pitch-1)';
    if (t.status !== 'pitched') { line.push(`<li><b>${name}</b>: <span class="muted">no ticket — ${t.reason}</span></li>`); continue; }
    const legs = t.legs.map(l => l.type === 'prop'
      ? `${l.name} ${l.stat.toUpperCase()} o${l.line}${l.result ? ` ${_bfOut(l.result.outcome === 'void' ? null : l.result.outcome === 'hit')}${l.result.actual != null ? ' ' + l.result.actual : ''}` : ''}`
      : `${l.team} ${_bfMl(l.odds)} ${l.result ? _bfOut(l.result.outcome === 'hit') : ''}`).join(' · ');
    const won = t.result ? t.result.outcome === 'win' : null;
    line.push(`<li><b>${name}</b>: ${legs} → ${_bfOut(won)} ${t.result ? t.result.outcome : ''}${t.price != null ? ` <span class="muted">at ${_bfMl(t.price)}</span>` : t.fairAmerican != null ? ` <span class="muted">fair ${_bfMl(t.fairAmerican)}, no price on file</span>` : ''}</li>`);
  }
  const f = n.pitch2;
  if (f) line.push(f.status === 'pitched'
    ? `<li><b>Favourites ticket (pitch-2, ${f.label})</b>: ${f.legs.map(l => `${l.team} ${_bfMl(l.odds)} ${_bfOut(l.result && l.result.outcome === 'hit')}`).join(' · ')} → ${_bfOut(f.result && f.result.outcome === 'win')} <span class="muted">at ${_bfMl(f.price)}</span></li>`
    : `<li><b>Favourites ticket (pitch-2)</b>: <span class="muted">no ticket — ${f.reason}</span></li>`);
  const p3 = n.pitch3 || { legs: [] };
  line.push(`<li><b>Edge straights (pitch-3)</b>: ${p3.legs.length ? p3.legs.map(l => `${l.team} ${_bfMl(l.odds)} <span class="muted">(${(l.edge * 100).toFixed(1)} pts, ${l.tier})</span> ${_bfOut(l.hit)} <span class="muted">${_bfMoney(profit(l.odds, l.hit))}</span>`).join(' · ') : '<span class="muted">none (no 5+ pt gap)</span>'}${p3.pair ? `<br><b>Pair</b>: ${p3.pair.legs.map(l => l.team).join(' + ')} ${_bfMl(p3.pair.odds)} ${_bfOut(p3.pair.hit)} <span class="muted">${_bfMoney(profit(p3.pair.odds, p3.pair.hit))}</span>` : ''}</li>`);
  if (n.pitch4) line.push(`<li><b>Upset calls (pitch-4)</b>: ${n.pitch4.calls.length ? n.pitch4.calls.map(c => `${c.team} ${_bfMl(c.odds)} <span class="muted">(ours ${(c.pModel * 100).toFixed(0)}% vs ${(c.pMarket * 100).toFixed(0)}%)</span> ${_bfOut(c.hit)} <span class="muted">${_bfMoney(profit(c.odds, c.hit))}</span>`).join(' · ') : '<span class="muted">no call</span>'}</li>`);
  const fl = n.flat || [];
  const flTotal = fl.reduce((s, b) => s + profit(b.odds, b.hit), 0);
  line.push(`<li><b>Flat $${stake} favourites (flat-1)</b>: ${fl.length ? fl.map(b => `${b.team} ${_bfMl(b.odds)} ${_bfOut(b.hit)}`).join(' · ') + ` <span class="muted">→ ${_bfMoney(flTotal)}</span>` : '<span class="muted">none in the rule</span>'}</li>`);
  return `<section class="res-block"><h3 class="res-h">Tickets the daily run would have made <span class="muted">backfilled · not in any record</span></h3>${n.note ? `<p class="muted">${n.note}</p>` : ''}<ul class="res-legend">${line.join('')}</ul></section>`;
}

// The Pitch tab's view of the backfilled nights: one line a night, then the totals.
function renderBackfillSummary() {
  if (typeof SEASON_BACKFILL === 'undefined' || !SEASON_BACKFILL || !Array.isArray(SEASON_BACKFILL.nights) || !SEASON_BACKFILL.nights.length) return '';
  const B = SEASON_BACKFILL, S = B.summary || {}, stake = typeof SEASON_FLAT_SPEC !== 'undefined' ? SEASON_FLAT_SPEC.stake : 25;
  const profit = (odds, hit) => typeof flatProfit === 'function' ? flatProfit(odds, hit, stake) : 0;
  const tk = (t) => !t || t.status !== 'pitched' ? '<span class="muted">—</span>' : t.result ? (t.result.outcome === 'win' ? '<span class="pos">won</span>' : t.result.outcome === 'loss' ? '<span class="neg">lost</span>' : 'void') : 'open';
  const rows = B.nights.map(n => {
    const fl = n.pitch1.find(t => t.recipe === 'floor'), ed = n.pitch1.find(t => t.recipe === 'edge'), p3 = n.pitch3 || { legs: [] };
    const p3won = p3.legs.filter(l => l.hit).length, p3pl = p3.legs.reduce((s, l) => s + profit(l.odds, l.hit), 0) + (p3.pair ? profit(p3.pair.odds, p3.pair.hit) : 0);
    const flpl = (n.flat || []).reduce((s, b) => s + profit(b.odds, b.hit), 0);
    return `<tr><td><a href="#results/${n.date}" onclick="seasonState.tab='results';seasonResultsMode('live');seasonResultsGo('${n.date}');return false;">${seasonFmtDay(n.date)}</a></td><td>${tk(fl)}</td><td>${tk(ed)}</td><td>${tk(n.pitch2)}${n.pitch2 && n.pitch2.label ? ` <span class="muted">${n.pitch2.label}</span>` : ''}</td>
      <td class="num">${p3.legs.length ? `${p3won}/${p3.legs.length}` : '—'}${p3.pair ? ` + pair ${p3.pair.hit ? '✓' : '✗'}` : ''} <span class="muted">${p3.legs.length ? _bfMoney(p3pl) : ''}</span></td>
      <td class="num">${(n.flat || []).filter(b => b.hit).length}/${(n.flat || []).length} <span class="muted">${_bfMoney(flpl)}</span></td></tr>`;
  }).join('');
  const rec = (r) => r ? `${r.won}/${r.n} · ${_bfMoney(r.profit)} on $${r.staked}` : '—';
  return `<h3>Backfilled nights — ${seasonFmtDay(B.from)} to ${seasonFmtDay(B.to)} <span class="res-tag replay">not in any record</span></h3>
    <p class="muted">The daily run didn't record these nights. Each night's tickets were rebuilt afterwards by the same frozen rules, on the leak-free replay's slate (box scores from before the day, the official injury report 60+ minutes before tip), "recorded" an hour before the first tip and priced at DraftKings' close, then graded from the finals. Dec 1 is different: the record ran after 6 of 8 games tipped, so that night is the 6:04 PM feed snapshot run as a 6:05 PM record, with the injury report out by then and the snapshot's DraftKings prices. From Nov 30, missed games are rebuilt the same replay way on the next daily run (backfill-day.js), tickets over those games only: pitch-3, pitch-4 and flat-1, no floor or favourites ticket. Hindsight-free inputs, but not recorded before tip, so they stay out of every record above and below. Click a date for that night on Results by day.</p>
    <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Night</th><th>Floor</th><th>Edge</th><th>Favourites</th><th class="num">Edge straights (pitch-3)</th><th class="num">Flat $${stake}</th></tr>${rows}</table></div>
    <p class="muted">Totals: floor ${S.floor ? `${S.floor.won}/${S.floor.n}` : '—'} · edge ${S.edge ? `${S.edge.won}/${S.edge.n} (${S.edge.units >= 0 ? '+' : ''}${S.edge.units}u)` : '—'} · favourites ${S.favourites ? `${S.favourites.won}/${S.favourites.n} (${S.favourites.units >= 0 ? '+' : ''}${S.favourites.units}u)` : '—'} · pitch-3 straights ${rec(S.pitch3Straights)} · pairs ${rec(S.pitch3Pairs)} · flat ${rec(S.flat)}.</p>`;
}
// all25-1 (ALL25_SPEC.md): $25 on every parlay and leg the pitch rules produced, from the first pitched night.
function renderAll25Section() {
  if (typeof seasonAll25Summary !== 'function') return '';
  const S = SEASON_ALL25_SPEC;
  const sum = seasonAll25Summary(typeof loadSeasonLedger === 'function' ? loadSeasonLedger() : [],
    typeof SEASON_PITCH_LEDGER !== 'undefined' ? SEASON_PITCH_LEDGER : [], typeof SEASON_PITCH2_LEDGER !== 'undefined' ? SEASON_PITCH2_LEDGER : [],
    typeof SEASON_BACKFILL !== 'undefined' ? SEASON_BACKFILL : null);
  const L = sum.live;
  if (!L.nights) return '';
  const money = (x) => `<span class="${x > 0 ? 'pos' : x < 0 ? 'neg' : ''}">${x >= 0 ? '+' : '−'}$${Math.abs(x).toFixed(2)}</span>`;
  const roi = (t) => t.roi == null ? '—' : `${t.roi >= 0 ? '+' : '−'}${Math.abs(t.roi * 100).toFixed(1)}%`;
  const NAME = { floor: 'Floor', edge: 'Edge', favourites: 'Favourites', 'pitch-3 pair': 'pitch-3 pair', 'pitch-3': 'pitch-3 straights' };
  const row = (label, t, bold) => `<tr><td>${bold ? `<b>${label}</b>` : label}</td><td class="num">${t.n ? `${t.won}/${t.n}` : '—'}</td><td class="num">${t.staked ? '$' + t.staked : '—'}</td><td class="num">${t.n ? money(t.profit) : '—'}</td><td class="num">${roi(t)}</td>
    <td class="num">${t.unpriced.n ? `${t.unpriced.won}/${t.unpriced.n} <span class="muted">${money(t.unpriced.atFair)} at our price</span>` : '—'}</td></tr>`;
  const by = (o) => Object.entries(o).map(([k, t]) => row(`&nbsp;&nbsp;${NAME[k] || k}`, t)).join('');
  const B = sum.backfill;
  const nights = sum.perNight.map(n => `<tr${n.source === 'backfill' ? ' class="muted"' : ''}><td><a href="#results/${n.date}" onclick="seasonState.tab='results';seasonResultsMode('live');seasonResultsGo('${n.date}');return false;">${seasonFmtDay(n.date)}</a>${n.source === 'backfill' ? ' <span class="res-tag replay">backfilled</span>' : ''}</td>
    <td class="num">${n.parlays.n ? `${n.parlays.won}/${n.parlays.n}` : '—'}</td><td class="num">${n.legs.n ? `${n.legs.won}/${n.legs.n}` : '—'}</td><td class="num">${money(n.profit)}</td><td class="num">${n.running == null ? '—' : money(n.running)}</td></tr>`).join('');
  return `<h3>$${S.stake} on every parlay and leg — spec ${S.version}</h3>
    <p class="muted">What $${S.stake} on each ticket and each distinct leg would have made since ${seasonFmtDay(S.firstNight)}, at the price each ledger recorded (DraftKings). Floor tickets and prop legs have no recorded price (FanDuel's ladder doesn't reach our floor lines), so they're shown at our own fair price for reference and kept out of the dollars; a real book would pay less. A leg on more than one ticket counts once, under the first recipe that pitched it. flat-1 and fade-1 keep their own records below. Not a recommendation and never a stake size.</p>
    <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Recorded nights (${L.nights})</th><th class="num">Won</th><th class="num">Staked</th><th class="num">Profit</th><th class="num">ROI</th><th class="num">Unpriced floors</th></tr>
      ${row('Parlays', L.parlays, true)}${by(L.parlaysBy)}${row('Legs', L.legs, true)}${by(L.legsBy)}${row('All', L.all, true)}</table></div>
    ${B.nights ? `<p class="muted">Backfilled nights (${B.nights}, not in the total): ${B.all.won}/${B.all.n} priced bets, ${money(B.all.profit)} on $${B.all.staked} (${roi(B.all)}); unpriced floors ${B.all.unpriced.won}/${B.all.unpriced.n}.</p>` : ''}
    <div style="overflow-x:auto"><table class="parlay-legs"><tr><th>Night</th><th class="num">Parlays won</th><th class="num">Legs won</th><th class="num">Night</th><th class="num">Running (recorded)</th></tr>${nights}</table></div>`;
}
function seasonResultsMode(mode) {
  Object.assign(seasonState.results, { mode, date: null, calOpen: false, calMonth: null });
  seasonWriteHash();
  renderSeasonApp();
}

// Each model's call on a ledger row: { p, margin, implied } or null.
// Winner = the side its win probability favours (as on the Ledger tab).
// Margin: ours is the engine's; market is minus the home spread; NB.AI
// publishes no margin, so its margin is implied from P via the engine's σ.
function seasonModelCalls(r) {
  const num = v => typeof v === 'number' && isFinite(v);
  const call = (p, margin) => (num(p) || num(margin)) ? { p: num(p) ? p : null, margin: num(margin) ? margin : winProbToMargin(p), implied: !num(margin) } : null;
  return {
    ours: call(r.pOurs, r.marginOurs),
    oursPre: call(r.pOursPre, r.marginOursPre),
    oursClean: call(r.pOursClean, r.marginOursClean),
    oursAdj: call(r.pOursAdj, r.marginOursAdj),
    nbai: call(r.pFriend, null),
    walk: call(r.pWalk, null),
    market: call(r.pMarket, num(r.spreadHome) ? -r.spreadHome : null),
  };
}

// Settled ledger rows → { season, days:[{ date, games, pending, source, summary }] }, newest day first.
// summary[model] = { n, winners, absErr, closest }; a game's "closest" lists every model tied for the
// smallest margin miss (to 0.1 pt, as shown). Each model is scored only on games it forecast.
function seasonResultsByDay(rows) {
  const blank = () => Object.fromEntries(seasonResultModels().map(([k]) => [k, { n: 0, winners: 0, absErr: 0, closest: 0 }]));
  const add = (sum, g) => {
    seasonResultModels().forEach(([k]) => {
      const c = g.calls[k]; if (!c) return;
      const s = sum[k]; s.n++; s.winners += c.correct ? 1 : 0; s.absErr += c.err; s.closest += g.closest.includes(k) ? 1 : 0;
    });
  };
  const season = blank(), byDate = {};
  rows.forEach(r => {
    const day = byDate[r.date] || (byDate[r.date] = { date: r.date, games: [], pending: 0, sources: new Set(), summary: blank() });
    day.sources.add(r.source || 'nb.ai');
    const res = r.result;
    if (!res || typeof res.homeScore !== 'number' || typeof res.awayScore !== 'number') { day.pending++; return; }
    const actual = res.homeScore - res.awayScore;
    const calls = seasonModelCalls(r);
    Object.keys(calls).forEach(k => {
      const c = calls[k]; if (!c) return;
      c.pickHome = c.p != null ? c.p >= 0.5 : c.margin > 0;
      c.correct = c.pickHome === (actual > 0);
      c.err = Math.abs(c.margin - actual);                  // exact, for averages
      c.errShown = Math.round(c.err * 10) / 10;             // as displayed; closest compares these, so equal-looking misses tie
    });
    const best = Math.min(...Object.values(calls).filter(Boolean).map(c => c.errShown));
    const g = { row: r, actual, calls, closest: Object.keys(calls).filter(k => calls[k] && calls[k].errShown === best) };
    day.games.push(g); add(day.summary, g);
    if (r.source !== 'backfill') add(season, g);           // backfilled days show their own scores only
  });
  const days = Object.values(byDate).filter(d => d.games.length).sort((a, b) => b.date.localeCompare(a.date))
    .map(d => ({ ...d, source: d.sources.size === 1 ? [...d.sources][0] : 'mixed' }));
  const unsettledDates = Object.values(byDate).filter(d => !d.games.length).map(d => d.date);   // recorded, nothing final yet
  return { season, days, unsettledDates };
}

function renderResultsTab() {
  const { season, days, unsettledDates } = seasonResultsByDay(seasonResultsRows());
  const replay = seasonState.results.mode === 'replay';
  const spec = replay && typeof SEASON_REPLAY !== 'undefined' ? SEASON_REPLAY.spec : null;
  const modeBar = `<div class="res-mode" role="tablist" aria-label="Results source">
      <button role="tab" aria-selected="${!replay}" class="${replay ? '' : 'on'}" onclick="seasonResultsMode('live')">Live ledger</button>
      <button role="tab" aria-selected="${replay}" class="${replay ? 'on' : ''}" onclick="seasonResultsMode('replay')">Replay from opening night</button>
    </div>${replay ? `<p class="res-banner"><b>Replay</b> — predicted after the fact, game by game, from only what was published before each tip-off: 2025-26 team ratings, this season's earlier games, archived opening rosters and dated moves, and the official injury report ${spec ? spec.reportLeadMinutes : 60}+ minutes before tip. Engine frozen at ${spec ? spec.engine : '—'}. Kept apart from the live ledger and its scoring.</p>` : ''}`;
  if (!days.length) return `<div class="results">${modeBar}<div class="home-empty">${replay ? 'No replay rows yet — run <code>node replay-season.js</code>.' : 'No settled games yet. Results appear here the morning after a slate is settled (<code>./season-daily.sh</code>).'}</div></div>`;
  const d = seasonResultsSelected(days);
  const asc = days.map(x => x.date).sort(), i = asc.indexOf(d.date);
  const counted = days.filter(x => x.source !== 'backfill');
  const nGames = counted.reduce((n, x) => n + x.games.length, 0);
  // A day the record ran on only after some games tipped: its recorded rows plus backfilled ones (Dec 1).
  const partBf = d.source === 'mixed' && d.sources && d.sources.has('backfill');
  const tag = d.source === 'replay' ? '<span class="res-tag replay">Replay</span>' : d.source === 'backfill' ? '<span class="res-tag replay">Backfilled after the fact</span>' : d.source === 'espn' ? '<span class="res-tag">ESPN fallback · no NB.AI</span>' : partBf ? '<span class="res-tag replay">partly backfilled after the fact</span>' : d.source === 'mixed' ? '<span class="res-tag">partly ESPN fallback</span>' : '';
  const backfillNote = d.source === 'backfill' ? `<p class="res-banner"><b>Backfilled</b> — the daily run didn't record this day, so it was rebuilt afterwards: <b>Ours · 2025-26</b> is the leak-free replay (only box scores from before the day and the official injury report 60+ minutes before tip), <b>Claude (walk)</b> is Claude's pick written day by day before that day's results were fetched, and <b>Market</b> is DraftKings' close. Shown for completeness; not counted in the season totals or any live record.</p>`
    : partBf ? `<p class="res-banner"><b>Partly backfilled</b> — the daily run recorded this day only after some games had tipped. Those games were rebuilt afterwards from the snapshot taken before tip (see the note above the tickets below) and are shown for completeness; they aren't counted in the season totals or any live record. The games recorded before their tip appear once settled.</p>` : '';
  const r = seasonState.results;
  return `<div class="results">
    ${modeBar}
    <div class="res-nav">
      <button class="res-arrow" onclick="seasonResultsStep(-1)"${i > 0 ? '' : ' disabled'} aria-label="Previous day" title="Previous day (←)">‹</button>
      <div class="res-pick">
        <button class="res-datebtn" onclick="seasonResultsToggleCal()" aria-haspopup="dialog" aria-expanded="${r.calOpen}"><span class="res-date">${seasonFmtDay(d.date, true)}</span><span class="res-caret">▾</span></button>
        ${r.calOpen ? seasonResultsCalendar(days, d.date, unsettledDates) : ''}
      </div>
      <button class="res-arrow" onclick="seasonResultsStep(1)"${i < asc.length - 1 ? '' : ' disabled'} aria-label="Next day" title="Next day (→)">›</button>
      <span class="res-meta"><span class="muted">${d.games.length} game${d.games.length === 1 ? '' : 's'}${d.pending ? ` · ${d.pending} unsettled` : ''} · day ${i + 1} of ${asc.length}</span>${tag}</span>
    </div>
    ${backfillNote}
    ${seasonResultsDay(d)}
    ${d.source === 'backfill' || partBf ? renderBackfillTickets(seasonBackfillNight(d.date)) : ''}
    <section class="res-block res-season">
      <h3 class="res-h">Season to date <span class="muted">${nGames} games · ${counted.length} day${counted.length === 1 ? '' : 's'}${counted.length < days.length ? ` · ${days.length - counted.length} backfilled day${days.length - counted.length === 1 ? '' : 's'} not counted` : ''}</span></h3>
      ${seasonResultsScoreboard(season)}
      <ul class="res-legend">
        <li><b>Winner</b> ✓/✗: did the side the model gave over 50% win? The % is that side's win probability.</li>
        <li><b>Margin</b>: predicted winning margin; <i>off</i> = points from the final margin. <b>Closest</b> = the model(s) nearest the final; ties all count.</li>
        ${replay ? `<li>Market = DraftKings no-vig moneyline and closing spread — the closing line moved after our report cutoff, so it is the harder benchmark.</li>
        <li><b>Ours + preseason</b> shifts each team's prior by ${spec ? spec.preseasonCoef : 0.099} × its NBA-vs-NBA preseason margin per game (measured on 2016–2026); it fades as this season's games take over.</li>` : `<li>Market = DraftKings no-vig moneyline and closing spread. NB.AI publishes only win probabilities, so its margin (≈) is converted from them with the engine's σ = ${SEASON_MARGIN_SIGMA}.</li>
        <li><b>Ours</b> uses the feed's team ratings (NB.AI's, which already include this season's games); <b>Ours · 2025-26</b> is the same engine on last season's final ratings, recorded from Nov 5 on.</li>
        <li>Each model is scored only on games it forecast; ESPN-fallback days have no NB.AI, so those games are Ours vs Market.</li>`}
      </ul>
    </section>
  </div>`;
}

// The chosen day, or the latest one if none is chosen (or the chosen date has no results).
function seasonResultsSelected(days) { return days.find(x => x.date === seasonState.results.date) || days[0]; }

// dir -1 = the previous day with results, +1 = the next; no-op at either end.
function seasonResultsStep(dir) {
  const { days } = seasonResultsByDay(seasonResultsRows());
  if (!days.length) return;
  const asc = days.map(x => x.date).sort(), j = asc.indexOf(seasonResultsSelected(days).date) + dir;
  if (j >= 0 && j < asc.length) seasonResultsGo(asc[j]);
}

function seasonResultsGo(date) {
  seasonState.results.date = date;
  seasonState.results.calOpen = false;
  seasonWriteHash();
  renderSeasonApp();
}

function seasonResultsToggleCal(open) {
  const r = seasonState.results;
  r.calOpen = open == null ? !r.calOpen : !!open;
  if (r.calOpen) { const { days } = seasonResultsByDay(seasonResultsRows()); r.calMonth = seasonResultsSelected(days).date.slice(0, 7); }
  renderSeasonApp();
}

function seasonResultsMonth(dir) {
  const [y, m] = seasonState.results.calMonth.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + dir, 1));
  seasonState.results.calMonth = d.toISOString().slice(0, 7);
  renderSeasonApp();
}

// Month grid: days with settled games are buttons; everything else is inert.
function seasonResultsCalendar(days, selected, unsettledDates) {
  const month = seasonState.results.calMonth || selected.slice(0, 7);
  const [y, m] = month.split('-').map(Number);
  const byDate = Object.fromEntries(days.map(d => [d.date, d]));
  const unsettled = new Set(unsettledDates || []);
  const months = days.map(d => d.date.slice(0, 7)).sort();
  const lead = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(), len = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells = [];
  for (let k = 0; k < lead; k++) cells.push('<span></span>');
  for (let day = 1; day <= len; day++) {
    const iso = `${month}-${String(day).padStart(2, '0')}`, d = byDate[iso];
    if (d) cells.push(`<button class="res-cal-day has${iso === selected ? ' sel' : ''}" onclick="seasonResultsGo('${iso}')" title="${d.games.length} game${d.games.length === 1 ? '' : 's'} · ${d.source === 'backfill' ? `backfilled · Ours · 2025-26 ${d.summary.oursClean.winners}/${d.summary.oursClean.n}` : `Ours ${d.summary.ours.winners}/${d.summary.ours.n}`}">${day}</button>`);
    else cells.push(`<span class="res-cal-day${unsettled.has(iso) ? ' wait' : ''}"${unsettled.has(iso) ? ' title="Recorded — not settled yet"' : ''}>${day}</span>`);
  }
  const label = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'long', year: 'numeric' }).format(new Date(Date.UTC(y, m - 1, 1)));
  return `<div class="res-cal-backdrop" onclick="seasonResultsToggleCal(false)"></div>
    <div class="res-cal" role="dialog" aria-label="Choose a day">
      <div class="res-cal-head">
        <button class="res-arrow sm" onclick="seasonResultsMonth(-1)"${month > months[0] ? '' : ' disabled'} aria-label="Previous month">‹</button>
        <b>${label}</b>
        <button class="res-arrow sm" onclick="seasonResultsMonth(1)"${month < months[months.length - 1] ? '' : ' disabled'} aria-label="Next month">›</button>
      </div>
      <div class="res-cal-grid">${['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(w => `<span class="res-cal-wd">${w}</span>`).join('')}${cells.join('')}</div>
      <div class="res-cal-foot"><span class="res-cal-key has"></span> results <span class="res-cal-key wait"></span> awaiting results</div>
    </div>`;
}

function seasonResultsScoreboard(sum) {
  const present = seasonResultModels().filter(([k]) => sum[k].n);
  // Compare what is shown: whole-number win %, one-decimal margin miss, share of games closest.
  const pct = k => Math.round(sum[k].winners / sum[k].n * 100);
  const mae = k => (sum[k].absErr / sum[k].n).toFixed(1);
  const share = k => sum[k].closest / sum[k].n;
  const best = (f, pick) => pick(...present.map(([k]) => +f(k)));
  const top = { pct: best(pct, Math.max), mae: best(mae, Math.min), share: best(share, Math.max) };
  const lead = (on, html) => present.length > 1 && on ? `<b class="res-best">${html}</b>` : html;
  return `<table class="res-score">
    <tr><th>Model</th><th>Winners picked</th><th>Avg margin miss</th><th>Closest on margin</th></tr>
    ${seasonResultModels().map(([k, label]) => {
      const s = sum[k];
      if (!s.n && k === 'walk') return '';                  // only on backfilled days
      if (!s.n) return `<tr class="res-none"><td>${label}</td><td colspan="3">no forecasts</td></tr>`;
      return `<tr><td>${label}</td>
        <td>${lead(pct(k) === top.pct, `${s.winners} of ${s.n}`)} <span class="muted">${pct(k)}%</span></td>
        <td>${lead(+mae(k) === top.mae, `${k === 'nbai' ? '≈' : ''}${mae(k)} pts`)}</td>
        <td>${lead(share(k) === top.share, `${s.closest} of ${s.n}`)} <span class="muted">${Math.round(share(k) * 100)}%</span></td></tr>`;
    }).join('')}
  </table>`;
}

function seasonResultsDay(d) {
  const cols = seasonResultModels().filter(([k]) => d.summary[k].n);   // a model with no forecasts that day gets no column
  return `<section class="res-day">
    ${seasonResultsScoreboard(d.summary)}
    <div class="res-scroll"><table class="res-games">
      <tr><th>Game</th><th>Final</th>${cols.map(([, label]) => `<th>${label}</th>`).join('')}<th>Closest</th></tr>
      ${d.games.map(g => seasonResultsGameRow(g, cols)).join('')}
    </table></div>
  </section>`;
}

function seasonResultsGameRow(g, cols) {
  cols = cols || seasonResultModels();
  const r = g.row, res = r.result;
  const winner = g.actual > 0 ? r.home : r.away;
  const cell = k => {
    const c = g.calls[k];
    if (!c) return `<td class="res-cell res-na" title="${k === 'nbai' && r.source === 'espn' ? 'ESPN fallback slate — no NB.AI forecast' : 'No forecast recorded'}">—</td>`;
    const pick = c.pickHome ? r.home : r.away;
    const pp = c.p == null ? null : (c.pickHome ? c.p : 1 - c.p) * 100;
    const pPick = pp == null ? null : Math.round(pp) === 50 ? pp.toFixed(1) : Math.round(pp);   // a decimal near a coin flip
    const v = Math.abs(c.margin).toFixed(1), lead = c.margin > 0 ? r.home : r.away;
    const margin = v === '0.0' ? 'even' : `${lead === pick ? '' : lead + ' '}by ${c.implied ? '≈' : ''}${v}`;
    return `<td class="res-cell${g.closest.includes(k) ? ' res-closest' : ''}">
      <span class="res-mark ${c.correct ? 'ok' : 'bad'}">${c.correct ? '✓' : '✗'}</span><b>${pick}</b>${pPick != null ? ` <span class="res-pct">${pPick}%</span>` : ''}
      <span class="res-sub">${margin} · off ${c.errShown.toFixed(1)}</span></td>`;
  };
  const names = Object.fromEntries(seasonResultModels());
  return `<tr>
    <td class="res-game"${r.provenance ? ` title="Injury report ${seasonReportLabel(r.provenance.report)} · inputs ${r.provenance.inputsHash}"` : ''}>${r.away} @ ${r.home}${r.provenance ? `<span class="res-sub">report ${seasonReportLabel(r.provenance.report)}</span>` : ''}</td>
    <td class="res-final"><b>${winner} by ${Math.abs(g.actual)}</b><span class="res-sub">${r.away} ${res.awayScore} – ${r.home} ${res.homeScore}</span></td>
    ${cols.map(([k]) => cell(k)).join('')}
    <td class="res-who">${g.closest.map(k => names[k]).join(', ')}</td>
  </tr>`;
}

// ---------- ledger ----------

function renderLedgerTab() {
  const rows = loadSeasonLedger();
  const score = scoreForecasts(rows);
  const stack = stackWeightsFromLedger(rows);
  const settled = rows.filter(r => r.result).length;
  const tile = (name, label) => { const sc = score[name]; return sc && sc.n ? `<div class="score-tile"><div class="t">${label}</div><div class="v">${(sc.accuracy * 100).toFixed(1)}%</div><div class="s">Brier ${sc.brier}${sc.logLoss != null ? ' · log loss ' + sc.logLoss : ''}${sc.marginMae != null ? ' · MAE ' + sc.marginMae : ''}${sc.note ? ' · ' + sc.note : ''} · n=${sc.n}</div></div>` : `<div class="score-tile"><div class="t">${label}</div><div class="v">—</div><div class="s">no settled games</div></div>`; };
  return `<div class="ledger">
    <div class="lab-row"><button class="btn btn-primary btn-sm" onclick="seasonRecordTonight()">Record tonight's slate</button>
      <button class="btn btn-secondary btn-sm" onclick="seasonExportLedger()">Copy ledger JSON</button>
      <span class="muted">${rows.length} rows · ${settled} settled · recorded before tip-off only counts</span></div>
    ${typeof SEASON_TRUST !== 'undefined' ? renderTrustRules(rows) : ''}
    ${typeof SEASON_PROPS_LEDGER !== 'undefined' ? renderPropsRecord(SEASON_PROPS_LEDGER) : ''}
    <div class="scorecard">${tile('ours', 'Ours')}${tile('friend', 'NB.AI')}${tile('market', 'Market')}${tile('blend', 'Blend')}${tile('baseline', 'Always home')}</div>
    <p class="muted">Targets: no-vig closing line runs ≈ 67.8% / Brier 0.205 / margin MAE ≈ 10 over 13k+ games. ${stack.status === 'insufficient' ? `Stacking weights need ${stack.needed} settled games with all three forecasts (have ${stack.n}).` : `Stacking (${stack.status}, n=${stack.n}): logit P = ${stack.bias} + ${stack.weights.map((w, i) => `${w}·${stack.labels[i]}`).join(' + ')}. ${stack.note}`}</p>
    <table><tr><th>Date</th><th>Game</th><th>Ours</th><th>NB.AI</th><th>Market</th><th>Blend</th><th>Line</th><th>Result</th><th></th></tr>
    ${rows.slice().reverse().map(r => `<tr>
      <td>${r.date}${r.source === 'espn' ? ' <span class="muted" title="Recorded from the ESPN fallback slate (no NB.AI)">ESPN</span>' : ''}</td><td>${r.away} @ ${r.home}</td>
      <td>${seasonPct(r.pOurs)}<span class="muted"> ${seasonFmtMargin(r.home, r.marginOurs)}</span></td><td>${seasonPct(r.pFriend)}</td><td>${seasonPct(r.pMarket)}</td><td>${seasonPct(r.pBlend)}</td>
      <td>${r.spreadHome != null ? `${r.home} ${r.spreadHome > 0 ? '+' : ''}${r.spreadHome}` : '—'}${r.totalMarket != null ? ' / ' + r.totalMarket : ''}</td>
      <td>${r.result ? `${r.away} ${r.result.awayScore} – ${r.home} ${r.result.homeScore} ${seasonResultMark(r)}` : `<input id="aw-${r.id}" placeholder="${r.away}"> <input id="hm-${r.id}" placeholder="${r.home}">`}</td>
      <td>${r.result ? '' : `<button class="btn btn-secondary btn-sm" onclick="seasonSettle('${r.id}')">Settle</button>`}</td>
    </tr>`).join('')}
    </table>
    ${rows.length ? `<p class="muted" style="margin-top:10px"><a href="#" onclick="if(confirm('Clear browser-local ledger rows? Committed rows stay.')){clearLocalSeasonLedger();renderSeasonApp();}return false;">Clear local rows</a></p>` : ''}
  </div>`;
}

function seasonResultMark(r) {
  const y = r.result.homeScore > r.result.awayScore;
  const mark = (p) => p == null ? '' : ((p >= 0.5) === y ? '✓' : '✗');
  return `<span class="muted">ours ${mark(r.pOurs)} nb.ai ${mark(r.pFriend)} mkt ${mark(r.pMarket)}</span>`;
}

// Frozen trust rules: the live record (judged from SEASON_TRUST.judgedFrom), beside the replay's
// description of the same rules (eve variant — report from before 9 PM ET the evening before —
// against DraftKings' opening line; a development set, shown for context, never as evidence).
function seasonReplayTrustRows() {
  if (typeof SEASON_REPLAY === 'undefined' || !SEASON_REPLAY) return [];
  return SEASON_REPLAY.rows.filter(r => r.open && r.open.mlHome != null && r.open.mlAway != null && r.compsEve && r.pOursEve != null).map(r => ({
    date: r.date, home: r.home, away: r.away, result: r.result, mlHome: r.open.mlHome, mlAway: r.open.mlAway, book: 'DraftKings',
    close: r.mlHome != null && r.mlAway != null ? { mlHome: r.mlHome, mlAway: r.mlAway, book: 'DraftKings' } : null,
    trust: seasonTrustCheck({ pHome: r.pOursEve, margin: r.marginOursEve }, { mlHome: r.open.mlHome, mlAway: r.open.mlAway, spreadHome: r.open.spreadHome }, r.compsEve),
  }));
}
function renderTrustRules(rows) {
  const eras = seasonTrustRecordByEngine(rows), rep = seasonTrustRecord(seasonReplayTrustRows(), { from: '0000' });
  const repLabel = typeof SEASON_REPLAY !== 'undefined' && SEASON_REPLAY ? `${SEASON_REPLAY.spec.version}, engine ${SEASON_REPLAY.spec.engine}` : '';
  const cell = (g) => g.n || g.clvN ? `${g.n ? `${g.won}–${g.n - g.won} · ${g.units >= 0 ? '+' : ''}${g.units}u` : '—'}${g.clvN ? ` · line moved our way ${g.toward}/${g.clvN} (avg ${g.move >= 0 ? '+' : ''}${(g.move * 100).toFixed(1)} pp)` : ''}${g.clvSkipped ? ` · ${g.clvSkipped} close from another book skipped` : ''}` : '<span class="muted">none yet</span>';
  const line = (id, label, why, avoid) => `<tr><td><b>${id}</b></td><td>${label}${avoid ? ' <span class="muted">(fade our side)</span>' : ''}<div class="muted">${why}</div></td>${SEASON_TRUST_ENGINES.map(e => `<td>${cell(eras[e.engine][id] || {})}</td>`).join('')}<td class="muted">${cell(rep[id] || {})}</td></tr>`;
  return `<h4 style="margin-top:4px">Trust rules — frozen ${SEASON_TRUST.frozen}, judged from ${SEASON_TRUST.judgedFrom}, scored separately per engine</h4>
    <p class="muted">A rule fires when the picks engine's win probability beats the probability DraftKings' price implies by ${SEASON_TRUST.minEdge * 100}+ percentage points (pp) and one engine step drives the gap. Live: record at the price when recorded, and whether the line then moved toward our side by the close (same book only). Replay: the same rules on the eve variant — injury report from before 9 PM ET the evening before, results through that morning — against DraftKings' opening line. It is the development set the rules were drafted from (drafted on the tip-time variant, which had later news than the open), so it describes them and proves nothing; DraftKings' opening time is not recorded. Each live row is judged only with the engine that recorded it, from that engine's start: a new engine never re-judges earlier rows. The replay column is the current replay (${repLabel}).</p>
    <table><tr><th>Rule</th><th>When the gap is driven by</th>${SEASON_TRUST_ENGINES.map(e => `<th>Live · ${e.label}<div class="muted">${e.engine}, from ${e.judgedFrom}</div></th>`).join('')}<th>Replay (description only)</th></tr>
    ${line('ALL', 'Any edge', 'every game with an edge of ' + SEASON_TRUST.minEdge * 100 + '+ pp')}
    ${SEASON_TRUST.rules.map(r => line(r.id, r.label, r.why, r.avoid)).join('')}
    </table>
    ${typeof SEASON_LATE_FLIP !== 'undefined' ? renderLateFlipRule(rows) : ''}`;
}

// The late-injury-flip rule: live from its own judgedFrom; the replay row compares its eve
// variant with its tip-time variant at DraftKings' opening price (description only).
function seasonReplayLateRows() {
  if (typeof SEASON_REPLAY === 'undefined' || !SEASON_REPLAY) return [];
  return SEASON_REPLAY.rows.filter(r => r.pOursEve != null && r.open && r.open.mlHome != null && r.open.mlAway != null).map(r => ({
    date: r.date, home: r.home, away: r.away, result: r.result, mlHome: r.open.mlHome, mlAway: r.open.mlAway, book: 'DraftKings',
    close: r.mlHome != null && r.mlAway != null ? { mlHome: r.mlHome, mlAway: r.mlAway, book: 'DraftKings' } : null,
    late: { flip: (r.pOursEve >= 0.5) !== (r.pOurs >= 0.5), side: r.pOursEve >= 0.5 ? 'home' : 'away', spec: SEASON_REPLAY.spec.version },
  }));
}
// Props ledger (props-ledger.js): calibration of the recorded projections at bettable lines, no prices yet.
function renderPropsRecord(allRows) {
  // One props model at a time: the current version's rows; earlier models are counted, not mixed in.
  const rows = allRows.filter(r => propRowVersion(r) === SEASON_PROP.version), older = allRows.length - rows.length;
  const all = seasonPropsRecord(rows), open = rows.filter(r => !r.result).length;
  const pc = (x) => x == null ? '—' : `${(x * 100).toFixed(0)}%`;
  const at = (c) => c && c.n ? `${pc(c.over)} <span class="muted">vs ${pc(c.expected)} · n=${c.n}</span>` : '—';
  const line = (label, st) => st && st.n ? `<tr><td>${label}</td><td class="num">${st.n}</td><td class="num">${st.mae}</td><td class="num">${st.bias >= 0 ? '+' : ''}${st.bias}</td><td class="num">${at(st.proj)}</td><td class="num">${at(st.p75)}</td><td class="num">${at(st.floor)}</td></tr>` : `<tr><td>${label}</td><td class="num">0</td><td colspan="5" class="muted">nothing settled yet</td></tr>`;
  const tier = (f) => seasonPropsRecord(rows, { filter: f }).stats.pra;
  return `<h4 style="margin-top:14px">Props ledger — pre-tip projections graded from box scores</h4>
    <p class="muted">Every rotation player's projection (${SEASON_PROPS_MIN_MINUTES}+ projected minutes) on the picks engine's slate, recorded with the slate and graded from ESPN box scores. No prop prices yet, so this measures calibration, not edge. Each projection is checked at three half-point lines: the one nearest the projection, the highest the model gives a 75% chance of going over, and the highest it gives 90% — a floor leg's deep alternate line. Each cell is the share that went over <span class="muted">vs the model's average chance at those lines</span>; calibrated when they match. Projections assume the player plays (DraftKings voids a prop when he sits), so players who did not play are counted apart. Players in one game move together (pace, blowouts), so a night or two says little — read it over dozens of games. Model ${SEASON_PROP.version}: ${all.n} settled (${all.games} games, ${all.played} played), ${open} open${older ? ` · ${older} rows from earlier props models not counted` : ''}.</p>
    <table><tr><th>Stat</th><th class="num">n</th><th class="num">MAE</th><th class="num">Bias</th><th class="num">Over the projection line</th><th class="num">Over the 75% line</th><th class="num">Over the 90% floor</th></tr>
      ${SEASON_PROPS_STATS.map(s => line(s === 'tpm' ? '3PM' : s.toUpperCase(), all.stats[s])).join('')}
      ${line('PRA · top 5 minutes', tier(r => r.rank <= 5))}${line('PRA · rest of rotation', tier(r => r.rank > 5))}
    </table>
    <p class="muted">Minutes: MAE ${all.minutes.mae != null ? all.minutes.mae : '—'} · did not play ${pc(all.minutes.dnp)} (listed availability implied ${pc(all.minutes.dnpExpected)}) · played under 70% of projected minutes ${pc(all.minutes.short)}. Bias = actual − projection.</p>`;
}

function renderLateFlipRule(rows) {
  const rep = seasonReplayLateRows(), repSpec = typeof SEASON_REPLAY !== 'undefined' && SEASON_REPLAY ? SEASON_REPLAY.spec.version : null;
  const cell = (g) => `${g.flips} flip${g.flips === 1 ? '' : 's'} in ${g.checked} checked${g.n ? ` · ${g.won}–${g.n - g.won} · ${g.units >= 0 ? '+' : ''}${g.units}u` : ''}${g.clvN ? ` · line moved our way ${g.toward}/${g.clvN} (avg ${g.move >= 0 ? '+' : ''}${(g.move * 100).toFixed(1)} pp)` : ''}`;
  const both = (src, rule, from) => `${cell(seasonLateFlipRecord(src, { rule, from }))}<div class="muted">later side: ${cell(seasonLateFlipRecord(src, { rule, from, side: 'later' })).replace(/^.*? checked( · )?/, '') || '—'}</div>`;
  // The replay column describes a rule only on its own pipeline; LATE's (replay-7) is in its frozen text.
  const replayCell = (R) => R.spec === repSpec ? both(rep, R.id, '0000') : `drafted on ${R.spec}, since superseded — see the rule's text`;
  return `<h4 style="margin-top:14px">Late injury flip (LATE, LATE2)</h4>
    <p class="muted">Compares two of our own picks from the replay-tested pipeline, recorded with each row: one from the injury report before 9 PM ET the evening before, one from the latest report at record time. When they pick different winners the rule takes the earlier side, at the price recorded. LATE was frozen on the pipeline as it stood (replay-7), which counted a team that had not filed its report yet — the second night of a back-to-back — as fully healthy; LATE2 is the same rule on replay-8, which carries that team's previous filing forward. Each rule judges only rows checked on its own pipeline. Replay: eve variant against the tip-time variant at DraftKings' opening price — a development set.</p>
    <table><tr><th>Rule</th><th>Live</th><th>Replay (description only)</th></tr>
    ${SEASON_LATE_RULES.map(R => `<tr><td><b>${R.id}</b><div class="muted">frozen ${R.frozen}, judged from ${R.judgedFrom}, ${R.spec}</div><div class="muted">${R.why}</div></td><td>${both(rows, R.id, R.judgedFrom)}</td><td class="muted">${replayCell(R)}</td></tr>`).join('')}
    </table>`;
}

function seasonRecordTonight() {
  const s = seasonState.slate;
  const now = new Date();
  const entries = s.games.filter(g => !g.tip || new Date(g.tip) > now).map(g => {
    const { proj, blend, clean, adj } = seasonGameForecast(g);
    return buildLedgerEntry(g, proj, blend, s, clean, adj);
  });
  const res = recordSeasonEntries(entries);
  const skippedTip = s.games.length - entries.length;
  alert(`Recorded ${res.added} game(s); ${res.skipped} already on the ledger${skippedTip ? `; ${skippedTip} skipped (already tipped off)` : ''}.`);
  renderSeasonApp();
}

function seasonSettle(id) {
  const aw = parseInt(document.getElementById('aw-' + id).value, 10);
  const hm = parseInt(document.getElementById('hm-' + id).value, 10);
  if (!isFinite(aw) || !isFinite(hm)) { alert('Enter both scores.'); return; }
  settleSeasonEntry(id, hm, aw);
  renderSeasonApp();
}

function seasonExportLedger() {
  const json = exportSeasonLedgerJson();
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).then(() => alert('Ledger JSON copied.'));
  else prompt('Ledger JSON', json);
}

// ---------- data / import ----------

function renderImportPanel(noSlate) {
  return `<div class="import-box">
    ${noSlate ? '<p class="warn" style="color:var(--yellow);margin-bottom:10px">No slate is loaded.</p>' : ''}
    <p class="muted" style="margin-bottom:10px">Daily: <code>./season-daily.sh</code> (any time settles yesterday; from 11 AM ET also records tonight — once per day each), then commit <code>js/season/data/slate-snapshot.js</code> + <code>season-ledger.js</code>. <code>./season-daily.sh --status</code> shows what has run. If NB.AI has not refreshed, <code>./season-daily.sh --espn</code> (automatic from 5 PM ET) records from ESPN instead. Browser-only fallback: paste the NB.AI <code>saved.json</code> below, and optionally the <code>/api/rankings</code> document, then import. The import stays in this browser only.</p>
    <textarea id="importSaved" placeholder="saved.json contents"></textarea>
    <textarea id="importRankings" placeholder="/api/rankings contents (optional — supplies NB.AI win probabilities and lines)" style="min-height:80px;margin-top:8px"></textarea>
    <div class="lab-row" style="margin-top:10px"><button class="btn btn-primary btn-sm" onclick="seasonImport()">Import</button>
      ${seasonState.slateOrigin === 'imported' ? `<button class="btn btn-secondary btn-sm" onclick="localStorage.removeItem(SEASON_SLATE_STORAGE_KEY);seasonBoot()">Revert to committed snapshot</button>` : ''}
      <span id="importMsg" class="muted"></span></div>
  </div>`;
}

function seasonImport() {
  const msg = document.getElementById('importMsg');
  try {
    const saved = JSON.parse(document.getElementById('importSaved').value);
    const rkRaw = document.getElementById('importRankings').value.trim();
    const rankings = rkRaw ? JSON.parse(rkRaw) : null;
    const slate = adaptNbaiSlate(saved, rankings);
    localStorage.setItem(SEASON_SLATE_STORAGE_KEY, JSON.stringify(slate));
    seasonBoot();
    seasonSetTab('tonight');
  } catch (e) {
    msg.textContent = 'Import failed: ' + e.message;
  }
}

// ---------- formatting ----------

function seasonFmtTime(iso) {
  try { return new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(iso)) + ' ET'; }
  catch (e) { return iso; }
}
function seasonTodayIso() {
  try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
  catch (e) { return new Date().toISOString().slice(0, 10); }
}
function seasonFmtMargin(home, m) { if (m == null) return ''; return m >= 0 ? `${home} by ${Math.abs(m).toFixed(1)}` : `${home} −${Math.abs(m).toFixed(1)}`; }
function seasonFmtDay(iso, long) {
  try { return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: long ? 'long' : 'short', month: 'short', day: 'numeric' }).format(new Date(iso + 'T12:00:00Z')); }
  catch (e) { return iso; }
}
// "Injury-Report_2026-10-20_05_00PM.pdf" → "5:00 PM ET".
function seasonReportLabel(name) { const m = /_(\d{2})_(\d{2})([AP]M)\.pdf$/.exec(name || ''); return m ? `${+m[1]}:${m[2]} ${m[3]} ET` : (name || ''); }
function seasonPct(p) { return p == null ? '—' : (p * 100).toFixed(1) + '%'; }
