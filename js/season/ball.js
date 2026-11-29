// ============================================================
// BALL KNOWER TAB — the intuition track's record, written for a reader, not a model
// ============================================================
// Reads BALL_KNOWER_COLUMNS (js/season/data/ball-knower.js), which mirrors BALL_JOURNAL.md.
// Live nights count; retro (blind backfill) nights are shown but kept out of every record.
// No stake sizes, no probabilities: confidence words and hit/miss, as the journal does it.
//
// Uses (globals): seasonFmtDay (ui.js) when present.
// ============================================================

const _bkDay = (d) => (typeof seasonFmtDay === 'function' ? seasonFmtDay(d) : d);
const _bkEsc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Every graded call on a list of nights, flattened with its night attached.
function _bkCalls(nights) {
  const out = [];
  nights.forEach(n => n.games.forEach(g => g.calls.forEach(c => out.push({ ...c, date: n.date, matchup: g.matchup }))));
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

// The record the hero tiles show: live only, split by call type, confidence and parlay.
function seasonBallSummary(columns) {
  const cols = columns || (typeof BALL_KNOWER_COLUMNS !== 'undefined' ? BALL_KNOWER_COLUMNS : []);
  const live = cols.filter(c => c.kind === 'live'), retro = cols.filter(c => c.kind === 'retro');
  const lc = _bkCalls(live), rc = _bkCalls(retro);
  const parlays = live.filter(c => c.parlay && c.parlay.named);
  return {
    nights: live.length, retroNights: retro.length,
    all: _bkRec(lc), game: _bkRec(lc.filter(c => c.type === 'game')), player: _bkRec(lc.filter(c => c.type === 'player')),
    byConf: _bkByConf(lc), gameByConf: _bkByConf(lc.filter(c => c.type === 'game')), playerByConf: _bkByConf(lc.filter(c => c.type === 'player')),
    parlay: { won: parlays.filter(c => c.parlay.outcome === 'hit').length, lost: parlays.filter(c => c.parlay.outcome === 'miss').length, pending: parlays.filter(c => c.parlay.outcome === 'pending').length },
    retro: { all: _bkRec(rc), game: _bkRec(rc.filter(c => c.type === 'game')), player: _bkRec(rc.filter(c => c.type === 'player')) },
  };
}

const _bkMark = (o) => o === 'hit' ? '<b class="pos">HIT</b>' : o === 'miss' ? '<b class="neg">MISS</b>' : o === 'void' ? '<span class="muted">VOID</span>' : '<span class="muted">pending</span>';
const _bkConf = (c) => `<span class="bk-conf bk-${c}">${c}</span>`;

function _bkGame(g) {
  const head = `<div class="bk-game-h"><b>${_bkEsc(g.matchup)}</b>${g.tip ? ` <span class="muted">${_bkEsc(g.tip)}</span>` : ''}
    <span class="muted"> · ${_bkEsc(g.line)}${g.close ? ` → closed ${_bkEsc(g.close)}` : ''}${g.score ? ` · <b>${_bkEsc(g.score)}</b>` : ''}</span></div>`;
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
  return `<div class="bk-game">${head}<table class="bk-calls"><thead><tr><th>Conf.</th><th>Call and why</th><th>What happened</th><th></th></tr></thead><tbody>${rows}${passes}</tbody></table></div>`;
}

function _bkParlay(p) {
  if (!p || !p.named) return `<div class="pg-ticket muted"><div class="pg-ticket-h"><b>Prop parlay</b></div><div>${_bkEsc(p && p.why || 'No props were ranked this night.')}</div></div>`;
  const res = p.outcome === 'hit' ? ' · <b class="pos">WON</b>' : p.outcome === 'miss' ? ' · <b class="neg">LOST</b>' : p.outcome === 'pending' ? ' · <span class="muted">pending</span>' : '';
  return `<div class="pg-ticket pg-main"><div class="pg-ticket-h"><b>Prop parlay</b> <span class="muted">the legs I said I would actually put money on, in order</span>${res}</div>
    <ol class="pg-legs">${p.legs.map(l => `<li><b>${_bkEsc(l)}</b></li>`).join('')}</ol>
    <div class="bk-why" style="margin-top:8px"><b>Why these:</b> ${_bkEsc(p.why)}</div>
    ${p.result ? `<div class="pg-ticket-f">${_bkEsc(p.result)}</div>` : ''}</div>`;
}

function _bkNight(n, open) {
  const calls = _bkCalls([n]), rec = _bkRec(calls);
  const tag = n.kind === 'retro' ? '<span class="res-tag replay">retro · blind backfill · not counted</span>' : '<span class="res-tag">live</span>';
  const recStr = rec.n ? `${_bkRecStr(rec)}${rec.voids ? `, ${rec.voids} void` : ''}` : rec.pending ? `${rec.pending} calls pending` : '—';
  const notes = (n.notes || []).length ? `<div class="bk-sec"><b>Day-of notes</b> <span class="muted">(calls never change; these are what I learned before tip)</span>
      <ul class="bk-list">${n.notes.map(x => `<li><b>${_bkEsc(x.at)}</b> ${_bkEsc(x.text)}</li>`).join('')}</ul></div>` : '';
  const user = (n.userBets || []).length ? `<div class="bk-sec"><b>Your bets off the column</b><ul class="bk-list">${n.userBets.map(b => `<li><b>${_bkEsc(b.bet)}</b>, ${_bkEsc(b.taken)}. ${_bkEsc(b.result)}</li>`).join('')}</ul></div>` : '';
  const review = (n.review || []).length ? `<div class="bk-sec"><b>Post-mortem</b><ul class="bk-list">${n.review.map(x => `<li>${_bkEsc(x)}</li>`).join('')}</ul></div>` : '';
  return `<details class="bk-night"${open ? ' open' : ''}><summary><span class="bk-date">${_bkDay(n.date)}</span> <b>${_bkEsc(n.title)}</b> ${tag} <span class="bk-rec">${recStr}</span></summary>
    <div class="bk-body">
      <div class="muted pg-small">Written ${_bkEsc(n.written)}. Prices: ${_bkEsc(n.pricesAt)}.</div>
      <details class="pg-details"><summary>What I read before writing</summary><ul class="bk-list">${n.read.map(x => `<li>${_bkEsc(x)}</li>`).join('')}</ul></details>
      ${_bkParlay(n.parlay)}
      ${n.games.map(_bkGame).join('')}
      ${notes}${user}${review}
    </div></details>`;
}

function renderBallTab() {
  const cols = (typeof BALL_KNOWER_COLUMNS !== 'undefined' ? BALL_KNOWER_COLUMNS : []).slice().sort((a, b) => b.date.localeCompare(a.date));
  const s = seasonBallSummary(cols);
  const tile = (t, v, sub) => `<div class="pg-hero bk-tile"><div class="pg-hero-t">${t}</div><div class="pg-hero-v">${v}</div><div class="pg-hero-s">${sub}</div></div>`;
  const confLine = _bkConfStr(s.byConf);
  return `<div class="ledger pg bk">
    <div class="pg-head"><h2>Ball knower</h2>
      <p class="bk-intro">The intuition track. No model numbers: I read the last few games for each team (box scores, late play-by-play, recaps, the injury report), write what I see, and make calls before tip with one of three words: <b>lean</b>, <b>like</b>, <b>love</b>. Every player call carries a number. Calls are never edited; a change of mind is a dated note. Graded hit or miss against the box score, void if the player sat. Blind backfill nights are training and never count. The journal itself is <code>BALL_JOURNAL.md</code>.</p></div>
    <div class="bk-tiles">
      ${tile('Live record', _bkRecStr(s.all), `${s.all.n} graded calls over ${s.nights} night${s.nights === 1 ? '' : 's'}${s.all.pending ? ` · ${s.all.pending} pending` : ''}${s.all.voids ? ` · ${s.all.voids} void` : ''}`)}
      ${tile('Player calls', _bkRecStr(s.player), _bkConfStr(s.playerByConf))}
      ${tile('Game calls', _bkRecStr(s.game), _bkConfStr(s.gameByConf))}
      ${tile('Prop parlays', `${s.parlay.won}-${s.parlay.lost}`, `${s.parlay.pending ? `${s.parlay.pending} pending · ` : ''}the 2-3 legs I said I would bet`)}
    </div>
    <div class="muted pg-small bk-conf-line">By confidence word (live): ${confLine}. Retro nights, for training only: ${_bkRecStr(s.retro.all)} (game ${_bkRecStr(s.retro.game)}, player ${_bkRecStr(s.retro.player)}).</div>
    ${cols.map((n, i) => _bkNight(n, i === 0)).join('')}
  </div>`;
}
