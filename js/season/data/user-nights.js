// ============================================================
// SEASON USER NIGHTS — recorded nights the user chose not to bet (2026-27)
// ============================================================
// One row per night with games recorded before tip where the user said they
// placed no bets. said is the day they told us. A recorded night with neither
// a bet (user-bets.js, user-legs.js) nor a row here is "not reported yet" and
// counts for nothing in the choices scoreboard (js/season/choices.js).
// Backfilled nights never go here: there was nothing on the site to bet on.
// note (optional): props-only bets that night; the scoreboard counts moneylines only.
// turnedDown (optional): why the user left a recommended pick, by team.
// Hand-maintained: add a row when the user says "no bets", never a guess.
// ============================================================
const SEASON_USER_NIGHTS = [
 {"date":"2026-11-10","choice":"sat out","said":"2026-11-13"},
 {"date":"2026-11-13","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-11-15","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-11-16","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-11-18","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-11-27","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-12-01","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-12-02","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-12-03","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-12-05","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-12-11","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-12-12","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-12-13","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-12-14","choice":"sat out","said":"2026-12-17"},
 {"date":"2026-12-17","choice":"sat out","said":"2026-12-24","note":"no moneylines; one all-props parlay (+121, lost), graded in BALL_JOURNAL.md"},
 {"date":"2026-12-19","choice":"sat out","said":"2026-12-24"},
 {"date":"2026-12-21","choice":"sat out","said":"2026-12-24"}
];
