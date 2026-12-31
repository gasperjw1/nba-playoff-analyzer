// ============================================================
// OFFICIAL INJURY REPORT over a slate — fetch-slate.js --injuries
// ============================================================
// NB.AI is refreshed by hand, so its player statuses can lag the league's
// half-hourly injury report by hours. This lays the latest official report
// (parse-injury-report.py entries) over a slate's statuses, matched with the
// replay's name rules (replay-core.js). A team changes only if the report
// lists it for the slate date: listed players take the report's status;
// players the feed has as not fully available but the report omits become
// Available. The ledger is untouched: a recorded row stays as recorded.
//
// Trades (since 2026-12-31): for a day or so after one, the report can still list a player under
// his old team ("Not With Team", "Trade Pending") while the feed has him on the new one. The new
// team omitting him is then not a sign he is healthy: listed that way by another team → Out;
// marked that way only by the feed, or listed by another team for any other reason → the feed's
// status stands. (Dec 30: Davis, Green, Moody and Porzingis had all been made Available.)
//
// Uses (globals): REPLAY_TEAM_BY_NAME, REPLAY_AVAILABILITY, replayMatchReport, replayNormName (replay-core.js).
// ============================================================

const SEASON_TRADED_REASON = /not with team|trade pending/i;

// report: { name, at, entries }. Returns { slate, changes: [{ team, name, from, to }], unmatched: [entry] }.
function seasonApplyInjuryReport(slate, report) {
  const day = `${slate.date.slice(5, 7)}/${slate.date.slice(8, 10)}/${slate.date.slice(0, 4)}`;
  const tonight = new Set(slate.games.flatMap(g => [g.home, g.away]));
  const teams = {}, changes = [], unmatched = [];
  const todays = report.entries.filter(e => e.gameDate === day);
  for (const [abbr, t] of Object.entries(slate.teams)) {
    const entries = todays.filter(e => REPLAY_TEAM_BY_NAME[e.team] === abbr);
    // Full names only: a shortened-name guess is safe within one team, not across the league.
    const elsewhere = new Map(todays.filter(e => REPLAY_TEAM_BY_NAME[e.team] !== abbr).map(e => [replayNormName(e.player), e]));
    const otherTeams = (p) => elsewhere.get(replayNormName(p.name));
    const traded = (p) => { const e = otherTeams(p); return !!e && e.status === 'Out' && SEASON_TRADED_REASON.test(e.reason || ''); };
    if (!tonight.has(abbr) || (!entries.length && !t.players.some(traded))) { teams[abbr] = t; continue; }
    const m = replayMatchReport(entries, new Map(t.players.map(p => [p.id, p.name])), new Map());
    unmatched.push(...m.unmatched);
    teams[abbr] = { ...t, players: t.players.map(p => {
      const listed = p.id in m.availability, gone = !listed && traded(p);
      if (!listed && !gone && (p.availability >= 1 || !entries.length || otherTeams(p) || SEASON_TRADED_REASON.test(p.injury || ''))) return p;
      const [status, ...why] = listed ? m.notes[p.id].split(' — ') : gone ? ['Out', otherTeams(p).reason] : ['Available'];
      const q = { ...p, status, availability: listed ? m.availability[p.id] : gone ? 0 : 1, injury: why.join(' — ') || null };
      if (q.status !== p.status || q.availability !== p.availability) changes.push({ team: abbr, name: p.name, from: p.status, to: q.status });
      return q;
    }) };
  }
  return { slate: { ...slate, teams, injuryReport: { name: report.name, at: new Date(report.at).toISOString(), changes: changes.length } }, changes, unmatched };
}
