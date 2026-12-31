// ============================================================
// SEASON USER BETS — bets the user placed (2026-27 regular season)
// ============================================================
// One entry per ticket. Each leg names the ledger game (gameId), the
// side taken, DraftKings' closing moneyline, and the model's and the
// market's win probability for that side as recorded before tip-off,
// so the user's picks can later be compared with both. stake is null
// when not given; americanOdds is the parlay price from the legs' odds.
// A ticket logged before its games are final has result null and each
// leg's hit and final null until it is graded; pPicks is the picks
// engine's chance when the ticket was checked (parlay checker).
// A "knower" leg is a player prop the ball-knower session named (the
// user may lower the line): parts list each player line as a minimum
// (2+ threes is min 2), graded by hand from the box score, with no model
// chance. Profit boosts are noted on the ticket; odds stay un-boosted.
// outcome 'cashout': the user settled early for cashOut dollars; neither won nor lost, legs still graded.
// from: 'night-1' marks a leg bet before the daily run: its chances come from night-ledger.js.
// ============================================================
const SEASON_USER_BETS = [
 {
  "id": "season-2026-11-04-001",
  "date": "2026-11-04",
  "loggedAt": "2026-11-05T15:51:25.606Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 1007,
  "oddsSource": "DraftKings closing moneylines (ESPN); the price actually taken may differ",
  "legs": [
   {
    "gameId": "401909922",
    "team": "PHI",
    "opponent": "DET",
    "side": "away",
    "market": "moneyline",
    "odds": 120,
    "pOurs": 0.5102,
    "pMarket": 0.4365,
    "hit": true,
    "final": "PHI 112 – DET 106"
   },
   {
    "gameId": "401909923",
    "team": "WSH",
    "opponent": "ATL",
    "side": "home",
    "market": "moneyline",
    "odds": 107,
    "pOurs": 0.5143,
    "pMarket": 0.4176,
    "hit": false,
    "final": "ATL 120 – WSH 105"
   },
   {
    "gameId": "401909925",
    "team": "BKN",
    "opponent": "CHA",
    "side": "home",
    "market": "moneyline",
    "odds": 143,
    "pOurs": 0.5796,
    "pMarket": 0.3953,
    "hit": true,
    "final": "CHA 104 – BKN 114"
   }
  ],
  "result": {
   "outcome": "loss",
   "legsHit": 2,
   "settledAt": "2026-11-05T15:51:25.607Z"
  }
 },
 {
  "id": "season-2026-11-04-002",
  "date": "2026-11-04",
  "loggedAt": "2026-11-05T15:51:25.627Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 443,
  "oddsSource": "DraftKings closing moneylines (ESPN); the price actually taken may differ",
  "legs": [
   {
    "gameId": "401909926",
    "team": "NY",
    "opponent": "CHI",
    "side": "home",
    "market": "moneyline",
    "odds": -570,
    "pOurs": 0.8064,
    "pMarket": 0.823,
    "hit": true,
    "final": "CHI 105 – NY 135"
   },
   {
    "gameId": "401909924",
    "team": "BOS",
    "opponent": "MIL",
    "side": "home",
    "market": "moneyline",
    "odds": -567,
    "pOurs": 0.8462,
    "pMarket": 0.8055,
    "hit": true,
    "final": "MIL 102 – BOS 109"
   },
   {
    "gameId": "401909927",
    "team": "MEM",
    "opponent": "IND",
    "side": "home",
    "market": "moneyline",
    "odds": -228,
    "pOurs": 0.8795,
    "pMarket": 0.6755,
    "hit": false,
    "final": "IND 107 – MEM 103"
   },
   {
    "gameId": "401909928",
    "team": "NO",
    "opponent": "UTAH",
    "side": "home",
    "market": "moneyline",
    "odds": -201,
    "pOurs": 0.755,
    "pMarket": 0.6431,
    "hit": true,
    "final": "UTAH 113 – NO 120"
   },
   {
    "gameId": "401909930",
    "team": "HOU",
    "opponent": "MIN",
    "side": "home",
    "market": "moneyline",
    "odds": -278,
    "pOurs": 0.7803,
    "pMarket": 0.7063,
    "hit": false,
    "final": "MIN 117 – HOU 107"
   },
   {
    "gameId": "401909933",
    "team": "SA",
    "opponent": "DAL",
    "side": "home",
    "market": "moneyline",
    "odds": -620,
    "pOurs": 0.8444,
    "pMarket": 0.823,
    "hit": true,
    "final": "DAL 111 – SA 112"
   },
   {
    "gameId": "401909934",
    "team": "LAL",
    "opponent": "SAC",
    "side": "away",
    "market": "moneyline",
    "odds": -650,
    "pOurs": 0.8646,
    "pMarket": 0.8267,
    "hit": true,
    "final": "LAL 116 – SAC 103"
   }
  ],
  "result": {
   "outcome": "loss",
   "legsHit": 5,
   "settledAt": "2026-11-05T15:51:25.628Z"
  }
 },
 {
  "id": "season-2026-11-04-003",
  "date": "2026-11-04",
  "loggedAt": "2026-11-05T15:51:25.638Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 808,
  "oddsSource": "DraftKings closing moneylines (ESPN); the price actually taken may differ",
  "legs": [
   {
    "gameId": "401909925",
    "team": "BKN",
    "opponent": "CHA",
    "side": "home",
    "market": "moneyline",
    "odds": 143,
    "pOurs": 0.5796,
    "pMarket": 0.3953,
    "hit": true,
    "final": "CHA 104 – BKN 114"
   },
   {
    "gameId": "401909932",
    "team": "POR",
    "opponent": "PHX",
    "side": "away",
    "market": "moneyline",
    "odds": -148,
    "pOurs": 0.6978,
    "pMarket": 0.5731,
    "hit": true,
    "final": "POR 132 – PHX 119"
   },
   {
    "gameId": "401909931",
    "team": "DEN",
    "opponent": "TOR",
    "side": "home",
    "market": "moneyline",
    "odds": -191,
    "pOurs": 0.6096,
    "pMarket": 0.6305,
    "hit": true,
    "final": "TOR 109 – DEN 128"
   },
   {
    "gameId": "401909935",
    "team": "MIA",
    "opponent": "LAC",
    "side": "away",
    "market": "moneyline",
    "odds": -216,
    "pOurs": 0.6589,
    "pMarket": 0.6568,
    "hit": true,
    "final": "MIA 117 – LAC 116"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 4,
   "settledAt": "2026-11-05T15:51:25.638Z"
  }
 },
 {
  "id": "season-2026-11-07-001",
  "date": "2026-11-07",
  "loggedAt": "2026-11-07T21:49:02.504Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 618,
  "oddsSource": "DraftKings moneylines on the site's slate at 12:20 PM ET (ESPN pickcenter), from the Parlay tab's Copy ticket; the price actually taken may differ",
  "checker": {
   "engine": "2026-11-07.rotcap",
   "props": "2026-11-07.sdscale",
   "pModel": 0.184,
   "note": "pPicks = picks engine on the 12:20 PM slate as the ticket was built; pOurs = the ledger's recorded Ours, as for earlier tickets"
  },
  "legs": [
   {
    "gameId": "401909938",
    "team": "DEN",
    "opponent": "IND",
    "side": "away",
    "market": "moneyline",
    "odds": -305,
    "pOurs": 0.6147,
    "pMarket": 0.7238,
    "pPicks": 0.7262,
    "hit": true,
    "final": "DEN 114 – IND 102"
   },
   {
    "gameId": "401909939",
    "team": "ATL",
    "opponent": "BKN",
    "side": "home",
    "market": "moneyline",
    "odds": -269,
    "pOurs": 0.6443,
    "pMarket": 0.7006,
    "pPicks": 0.6898,
    "hit": true,
    "final": "BKN 121 – ATL 124"
   },
   {
    "gameId": "401909940",
    "team": "CLE",
    "opponent": "NY",
    "side": "home",
    "market": "moneyline",
    "odds": 170,
    "pOurs": 0.552,
    "pMarket": 0.3556,
    "pPicks": 0.5081,
    "hit": false,
    "final": "NY 109 – CLE 97"
   },
   {
    "gameId": "401909942",
    "team": "GS",
    "opponent": "ORL",
    "side": "home",
    "market": "moneyline",
    "odds": -217,
    "pOurs": 0.7539,
    "pMarket": 0.6571,
    "pPicks": 0.7229,
    "hit": true,
    "final": "ORL 119 – GS 126"
   }
  ],
  "result": {
   "outcome": "loss",
   "legsHit": 3,
   "settledAt": "2026-11-08T09:01:20.943Z"
  }
 },
 {
  "id": "season-2026-11-07-002",
  "date": "2026-11-07",
  "loggedAt": "2026-11-07T21:49:50.127Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 326,
  "oddsSource": "DraftKings moneylines on the site's slate at 12:20 PM ET (ESPN pickcenter), from the Parlay tab's Copy ticket; the price actually taken may differ",
  "checker": {
   "engine": "2026-11-07.rotcap",
   "props": "2026-11-07.sdscale",
   "pModel": 0.2099,
   "note": "pPicks = picks engine on the 12:20 PM slate as the ticket was built; pOurs = the ledger's recorded Ours, as for earlier tickets"
  },
  "legs": [
   {
    "gameId": "401909942",
    "team": "GS",
    "opponent": "ORL",
    "side": "home",
    "market": "moneyline",
    "odds": -217,
    "pOurs": 0.7539,
    "pMarket": 0.6571,
    "pPicks": 0.7229,
    "hit": true,
    "final": "ORL 119 – GS 126"
   },
   {
    "gameId": "401909938",
    "team": "DEN",
    "opponent": "IND",
    "side": "away",
    "market": "moneyline",
    "odds": -305,
    "pOurs": 0.6147,
    "pMarket": 0.7238,
    "pPicks": 0.7262,
    "hit": true,
    "final": "DEN 114 – IND 102"
   },
   {
    "gameId": "401909939",
    "team": "ATL",
    "opponent": "BKN",
    "side": "home",
    "market": "moneyline",
    "odds": -269,
    "pOurs": 0.6443,
    "pMarket": 0.7006,
    "pPicks": 0.6898,
    "hit": true,
    "final": "BKN 121 – ATL 124"
   },
   {
    "gameId": "401909941",
    "team": "OKC",
    "opponent": "WSH",
    "side": "home",
    "market": "moneyline",
    "odds": -597,
    "pOurs": 0.7503,
    "pMarket": 0.823,
    "pPicks": 0.8066,
    "hit": true,
    "final": "WSH 75 – OKC 114"
   },
   {
    "gameId": "401909943",
    "team": "HOU",
    "opponent": "PHX",
    "side": "away",
    "market": "moneyline",
    "odds": -269,
    "pOurs": 0.7416,
    "pMarket": 0.7006,
    "pPicks": 0.7186,
    "hit": false,
    "final": "HOU 99 – PHX 102"
   }
  ],
  "result": {
   "outcome": "loss",
   "legsHit": 4,
   "settledAt": "2026-11-08T09:01:20.943Z"
  }
 },
 {
  "id": "season-2026-11-08-001",
  "date": "2026-11-08",
  "loggedAt": "2026-11-09T06:54:24.212Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 209,
  "oddsSource": "FanDuel prices the user took (reported in chat); dkClose is DraftKings' close (ESPN)",
  "note": "each leg was also bet straight (user-legs.js)",
  "legs": [
   {
    "gameId": "401909945",
    "team": "PHI",
    "opponent": "CHI",
    "side": "away",
    "market": "moneyline",
    "odds": -390,
    "dkClose": -423,
    "pOurs": 0.851,
    "pMarket": 0.7921,
    "hit": true,
    "final": "PHI 127 – CHI 121"
   },
   {
    "gameId": "401909946",
    "team": "DET",
    "opponent": "LAL",
    "side": "home",
    "market": "moneyline",
    "odds": -255,
    "dkClose": -277,
    "pOurs": 0.7452,
    "pMarket": 0.7,
    "hit": false,
    "final": "LAL 121 – DET 116"
   },
   {
    "gameId": "401909947",
    "team": "MIN",
    "opponent": "UTAH",
    "side": "home",
    "market": "moneyline",
    "odds": -650,
    "dkClose": -700,
    "pOurs": 0.868,
    "pMarket": 0.8316,
    "hit": true,
    "final": "UTAH 100 – MIN 115"
   },
   {
    "gameId": "401909948",
    "team": "DAL",
    "opponent": "BKN",
    "side": "home",
    "market": "moneyline",
    "odds": -290,
    "dkClose": -305,
    "pOurs": 0.8034,
    "pMarket": 0.7249,
    "hit": true,
    "final": "BKN 93 – DAL 130"
   },
   {
    "gameId": "401909949",
    "team": "BOS",
    "opponent": "MIL",
    "side": "away",
    "market": "moneyline",
    "odds": -720,
    "dkClose": -790,
    "pOurs": 0.8597,
    "pMarket": 0.8475,
    "hit": true,
    "final": "BOS 117 – MIL 97"
   }
  ],
  "result": {
   "outcome": "loss",
   "legsHit": 4,
   "settledAt": "2026-11-09T06:54:24.212Z"
  }
 },
 {
  "id": "season-2026-11-08-002",
  "date": "2026-11-08",
  "loggedAt": "2026-11-09T06:54:24.212Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 129,
  "oddsSource": "FanDuel prices the user took (reported in chat); dkClose is DraftKings' close (ESPN)",
  "note": "each leg was also bet straight (user-legs.js)",
  "legs": [
   {
    "gameId": "401909951",
    "team": "MIA",
    "opponent": "SAC",
    "side": "away",
    "market": "moneyline",
    "odds": -405,
    "dkClose": -574,
    "pOurs": 0.7112,
    "pMarket": 0.7846,
    "hit": true,
    "final": "MIA 114 – SAC 108"
   },
   {
    "gameId": "401909950",
    "team": "NO",
    "opponent": "LAC",
    "side": "away",
    "market": "moneyline",
    "odds": -120,
    "dkClose": -129,
    "pOurs": 0.6331,
    "pMarket": 0.5264,
    "hit": false,
    "final": "NO 123 – LAC 139"
   }
  ],
  "result": {
   "outcome": "loss",
   "legsHit": 1,
   "settledAt": "2026-11-09T06:54:24.212Z"
  }
 },
 {
  "id": "season-2026-11-09-001",
  "date": "2026-11-09",
  "loggedAt": "2026-11-10T19:59:47.847Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 100,
  "oddsSource": "FanDuel prices the user took (reported in chat); dkClose is DraftKings' close (ESPN)",
  "note": "placed earlier than the others, at better prices; the same three legs as pitch-2's ticket",
  "legs": [
   {
    "gameId": "401909959",
    "team": "GS",
    "opponent": "NO",
    "side": "home",
    "market": "moneyline",
    "odds": -474,
    "dkClose": -542,
    "pOurs": 0.7497,
    "pMarket": 0.7616,
    "hit": true,
    "final": "NO 87 – GS 138"
   },
   {
    "gameId": "401909954",
    "team": "DET",
    "opponent": "WSH",
    "side": "home",
    "market": "moneyline",
    "odds": -383,
    "dkClose": -411,
    "pOurs": 0.7934,
    "pMarket": 0.7981,
    "hit": true,
    "final": "WSH 111 – DET 122"
   },
   {
    "gameId": "401909958",
    "team": "SA",
    "opponent": "PHX",
    "side": "away",
    "market": "moneyline",
    "odds": -321,
    "dkClose": -396,
    "pOurs": 0.7903,
    "pMarket": 0.7574,
    "hit": true,
    "final": "SA 122 – PHX 96"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 3,
   "settledAt": "2026-11-10T19:59:47.847Z"
  }
 },
 {
  "id": "season-2026-11-09-002",
  "date": "2026-11-09",
  "loggedAt": "2026-11-10T19:59:47.847Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 133,
  "oddsSource": "FanDuel prices the user took (reported in chat); dkClose is DraftKings' close (ESPN)",
  "note": "CLE was in this parlay only, not bet straight",
  "legs": [
   {
    "gameId": "401909959",
    "team": "GS",
    "opponent": "NO",
    "side": "home",
    "market": "moneyline",
    "odds": -590,
    "dkClose": -542,
    "pOurs": 0.7497,
    "pMarket": 0.7616,
    "hit": true,
    "final": "NO 87 – GS 138"
   },
   {
    "gameId": "401909954",
    "team": "DET",
    "opponent": "WSH",
    "side": "home",
    "market": "moneyline",
    "odds": -460,
    "dkClose": -411,
    "pOurs": 0.7934,
    "pMarket": 0.7981,
    "hit": true,
    "final": "WSH 111 – DET 122"
   },
   {
    "gameId": "401909958",
    "team": "SA",
    "opponent": "PHX",
    "side": "away",
    "market": "moneyline",
    "odds": -375,
    "dkClose": -396,
    "pOurs": 0.7903,
    "pMarket": 0.7574,
    "hit": true,
    "final": "SA 122 – PHX 96"
   },
   {
    "gameId": "401909953",
    "team": "CLE",
    "opponent": "CHA",
    "side": "away",
    "market": "moneyline",
    "odds": -340,
    "dkClose": -324,
    "pOurs": 0.7852,
    "pMarket": 0.7405,
    "hit": false,
    "final": "CLE 112 – CHA 124"
   }
  ],
  "result": {
   "outcome": "loss",
   "legsHit": 3,
   "settledAt": "2026-11-10T19:59:47.847Z"
  }
 },
 {
  "id": "season-2026-11-09-003",
  "date": "2026-11-09",
  "loggedAt": "2026-11-10T19:59:47.847Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": -236,
  "oddsSource": "FanDuel prices the user took (reported in chat); dkClose is DraftKings' close (ESPN)",
  "note": "GS, DET and SA were also bet straight at these prices (user-legs.js)",
  "legs": [
   {
    "gameId": "401909959",
    "team": "GS",
    "opponent": "NO",
    "side": "home",
    "market": "moneyline",
    "odds": -590,
    "dkClose": -542,
    "pOurs": 0.7497,
    "pMarket": 0.7616,
    "hit": true,
    "final": "NO 87 – GS 138"
   },
   {
    "gameId": "401909954",
    "team": "DET",
    "opponent": "WSH",
    "side": "home",
    "market": "moneyline",
    "odds": -460,
    "dkClose": -411,
    "pOurs": 0.7934,
    "pMarket": 0.7981,
    "hit": true,
    "final": "WSH 111 – DET 122"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 2,
   "settledAt": "2026-11-10T19:59:47.847Z"
  }
 },
 {
  "id": "season-2026-11-11-001",
  "date": "2026-11-11",
  "loggedAt": "2026-11-13T18:13:08.379Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 116,
  "oddsSource": "FanDuel prices the user took (reported in chat); dkClose is DraftKings' close (ESPN); a prop leg's pOurs is the props ledger's recorded projection",
  "note": "ORL was also bet straight (user-legs.js)",
  "legs": [
   {
    "gameId": "401909973",
    "team": "ORL",
    "opponent": "UTAH",
    "side": "away",
    "market": "moneyline",
    "odds": -168,
    "dkClose": -179,
    "pOurs": 0.6068,
    "pMarket": 0.616,
    "hit": true,
    "final": "ORL 123 – UTAH 108"
   },
   {
    "gameId": "401909974",
    "team": "HOU",
    "opponent": "GS",
    "side": "home",
    "market": "prop",
    "player": "4432639",
    "name": "Jabari Smith Jr.",
    "stat": "pra",
    "dir": "over",
    "line": 19.5,
    "odds": -280,
    "pOurs": 0.7698,
    "projection": 26.6,
    "sd": 9.62,
    "actual": 22,
    "hit": true,
    "final": "GS 108 – HOU 115"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 2,
   "settledAt": "2026-11-13T18:13:08.379Z"
  }
 },
 {
  "id": "season-2026-11-12-001",
  "date": "2026-11-12",
  "loggedAt": "2026-11-13T17:42:45.657Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 169,
  "oddsSource": "FanDuel prices the user took (reported in chat); dkClose is DraftKings' close (ESPN)",
  "note": "each leg was also bet straight (user-legs.js)",
  "legs": [
   {
    "gameId": "401909976",
    "team": "PHI",
    "opponent": "TOR",
    "side": "home",
    "market": "moneyline",
    "odds": -335,
    "dkClose": -277,
    "pOurs": 0.6542,
    "pMarket": 0.7008,
    "hit": true,
    "final": "TOR 112 – PHI 123"
   },
   {
    "gameId": "401909978",
    "team": "MIN",
    "opponent": "DAL",
    "side": "home",
    "market": "moneyline",
    "odds": -230,
    "dkClose": -223,
    "pOurs": 0.6018,
    "pMarket": 0.663,
    "hit": true,
    "final": "DAL 94 – MIN 133"
   },
   {
    "gameId": "401909979",
    "team": "PHX",
    "opponent": "CHA",
    "side": "home",
    "market": "moneyline",
    "odds": -225,
    "dkClose": -217,
    "pOurs": 0.6806,
    "pMarket": 0.6687,
    "hit": true,
    "final": "CHA 96 – PHX 101"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 3,
   "settledAt": "2026-11-13T17:42:45.657Z"
  }
 },
 {
  "id": "season-2026-11-29-001",
  "date": "2026-11-29",
  "loggedAt": "2026-11-29T20:55:32.000Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 311,
  "oddsSource": "DraftKings prices at our 1:35 PM ET record (FanDuel prices the user took not yet given; FanDuel had MEM +164 at 3:38 PM ET); dkClose filled at settle",
  "note": "MEM was also bet straight",
  "legs": [
   {
    "gameId": "401910051",
    "team": "MEM",
    "opponent": "LAL",
    "side": "home",
    "market": "moneyline",
    "odds": 160,
    "dkClose": null,
    "pOurs": 0.5383,
    "pMarket": 0.3695,
    "hit": null,
    "final": null
   },
   {
    "gameId": "401910058",
    "team": "POR",
    "opponent": "NO",
    "side": "home",
    "market": "moneyline",
    "odds": -423,
    "dkClose": null,
    "pOurs": 0.8226,
    "pMarket": 0.7869,
    "hit": null,
    "final": null
   },
   {
    "gameId": "401910060",
    "team": "MIN",
    "opponent": "SAC",
    "side": "away",
    "market": "moneyline",
    "odds": -359,
    "dkClose": null,
    "pOurs": 0.7998,
    "pMarket": 0.7512,
    "hit": null,
    "final": null
   }
  ],
  "result": null
 },
 {
  "id": "season-2026-12-16-001",
  "date": "2026-12-16",
  "loggedAt": "2026-12-17T10:08:58.457Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 394,
  "oddsSource": "FanDuel prices the user took, un-boosted (reported 2026-12-17)",
  "boost": "100% profit boost (FanDuel); odds above are un-boosted",
  "note": "SA and MEM were also bet straight (user reported +216 / +175 shown; logged un-boosted at +140 / +106)",
  "legs": [
   {
    "gameId": "401910123",
    "team": "SA",
    "opponent": "TOR",
    "side": "away",
    "market": "moneyline",
    "odds": 140,
    "dkClose": -142,
    "pOurs": 0.6167,
    "pMarket": 0.4748,
    "hit": true,
    "final": "SA 106 – TOR 93"
   },
   {
    "gameId": "401910125",
    "team": "MEM",
    "opponent": "MIA",
    "side": "home",
    "market": "moneyline",
    "odds": 106,
    "dkClose": 107,
    "pOurs": 0.5907,
    "pMarket": 0.4675,
    "hit": true,
    "final": "MIA 106 – MEM 113"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 2,
   "settledAt": "2026-12-17T10:08:58.457Z"
  }
 },
 {
  "id": "season-2026-12-16-002",
  "date": "2026-12-16",
  "loggedAt": "2026-12-17T10:08:58.457Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 277,
  "oddsSource": "FanDuel prices the user took, un-boosted (reported 2026-12-17)",
  "boost": "30% profit boost (FanDuel); odds above are un-boosted",
  "note": "Prop legs from the ball-knower session (it named Coward and Anunoby at 3+ threes; the user took 2+)",
  "legs": [
   {
    "gameId": "401910117",
    "team": "BOS",
    "opponent": "WSH",
    "side": "home",
    "market": "moneyline",
    "odds": -483,
    "dkClose": -374,
    "pOurs": 0.8697,
    "pMarket": 0.8113,
    "hit": true,
    "final": "WSH 114 – BOS 119"
   },
   {
    "gameId": "401910127",
    "team": "OKC",
    "opponent": "SAC",
    "side": "home",
    "market": "moneyline",
    "odds": -557,
    "dkClose": -790,
    "pOurs": 0.8925,
    "pMarket": 0.8407,
    "hit": true,
    "final": "SAC 102 – OKC 113"
   },
   {
    "gameId": "401910128",
    "team": "HOU",
    "opponent": "MIL",
    "side": "home",
    "market": "moneyline",
    "odds": -710,
    "dkClose": -1020,
    "pOurs": 0.9051,
    "pMarket": 0.8666,
    "hit": true,
    "final": "MIL 111 – HOU 122"
   },
   {
    "gameId": "401910126",
    "label": "Anunoby 2+ threes",
    "market": "knower",
    "odds": -221,
    "pOurs": null,
    "pMarket": null,
    "parts": [
     {
      "player": "3934719",
      "name": "OG Anunoby",
      "team": "NY",
      "stat": "fg3m",
      "min": 2,
      "actual": 2,
      "hit": true
     }
    ],
    "hit": true,
    "final": "NY 114 – NO 113"
   },
   {
    "gameId": "401910125",
    "label": "Coward 2+ threes & Giannis 10+ reb",
    "market": "knower",
    "odds": -167,
    "pOurs": null,
    "pMarket": null,
    "parts": [
     {
      "player": "4903027",
      "name": "Cedric Coward",
      "team": "MEM",
      "stat": "fg3m",
      "min": 2,
      "actual": 2,
      "hit": true
     },
     {
      "player": "3032977",
      "name": "Giannis Antetokounmpo",
      "team": "MIA",
      "stat": "reb",
      "min": 10,
      "actual": 20,
      "hit": true
     }
    ],
    "hit": true,
    "final": "MIA 106 – MEM 113"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 5,
   "settledAt": "2026-12-17T10:08:58.457Z"
  }
 },
 {
  "id": "season-2026-12-22-001",
  "date": "2026-12-22",
  "loggedAt": "2026-12-22T13:59:23.495Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 304,
  "oddsSource": "FanDuel prices the user took (reported 2026-12-22); dkClose filled at settle",
  "note": "TOR and DET were also bet straight",
  "legs": [
   {
    "gameId": "401910169",
    "team": "TOR",
    "opponent": "WSH",
    "side": "away",
    "market": "moneyline",
    "odds": -102,
    "dkClose": null,
    "pOurs": 0.5282,
    "pMarket": 0.4923,
    "hit": null,
    "final": null
   },
   {
    "gameId": "401910170",
    "team": "DET",
    "opponent": "OKC",
    "side": "away",
    "market": "moneyline",
    "odds": 104,
    "dkClose": null,
    "pOurs": 0.5064,
    "pMarket": 0.4727,
    "hit": null,
    "final": null
   }
  ],
  "result": null
 },
 {
  "id": "season-2026-12-23-001",
  "date": "2026-12-23",
  "loggedAt": "2026-12-24T19:27:30.339Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 222,
  "oddsSource": "FanDuel prices the user took, un-boosted from the boosted values shown (reported 2026-12-24)",
  "boost": "50% profit boost (FanDuel); odds above are un-boosted",
  "note": "User reported boosted values HOU -170, MIN -353, MEM -204, DAL -236; originals worked out from the boost",
  "legs": [
   {
    "gameId": "401910179",
    "team": "HOU",
    "opponent": "PHI",
    "side": "away",
    "market": "moneyline",
    "odds": -211,
    "dkClose": -249,
    "pOurs": 0.7262,
    "pMarket": 0.6583,
    "hit": true,
    "final": "HOU 124 – PHI 97"
   },
   {
    "gameId": "401910181",
    "team": "MIN",
    "opponent": "MIL",
    "side": "away",
    "market": "moneyline",
    "odds": -522,
    "dkClose": -516,
    "pOurs": 0.8297,
    "pMarket": 0.7856,
    "hit": true,
    "final": "MIN 104 – MIL 96"
   },
   {
    "gameId": "401910180",
    "team": "MEM",
    "opponent": "TOR",
    "side": "home",
    "market": "moneyline",
    "odds": -260,
    "dkClose": -230,
    "pOurs": 0.774,
    "pMarket": 0.6969,
    "hit": true,
    "final": "TOR 104 – MEM 141"
   },
   {
    "gameId": "401910185",
    "team": "DAL",
    "opponent": "SAC",
    "side": "away",
    "market": "moneyline",
    "odds": -310,
    "dkClose": -279,
    "pOurs": 0.7532,
    "pMarket": 0.6758,
    "hit": true,
    "final": "DAL 117 – SAC 111"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 4,
   "settledAt": "2026-12-24T19:27:30.339Z"
  }
 },
 {
  "id": "season-2026-12-23-002",
  "date": "2026-12-23",
  "loggedAt": "2026-12-24T19:27:30.339Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 156,
  "oddsSource": "FanDuel prices the user took (reported 2026-12-24)",
  "note": "Prop legs from the ball-knower session (it named both at 3+ threes; the user took 2+)",
  "legs": [
   {
    "gameId": "401910178",
    "label": "Markkanen 2+ threes",
    "market": "knower",
    "odds": -500,
    "pOurs": null,
    "pMarket": null,
    "parts": [
     {
      "player": "4066336",
      "name": "Lauri Markkanen",
      "team": "UTAH",
      "stat": "fg3m",
      "min": 2,
      "actual": 7,
      "hit": true
     }
    ],
    "hit": true,
    "final": "UTAH 127 – NY 114"
   },
   {
    "gameId": "401910182",
    "team": "OKC",
    "opponent": "NO",
    "side": "away",
    "market": "moneyline",
    "odds": -142,
    "dkClose": -136,
    "pOurs": 0.5166,
    "pMarket": 0.4912,
    "hit": true,
    "final": "OKC 108 – NO 98"
   },
   {
    "gameId": "401910180",
    "label": "Quickley 2+ threes",
    "market": "knower",
    "odds": -400,
    "pOurs": null,
    "pMarket": null,
    "parts": [
     {
      "player": "4395724",
      "name": "Immanuel Quickley",
      "team": "TOR",
      "stat": "fg3m",
      "min": 2,
      "actual": 2,
      "hit": true
     }
    ],
    "hit": true,
    "final": "TOR 104 – MEM 141"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 3,
   "settledAt": "2026-12-24T19:27:30.339Z"
  }
 },
 {
  "id": "season-2026-12-23-003",
  "date": "2026-12-23",
  "loggedAt": "2026-12-24T19:27:30.339Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 494,
  "oddsSource": "FanDuel prices the user took, un-boosted from the boosted values shown (reported 2026-12-24)",
  "boost": "30% profit boost (FanDuel); odds above are un-boosted",
  "note": "User reported boosted values ORL -149, OKC -128, MIN -406, MEM -224, DAL -262; originals worked out from the boost",
  "legs": [
   {
    "gameId": "401910173",
    "team": "ORL",
    "opponent": "CHA",
    "side": "home",
    "market": "moneyline",
    "odds": -167,
    "dkClose": -166,
    "pOurs": 0.7054,
    "pMarket": 0.5813,
    "hit": false,
    "final": "CHA 129 – ORL 114"
   },
   {
    "gameId": "401910182",
    "team": "OKC",
    "opponent": "NO",
    "side": "away",
    "market": "moneyline",
    "odds": -142,
    "dkClose": -136,
    "pOurs": 0.5166,
    "pMarket": 0.4912,
    "hit": true,
    "final": "OKC 108 – NO 98"
   },
   {
    "gameId": "401910181",
    "team": "MIN",
    "opponent": "MIL",
    "side": "away",
    "market": "moneyline",
    "odds": -521,
    "dkClose": -516,
    "pOurs": 0.8297,
    "pMarket": 0.7856,
    "hit": true,
    "final": "MIN 104 – MIL 96"
   },
   {
    "gameId": "401910180",
    "team": "MEM",
    "opponent": "TOR",
    "side": "home",
    "market": "moneyline",
    "odds": -261,
    "dkClose": -230,
    "pOurs": 0.774,
    "pMarket": 0.6969,
    "hit": true,
    "final": "TOR 104 – MEM 141"
   },
   {
    "gameId": "401910185",
    "team": "DAL",
    "opponent": "SAC",
    "side": "away",
    "market": "moneyline",
    "odds": -311,
    "dkClose": -279,
    "pOurs": 0.7532,
    "pMarket": 0.6758,
    "hit": true,
    "final": "DAL 117 – SAC 111"
   }
  ],
  "result": {
   "outcome": "loss",
   "legsHit": 4,
   "settledAt": "2026-12-24T19:27:30.339Z"
  }
 },
 {
  "id": "season-2026-12-25-001",
  "date": "2026-12-25",
  "loggedAt": "2026-12-26T08:07:06.413Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 351,
  "oddsSource": "FanDuel prices the user took (reported 2026-12-26)",
  "note": "No boost reported",
  "legs": [
   {
    "gameId": "401909097",
    "team": "SA",
    "opponent": "NY",
    "side": "away",
    "market": "moneyline",
    "odds": -185,
    "dkClose": -185,
    "pOurs": 0.6988,
    "pMarket": 0.6444,
    "hit": true,
    "final": "SA 93 – NY 91"
   },
   {
    "gameId": "401909099",
    "team": "LAL",
    "opponent": "PHI",
    "side": "home",
    "market": "moneyline",
    "odds": 104,
    "dkClose": -131,
    "pOurs": 0.5561,
    "pMarket": 0.489,
    "hit": false,
    "final": "PHI 126 – LAL 104"
   },
   {
    "gameId": "401909098",
    "team": "BOS",
    "opponent": "MIA",
    "side": "home",
    "market": "moneyline",
    "odds": -230,
    "dkClose": -230,
    "pOurs": 0.7504,
    "pMarket": 0.6698,
    "hit": true,
    "final": "MIA 85 – BOS 131"
   }
  ],
  "result": {
   "outcome": "loss",
   "legsHit": 2,
   "settledAt": "2026-12-26T08:07:06.413Z"
  }
 },
 {
  "id": "season-2026-12-27-001",
  "date": "2026-12-27",
  "loggedAt": "2026-12-27T08:35:47.622Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": -152,
  "oddsSource": "FanDuel prices the user took (reported 2026-12-27, about 3:30 AM ET)",
  "note": "No boost. The night's pitch-5 parlay (-138 at DraftKings when saved); placed on the night-before numbers",
  "legs": [
   {
    "gameId": "401910196",
    "team": "CLE",
    "opponent": "WSH",
    "side": "home",
    "market": "moneyline",
    "odds": -560,
    "dkClose": -397,
    "from": "night-1",
    "pOurs": 0.8677,
    "pMarket": 0.8035,
    "hit": true,
    "final": "WSH 104 – CLE 123"
   },
   {
    "gameId": "401910202",
    "team": "SA",
    "opponent": "ATL",
    "side": "home",
    "market": "moneyline",
    "odds": -245,
    "dkClose": -191,
    "from": "night-1",
    "pOurs": 0.7341,
    "pMarket": 0.6666,
    "hit": true,
    "final": "ATL 96 – SA 132"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 2,
   "settledAt": "2026-12-28T08:01:36.615Z"
  }
 },
 {
  "id": "season-2026-12-27-002",
  "date": "2026-12-27",
  "loggedAt": "2026-12-28T08:04:52.000Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 190,
  "oddsSource": "FanDuel prices the user took (reported 2026-12-28); the parlay price is the two legs multiplied",
  "note": "Cashed out for $47.18 after the Gobert leg hit, with Memphis ahead early; stake not given. Memphis lost, so the ticket would have lost. Gobert leg from the ball-knower session (it named 12+; the user took 10+)",
  "legs": [
   {
    "gameId": "401910204",
    "label": "Gobert 10+ rebounds",
    "market": "knower",
    "odds": -280,
    "pOurs": null,
    "pMarket": null,
    "parts": [
     {
      "player": "3032976",
      "name": "Rudy Gobert",
      "team": "MIN",
      "stat": "reb",
      "min": 10,
      "actual": 14,
      "hit": true
     }
    ],
    "hit": true,
    "final": "MIN 104 – GS 105"
   },
   {
    "gameId": "401910206",
    "team": "MEM",
    "opponent": "LAL",
    "side": "away",
    "market": "moneyline",
    "odds": 114,
    "dkClose": 105,
    "pOurs": 0.5428,
    "pMarket": 0.4553,
    "hit": false,
    "final": "MEM 98 – LAL 110"
   }
  ],
  "result": {
   "outcome": "cashout",
   "cashOut": 47.18,
   "legsHit": 1,
   "settledAt": "2026-12-28T08:04:52.000Z"
  }
 },
 {
  "id": "season-2026-12-28-001",
  "date": "2026-12-28",
  "loggedAt": "2026-12-29T22:54:32.629Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": -116,
  "oddsSource": "FanDuel prices the user took (reported 2026-12-29, after the games)",
  "note": "The night's pitch-5 parlay (-115 at DraftKings when saved). Time placed not given; chances are the daily run's",
  "legs": [
   {
    "gameId": "401910208",
    "team": "BOS",
    "opponent": "CLE",
    "side": "home",
    "market": "moneyline",
    "odds": -400,
    "dkClose": -394,
    "pOurs": 0.8282,
    "pMarket": 0.7707,
    "hit": true,
    "final": "CLE 120 – BOS 134"
   },
   {
    "gameId": "401910210",
    "team": "DEN",
    "opponent": "MIN",
    "side": "home",
    "market": "moneyline",
    "odds": -205,
    "dkClose": -250,
    "pOurs": 0.5956,
    "pMarket": 0.6568,
    "hit": false,
    "final": "MIN 113 – DEN 101"
   }
  ],
  "result": {
   "outcome": "loss",
   "legsHit": 1,
   "settledAt": "2026-12-29T22:54:32.629Z"
  }
 },
 {
  "id": "season-2026-12-29-001",
  "date": "2026-12-29",
  "loggedAt": "2026-12-31T03:17:44.155Z",
  "type": "parlay",
  "stake": null,
  "americanOdds": 200,
  "oddsSource": "FanDuel prices the user took, un-boosted from the boosted values shown (reported 2026-12-30)",
  "boost": "30% profit boost (FanDuel); odds above are un-boosted",
  "note": "User reported values OKC -452, DAL +121, POR -299; read as boosted (OKC and DAL sit above every DraftKings price recorded for them), originals worked out from the boost",
  "legs": [
   {
    "gameId": "401910216",
    "team": "OKC",
    "opponent": "MIL",
    "side": "home",
    "market": "moneyline",
    "odds": -670,
    "dkClose": -593,
    "pOurs": 0.8447,
    "pMarket": 0.8304,
    "hit": true,
    "final": "MIL 104 – OKC 116"
   },
   {
    "gameId": "401910214",
    "team": "DAL",
    "opponent": "MIA",
    "side": "home",
    "market": "moneyline",
    "odds": 108,
    "dkClose": 110,
    "pOurs": 0.5606,
    "pMarket": 0.4824,
    "hit": true,
    "final": "MIA 99 – DAL 115"
   },
   {
    "gameId": "401910217",
    "team": "POR",
    "opponent": "BKN",
    "side": "home",
    "market": "moneyline",
    "odds": -391,
    "dkClose": -405,
    "pOurs": 0.7224,
    "pMarket": 0.7346,
    "hit": true,
    "final": "BKN 118 – POR 132"
   }
  ],
  "result": {
   "outcome": "win",
   "legsHit": 3,
   "settledAt": "2026-12-31T03:17:44.155Z"
  }
 }
];
