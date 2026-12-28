// ============================================================
// SEASON USER LEGS — every moneyline the user placed, at their own price (2026-27)
// ============================================================
// One row per leg the user bet (FanDuel), at the price they took, as they
// reported it in chat; a team on two tickets the same night is one leg.
// Graded at runtime from season-ledger.js by gameId (js/season/flat.js) and
// tracked as flat straight bets under spec flat-1 (FLAT_SPEC.md). Tickets,
// with DraftKings prices and the models' chances, stay in user-bets.js.
// Hand-maintained: add a row per leg the user reports, never a result.
// straight marks a leg also bet on its own (the user said which from Nov 8 on).
// Nov 29 MEM: the user gave no price; +164 is FanDuel's at 3:38 PM ET, 16
// minutes before they reported the bet.
// ============================================================
const SEASON_USER_LEGS = [
 {"date":"2026-11-04","gameId":"401909922","team":"PHI","opponent":"DET","side":"away","odds":118,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909923","team":"WSH","opponent":"ATL","side":"home","odds":132,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909925","team":"BKN","opponent":"CHA","side":"home","odds":142,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909926","team":"NY","opponent":"CHI","side":"home","odds":-438,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909924","team":"BOS","opponent":"MIL","side":"home","odds":-384,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909927","team":"MEM","opponent":"IND","side":"home","odds":-198,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909928","team":"NO","opponent":"UTAH","side":"home","odds":-174,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909930","team":"HOU","opponent":"MIN","side":"home","odds":-228,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909933","team":"SA","opponent":"DAL","side":"home","odds":-438,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909934","team":"LAL","opponent":"SAC","side":"away","odds":-455,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909932","team":"POR","opponent":"PHX","side":"away","odds":-142,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909931","team":"DEN","opponent":"TOR","side":"home","odds":-190,"book":"FanDuel"},
 {"date":"2026-11-04","gameId":"401909935","team":"MIA","opponent":"LAC","side":"away","odds":-215,"book":"FanDuel"},
 {"date":"2026-11-05","gameId":"401909936","team":"PHX","opponent":"ORL","side":"home","odds":-108,"book":"FanDuel"},
 {"date":"2026-11-05","gameId":"401909937","team":"GS","opponent":"MIA","side":"home","odds":-270,"book":"FanDuel"},
 {"date":"2026-11-06","gameId":"401909291","team":"MEM","opponent":"OKC","side":"home","odds":182,"book":"FanDuel"},
 {"date":"2026-11-06","gameId":"401909293","team":"MIN","opponent":"NO","side":"away","odds":-122,"book":"FanDuel"},
 {"date":"2026-11-06","gameId":"401909294","team":"POR","opponent":"LAL","side":"away","odds":160,"book":"FanDuel"},
 {"date":"2026-11-06","gameId":"401909288","team":"BOS","opponent":"CHA","side":"away","odds":-400,"book":"FanDuel"},
 {"date":"2026-11-06","gameId":"401909287","team":"ATL","opponent":"WSH","side":"home","odds":-280,"book":"FanDuel"},
 {"date":"2026-11-06","gameId":"401909290","team":"DAL","opponent":"UTAH","side":"home","odds":-270,"book":"FanDuel"},
 {"date":"2026-11-06","gameId":"401909295","team":"SA","opponent":"SAC","side":"away","odds":-1400,"book":"FanDuel"},
 {"date":"2026-11-07","gameId":"401909940","team":"CLE","opponent":"NY","side":"home","odds":180,"book":"FanDuel"},
 {"date":"2026-11-07","gameId":"401909938","team":"DEN","opponent":"IND","side":"away","odds":-290,"book":"FanDuel"},
 {"date":"2026-11-07","gameId":"401909939","team":"ATL","opponent":"BKN","side":"home","odds":-260,"book":"FanDuel"},
 {"date":"2026-11-07","gameId":"401909944","team":"SA","opponent":"POR","side":"away","odds":-220,"book":"FanDuel"},
 {"date":"2026-11-07","gameId":"401909941","team":"OKC","opponent":"WSH","side":"home","odds":-520,"book":"FanDuel"},
 {"date":"2026-11-07","gameId":"401909942","team":"GS","opponent":"ORL","side":"home","odds":-220,"book":"FanDuel"},
 {"date":"2026-11-07","gameId":"401909943","team":"HOU","opponent":"PHX","side":"away","odds":-270,"book":"FanDuel"},
 {"date":"2026-11-08","gameId":"401909945","team":"PHI","opponent":"CHI","side":"away","odds":-390,"book":"FanDuel","straight":true},
 {"date":"2026-11-08","gameId":"401909946","team":"DET","opponent":"LAL","side":"home","odds":-255,"book":"FanDuel","straight":true},
 {"date":"2026-11-08","gameId":"401909947","team":"MIN","opponent":"UTAH","side":"home","odds":-650,"book":"FanDuel","straight":true},
 {"date":"2026-11-08","gameId":"401909948","team":"DAL","opponent":"BKN","side":"home","odds":-290,"book":"FanDuel","straight":true},
 {"date":"2026-11-08","gameId":"401909949","team":"BOS","opponent":"MIL","side":"away","odds":-720,"book":"FanDuel","straight":true},
 {"date":"2026-11-08","gameId":"401909951","team":"MIA","opponent":"SAC","side":"away","odds":-405,"book":"FanDuel","straight":true},
 {"date":"2026-11-08","gameId":"401909950","team":"NO","opponent":"LAC","side":"away","odds":-120,"book":"FanDuel","straight":true},
 {"date":"2026-11-09","gameId":"401909959","team":"GS","opponent":"NO","side":"home","odds":-590,"book":"FanDuel","straight":true},
 {"date":"2026-11-09","gameId":"401909954","team":"DET","opponent":"WSH","side":"home","odds":-460,"book":"FanDuel","straight":true},
 {"date":"2026-11-09","gameId":"401909958","team":"SA","opponent":"PHX","side":"away","odds":-375,"book":"FanDuel","straight":true},
 {"date":"2026-11-09","gameId":"401909953","team":"CLE","opponent":"CHA","side":"away","odds":-340,"book":"FanDuel","straight":false},
 {"date":"2026-11-11","gameId":"401909973","team":"ORL","opponent":"UTAH","side":"away","odds":-168,"book":"FanDuel","straight":true},
 {"date":"2026-11-12","gameId":"401909976","team":"PHI","opponent":"TOR","side":"home","odds":-335,"book":"FanDuel","straight":true},
 {"date":"2026-11-12","gameId":"401909978","team":"MIN","opponent":"DAL","side":"home","odds":-230,"book":"FanDuel","straight":true},
 {"date":"2026-11-12","gameId":"401909979","team":"PHX","opponent":"CHA","side":"home","odds":-225,"book":"FanDuel","straight":true},
 {"date":"2026-11-29","gameId":"401910051","team":"MEM","opponent":"LAL","side":"home","odds":164,"book":"FanDuel","straight":true},
 {"date":"2026-12-16","gameId":"401910123","team":"SA","opponent":"TOR","side":"away","odds":140,"book":"FanDuel","straight":true},
 {"date":"2026-12-16","gameId":"401910125","team":"MEM","opponent":"MIA","side":"home","odds":106,"book":"FanDuel","straight":true},
 {"date":"2026-12-16","gameId":"401910117","team":"BOS","opponent":"WSH","side":"home","odds":-483,"book":"FanDuel","straight":false},
 {"date":"2026-12-16","gameId":"401910127","team":"OKC","opponent":"SAC","side":"home","odds":-557,"book":"FanDuel","straight":false},
 {"date":"2026-12-16","gameId":"401910128","team":"HOU","opponent":"MIL","side":"home","odds":-710,"book":"FanDuel","straight":false},
 {"date":"2026-12-22","gameId":"401910169","team":"TOR","opponent":"WSH","side":"away","odds":-102,"book":"FanDuel","straight":true},
 {"date":"2026-12-22","gameId":"401910170","team":"DET","opponent":"OKC","side":"away","odds":104,"book":"FanDuel","straight":true},
 {"date":"2026-12-23","gameId":"401910179","team":"HOU","opponent":"PHI","side":"away","odds":-211,"book":"FanDuel","straight":false},
 {"date":"2026-12-23","gameId":"401910181","team":"MIN","opponent":"MIL","side":"away","odds":-522,"book":"FanDuel","straight":false},
 {"date":"2026-12-23","gameId":"401910180","team":"MEM","opponent":"TOR","side":"home","odds":-260,"book":"FanDuel","straight":false},
 {"date":"2026-12-23","gameId":"401910185","team":"DAL","opponent":"SAC","side":"away","odds":-310,"book":"FanDuel","straight":false},
 {"date":"2026-12-23","gameId":"401910182","team":"OKC","opponent":"NO","side":"away","odds":-142,"book":"FanDuel","straight":false},
 {"date":"2026-12-23","gameId":"401910173","team":"ORL","opponent":"CHA","side":"home","odds":-167,"book":"FanDuel","straight":false},
 {"date":"2026-12-25","gameId":"401909097","team":"SA","opponent":"NY","side":"away","odds":-185,"book":"FanDuel","straight":false},
 {"date":"2026-12-25","gameId":"401909099","team":"LAL","opponent":"PHI","side":"home","odds":104,"book":"FanDuel","straight":false},
 {"date":"2026-12-25","gameId":"401909098","team":"BOS","opponent":"MIA","side":"home","odds":-230,"book":"FanDuel","straight":false},
 {"date":"2026-12-27","gameId":"401910196","team":"CLE","opponent":"WSH","side":"home","odds":-560,"book":"FanDuel","straight":false},
 {"date":"2026-12-27","gameId":"401910202","team":"SA","opponent":"ATL","side":"home","odds":-245,"book":"FanDuel","straight":false},
 {"date":"2026-12-27","gameId":"401910206","team":"MEM","opponent":"LAL","side":"away","odds":114,"book":"FanDuel","straight":false}
];
