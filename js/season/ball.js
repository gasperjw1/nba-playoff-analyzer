// ============================================================
// BALL KNOWER TAB — the intuition track's record, written for a reader, not a model
// ============================================================
// Reads BALL_KNOWER_COLUMNS (js/season/data/ball-knower.js), which mirrors BALL_JOURNAL.md.
// One night at a time, stepped with the same arrows as Results by Day (#ball/YYYY-MM-DD):
// the night's bets (straights from 12-01; the 11-27..11-30 parlays before), then one card per game
// showing its calls as chips; a card opens on
// click to show each call's reason, what happened, and the passes. Reading, notes and the
// post-mortem sit behind closed folds. Live nights count; retro nights are shown but kept out
// of every record. No stake sizes, no probabilities: confidence words and hit/miss.
//
// Uses (globals): seasonState, seasonFmtDay, seasonWriteHash, renderSeasonApp (ui.js) when present.
// ============================================================

const _bkDay = (d, long) => (typeof seasonFmtDay === 'function' ? seasonFmtDay(d, long) : d);
const _bkEsc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const _bkCols = () => (typeof BALL_KNOWER_COLUMNS !== 'undefined' ? BALL_KNOWER_COLUMNS : []).slice().sort((a, b) => a.date.localeCompare(b.date));
// The tab's own state (selected night, which cards are open); a plain object when ui.js is absent.
function _bkState() {
  if (typeof seasonState === 'undefined') return { date: null, open: {} };
  if (!seasonState.ball) seasonState.ball = { date: null, open: {} };
  return seasonState.ball;
}

// Every graded call on a list of nights, flattened with its night attached.
function _bkCalls(nights) {
  const out = [];
  nights.forEach(n => n.games.forEach(g => g.calls.forEach(c => out.push({ ...c, date: n.date, matchup: g.matchup }))));
  return out;
}

// The calls a night named as its straight bets, in the order named (ids not found are dropped).
function _bkBets(nights) {
  const out = [];
  nights.forEach(n => (n.bets || []).forEach(id => { const c = _bkCalls([n]).find(x => x.id === id); if (c) out.push(c); }));
  return out;
}

// hits-misses for a list of calls (void and pending are left out).
function _bkRec(calls) {
  const hit = calls.filter(c => c.outcome === 'hit').length, miss = calls.filter(c => c.outcome === 'miss').length;
  return { hit, miss, n: hit + miss, voids: calls.filter(c => c.outcome === 'void').length, pending: calls.filter(c => c.outcome === 'pending').length };
}
const _bkRecStr = (r) => `${r.hit}-${r.miss}`;
// The same record split by confidence word, words with no calls left out.
const _bkByConf = (calls) => ['love', 'like', 'lean'].map(k => ({ conf: k, ..._bkRec(calls.filter(c => c.conf === k)) })).filter(x => x.n || x.pending);
const _bkConfStr = (list) => list.map(x => `${x.conf} ${_bkRecStr(x)}${x.pending ? ` (${x.pending} open)` : ''}`).join(' · ') || '—';

// The record the hero tiles show: live only, split by call type, confidence, straight bets and parlay.
function seasonBallSummary(columns) {
  const cols = columns || _bkCols();
  const live = cols.filter(c => c.kind === 'live'), retro = cols.filter(c => c.kind === 'retro');
  const lc = _bkCalls(live), rc = _bkCalls(retro);
  const parlays = live.filter(c => c.parlay && c.parlay.named);
  const bets = _bkBets(live);
  return {
    straights: { won: bets.filter(c => c.outcome === 'hit').length, lost: bets.filter(c => c.outcome === 'miss').length, voids: bets.filter(c => c.outcome === 'void').length, pending: bets.filter(c => c.outcome === 'pending').length },
    nights: live.length, retroNights: retro.length,
    all: _bkRec(lc), game: _bkRec(lc.filter(c => c.type === 'game')), player: _bkRec(lc.filter(c => c.type === 'player')),
    byConf: _bkByConf(lc), gameByConf: _bkByConf(lc.filter(c => c.type === 'game')), playerByConf: _bkByConf(lc.filter(c => c.type === 'player')),
    parlay: { won: parlays.filter(c => c.parlay.outcome === 'hit').length, lost: parlays.filter(c => c.parlay.outcome === 'miss').length, pending: parlays.filter(c => c.parlay.outcome === 'pending').length },
    retro: { all: _bkRec(rc), game: _bkRec(rc.filter(c => c.type === 'game')), player: _bkRec(rc.filter(c => c.type === 'player')) },
  };
}

// ---------- navigation ----------

// The night to show: the one in state or the hash, else the latest.
function seasonBallSelected(cols) {
  const st = _bkState(), list = cols || _bkCols();
  return list.find(n => n.date === st.date) || list[list.length - 1] || null;
}
function seasonBallGo(date) {
  _bkState().date = date;
  if (typeof seasonWriteHash === 'function') seasonWriteHash();
  if (typeof renderSeasonApp === 'function') renderSeasonApp();
}
function seasonBallStep(dir) {
  const cols = _bkCols(), cur = seasonBallSelected(cols);
  if (!cur) return;
  const j = cols.findIndex(n => n.date === cur.date) + dir;
  if (j >= 0 && j < cols.length) seasonBallGo(cols[j].date);
}
function seasonBallToggle(key) {
  const st = _bkState();
  st.open[key] = !st.open[key];
  if (typeof renderSeasonApp === 'function') renderSeasonApp();
}

// ---------- pieces ----------

const _bkMark = (o) => o === 'hit' ? '<b class="pos">HIT</b>' : o === 'miss' ? '<b class="neg">MISS</b>' : o === 'void' ? '<span class="muted">VOID</span>' : '<span class="muted">pending</span>';
const _bkTick = (o) => o === 'hit' ? '<span class="pos">✓</span>' : o === 'miss' ? '<span class="neg">✗</span>' : o === 'void' ? '<span class="muted">void</span>' : '<span class="muted">·</span>';
const _bkConf = (c) => `<span class="bk-conf bk-${c}">${c}</span>`;

// A game card: collapsed, the matchup line and one chip per call; open, every call with its reason and the passes.
function _bkGameCard(n, g, i) {
  const key = `${n.date}:${i}`, open = !!_bkState().open[key], rec = _bkRec(g.calls);
  const recStr = rec.n ? `${_bkRecStr(rec)}${rec.voids ? `, ${rec.voids} void` : ''}` : rec.pending ? `${rec.pending} pending` : '';
  const chips = g.calls.map(c => `<span class="bk-chip">${_bkConf(c.conf)} ${_bkEsc(c.call)} ${_bkTick(c.outcome)}</span>`).join('');
  const head = `<div class="bk-card-h" onclick="seasonBallToggle('${key}')" role="button" aria-expanded="${open}">
      <div><b>${_bkEsc(g.matchup)}</b>${g.tip ? ` <span class="muted">${_bkEsc(g.tip)}</span>` : ''}${g.score ? ` · <b>${_bkEsc(g.score)}</b>` : ''}<span class="bk-card-rec">${recStr}</span></div>
      <div class="muted pg-small">${_bkEsc(g.line)}${g.close ? ` → closed ${_bkEsc(g.close)}` : ''}</div>
      <div class="bk-chips">${chips}${(g.passes || []).map(p => `<span class="bk-chip bk-chip-pass">pass: ${_bkEsc(p.call)}</span>`).join('')}</div>
      <div class="bk-card-more muted">${open ? 'hide reasons ▴' : 'reasons and results ▾'}</div></div>`;
  if (!open) return `<div class="pg-ticket bk-card">${head}</div>`;
  const rows = g.calls.map(c => `<tr>
      <td>${_bkConf(c.conf)}</td>
      <td><b>${_bkEsc(c.call)}</b> <span class="muted">${c.type}</span><div class="bk-why">${_bkEsc(c.why)}</div></td>
      <td class="bk-res">${c.result ? _bkEsc(c.result) : '<span class="muted">—</span>'}</td>
      <td class="bk-out">${_bkMark(c.outcome)}</td></tr>`).join('');
  const passes = (g.passes || []).map(p => `<tr class="bk-pass">
      <td><span class="bk-conf bk-pass-tag">pass</span></td>
      <td><b>${_bkEsc(p.call)}</b><div class="bk-why">${_bkEsc(p.why)}</div></td>
      <td class="bk-res">${p.result ? _bkEsc(p.result) : '<span class="muted">—</span>'}</td>
      <td class="bk-out"><span class="muted">not graded</span></td></tr>`).join('');
  return `<div class="pg-ticket bk-card bk-card-open">${head}
    <table class="bk-calls"><thead><tr><th>Conf.</th><th>Call and why</th><th>What happened</th><th></th></tr></thead><tbody>${rows}${passes}</tbody></table></div>`;
}

// The night's ticket: straight bets from 12-01, the parlay on the three nights that had one.
function _bkTicket(n) {
  if (n.parlay && n.parlay.named) return _bkParlay(n.parlay);
  const bets = _bkBets([n]);
  if (!bets.length) return `<div class="pg-ticket muted bk-bets"><div class="pg-ticket-h"><b>Straight bets</b></div><div>${_bkEsc(n.betsWhy || (n.parlay && n.parlay.why) || 'No bets were named this night.')}</div></div>`;
  const r = _bkRec(bets), res = r.n ? ` · <b>${_bkRecStr(r)}</b>${r.voids ? ` <span class="muted">(${r.voids} void)</span>` : ''}` : ' · <span class="muted">pending</span>';
  return `<div class="pg-ticket pg-main bk-bets"><div class="pg-ticket-h"><b>Straight bets</b> <span class="muted">the calls I would actually put money on, each on its own, in order</span>${res}</div>
    <ol class="pg-legs">${bets.map(c => `<li>${_bkConf(c.conf)} <b>${_bkEsc(c.call)}</b> <span class="muted">${_bkEsc(c.matchup)}</span> ${_bkMark(c.outcome)}${c.result && c.outcome !== 'pending' ? `<div class="bk-why">${_bkEsc(c.result)}</div>` : ''}</li>`).join('')}</ol>
    ${n.betsWhy ? `<details class="pg-details"><summary>Why these</summary><div class="bk-why">${_bkEsc(n.betsWhy)}</div></details>` : ''}</div>`;
}

function _bkParlay(p) {
  if (!p || !p.named) return `<div class="pg-ticket muted bk-parlay"><div class="pg-ticket-h"><b>Prop parlay</b></div><div>${_bkEsc(p && p.why || 'No props were ranked this night.')}</div></div>`;
  const res = p.outcome === 'hit' ? ' · <b class="pos">WON</b>' : p.outcome === 'miss' ? ' · <b class="neg">LOST</b>' : p.outcome === 'pending' ? ' · <span class="muted">pending</span>' : '';
  return `<div class="pg-ticket pg-main bk-parlay"><div class="pg-ticket-h"><b>Prop parlay</b> <span class="muted">the legs I said I would actually put money on, in order</span>${res}</div>
    <ol class="pg-legs">${p.legs.map(l => `<li><b>${_bkEsc(l)}</b></li>`).join('')}</ol>
    <details class="pg-details"><summary>Why these</summary><div class="bk-why">${_bkEsc(p.why)}</div></details>
    ${p.result ? `<div class="pg-ticket-f">${_bkEsc(p.result)}</div>` : ''}</div>`;
}

const _bkFold = (title, items, fmt) => (items && items.length ? `<details class="pg-details bk-fold"><summary>${title}</summary><ul class="bk-list">${items.map(fmt).join('')}</ul></details>` : '');

// ---------- the tab ----------

function renderBallTab() {
  const cols = _bkCols(), s = seasonBallSummary(cols), n = seasonBallSelected(cols);
  const tile = (t, v, sub) => `<div class="pg-hero bk-tile"><div class="pg-hero-t">${t}</div><div class="pg-hero-v">${v}</div><div class="pg-hero-s">${sub}</div></div>`;
  const intro = `<div class="pg-head"><h2>Ball knower</h2>
      <p class="bk-intro">The intuition track. No model numbers: I read the last few games for each team, write what I see, and make calls before tip with one of three words: <b>lean</b>, <b>like</b>, <b>love</b>. Every player call carries a number. Calls are never edited; a change of mind is a dated note. Graded hit or miss against the box score, void if the player sat. Blind backfill nights are training and never count. The journal itself is <code>BALL_JOURNAL.md</code>.</p></div>
    <div class="bk-tiles">
      ${tile('Live record', _bkRecStr(s.all), `${s.all.n} graded calls over ${s.nights} night${s.nights === 1 ? '' : 's'}${s.all.pending ? ` · ${s.all.pending} pending` : ''}${s.all.voids ? ` · ${s.all.voids} void` : ''}`)}
      ${tile('Player calls', _bkRecStr(s.player), _bkConfStr(s.playerByConf))}
      ${tile('Game calls', _bkRecStr(s.game), _bkConfStr(s.gameByConf))}
      ${tile('Straight bets', `${s.straights.won}-${s.straights.lost}`, `${s.straights.pending ? `${s.straights.pending} open · ` : ''}the calls I would put money on, one at a time, from 12-01 · parlays ${s.parlay.won}-${s.parlay.lost}, retired`)}
    </div>
    <div class="muted pg-small bk-conf-line">By confidence word (live): ${_bkConfStr(s.byConf)}. Retro nights, for training only: ${_bkRecStr(s.retro.all)} (game ${_bkRecStr(s.retro.game)}, player ${_bkRecStr(s.retro.player)}).</div>`;
  if (!n) return `<div class="ledger pg bk">${intro}<div class="home-empty">No column nights yet.</div></div>`;
  const i = cols.findIndex(x => x.date === n.date), calls = _bkCalls([n]), rec = _bkRec(calls);
  const nightRec = rec.n ? `${_bkRecStr(rec)}${rec.voids ? `, ${rec.voids} void` : ''}` : rec.pending ? `${rec.pending} calls pending` : '—';
  const tag = n.kind === 'retro' ? '<span class="res-tag replay">retro · blind backfill · not counted</span>' : '<span class="res-tag">live</span>';
  const nav = `<div class="res-nav">
      <button class="res-arrow" onclick="seasonBallStep(-1)"${i > 0 ? '' : ' disabled'} aria-label="Previous night" title="Previous night (←)">‹</button>
      <span class="res-date">${_bkDay(n.date, true)}</span>
      <button class="res-arrow" onclick="seasonBallStep(1)"${i < cols.length - 1 ? '' : ' disabled'} aria-label="Next night" title="Next night (→)">›</button>
      <span class="res-meta"><b>${_bkEsc(n.title)}</b> ${tag} <span class="muted">${n.games.length} game${n.games.length === 1 ? '' : 's'} · ${calls.length} calls · <b>${nightRec}</b> · night ${i + 1} of ${cols.length}</span></span>
    </div>
    <div class="muted pg-small bk-written">Written ${_bkEsc(n.written)}. Prices: ${_bkEsc(n.pricesAt)}.</div>`;
  const folds = _bkFold('What I read before writing', n.read, x => `<li>${_bkEsc(x)}</li>`)
    + _bkFold('Day-of notes (calls never change; these are what I learned before tip)', n.notes, x => `<li><b>${_bkEsc(x.at)}</b> ${_bkEsc(x.text)}</li>`)
    + _bkFold('Your bets off the column', n.userBets, b => `<li><b>${_bkEsc(b.bet)}</b>, ${_bkEsc(b.taken)}. ${_bkEsc(b.result)}</li>`)
    + _bkFold('Post-mortem', n.review, x => `<li>${_bkEsc(x)}</li>`);
  return `<div class="ledger pg bk">${intro}${nav}
    ${_bkTicket(n)}
    <div class="bk-cards">${n.games.map((g, k) => _bkGameCard(n, g, k)).join('')}</div>
    <div class="bk-folds">${folds}</div>
  </div>`;
}
