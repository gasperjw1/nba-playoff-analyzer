// ============================================================
// SEASON BACKFILL — the games the daily record did not record before tip (Nov 19–25, Nov 28, Nov 30–Dec 1, Dec 4–8, Dec 10, Dec 15, Dec 18, Dec 20–21, Dec 26)
// ============================================================
// Nov 19–25 and Nov 28 written by one-off scripts (2026-11-26, 2026-11-29); Dec 1 from the 6:04 PM
// snapshot as a 6:05 PM run (2026-12-02); Nov 30, Dec 4 and later by backfill-day.js (from 2026-12-05,
// run after each settle).
// Reconstructed AFTER the games, with each night's tickets rebuilt by the frozen ticket code and
// graded. Shown on the results page tagged "Backfilled"; never counted in any live score, ticket
// record or tracker (those read season-ledger.js and the pitch ledgers only).
// Do not hand-edit.
// ============================================================
const SEASON_BACKFILL = {
 "note": "Reconstructed after the fact for the games the daily record did not record before tip (Nov 19–25, Nov 28, Nov 30–Dec 1, Dec 4–8, Dec 10, Dec 15, Dec 18, Dec 20–21, Dec 26). Display only: no live score, ticket record or tracker counts these rows.",
 "method": "Model: replay-9 (engine 2026-11-07.rotcap), box scores before the day and the official injury report 60+ minutes before tip. Price: DraftKings close, standing in for the record-time price. Tickets: the frozen pitch-1/pitch-2/pitch-3/flat-1 code on that slate, \"recorded\" one hour before the first tip. pWalk: Claude's day-by-day pick, written before each day's results were fetched (WALK_2026-11-19_25.md). Dec 1 (night.method \"snapshot\"): not the replay — the 6:04 PM NB.AI snapshot run through the --record code path as of 6:05 PM ET, with the official injury report out by then, priced at the snapshot's DraftKings line. Nights with night.method \"replay-auto\" (backfill-day.js, from 2026-12-05): the same replay-9 method for any finished game the record missed, added on the next daily run; tickets over the missed games only — pitch-3, pitch-4 and flat-1 (pitch-1 and pitch-2 need the feed's slate and are not rebuilt).",
 "generatedAt": "2026-12-27T18:55:37.904Z",
 "from": "2026-11-19",
 "to": "2026-12-26",
 "rows": [
  {
   "id": "401910019",
   "date": "2026-11-19",
   "tip": "2026-11-20T01:00Z",
   "home": "MEM",
   "away": "GS",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6787,
   "marginOursClean": 5.8,
   "totalOurs": 228.6,
   "pOursReport": 0.6787,
   "pOursMorning": 0.6949,
   "pOursEve": 0.6648,
   "pMarket": 0.6456,
   "mlHome": -205,
   "mlAway": 171,
   "spreadHome": -5.5,
   "totalMarket": 225.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0066,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.68,
   "walkNote": "GS 0-4 without Curry, losing by 38/21/22 against closes near -5; now Green out too, both on B2B. Market moved 9 pts toward GS on MEM injuries (Edey, Jerome). Lean MEM above the close.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T00:00:00.000Z",
   "report": "Injury-Report_2026-11-19_07_00PM.pdf",
   "result": {
    "homeScore": 126,
    "awayScore": 98
   },
   "close": {
    "mlHome": -205,
    "mlAway": 171,
    "spreadHome": -5.5,
    "total": 225.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -334,
     "mlAway": 268,
     "spreadHome": -8.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401910020",
   "date": "2026-11-19",
   "tip": "2026-11-20T01:00Z",
   "home": "MIL",
   "away": "POR",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2672,
   "marginOursClean": -7.77,
   "totalOurs": 227.6,
   "pOursReport": 0.2672,
   "pOursMorning": 0.2445,
   "pOursEve": 0.2413,
   "pMarket": 0.2395,
   "mlHome": 301,
   "mlAway": -380,
   "spreadHome": 9.5,
   "totalMarket": 230.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0178,
    "driver": "absent",
    "rule": null
   },
   "pWalk": 0.25,
   "walkNote": "MIL 1-14 on a B2B without Kuzma and Turner; POR Avdija/Camara questionable. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T00:00:00.000Z",
   "report": "Injury-Report_2026-11-19_07_00PM.pdf",
   "result": {
    "homeScore": 114,
    "awayScore": 124
   },
   "close": {
    "mlHome": 301,
    "mlAway": -380,
    "spreadHome": 9.5,
    "total": 230.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 293,
     "mlAway": -369,
     "spreadHome": 9.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401910021",
   "date": "2026-11-19",
   "tip": "2026-11-20T01:00Z",
   "home": "MIN",
   "away": "NY",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.459,
   "marginOursClean": -1.29,
   "totalOurs": 219,
   "pOursReport": 0.459,
   "pOursMorning": 0.4587,
   "pOursEve": 0.4587,
   "pMarket": 0.49,
   "mlHome": -104,
   "mlAway": -113,
   "spreadHome": 1.5,
   "totalMarket": 216.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0105,
    "driver": null,
    "rule": null
   },
   "pWalk": 0.45,
   "walkNote": "MIN rating still carries Edwards' games (and a +39 vs DAL); Kuminga Q. NY rested, defence 2nd in East. Lean NY a little past the pick'em.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T00:00:00.000Z",
   "report": "Injury-Report_2026-11-19_07_00PM.pdf",
   "result": {
    "homeScore": 99,
    "awayScore": 102
   },
   "close": {
    "mlHome": -104,
    "mlAway": -113,
    "spreadHome": 1.5,
    "total": 216.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 104,
     "mlAway": -123,
     "spreadHome": 1.5,
     "total": 217.5
    }
   }
  },
  {
   "id": "401910022",
   "date": "2026-11-19",
   "tip": "2026-11-20T01:00Z",
   "home": "SA",
   "away": "LAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8863,
   "marginOursClean": 15.09,
   "totalOurs": 225.7,
   "pOursReport": 0.8863,
   "pOursMorning": 0.8863,
   "pOursEve": 0.8863,
   "pMarket": 0.8738,
   "mlHome": -1020,
   "mlAway": 660,
   "spreadHome": -15.5,
   "totalMarket": 224.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0179,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.87,
   "walkNote": "SA without Harper; LAC just lost by 25 to Utah. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T00:00:00.000Z",
   "report": "Injury-Report_2026-11-19_07_00PM.pdf",
   "result": {
    "homeScore": 124,
    "awayScore": 112
   },
   "close": {
    "mlHome": -1020,
    "mlAway": 660,
    "spreadHome": -15.5,
    "total": 224.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -1140,
     "mlAway": 720,
     "spreadHome": -16.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401909305",
   "date": "2026-11-20",
   "tip": "2026-11-21T00:00Z",
   "home": "ATL",
   "away": "CHA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7783,
   "marginOursClean": 9.58,
   "totalOurs": 221.8,
   "pOursReport": 0.7783,
   "pOursMorning": 0.7771,
   "pOursEve": 0.7771,
   "pMarket": 0.6969,
   "mlHome": -264,
   "mlAway": 217,
   "spreadHome": -7.5,
   "totalMarket": 219.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.053,
    "driver": "change",
    "rule": "R2"
   },
   "pWalk": 0.72,
   "walkNote": "CHA without Allen, Schroder, G. Williams; ATL off a road win at OKC. Model 78, close 70; small lean ATL.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T23:00:00.000Z",
   "report": "Injury-Report_2026-11-20_06_00PM.pdf",
   "result": {
    "homeScore": 111,
    "awayScore": 97
   },
   "close": {
    "mlHome": -264,
    "mlAway": 217,
    "spreadHome": -7.5,
    "total": 219.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -212,
     "mlAway": 177,
     "spreadHome": -5.5,
     "total": 218.5
    }
   }
  },
  {
   "id": "401909306",
   "date": "2026-11-20",
   "tip": "2026-11-21T00:30Z",
   "home": "BKN",
   "away": "ORL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.3633,
   "marginOursClean": -4.37,
   "totalOurs": 224.4,
   "pOursReport": 0.3633,
   "pOursMorning": 0.3633,
   "pOursEve": 0.3633,
   "pMarket": 0.3141,
   "mlHome": 206,
   "mlAway": -249,
   "spreadHome": 6.5,
   "totalMarket": 224.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0365,
    "driver": "absent",
    "rule": "AVOID"
   },
   "pWalk": 0.31,
   "walkNote": "BKN just lost by 30 at home to CHI; ORL 4-1 last five. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T23:00:00.000Z",
   "report": "Injury-Report_2026-11-20_06_30PM.pdf",
   "result": {
    "homeScore": 111,
    "awayScore": 113
   },
   "close": {
    "mlHome": 206,
    "mlAway": -249,
    "spreadHome": 6.5,
    "total": 224.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 168,
     "mlAway": -201,
     "spreadHome": 5.5,
     "total": 222.5
    }
   }
  },
  {
   "id": "401909307",
   "date": "2026-11-20",
   "tip": "2026-11-21T00:30Z",
   "home": "CLE",
   "away": "IND",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7653,
   "marginOursClean": 9.04,
   "totalOurs": 231.5,
   "pOursReport": 0.7653,
   "pOursMorning": 0.7569,
   "pOursEve": 0.7569,
   "pMarket": 0.681,
   "mlHome": -244,
   "mlAway": 201,
   "spreadHome": -6.5,
   "totalMarket": 235.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.056,
    "driver": "current",
    "rule": null
   },
   "pWalk": 0.69,
   "walkNote": "CLE without Mobley and Tyson, Watson Q; volatile with absences. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T23:00:00.000Z",
   "report": "Injury-Report_2026-11-20_06_30PM.pdf",
   "result": {
    "homeScore": 128,
    "awayScore": 119
   },
   "close": {
    "mlHome": -244,
    "mlAway": 201,
    "spreadHome": -6.5,
    "total": 235.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -246,
     "mlAway": 203,
     "spreadHome": -7.5,
     "total": 234.5
    }
   }
  },
  {
   "id": "401909308",
   "date": "2026-11-20",
   "tip": "2026-11-21T00:30Z",
   "home": "DET",
   "away": "TOR",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6904,
   "marginOursClean": 6.21,
   "totalOurs": 221.1,
   "pOursReport": 0.6904,
   "pOursMorning": 0.6901,
   "pOursEve": 0.6901,
   "pMarket": 0.7061,
   "mlHome": -277,
   "mlAway": 227,
   "spreadHome": -6.5,
   "totalMarket": 215.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0038,
    "driver": "aging",
    "rule": null
   },
   "pWalk": 0.72,
   "walkNote": "TOR 6 straight losses, without Barrett, Kawhi, Murray-Boyles; DET 5 of 6 and deep (won at NO without Cade). Slight DET.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T23:00:00.000Z",
   "report": "Injury-Report_2026-11-20_06_30PM.pdf",
   "result": {
    "homeScore": 102,
    "awayScore": 105
   },
   "close": {
    "mlHome": -277,
    "mlAway": 227,
    "spreadHome": -6.5,
    "total": 215.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -115,
     "mlAway": -105,
     "spreadHome": -1.5,
     "total": 227.5
    }
   }
  },
  {
   "id": "401909309",
   "date": "2026-11-20",
   "tip": "2026-11-21T01:00Z",
   "home": "CHI",
   "away": "WSH",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5957,
   "marginOursClean": 3.03,
   "totalOurs": 236.7,
   "pOursReport": 0.5957,
   "pOursMorning": 0.6282,
   "pOursEve": 0.6282,
   "pMarket": 0.5514,
   "mlHome": -135,
   "mlAway": 114,
   "spreadHome": -2.5,
   "totalMarket": 237.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0212,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.55,
   "walkNote": "Two bad defences; CHI hot from three (21 at BKN) but variance team. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T23:00:00.000Z",
   "report": "Injury-Report_2026-11-20_07_00PM.pdf",
   "result": {
    "homeScore": 94,
    "awayScore": 98
   },
   "close": {
    "mlHome": -135,
    "mlAway": 114,
    "spreadHome": -2.5,
    "total": 237.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -138,
     "mlAway": 117,
     "spreadHome": -2.5,
     "total": 240.5
    }
   }
  },
  {
   "id": "401909310",
   "date": "2026-11-20",
   "tip": "2026-11-21T01:00Z",
   "home": "OKC",
   "away": "NO",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7612,
   "marginOursClean": 8.88,
   "totalOurs": 227.3,
   "pOursReport": 0.7612,
   "pOursMorning": 0.7974,
   "pOursEve": 0.7974,
   "pMarket": 0.7947,
   "mlHome": -479,
   "mlAway": 368,
   "spreadHome": -11.5,
   "totalMarket": 229.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0251,
    "driver": "absent",
    "rule": null
   },
   "pWalk": 0.78,
   "walkNote": "OKC 1-4 last five, now Caruso out too; NO lost by 34 to BKN and 31 to MEM. Market, a hair under.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T23:00:00.000Z",
   "report": "Injury-Report_2026-11-20_07_00PM.pdf",
   "result": {
    "homeScore": 126,
    "awayScore": 120
   },
   "close": {
    "mlHome": -479,
    "mlAway": 368,
    "spreadHome": -11.5,
    "total": 229.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -499,
     "mlAway": 382,
     "spreadHome": -11.5,
     "total": 228.5
    }
   }
  },
  {
   "id": "401909311",
   "date": "2026-11-20",
   "tip": "2026-11-21T02:30Z",
   "home": "UTAH",
   "away": "PHX",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.3433,
   "marginOursClean": -5.04,
   "totalOurs": 229.1,
   "pOursReport": 0.3433,
   "pOursMorning": 0.3456,
   "pOursEve": 0.3456,
   "pMarket": 0.3691,
   "mlHome": 160,
   "mlAway": -192,
   "spreadHome": 4.5,
   "totalMarket": 226.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0008,
    "driver": "rest",
    "rule": null
   },
   "pWalk": 0.39,
   "walkNote": "Utah five-out without bigs has just won at LAC by 25 and at LAL by 12; high-variance dog at home. Shade Utah 2 pts.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T23:00:00.000Z",
   "report": "Injury-Report_2026-11-20_08_30PM.pdf",
   "result": {
    "homeScore": 101,
    "awayScore": 111
   },
   "close": {
    "mlHome": 160,
    "mlAway": -192,
    "spreadHome": 4.5,
    "total": 226.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 151,
     "mlAway": -180,
     "spreadHome": 4.5,
     "total": 226.5
    }
   }
  },
  {
   "id": "401909312",
   "date": "2026-11-20",
   "tip": "2026-11-21T03:00Z",
   "home": "DEN",
   "away": "HOU",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4798,
   "marginOursClean": -0.63,
   "totalOurs": 231.3,
   "pOursReport": 0.4798,
   "pOursMorning": 0.534,
   "pOursEve": 0.534,
   "pMarket": 0.4748,
   "mlHome": 102,
   "mlAway": -121,
   "spreadHome": 1.5,
   "totalMarket": 227.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0152,
    "driver": "change",
    "rule": null
   },
   "pWalk": 0.475,
   "walkNote": "Line moved 10 pts to HOU for reasons the card doesn't show (Sengun took a face hit 11-18 yet the move went toward HOU). Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T23:00:00.000Z",
   "report": "Injury-Report_2026-11-20_09_00PM.pdf",
   "result": {
    "homeScore": 133,
    "awayScore": 124
   },
   "close": {
    "mlHome": 102,
    "mlAway": -121,
    "spreadHome": 1.5,
    "total": 227.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -148,
     "mlAway": 124,
     "spreadHome": -3.5,
     "total": 227.5
    }
   }
  },
  {
   "id": "401909313",
   "date": "2026-11-20",
   "tip": "2026-11-21T03:00Z",
   "home": "LAL",
   "away": "SAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8927,
   "marginOursClean": 15.52,
   "totalOurs": 234,
   "pOursReport": 0.8927,
   "pOursMorning": 0.8939,
   "pOursEve": 0.8939,
   "pMarket": 0.8587,
   "mlHome": -840,
   "mlAway": 580,
   "spreadHome": -14.5,
   "totalMarket": 229.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0009,
    "driver": "aging",
    "rule": null
   },
   "pWalk": 0.86,
   "walkNote": "LAL off the Utah loss (Doncic 9 TOs); SAC 1-13 without Achiuwa. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-20T23:00:00.000Z",
   "report": "Injury-Report_2026-11-20_09_00PM.pdf",
   "result": {
    "homeScore": 106,
    "awayScore": 104
   },
   "close": {
    "mlHome": -840,
    "mlAway": 580,
    "spreadHome": -14.5,
    "total": 229.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -1040,
     "mlAway": 670,
     "spreadHome": -14.5,
     "total": 230.5
    }
   }
  },
  {
   "id": "401910023",
   "date": "2026-11-21",
   "tip": "2026-11-21T18:00Z",
   "home": "PHI",
   "away": "MIL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8264,
   "marginOursClean": 11.75,
   "totalOurs": 227.9,
   "pOursReport": 0.8264,
   "pOursMorning": 0.8264,
   "pOursEve": 0.8264,
   "pMarket": 0.827,
   "mlHome": -620,
   "mlAway": 455,
   "spreadHome": -11.5,
   "totalMarket": 231.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0066,
    "driver": "aging",
    "rule": null
   },
   "pWalk": 0.82,
   "walkNote": "PHI without Brown and Wade, Maxey Q, but just won at ORL without Maxey and Brown; MIL 1-15. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-21T17:00:00.000Z",
   "report": "Injury-Report_2026-11-21_12_00PM.pdf",
   "result": {
    "homeScore": 132,
    "awayScore": 129
   },
   "close": {
    "mlHome": -620,
    "mlAway": 455,
    "spreadHome": -11.5,
    "total": 231.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -446,
     "mlAway": 346,
     "spreadHome": -11.5,
     "total": 228.5
    }
   }
  },
  {
   "id": "401910024",
   "date": "2026-11-21",
   "tip": "2026-11-22T00:30Z",
   "home": "NY",
   "away": "POR",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4806,
   "marginOursClean": -0.61,
   "totalOurs": 220.8,
   "pOursReport": 0.4806,
   "pOursMorning": 0.6298,
   "pOursEve": 0.6298,
   "pMarket": 0.4748,
   "mlHome": 102,
   "mlAway": -121,
   "spreadHome": 1.5,
   "totalMarket": 213.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0144,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.47,
   "walkNote": "NY without Towns and Anunoby; line moved 17 pts. POR 10-5 and Avdija not listed. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-21T17:00:00.000Z",
   "report": "Injury-Report_2026-11-21_06_30PM.pdf",
   "result": {
    "homeScore": 97,
    "awayScore": 96
   },
   "close": {
    "mlHome": 102,
    "mlAway": -121,
    "spreadHome": 1.5,
    "total": 213.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -201,
     "mlAway": 168,
     "spreadHome": -5.5,
     "total": 218.5
    }
   }
  },
  {
   "id": "401910025",
   "date": "2026-11-21",
   "tip": "2026-11-22T01:00Z",
   "home": "DAL",
   "away": "LAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7033,
   "marginOursClean": 6.67,
   "totalOurs": 227,
   "pOursReport": 0.7033,
   "pOursMorning": 0.7047,
   "pOursEve": 0.7047,
   "pMarket": 0.6305,
   "mlHome": -191,
   "mlAway": 160,
   "spreadHome": -4.5,
   "totalMarket": 230.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0469,
    "driver": "current",
    "rule": null
   },
   "pWalk": 0.65,
   "walkNote": "DAL without P.J. Washington; LAC 4-10, lost the glass to everyone. Model 70, close 63; lean DAL 2.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-21T17:00:00.000Z",
   "report": "Injury-Report_2026-11-21_07_00PM.pdf",
   "result": {
    "homeScore": 110,
    "awayScore": 100
   },
   "close": {
    "mlHome": -191,
    "mlAway": 160,
    "spreadHome": -4.5,
    "total": 230.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -201,
     "mlAway": 168,
     "spreadHome": -5.5,
     "total": 229.5
    }
   }
  },
  {
   "id": "401910026",
   "date": "2026-11-21",
   "tip": "2026-11-22T01:00Z",
   "home": "MIN",
   "away": "MEM",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5865,
   "marginOursClean": 2.73,
   "totalOurs": 227,
   "pOursReport": 0.5865,
   "pOursMorning": 0.5959,
   "pOursEve": 0.5959,
   "pMarket": 0.6583,
   "mlHome": -218,
   "mlAway": 181,
   "spreadHome": -5.5,
   "totalMarket": 227.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0576,
    "driver": "absent",
    "rule": "AVOID"
   },
   "pWalk": 0.62,
   "walkNote": "MEM without Boozer, Grant, Small, Jackson, Pippen but 9-0 on the road with real depth (8 in double figures some nights); MIN still without Edwards. Shade MEM 4 off the close.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-21T17:00:00.000Z",
   "report": "Injury-Report_2026-11-21_07_00PM.pdf",
   "result": {
    "homeScore": 104,
    "awayScore": 95
   },
   "close": {
    "mlHome": -218,
    "mlAway": 181,
    "spreadHome": -5.5,
    "total": 227.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -191,
     "mlAway": 160,
     "spreadHome": -5.5,
     "total": 227.5
    }
   }
  },
  {
   "id": "401910027",
   "date": "2026-11-21",
   "tip": "2026-11-22T01:00Z",
   "home": "SA",
   "away": "NO",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.926,
   "marginOursClean": 18.08,
   "totalOurs": 231.7,
   "pOursReport": 0.926,
   "pOursMorning": 0.9005,
   "pOursEve": 0.9015,
   "pMarket": 0.9076,
   "mlHome": -1700,
   "mlAway": 940,
   "spreadHome": -19.5,
   "totalMarket": 226.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0184,
    "driver": "aging",
    "rule": null
   },
   "pWalk": 0.91,
   "walkNote": "NO on a B2B without Murphy, Murray, Mathurin; SA rested. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-21T17:00:00.000Z",
   "report": "Injury-Report_2026-11-21_07_00PM.pdf",
   "result": {
    "homeScore": 114,
    "awayScore": 91
   },
   "close": {
    "mlHome": -1700,
    "mlAway": 940,
    "spreadHome": -19.5,
    "total": 226.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -1440,
     "mlAway": 850,
     "spreadHome": -16.5,
     "total": 226.5
    }
   }
  },
  {
   "id": "401910028",
   "date": "2026-11-21",
   "tip": "2026-11-22T03:00Z",
   "home": "SAC",
   "away": "BOS",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.1487,
   "marginOursClean": -13.02,
   "totalOurs": 222.5,
   "pOursReport": 0.1487,
   "pOursMorning": 0.0935,
   "pOursEve": 0.0899,
   "pMarket": 0.1736,
   "mlHome": 453,
   "mlAway": -620,
   "spreadHome": 12.5,
   "totalMarket": 217.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0098,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.17,
   "walkNote": "BOS without Tatum, White, Robinson; SAC on a B2B, 0-9 at home. Depth lesson says BOS absorbs. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-21T17:00:00.000Z",
   "report": "Injury-Report_2026-11-21_09_00PM.pdf",
   "result": {
    "homeScore": 97,
    "awayScore": 96
   },
   "close": {
    "mlHome": 453,
    "mlAway": -620,
    "spreadHome": 12.5,
    "total": 217.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 359,
     "mlAway": -465,
     "spreadHome": 12.5,
     "total": 217.5
    }
   }
  },
  {
   "id": "401910029",
   "date": "2026-11-22",
   "tip": "2026-11-22T20:30Z",
   "home": "ATL",
   "away": "DET",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4815,
   "marginOursClean": -0.58,
   "totalOurs": 225,
   "pOursReport": 0.4815,
   "pOursMorning": 0.4831,
   "pOursEve": 0.4831,
   "pMarket": 0.4486,
   "mlHome": 114,
   "mlAway": -135,
   "spreadHome": 2.5,
   "totalMarket": 224.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0142,
    "driver": "absent",
    "rule": null
   },
   "pWalk": 0.45,
   "walkNote": "Cade back for DET; ATL three straight wins without McCollum. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-22T19:30:00.000Z",
   "report": "Injury-Report_2026-11-22_02_30PM.pdf",
   "result": {
    "homeScore": 107,
    "awayScore": 97
   },
   "close": {
    "mlHome": 114,
    "mlAway": -135,
    "spreadHome": 2.5,
    "total": 224.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 101,
     "mlAway": -120,
     "spreadHome": 1.5,
     "total": 227.5
    }
   }
  },
  {
   "id": "401910030",
   "date": "2026-11-22",
   "tip": "2026-11-22T23:00Z",
   "home": "MIA",
   "away": "OKC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6058,
   "marginOursClean": 3.36,
   "totalOurs": 223.1,
   "pOursReport": 0.6058,
   "pOursMorning": 0.5798,
   "pOursEve": 0.5798,
   "pMarket": 0.622,
   "mlHome": -184,
   "mlAway": 154,
   "spreadHome": -4.5,
   "totalMarket": 225.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0005,
    "driver": "change",
    "rule": null
   },
   "pWalk": 0.63,
   "walkNote": "OKC without SGA plus five others; MIA without Giannis but six straight wins. Market, +1 MIA.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-22T19:30:00.000Z",
   "report": "Injury-Report_2026-11-22_05_00PM.pdf",
   "result": {
    "homeScore": 123,
    "awayScore": 113
   },
   "close": {
    "mlHome": -184,
    "mlAway": 154,
    "spreadHome": -4.5,
    "total": 225.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -139,
     "mlAway": 117,
     "spreadHome": -2.5,
     "total": 231.5
    }
   }
  },
  {
   "id": "401910031",
   "date": "2026-11-22",
   "tip": "2026-11-23T00:00Z",
   "home": "WSH",
   "away": "ORL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4084,
   "marginOursClean": -2.9,
   "totalOurs": 226.2,
   "pOursReport": 0.4084,
   "pOursMorning": 0.4084,
   "pOursEve": 0.4084,
   "pMarket": 0.3639,
   "mlHome": 164,
   "mlAway": -196,
   "spreadHome": 4.5,
   "totalMarket": 220.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0296,
    "driver": "absent",
    "rule": null
   },
   "pWalk": 0.38,
   "walkNote": "WSH 2 straight with Davis carrying (36, 25); ORL 4 of 5. Small WSH shade (model 41).",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-22T19:30:00.000Z",
   "report": "Injury-Report_2026-11-22_06_00PM.pdf",
   "result": {
    "homeScore": 116,
    "awayScore": 96
   },
   "close": {
    "mlHome": 164,
    "mlAway": -196,
    "spreadHome": 4.5,
    "total": 220.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 172,
     "mlAway": -206,
     "spreadHome": 5.5,
     "total": 222.5
    }
   }
  },
  {
   "id": "401910032",
   "date": "2026-11-22",
   "tip": "2026-11-23T00:00Z",
   "home": "CHI",
   "away": "DEN",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2215,
   "marginOursClean": -9.59,
   "totalOurs": 236.5,
   "pOursReport": 0.2215,
   "pOursMorning": 0.2547,
   "pOursEve": 0.2547,
   "pMarket": 0.2244,
   "mlHome": 328,
   "mlAway": -419,
   "spreadHome": 9.5,
   "totalMarket": 237.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0121,
    "driver": null,
    "rule": null
   },
   "pWalk": 0.22,
   "walkNote": "CHI without Powell, Claxton, Wilson. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-22T19:30:00.000Z",
   "report": "Injury-Report_2026-11-22_06_00PM.pdf",
   "result": {
    "homeScore": 145,
    "awayScore": 151
   },
   "close": {
    "mlHome": 328,
    "mlAway": -419,
    "spreadHome": 9.5,
    "total": 237.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 268,
     "mlAway": -333,
     "spreadHome": 8.5,
     "total": 237.5
    }
   }
  },
  {
   "id": "401910033",
   "date": "2026-11-22",
   "tip": "2026-11-23T00:00Z",
   "home": "UTAH",
   "away": "DAL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4284,
   "marginOursClean": -2.26,
   "totalOurs": 226.8,
   "pOursReport": 0.4284,
   "pOursMorning": 0.4284,
   "pOursEve": 0.4345,
   "pMarket": 0.4486,
   "mlHome": 114,
   "mlAway": -135,
   "spreadHome": 2.5,
   "totalMarket": 225.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0029,
    "driver": "absent",
    "rule": null
   },
   "pWalk": 0.45,
   "walkNote": "DAL on a B2B without Washington; Utah home, back to losing form. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-22T19:30:00.000Z",
   "report": "Injury-Report_2026-11-22_06_00PM.pdf",
   "result": {
    "homeScore": 114,
    "awayScore": 116
   },
   "close": {
    "mlHome": 114,
    "mlAway": -135,
    "spreadHome": 2.5,
    "total": 225.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 101,
     "mlAway": -119,
     "spreadHome": 1.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401910034",
   "date": "2026-11-22",
   "tip": "2026-11-23T01:00Z",
   "home": "NY",
   "away": "IND",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7106,
   "marginOursClean": 6.94,
   "totalOurs": 219.3,
   "pOursReport": 0.7106,
   "pOursMorning": 0.7001,
   "pOursEve": 0.7028,
   "pMarket": 0.6755,
   "mlHome": -237,
   "mlAway": 196,
   "spreadHome": -6.5,
   "totalMarket": 215.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0073,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.67,
   "walkNote": "Both depleted (NY: Anunoby, McBride out, Towns Q, B2B; IND: Haliburton, McConnell out, Siakam Q). Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-22T19:30:00.000Z",
   "report": "Injury-Report_2026-11-22_07_00PM.pdf",
   "result": {
    "homeScore": 113,
    "awayScore": 106
   },
   "close": {
    "mlHome": -237,
    "mlAway": 196,
    "spreadHome": -6.5,
    "total": 215.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -373,
     "mlAway": 296,
     "spreadHome": -9.5,
     "total": 217.5
    }
   }
  },
  {
   "id": "401910035",
   "date": "2026-11-22",
   "tip": "2026-11-23T01:30Z",
   "home": "GS",
   "away": "BOS",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2937,
   "marginOursClean": -6.78,
   "totalOurs": 220.2,
   "pOursReport": 0.2937,
   "pOursMorning": 0.3989,
   "pOursEve": 0.3982,
   "pMarket": 0.2596,
   "mlHome": 270,
   "mlAway": -336,
   "spreadHome": 8.5,
   "totalMarket": 211.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0234,
    "driver": "rest",
    "rule": null
   },
   "pWalk": 0.22,
   "walkNote": "GS without Curry has missed the close by 16-38 pts in five straight; now home but no Curry. BOS on a B2B without George, three straight losses. Keep the GS fade: BOS 4 over the close.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-22T19:30:00.000Z",
   "report": "Injury-Report_2026-11-22_07_30PM.pdf",
   "result": {
    "homeScore": 88,
    "awayScore": 87
   },
   "close": {
    "mlHome": 270,
    "mlAway": -336,
    "spreadHome": 8.5,
    "total": 211.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 299,
     "mlAway": -378,
     "spreadHome": 8.5,
     "total": 212.5
    }
   }
  },
  {
   "id": "401910036",
   "date": "2026-11-23",
   "tip": "2026-11-24T00:00Z",
   "home": "CHA",
   "away": "MEM",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2705,
   "marginOursClean": -7.64,
   "totalOurs": 222.3,
   "pOursReport": 0.2705,
   "pOursMorning": 0.2682,
   "pOursEve": 0.2682,
   "pMarket": 0.4269,
   "mlHome": 125,
   "mlAway": -148,
   "spreadHome": 2.5,
   "totalMarket": 213.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.1327,
    "driver": "change",
    "rule": "R2"
   },
   "pWalk": 0.4,
   "walkNote": "Model has MEM 73% vs close 57%: the gap is last season's CHA rating vs this season's MEM form. MEM still without Boozer, Grant, Jackson, Pippen and just lost depleted at MIN. Engine-vs-close research says such gaps carry no info; shade 3 toward the model only.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "report": "Injury-Report_2026-11-23_06_00PM.pdf",
   "result": {
    "homeScore": 111,
    "awayScore": 117
   },
   "close": {
    "mlHome": 125,
    "mlAway": -148,
    "spreadHome": 2.5,
    "total": 213.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 132,
     "mlAway": -157,
     "spreadHome": 3.5,
     "total": 218.5
    }
   }
  },
  {
   "id": "401910037",
   "date": "2026-11-23",
   "tip": "2026-11-24T00:00Z",
   "home": "PHI",
   "away": "POR",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5516,
   "marginOursClean": 1.62,
   "totalOurs": 228.2,
   "pOursReport": 0.5516,
   "pOursMorning": 0.6137,
   "pOursEve": 0.6137,
   "pMarket": 0.4978,
   "mlHome": -108,
   "mlAway": -110,
   "spreadHome": 1.5,
   "totalMarket": 230.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0324,
    "driver": "absent",
    "rule": "AVOID"
   },
   "pWalk": 0.5,
   "walkNote": "PHI without Embiid; pick'em. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "report": "Injury-Report_2026-11-23_06_00PM.pdf",
   "result": {
    "homeScore": 111,
    "awayScore": 128
   },
   "close": {
    "mlHome": -108,
    "mlAway": -110,
    "spreadHome": 1.5,
    "total": 230.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -144,
     "mlAway": 121,
     "spreadHome": -2.5,
     "total": 228.5
    }
   }
  },
  {
   "id": "401910038",
   "date": "2026-11-23",
   "tip": "2026-11-24T00:30Z",
   "home": "IND",
   "away": "OKC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.3315,
   "marginOursClean": -5.45,
   "totalOurs": 221,
   "pOursReport": 0.3315,
   "pOursMorning": 0.5307,
   "pOursEve": 0.5583,
   "pMarket": 0.3695,
   "mlHome": 160,
   "mlAway": -191,
   "spreadHome": 4.5,
   "totalMarket": 226.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0121,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.37,
   "walkNote": "Both on B2Bs; SGA back; IND without Haliburton, McConnell, Nesmith, Siakam Q. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "report": "Injury-Report_2026-11-23_06_30PM.pdf",
   "result": {
    "homeScore": 125,
    "awayScore": 120
   },
   "close": {
    "mlHome": 160,
    "mlAway": -191,
    "spreadHome": 4.5,
    "total": 226.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 161,
     "mlAway": -193,
     "spreadHome": 4.5,
     "total": 222.5
    }
   }
  },
  {
   "id": "401910039",
   "date": "2026-11-23",
   "tip": "2026-11-24T00:30Z",
   "home": "TOR",
   "away": "MIL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8059,
   "marginOursClean": 10.79,
   "totalOurs": 226.4,
   "pOursReport": 0.8059,
   "pOursMorning": 0.807,
   "pOursEve": 0.807,
   "pMarket": 0.7765,
   "mlHome": -421,
   "mlAway": 330,
   "spreadHome": -10.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0022,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.75,
   "walkNote": "MIL has lost its last four by 3-10 (covering); Herro 50 last time out. Shade MIL 3.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "report": "Injury-Report_2026-11-23_06_30PM.pdf",
   "result": {
    "homeScore": 111,
    "awayScore": 116
   },
   "close": {
    "mlHome": -421,
    "mlAway": 330,
    "spreadHome": -10.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -479,
     "mlAway": 368,
     "spreadHome": -11.5,
     "total": 224.5
    }
   }
  },
  {
   "id": "401910040",
   "date": "2026-11-23",
   "tip": "2026-11-24T00:30Z",
   "home": "MIN",
   "away": "BKN",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.81,
   "marginOursClean": 10.98,
   "totalOurs": 222.5,
   "pOursReport": 0.81,
   "pOursMorning": 0.81,
   "pOursEve": 0.81,
   "pMarket": 0.8062,
   "mlHome": -521,
   "mlAway": 396,
   "spreadHome": -10.5,
   "totalMarket": 223.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0116,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.8,
   "walkNote": "Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "report": "Injury-Report_2026-11-23_06_30PM.pdf",
   "result": {
    "homeScore": 142,
    "awayScore": 116
   },
   "close": {
    "mlHome": -521,
    "mlAway": 396,
    "spreadHome": -10.5,
    "total": 223.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -578,
     "mlAway": 431,
     "spreadHome": -11.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401910041",
   "date": "2026-11-23",
   "tip": "2026-11-24T01:00Z",
   "home": "CHI",
   "away": "CLE",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2727,
   "marginOursClean": -7.56,
   "totalOurs": 238.5,
   "pOursReport": 0.2727,
   "pOursMorning": 0.2475,
   "pOursEve": 0.2425,
   "pMarket": 0.2516,
   "mlHome": 282,
   "mlAway": -352,
   "spreadHome": 8.5,
   "totalMarket": 240.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0109,
    "driver": "aging",
    "rule": null
   },
   "pWalk": 0.24,
   "walkNote": "CHI on a B2B after an OT 151-145; Powell, Wilson out. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "report": "Injury-Report_2026-11-23_07_00PM.pdf",
   "result": {
    "homeScore": 122,
    "awayScore": 108
   },
   "close": {
    "mlHome": 282,
    "mlAway": -352,
    "spreadHome": 8.5,
    "total": 240.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 284,
     "mlAway": -356,
     "spreadHome": 9.5,
     "total": 241.5
    }
   }
  },
  {
   "id": "401910042",
   "date": "2026-11-23",
   "tip": "2026-11-24T01:00Z",
   "home": "NO",
   "away": "PHX",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.3963,
   "marginOursClean": -3.29,
   "totalOurs": 232.8,
   "pOursReport": 0.3963,
   "pOursMorning": 0.3908,
   "pOursEve": 0.3908,
   "pMarket": 0.416,
   "mlHome": 131,
   "mlAway": -155,
   "spreadHome": 3.5,
   "totalMarket": 232.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0041,
    "driver": "aging",
    "rule": null
   },
   "pWalk": 0.41,
   "walkNote": "Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "report": "Injury-Report_2026-11-23_07_00PM.pdf",
   "result": {
    "homeScore": 119,
    "awayScore": 123
   },
   "close": {
    "mlHome": 131,
    "mlAway": -155,
    "spreadHome": 3.5,
    "total": 232.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 125,
     "mlAway": -149,
     "spreadHome": 3.5,
     "total": 232.5
    }
   }
  },
  {
   "id": "401910043",
   "date": "2026-11-23",
   "tip": "2026-11-24T01:30Z",
   "home": "HOU",
   "away": "LAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8498,
   "marginOursClean": 12.95,
   "totalOurs": 228.5,
   "pOursReport": 0.8498,
   "pOursMorning": 0.8498,
   "pOursEve": 0.8498,
   "pMarket": 0.8409,
   "mlHome": -700,
   "mlAway": 504,
   "spreadHome": -13.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0154,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.84,
   "walkNote": "Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "report": "Injury-Report_2026-11-23_07_30PM.pdf",
   "result": {
    "homeScore": 116,
    "awayScore": 104
   },
   "close": {
    "mlHome": -700,
    "mlAway": 504,
    "spreadHome": -13.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -610,
     "mlAway": 448,
     "spreadHome": -13.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401910044",
   "date": "2026-11-23",
   "tip": "2026-11-24T03:00Z",
   "home": "LAL",
   "away": "UTAH",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8906,
   "marginOursClean": 15.37,
   "totalOurs": 232.2,
   "pOursReport": 0.8906,
   "pOursMorning": 0.8767,
   "pOursEve": 0.8734,
   "pMarket": 0.8475,
   "mlHome": -750,
   "mlAway": 530,
   "spreadHome": -13.5,
   "totalMarket": 224.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0082,
    "driver": "rest",
    "rule": null
   },
   "pWalk": 0.82,
   "walkNote": "LAL without Reaves has run under the close three straight and lost to Utah 11-18; Utah on a B2B without Hayes. Shade Utah 3.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "report": "Injury-Report_2026-11-23_09_00PM.pdf",
   "result": {
    "homeScore": 109,
    "awayScore": 94
   },
   "close": {
    "mlHome": -750,
    "mlAway": 530,
    "spreadHome": -13.5,
    "total": 224.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -700,
     "mlAway": 501,
     "spreadHome": -12.5,
     "total": 230.5
    }
   }
  },
  {
   "id": "401910045",
   "date": "2026-11-23",
   "tip": "2026-11-24T03:00Z",
   "home": "SAC",
   "away": "SA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2356,
   "marginOursClean": -9.01,
   "totalOurs": 221.9,
   "pOursReport": 0.2356,
   "pOursMorning": 0.1504,
   "pOursEve": 0.1504,
   "pMarket": 0.2751,
   "mlHome": 249,
   "mlAway": -308,
   "spreadHome": 8.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0095,
    "driver": "rest",
    "rule": null
   },
   "pWalk": 0.28,
   "walkNote": "SA without Wembanyama, Fox, Harper; SAC just beat BOS. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "report": "Injury-Report_2026-11-23_09_00PM.pdf",
   "result": {
    "homeScore": 107,
    "awayScore": 123
   },
   "close": {
    "mlHome": 249,
    "mlAway": -308,
    "spreadHome": 8.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 348,
     "mlAway": -448,
     "spreadHome": 10.5,
     "total": 224.5
    }
   }
  },
  {
   "id": "401909314",
   "date": "2026-11-24",
   "tip": "2026-11-25T00:00Z",
   "home": "ORL",
   "away": "DET",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.3927,
   "marginOursClean": -3.4,
   "totalOurs": 219.7,
   "pOursReport": 0.3927,
   "pOursMorning": 0.3927,
   "pOursEve": 0.3927,
   "pMarket": 0.5756,
   "mlHome": -150,
   "mlAway": 126,
   "spreadHome": -3.5,
   "totalMarket": 210.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.1648,
    "driver": "current",
    "rule": null
   },
   "pWalk": 0.57,
   "walkNote": "Line moved 11 pts to ORL after open for reasons the card can't see (likely a late DET absence; Cade's knee). Model 39 doesn't have it. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-24T23:00:00.000Z",
   "report": "Injury-Report_2026-11-24_06_00PM.pdf",
   "result": {
    "homeScore": 86,
    "awayScore": 104
   },
   "close": {
    "mlHome": -150,
    "mlAway": 126,
    "spreadHome": -3.5,
    "total": 210.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 106,
     "mlAway": -125,
     "spreadHome": 1.5,
     "total": 214.5
    }
   }
  },
  {
   "id": "401909315",
   "date": "2026-11-24",
   "tip": "2026-11-25T01:00Z",
   "home": "WSH",
   "away": "BOS",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2104,
   "marginOursClean": -10.06,
   "totalOurs": 222.6,
   "pOursReport": 0.2104,
   "pOursMorning": 0.2104,
   "pOursEve": 0.2104,
   "pMarket": 0.2131,
   "mlHome": 351,
   "mlAway": -452,
   "spreadHome": 10.5,
   "totalMarket": 218.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0113,
    "driver": "rest",
    "rule": null
   },
   "pWalk": 0.22,
   "walkNote": "Line moved 15 pts to BOS; my WSH-with-Davis lean needs Davis, and a move that size suggests he or Young sits. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-24T23:00:00.000Z",
   "report": "Injury-Report_2026-11-24_07_00PM.pdf",
   "result": {
    "homeScore": 116,
    "awayScore": 131
   },
   "close": {
    "mlHome": 351,
    "mlAway": -452,
    "spreadHome": 10.5,
    "total": 218.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 164,
     "mlAway": -198,
     "spreadHome": 5.5,
     "total": 230.5
    }
   }
  },
  {
   "id": "401909316",
   "date": "2026-11-24",
   "tip": "2026-11-25T03:00Z",
   "home": "DEN",
   "away": "DAL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7123,
   "marginOursClean": 7,
   "totalOurs": 232.3,
   "pOursReport": 0.7123,
   "pOursMorning": 0.7123,
   "pOursEve": 0.7123,
   "pMarket": 0.7061,
   "mlHome": -277,
   "mlAway": 227,
   "spreadHome": -7.5,
   "totalMarket": 234.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0181,
    "driver": "change",
    "rule": null
   },
   "pWalk": 0.7,
   "walkNote": "Washington questionable; DEN four straight. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-24T23:00:00.000Z",
   "report": "Injury-Report_2026-11-24_09_00PM.pdf",
   "result": {
    "homeScore": 101,
    "awayScore": 120
   },
   "close": {
    "mlHome": -277,
    "mlAway": 227,
    "spreadHome": -7.5,
    "total": 234.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -345,
     "mlAway": 275,
     "spreadHome": -8.5,
     "total": 236.5
    }
   }
  },
  {
   "id": "401909317",
   "date": "2026-11-25",
   "tip": "2026-11-25T22:00Z",
   "home": "PHI",
   "away": "MIA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6155,
   "marginOursClean": 3.67,
   "totalOurs": 235.2,
   "pOursReport": 0.6155,
   "pOursMorning": 0.6873,
   "pOursEve": 0.6873,
   "pMarket": 0.4989,
   "mlHome": -108,
   "mlAway": -109,
   "spreadHome": 1.5,
   "totalMarket": 237.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0963,
    "driver": "change",
    "rule": "R2"
   },
   "pWalk": 0.48,
   "walkNote": "PHI without Embiid, just lost by 17 to POR; MIA seven straight and Giannis not on the report. Lean MIA 2.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-25T21:00:00.000Z",
   "report": "Injury-Report_2026-11-25_04_00PM.pdf",
   "result": {
    "homeScore": 111,
    "awayScore": 104
   },
   "close": {
    "mlHome": -108,
    "mlAway": -109,
    "spreadHome": 1.5,
    "total": 237.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -162,
     "mlAway": 136,
     "spreadHome": -3.5,
     "total": 238.5
    }
   }
  },
  {
   "id": "401909318",
   "date": "2026-11-25",
   "tip": "2026-11-26T00:00Z",
   "home": "CHA",
   "away": "CHI",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5712,
   "marginOursClean": 2.24,
   "totalOurs": 225.1,
   "pOursReport": 0.5712,
   "pOursMorning": 0.5755,
   "pOursEve": 0.5755,
   "pMarket": 0.6174,
   "mlHome": -180,
   "mlAway": 151,
   "spreadHome": -4.5,
   "totalMarket": 217.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0304,
    "driver": "current",
    "rule": null
   },
   "pWalk": 0.61,
   "walkNote": "CHI without Powell, Smith, Wilson but the bench just beat CLE; CHA five straight losses. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-25T21:00:00.000Z",
   "report": "Injury-Report_2026-11-25_06_00PM.pdf",
   "result": {
    "homeScore": 105,
    "awayScore": 107
   },
   "close": {
    "mlHome": -180,
    "mlAway": 151,
    "spreadHome": -4.5,
    "total": 217.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -163,
     "mlAway": 137,
     "spreadHome": -3.5,
     "total": 222.5
    }
   }
  },
  {
   "id": "401909319",
   "date": "2026-11-25",
   "tip": "2026-11-26T00:30Z",
   "home": "NY",
   "away": "CLE",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6069,
   "marginOursClean": 3.39,
   "totalOurs": 224.2,
   "pOursReport": 0.6069,
   "pOursMorning": 0.5783,
   "pOursEve": 0.5783,
   "pMarket": 0.6174,
   "mlHome": -180,
   "mlAway": 151,
   "spreadHome": -4.5,
   "totalMarket": 221.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0053,
    "driver": "change",
    "rule": null
   },
   "pWalk": 0.62,
   "walkNote": "NY five straight with Towns back; CLE without Mobley. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-25T21:00:00.000Z",
   "report": "Injury-Report_2026-11-25_06_30PM.pdf",
   "result": {
    "homeScore": 121,
    "awayScore": 102
   },
   "close": {
    "mlHome": -180,
    "mlAway": 151,
    "spreadHome": -4.5,
    "total": 221.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -224,
     "mlAway": 186,
     "spreadHome": -5.5,
     "total": 220.5
    }
   }
  },
  {
   "id": "401909320",
   "date": "2026-11-25",
   "tip": "2026-11-26T00:30Z",
   "home": "OKC",
   "away": "MIN",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5522,
   "marginOursClean": 1.64,
   "totalOurs": 218.9,
   "pOursReport": 0.5522,
   "pOursMorning": 0.5522,
   "pOursEve": 0.5522,
   "pMarket": 0.5514,
   "mlHome": -135,
   "mlAway": 114,
   "spreadHome": -2.5,
   "totalMarket": 223.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0195,
    "driver": "absent",
    "rule": null
   },
   "pWalk": 0.55,
   "walkNote": "SGA on, the rest of the rotation still out; DK open on the card is inconsistent (74% with +9.5), ignored. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-25T21:00:00.000Z",
   "report": "Injury-Report_2026-11-25_06_30PM.pdf",
   "result": {
    "homeScore": 106,
    "awayScore": 113
   },
   "close": {
    "mlHome": -135,
    "mlAway": 114,
    "spreadHome": -2.5,
    "total": 223.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -345,
     "mlAway": 275,
     "spreadHome": 9.5,
     "total": 232.5
    }
   }
  },
  {
   "id": "401909321",
   "date": "2026-11-25",
   "tip": "2026-11-26T01:00Z",
   "home": "MEM",
   "away": "LAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7919,
   "marginOursClean": 10.16,
   "totalOurs": 230.4,
   "pOursReport": 0.7919,
   "pOursMorning": 0.7921,
   "pOursEve": 0.7921,
   "pMarket": 0.7,
   "mlHome": -269,
   "mlAway": 220,
   "spreadHome": -7.5,
   "totalMarket": 227.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0629,
    "driver": "change",
    "rule": "R2"
   },
   "pWalk": 0.72,
   "walkNote": "LAC 4-12 and has lost the glass and the game everywhere; MEM depleted but won at CHA with Jerome back. Model 79. Lean MEM 2.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-25T21:00:00.000Z",
   "report": "Injury-Report_2026-11-25_07_00PM.pdf",
   "result": {
    "homeScore": 115,
    "awayScore": 97
   },
   "close": {
    "mlHome": -269,
    "mlAway": 220,
    "spreadHome": -7.5,
    "total": 227.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -276,
     "mlAway": 226,
     "spreadHome": -6.5,
     "total": 229.5
    }
   }
  },
  {
   "id": "401909322",
   "date": "2026-11-25",
   "tip": "2026-11-26T01:00Z",
   "home": "MIL",
   "away": "BKN",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5385,
   "marginOursClean": 1.21,
   "totalOurs": 230.1,
   "pOursReport": 0.5385,
   "pOursMorning": 0.5385,
   "pOursEve": 0.5385,
   "pMarket": 0.5176,
   "mlHome": -117,
   "mlAway": -101,
   "spreadHome": -1.5,
   "totalMarket": 233.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0007,
    "driver": "aging",
    "rule": null
   },
   "pWalk": 0.56,
   "walkNote": "MIL with Herro, Turner and Kuzma just won at TOR after four close losses; BKN lost by 26 and 30 lately. Lean MIL 4 (notes: MIL better than 2-16).",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-25T21:00:00.000Z",
   "report": "Injury-Report_2026-11-25_07_00PM.pdf",
   "result": {
    "homeScore": 97,
    "awayScore": 104
   },
   "close": {
    "mlHome": -117,
    "mlAway": -101,
    "spreadHome": -1.5,
    "total": 233.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -119,
     "mlAway": 101,
     "spreadHome": -1.5,
     "total": 229.5
    }
   }
  },
  {
   "id": "401909323",
   "date": "2026-11-25",
   "tip": "2026-11-26T01:30Z",
   "home": "HOU",
   "away": "PHX",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7371,
   "marginOursClean": 7.93,
   "totalOurs": 228.2,
   "pOursReport": 0.7371,
   "pOursMorning": 0.7389,
   "pOursEve": 0.7389,
   "pMarket": 0.7598,
   "mlHome": -378,
   "mlAway": 300,
   "spreadHome": -8.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0129,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.75,
   "walkNote": "PHX five straight on the trip; HOU at home. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-25T21:00:00.000Z",
   "report": "Injury-Report_2026-11-25_07_30PM.pdf",
   "result": {
    "homeScore": 116,
    "awayScore": 104
   },
   "close": {
    "mlHome": -378,
    "mlAway": 300,
    "spreadHome": -8.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -369,
     "mlAway": 294,
     "spreadHome": -10.5,
     "total": 223.5
    }
   }
  },
  {
   "id": "401909324",
   "date": "2026-11-25",
   "tip": "2026-11-26T03:00Z",
   "home": "GS",
   "away": "SAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7678,
   "marginOursClean": 9.15,
   "totalOurs": 223.7,
   "pOursReport": 0.7678,
   "pOursMorning": 0.7396,
   "pOursEve": 0.7396,
   "pMarket": 0.7339,
   "mlHome": -324,
   "mlAway": 261,
   "spreadHome": -8.5,
   "totalMarket": 216.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0036,
    "driver": "fit",
    "rule": null
   },
   "pWalk": 0.73,
   "walkNote": "GS at home (won vs BOS), SAC without LaVine. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-25T21:00:00.000Z",
   "report": "Injury-Report_2026-11-25_09_00PM.pdf",
   "result": {
    "homeScore": 129,
    "awayScore": 110
   },
   "close": {
    "mlHome": -324,
    "mlAway": 261,
    "spreadHome": -8.5,
    "total": 216.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -241,
     "mlAway": 199,
     "spreadHome": -5.5,
     "total": 218.5
    }
   }
  },
  {
   "id": "401909325",
   "date": "2026-11-25",
   "tip": "2026-11-26T03:00Z",
   "home": "POR",
   "away": "SA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5401,
   "marginOursClean": 1.26,
   "totalOurs": 223.5,
   "pOursReport": 0.5401,
   "pOursMorning": 0.5401,
   "pOursEve": 0.5401,
   "pMarket": 0.4066,
   "mlHome": 136,
   "mlAway": -162,
   "spreadHome": 3.5,
   "totalMarket": 224.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.1164,
    "driver": "absent",
    "rule": "AVOID"
   },
   "pWalk": 0.41,
   "walkNote": "Wembanyama and Fox questionable; the close (SA -3.5) says they play. Market.",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-25T21:00:00.000Z",
   "report": "Injury-Report_2026-11-25_09_00PM.pdf",
   "result": {
    "homeScore": 116,
    "awayScore": 111
   },
   "close": {
    "mlHome": 136,
    "mlAway": -162,
    "spreadHome": 3.5,
    "total": 224.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 142,
     "mlAway": -170,
     "spreadHome": 4.5,
     "total": 237.5
    }
   }
  },
  {
   "id": "401910046",
   "date": "2026-11-28",
   "tip": "2026-11-28T22:00Z",
   "home": "WSH",
   "away": "ORL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.371,
   "marginOursClean": -4.12,
   "totalOurs": 223.7,
   "pOursReport": 0.371,
   "pOursMorning": 0.4632,
   "pOursEve": 0.4632,
   "pMarket": 0.3381,
   "mlHome": 184,
   "mlAway": -222,
   "spreadHome": 6.5,
   "totalMarket": 219.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0189,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-28T21:00:00.000Z",
   "report": "Injury-Report_2026-11-28_04_00PM.pdf",
   "result": {
    "homeScore": 91,
    "awayScore": 116
   },
   "close": {
    "mlHome": 184,
    "mlAway": -222,
    "spreadHome": 6.5,
    "total": 219.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 137,
     "mlAway": -163,
     "spreadHome": 3.5,
     "total": 218.5
    }
   }
  },
  {
   "id": "401910047",
   "date": "2026-11-28",
   "tip": "2026-11-28T23:00Z",
   "home": "CHA",
   "away": "BKN",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7258,
   "marginOursClean": 7.5,
   "totalOurs": 219.8,
   "pOursReport": 0.7258,
   "pOursMorning": 0.7041,
   "pOursEve": 0.6888,
   "pMarket": 0.6912,
   "mlHome": -257,
   "mlAway": 211,
   "spreadHome": -6.5,
   "totalMarket": 212.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0059,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-28T21:00:00.000Z",
   "report": "Injury-Report_2026-11-28_05_00PM.pdf",
   "result": {
    "homeScore": 116,
    "awayScore": 118
   },
   "close": {
    "mlHome": -257,
    "mlAway": 211,
    "spreadHome": -6.5,
    "total": 212.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -224,
     "mlAway": 186,
     "spreadHome": -5.5,
     "total": 213.5
    }
   }
  },
  {
   "id": "401910048",
   "date": "2026-11-28",
   "tip": "2026-11-29T01:00Z",
   "home": "CHI",
   "away": "IND",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.564,
   "marginOursClean": 2.02,
   "totalOurs": 231.5,
   "pOursReport": 0.564,
   "pOursMorning": 0.632,
   "pOursEve": 0.6083,
   "pMarket": 0.4383,
   "mlHome": 119,
   "mlAway": -141,
   "spreadHome": 1.5,
   "totalMarket": 230.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.1074,
    "driver": "rest",
    "rule": "R3"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-28T21:00:00.000Z",
   "report": "Injury-Report_2026-11-28_07_00PM.pdf",
   "result": {
    "homeScore": 108,
    "awayScore": 107
   },
   "close": {
    "mlHome": 119,
    "mlAway": -141,
    "spreadHome": 1.5,
    "total": 230.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -141,
     "mlAway": 119,
     "spreadHome": -2.5,
     "total": 236.5
    }
   }
  },
  {
   "id": "401910049",
   "date": "2026-11-28",
   "tip": "2026-11-29T01:00Z",
   "home": "MIL",
   "away": "OKC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.1357,
   "marginOursClean": -13.75,
   "totalOurs": 222.6,
   "pOursReport": 0.1357,
   "pOursMorning": 0.1758,
   "pOursEve": 0.1854,
   "pMarket": 0.1647,
   "mlHome": 483,
   "mlAway": -670,
   "spreadHome": 13.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0058,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-28T21:00:00.000Z",
   "report": "Injury-Report_2026-11-28_07_00PM.pdf",
   "result": {
    "homeScore": 119,
    "awayScore": 111
   },
   "close": {
    "mlHome": 483,
    "mlAway": -670,
    "spreadHome": 13.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 395,
     "mlAway": -521,
     "spreadHome": 11.5,
     "total": 228.5
    }
   }
  },
  {
   "id": "401910050",
   "date": "2026-11-28",
   "tip": "2026-11-29T01:30Z",
   "home": "HOU",
   "away": "PHI",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8491,
   "marginOursClean": 12.91,
   "totalOurs": 226.2,
   "pOursReport": 0.8491,
   "pOursMorning": 0.7432,
   "pOursEve": 0.7285,
   "pMarket": 0.8264,
   "mlHome": -620,
   "mlAway": 453,
   "spreadHome": -13.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.012,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-28T21:00:00.000Z",
   "report": "Injury-Report_2026-11-28_07_30PM.pdf",
   "result": {
    "homeScore": 131,
    "awayScore": 93
   },
   "close": {
    "mlHome": -620,
    "mlAway": 453,
    "spreadHome": -13.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -486,
     "mlAway": 373,
     "spreadHome": -11.5,
     "total": 220.5
    }
   }
  },
  {
   "id": "401910061",
   "date": "2026-11-30",
   "tip": "2026-12-01T00:00Z",
   "home": "CHA",
   "away": "WSH",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6052,
   "marginOursClean": 3.33,
   "totalOurs": 221.6,
   "pOursReport": 0.6052,
   "pOursMorning": 0.6052,
   "pOursEve": 0.6052,
   "pMarket": 0.5824,
   "mlHome": -154,
   "mlAway": 130,
   "spreadHome": -3.5,
   "totalMarket": 213.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0011,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-30T23:00:00.000Z",
   "report": "Injury-Report_2026-11-30_06_00PM.pdf",
   "result": {
    "homeScore": 115,
    "awayScore": 103
   },
   "close": {
    "mlHome": -154,
    "mlAway": 130,
    "spreadHome": -3.5,
    "total": 213.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -132,
     "mlAway": 111,
     "spreadHome": -2.5,
     "total": 214.5
    }
   }
  },
  {
   "id": "401910062",
   "date": "2026-11-30",
   "tip": "2026-12-01T00:00Z",
   "home": "DET",
   "away": "DEN",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5645,
   "marginOursClean": 2.03,
   "totalOurs": 224.3,
   "pOursReport": 0.5645,
   "pOursMorning": 0.4866,
   "pOursEve": 0.4754,
   "pMarket": 0.6305,
   "mlHome": -191,
   "mlAway": 160,
   "spreadHome": -4.5,
   "totalMarket": 219.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0509,
    "driver": "absent",
    "rule": "AVOID"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-30T23:00:00.000Z",
   "report": "Injury-Report_2026-11-30_06_00PM.pdf",
   "result": {
    "homeScore": 112,
    "awayScore": 99
   },
   "close": {
    "mlHome": -191,
    "mlAway": 160,
    "spreadHome": -4.5,
    "total": 219.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -119,
     "mlAway": 101,
     "spreadHome": -1.5,
     "total": 216.5
    }
   }
  },
  {
   "id": "401910063",
   "date": "2026-11-30",
   "tip": "2026-12-01T00:30Z",
   "home": "BKN",
   "away": "OKC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2351,
   "marginOursClean": -9.03,
   "totalOurs": 222.8,
   "pOursReport": 0.2351,
   "pOursMorning": 0.2351,
   "pOursEve": 0.2351,
   "pMarket": 0.2596,
   "mlHome": 270,
   "mlAway": -336,
   "spreadHome": 9.5,
   "totalMarket": 225.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0057,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-30T23:00:00.000Z",
   "report": "Injury-Report_2026-11-30_06_30PM.pdf",
   "result": {
    "homeScore": 101,
    "awayScore": 109
   },
   "close": {
    "mlHome": 270,
    "mlAway": -336,
    "spreadHome": 9.5,
    "total": 225.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 214,
     "mlAway": -261,
     "spreadHome": 7.5,
     "total": 226.5
    }
   }
  },
  {
   "id": "401910064",
   "date": "2026-11-30",
   "tip": "2026-12-01T00:30Z",
   "home": "HOU",
   "away": "LAL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6813,
   "marginOursClean": 5.89,
   "totalOurs": 230.5,
   "pOursReport": 0.6813,
   "pOursMorning": 0.679,
   "pOursEve": 0.6763,
   "pMarket": 0.6456,
   "mlHome": -205,
   "mlAway": 171,
   "spreadHome": -5.5,
   "totalMarket": 220.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0092,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-30T23:00:00.000Z",
   "report": "Injury-Report_2026-11-30_06_30PM.pdf",
   "result": {
    "homeScore": 110,
    "awayScore": 105
   },
   "close": {
    "mlHome": -205,
    "mlAway": 171,
    "spreadHome": -5.5,
    "total": 220.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -297,
     "mlAway": 241,
     "spreadHome": -7.5,
     "total": 223.5
    }
   }
  },
  {
   "id": "401910065",
   "date": "2026-11-30",
   "tip": "2026-12-01T01:00Z",
   "home": "DAL",
   "away": "BOS",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4272,
   "marginOursClean": -2.29,
   "totalOurs": 219.3,
   "pOursReport": 0.4272,
   "pOursMorning": 0.3796,
   "pOursEve": 0.3559,
   "pMarket": 0.4486,
   "mlHome": 114,
   "mlAway": -135,
   "spreadHome": 2.5,
   "totalMarket": 218.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0017,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-30T23:00:00.000Z",
   "report": "Injury-Report_2026-11-30_07_00PM.pdf",
   "result": {
    "homeScore": 101,
    "awayScore": 125
   },
   "close": {
    "mlHome": 114,
    "mlAway": -135,
    "spreadHome": 2.5,
    "total": 218.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 134,
     "mlAway": -160,
     "spreadHome": 4.5,
     "total": 212.5
    }
   }
  },
  {
   "id": "401910066",
   "date": "2026-11-30",
   "tip": "2026-12-01T01:00Z",
   "home": "MIL",
   "away": "SA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.3032,
   "marginOursClean": -6.44,
   "totalOurs": 222.7,
   "pOursReport": 0.3032,
   "pOursMorning": 0.1248,
   "pOursEve": 0.1292,
   "pMarket": 0.2522,
   "mlHome": 281,
   "mlAway": -351,
   "spreadHome": 8.5,
   "totalMarket": 230.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0407,
    "driver": "rest",
    "rule": "R3"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-30T23:00:00.000Z",
   "report": "Injury-Report_2026-11-30_07_00PM.pdf",
   "result": {
    "homeScore": 132,
    "awayScore": 125
   },
   "close": {
    "mlHome": 281,
    "mlAway": -351,
    "spreadHome": 8.5,
    "total": 230.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 535,
     "mlAway": -760,
     "spreadHome": 14.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401910067",
   "date": "2026-11-30",
   "tip": "2026-12-01T03:00Z",
   "home": "SAC",
   "away": "NO",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.391,
   "marginOursClean": -3.46,
   "totalOurs": 231.2,
   "pOursReport": 0.391,
   "pOursMorning": 0.404,
   "pOursEve": 0.4155,
   "pMarket": 0.4675,
   "mlHome": 105,
   "mlAway": -125,
   "spreadHome": 1.5,
   "totalMarket": 232.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0534,
    "driver": "prior",
    "rule": "R1"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-11-30T23:00:00.000Z",
   "report": "Injury-Report_2026-11-30_09_00PM.pdf",
   "result": {
    "homeScore": 105,
    "awayScore": 113
   },
   "close": {
    "mlHome": 105,
    "mlAway": -125,
    "spreadHome": 1.5,
    "total": 232.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 101,
     "mlAway": -120,
     "spreadHome": 1.5,
     "total": 226.5
    }
   }
  },
  {
   "id": "401910068",
   "date": "2026-12-01",
   "tip": "2026-12-02T00:00Z",
   "home": "CLE",
   "away": "IND",
   "pOurs": 0.4847,
   "marginOurs": -0.48,
   "totalOurs": 227.8,
   "pOursClean": 0.5458,
   "marginOursClean": 1.44,
   "totalOursClean": 229.8,
   "pOursAdj": null,
   "marginOursAdj": null,
   "totalOursAdj": null,
   "trust": {
    "side": "away",
    "p": 0.4542,
    "ml": 119,
    "implied": 0.4566,
    "edge": -0.0024,
    "gap": -1.06,
    "driver": "fit",
    "rule": null,
    "minEdge": 0.03,
    "book": "DraftKings",
    "comps": {
     "prior": 5.43,
     "current": 0.91,
     "absent": -4.36,
     "change": -2.57,
     "aging": 0.09,
     "fit": -0.06,
     "rest": 0,
     "hca": 2
    }
   },
   "late": {
    "home": "CLE",
    "away": "IND",
    "tip": "2026-12-02T00:00Z",
    "pEve": 0.6504,
    "pNow": 0.573,
    "marginEve": 4.83,
    "marginNow": 2.3,
    "flip": false,
    "side": "home",
    "compsEve": {
     "prior": 4.52,
     "current": 2.17,
     "absent": -5.09,
     "change": 1.22,
     "aging": -0.04,
     "fit": 0.05,
     "rest": 0,
     "hca": 2
    },
    "compsNow": {
     "prior": 4.52,
     "current": 2.17,
     "absent": -4.07,
     "change": -2.31,
     "aging": 0.07,
     "fit": -0.08,
     "rest": 0,
     "hca": 2
    },
    "reportEve": "Injury-Report_2026-11-30_08_30PM.pdf",
    "reportNow": "Injury-Report_2026-12-01_06_00PM.pdf",
    "engine": "2026-11-07.rotcap",
    "spec": "replay-9"
   },
   "pOursReport": 0.4847,
   "report": {
    "name": "Injury-Report_2026-12-01_06_00PM.pdf",
    "margin": -0.48,
    "changes": []
   },
   "b2b": {
    "spec": "b2b-1",
    "home": {
     "b2b": false,
     "split": -0.968,
     "nB2b": 3,
     "nRest": 17,
     "n": 20
    },
    "away": {
     "b2b": false,
     "split": 1.69,
     "nB2b": 4,
     "nRest": 16,
     "n": 20
    },
    "feature": 0,
    "shift": 0,
    "pOurs": 0.4847
   },
   "pFriend": 0.5405,
   "pMarket": 0.5617,
   "pBlend": 0.5126,
   "mlHome": -141,
   "mlAway": 119,
   "spreadHome": -2.5,
   "totalMarket": 235.5,
   "book": "DraftKings",
   "feedVersion": "0.6",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "recordedAt": "2026-12-01T23:05:00.000Z",
   "result": {
    "homeScore": 107,
    "awayScore": 124
   },
   "feedSource": "nb.ai"
  },
  {
   "id": "401910069",
   "date": "2026-12-01",
   "tip": "2026-12-02T00:00Z",
   "home": "PHI",
   "away": "MEM",
   "pOurs": 0.5554,
   "marginOurs": 1.74,
   "totalOurs": 231.4,
   "pOursClean": 0.6231,
   "marginOursClean": 3.92,
   "totalOursClean": 231.9,
   "pOursAdj": null,
   "marginOursAdj": null,
   "totalOursAdj": null,
   "trust": {
    "side": "home",
    "p": 0.6231,
    "ml": -173,
    "implied": 0.6337,
    "edge": -0.0106,
    "gap": 0.42,
    "driver": "aging",
    "rule": null,
    "minEdge": 0.03,
    "book": "DraftKings",
    "comps": {
     "prior": 2.48,
     "current": -2.39,
     "absent": -0.25,
     "change": 2.36,
     "aging": 0.16,
     "fit": -0.44,
     "rest": 0,
     "hca": 2
    }
   },
   "late": {
    "home": "PHI",
    "away": "MEM",
    "tip": "2026-12-02T00:00Z",
    "pEve": 0.5735,
    "pNow": 0.575,
    "marginEve": 2.31,
    "marginNow": 2.36,
    "flip": false,
    "side": "home",
    "compsEve": {
     "prior": 2.12,
     "current": -3.58,
     "absent": -0.18,
     "change": 2.23,
     "aging": 0.12,
     "fit": -0.4,
     "rest": 0,
     "hca": 2
    },
    "compsNow": {
     "prior": 2.12,
     "current": -3.58,
     "absent": -0.29,
     "change": 2.38,
     "aging": 0.13,
     "fit": -0.4,
     "rest": 0,
     "hca": 2
    },
    "reportEve": "Injury-Report_2026-11-30_08_30PM.pdf",
    "reportNow": "Injury-Report_2026-12-01_06_00PM.pdf",
    "engine": "2026-11-07.rotcap",
    "spec": "replay-9"
   },
   "pOursReport": 0.5554,
   "report": {
    "name": "Injury-Report_2026-12-01_06_00PM.pdf",
    "margin": 1.74,
    "changes": []
   },
   "b2b": {
    "spec": "b2b-1",
    "home": {
     "b2b": false,
     "split": -6.275,
     "nB2b": 4,
     "nRest": 17,
     "n": 21
    },
    "away": {
     "b2b": false,
     "split": 4.075,
     "nB2b": 3,
     "nRest": 18,
     "n": 21
    },
    "feature": 0,
    "shift": 0,
    "pOurs": 0.5554
   },
   "pFriend": 0.6101,
   "pMarket": 0.6082,
   "pBlend": 0.583,
   "mlHome": -173,
   "mlAway": 145,
   "spreadHome": -3.5,
   "totalMarket": 224.5,
   "book": "DraftKings",
   "feedVersion": "0.6",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "recordedAt": "2026-12-01T23:05:00.000Z",
   "result": {
    "homeScore": 103,
    "awayScore": 97
   },
   "feedSource": "nb.ai"
  },
  {
   "id": "401910070",
   "date": "2026-12-01",
   "tip": "2026-12-02T00:30Z",
   "home": "MIA",
   "away": "ATL",
   "pOurs": 0.553,
   "marginOurs": 1.67,
   "totalOurs": 228.8,
   "pOursClean": 0.5658,
   "marginOursClean": 2.07,
   "totalOursClean": 231.6,
   "pOursAdj": null,
   "marginOursAdj": null,
   "totalOursAdj": null,
   "trust": {
    "side": "away",
    "p": 0.4342,
    "ml": 143,
    "implied": 0.4115,
    "edge": 0.0227,
    "gap": -1.43,
    "driver": "current",
    "rule": null,
    "minEdge": 0.03,
    "book": "DraftKings",
    "comps": {
     "prior": -0.13,
     "current": -1.07,
     "absent": 0.86,
     "change": 1.06,
     "aging": -0.46,
     "fit": -0.19,
     "rest": 0,
     "hca": 2
    }
   },
   "late": {
    "home": "MIA",
    "away": "ATL",
    "tip": "2026-12-02T00:30Z",
    "pEve": 0.4723,
    "pNow": 0.5468,
    "marginEve": -0.87,
    "marginNow": 1.47,
    "flip": true,
    "side": "away",
    "compsEve": {
     "prior": -0.08,
     "current": -1.48,
     "absent": 0.84,
     "change": -1.69,
     "aging": -0.4,
     "fit": -0.06,
     "rest": 0,
     "hca": 2
    },
    "compsNow": {
     "prior": -0.08,
     "current": -1.48,
     "absent": 0.73,
     "change": 0.85,
     "aging": -0.39,
     "fit": -0.16,
     "rest": 0,
     "hca": 2
    },
    "reportEve": "Injury-Report_2026-11-30_08_30PM.pdf",
    "reportNow": "Injury-Report_2026-12-01_06_00PM.pdf",
    "engine": "2026-11-07.rotcap",
    "spec": "replay-9"
   },
   "pOursReport": 0.553,
   "report": {
    "name": "Injury-Report_2026-12-01_06_00PM.pdf",
    "margin": 1.67,
    "changes": []
   },
   "b2b": {
    "spec": "b2b-1",
    "home": {
     "b2b": false,
     "split": -1.487,
     "nB2b": 3,
     "nRest": 16,
     "n": 19
    },
    "away": {
     "b2b": false,
     "split": -2.678,
     "nB2b": 3,
     "nRest": 16,
     "n": 19
    },
    "feature": 0,
    "shift": 0,
    "pOurs": 0.553
   },
   "pFriend": 0.6829,
   "pMarket": 0.6047,
   "pBlend": 0.6201,
   "mlHome": -170,
   "mlAway": 143,
   "spreadHome": -3.5,
   "totalMarket": 235.5,
   "book": "DraftKings",
   "feedVersion": "0.6",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "recordedAt": "2026-12-01T23:05:00.000Z",
   "result": {
    "homeScore": 105,
    "awayScore": 100
   },
   "feedSource": "nb.ai"
  },
  {
   "id": "401910071",
   "date": "2026-12-01",
   "tip": "2026-12-02T01:00Z",
   "home": "CHI",
   "away": "NY",
   "pOurs": 0.3435,
   "marginOurs": -5.04,
   "totalOurs": 222.7,
   "pOursClean": 0.325,
   "marginOursClean": -5.67,
   "totalOursClean": 225.5,
   "pOursAdj": null,
   "marginOursAdj": null,
   "totalOursAdj": null,
   "trust": {
    "side": "home",
    "p": 0.325,
    "ml": 261,
    "implied": 0.277,
    "edge": 0.048,
    "gap": 2.83,
    "driver": "aging",
    "rule": "R4",
    "minEdge": 0.03,
    "book": "DraftKings",
    "comps": {
     "prior": -5.17,
     "current": -3.25,
     "absent": 0.66,
     "change": 0.24,
     "aging": 0.79,
     "fit": -0.94,
     "rest": 0,
     "hca": 2
    }
   },
   "late": {
    "home": "CHI",
    "away": "NY",
    "tip": "2026-12-02T01:00Z",
    "pEve": 0.2759,
    "pNow": 0.2988,
    "marginEve": -7.44,
    "marginNow": -6.6,
    "flip": false,
    "side": "away",
    "compsEve": {
     "prior": -4.39,
     "current": -5.03,
     "absent": -0.02,
     "change": -0.04,
     "aging": 0.72,
     "fit": -0.68,
     "rest": 0,
     "hca": 2
    },
    "compsNow": {
     "prior": -4.39,
     "current": -5.03,
     "absent": 0.66,
     "change": 0.25,
     "aging": 0.67,
     "fit": -0.76,
     "rest": 0,
     "hca": 2
    },
    "reportEve": "Injury-Report_2026-11-30_08_30PM.pdf",
    "reportNow": "Injury-Report_2026-12-01_06_00PM.pdf",
    "engine": "2026-11-07.rotcap",
    "spec": "replay-9"
   },
   "pOursReport": 0.3435,
   "report": {
    "name": "Injury-Report_2026-12-01_06_00PM.pdf",
    "margin": -5.04,
    "changes": []
   },
   "b2b": {
    "spec": "b2b-1",
    "home": {
     "b2b": false,
     "split": 6.728,
     "nB2b": 3,
     "nRest": 16,
     "n": 19
    },
    "away": {
     "b2b": false,
     "split": -2.171,
     "nB2b": 3,
     "nRest": 17,
     "n": 20
    },
    "feature": 0,
    "shift": 0,
    "pOurs": 0.3435
   },
   "pFriend": 0.39,
   "pMarket": 0.2661,
   "pBlend": 0.3664,
   "mlHome": 261,
   "mlAway": -324,
   "spreadHome": 8.5,
   "totalMarket": 220.5,
   "book": "DraftKings",
   "feedVersion": "0.6",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "recordedAt": "2026-12-01T23:05:00.000Z",
   "result": {
    "homeScore": 123,
    "awayScore": 117
   },
   "feedSource": "nb.ai"
  },
  {
   "id": "401910072",
   "date": "2026-12-01",
   "tip": "2026-12-02T01:30Z",
   "home": "HOU",
   "away": "TOR",
   "pOurs": 0.6718,
   "marginOurs": 5.56,
   "totalOurs": 221.5,
   "pOursClean": 0.6384,
   "marginOursClean": 4.43,
   "totalOursClean": 222.2,
   "pOursAdj": null,
   "marginOursAdj": null,
   "totalOursAdj": null,
   "trust": {
    "side": "away",
    "p": 0.3616,
    "ml": 180,
    "implied": 0.3571,
    "edge": 0.0045,
    "gap": -1.07,
    "driver": "fit",
    "rule": null,
    "minEdge": 0.03,
    "book": "DraftKings",
    "comps": {
     "prior": 1.04,
     "current": 3.63,
     "absent": 0.27,
     "change": 0.21,
     "aging": -0.15,
     "fit": -0.57,
     "rest": -2,
     "hca": 2
    }
   },
   "late": {
    "home": "HOU",
    "away": "TOR",
    "tip": "2026-12-02T01:30Z",
    "pEve": 0.6716,
    "pNow": 0.6323,
    "marginEve": 5.55,
    "marginNow": 4.22,
    "flip": false,
    "side": "home",
    "compsEve": {
     "prior": 0.89,
     "current": 3.96,
     "absent": 0.89,
     "change": 0.37,
     "aging": -0.13,
     "fit": -0.43,
     "rest": -2,
     "hca": 2
    },
    "compsNow": {
     "prior": 0.84,
     "current": 3.97,
     "absent": 0.15,
     "change": -0.13,
     "aging": -0.13,
     "fit": -0.48,
     "rest": -2,
     "hca": 2
    },
    "reportEve": "Injury-Report_2026-11-30_08_30PM.pdf",
    "reportNow": "Injury-Report_2026-12-01_06_00PM.pdf",
    "engine": "2026-11-07.rotcap",
    "spec": "replay-9"
   },
   "pOursReport": 0.6718,
   "report": {
    "name": "Injury-Report_2026-12-01_06_00PM.pdf",
    "margin": 5.56,
    "changes": []
   },
   "b2b": {
    "spec": "b2b-1",
    "home": {
     "b2b": true,
     "split": -3.811,
     "nB2b": 3,
     "nRest": 18,
     "n": 21
    },
    "away": {
     "b2b": false,
     "split": -2.358,
     "nB2b": 3,
     "nRest": 16,
     "n": 19
    },
    "feature": -3.811,
    "shift": -1.067,
    "pOurs": 0.6404
   },
   "pFriend": 0.6308,
   "pMarket": 0.6571,
   "pBlend": 0.6516,
   "mlHome": -217,
   "mlAway": 180,
   "spreadHome": -5.5,
   "totalMarket": 214.5,
   "book": "DraftKings",
   "feedVersion": "0.6",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "recordedAt": "2026-12-01T23:05:00.000Z",
   "result": {
    "homeScore": 119,
    "awayScore": 114
   },
   "feedSource": "nb.ai"
  },
  {
   "id": "401910073",
   "date": "2026-12-01",
   "tip": "2026-12-02T02:00Z",
   "home": "PHX",
   "away": "LAC",
   "pOurs": 0.7838,
   "marginOurs": 9.81,
   "totalOurs": 222.8,
   "pOursClean": 0.7496,
   "marginOursClean": 8.42,
   "totalOursClean": 224.7,
   "pOursAdj": null,
   "marginOursAdj": null,
   "totalOursAdj": null,
   "trust": {
    "side": "home",
    "p": 0.7496,
    "ml": -249,
    "implied": 0.7135,
    "edge": 0.0361,
    "gap": 1.92,
    "driver": "current",
    "rule": null,
    "minEdge": 0.03,
    "book": "DraftKings",
    "comps": {
     "prior": 0.1,
     "current": 3.13,
     "absent": -0.45,
     "change": 3.27,
     "aging": 0.32,
     "fit": 0.05,
     "rest": 0,
     "hca": 2
    }
   },
   "late": {
    "home": "PHX",
    "away": "LAC",
    "tip": "2026-12-02T02:00Z",
    "pEve": 0.7213,
    "pNow": 0.721,
    "marginEve": 7.33,
    "marginNow": 7.32,
    "flip": false,
    "side": "home",
    "compsEve": {
     "prior": 0.11,
     "current": 2.52,
     "absent": -0.39,
     "change": 2.75,
     "aging": 0.26,
     "fit": 0.08,
     "rest": 0,
     "hca": 2
    },
    "compsNow": {
     "prior": 0.11,
     "current": 2.52,
     "absent": -0.39,
     "change": 2.75,
     "aging": 0.27,
     "fit": 0.06,
     "rest": 0,
     "hca": 2
    },
    "reportEve": "Injury-Report_2026-11-30_08_30PM.pdf",
    "reportNow": "Injury-Report_2026-12-01_06_00PM.pdf",
    "engine": "2026-11-07.rotcap",
    "spec": "replay-9"
   },
   "pOursReport": 0.7838,
   "report": {
    "name": "Injury-Report_2026-12-01_06_00PM.pdf",
    "margin": 9.81,
    "changes": []
   },
   "b2b": {
    "spec": "b2b-1",
    "home": {
     "b2b": false,
     "split": 9.11,
     "nB2b": 3,
     "nRest": 16,
     "n": 19
    },
    "away": {
     "b2b": false,
     "split": 0.919,
     "nB2b": 1,
     "nRest": 18,
     "n": 19
    },
    "feature": 0,
    "shift": 0,
    "pOurs": 0.7838
   },
   "pFriend": 0.6044,
   "pMarket": 0.6851,
   "pBlend": 0.7018,
   "mlHome": -249,
   "mlAway": 205,
   "spreadHome": -6.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "feedVersion": "0.6",
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "recordedAt": "2026-12-01T23:05:00.000Z",
   "result": {
    "homeScore": 94,
    "awayScore": 104
   },
   "feedSource": "nb.ai"
  },
  {
   "id": "401909450",
   "date": "2026-12-04",
   "tip": "2026-12-05T00:00Z",
   "home": "ATL",
   "away": "PHI",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5286,
   "marginOursClean": 0.9,
   "totalOurs": 226.2,
   "pOursReport": 0.5286,
   "pOursMorning": 0.5245,
   "pOursEve": 0.5245,
   "pMarket": 0.4868,
   "mlHome": -103,
   "mlAway": -115,
   "spreadHome": 1.5,
   "totalMarket": 226.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0212,
    "driver": "prior",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-04T23:00:00.000Z",
   "report": "Injury-Report_2026-12-04_06_00PM.pdf",
   "result": {
    "homeScore": 107,
    "awayScore": 98
   },
   "close": {
    "mlHome": -103,
    "mlAway": -115,
    "spreadHome": 1.5,
    "total": 226.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 133,
     "mlAway": -158,
     "spreadHome": 3.5,
     "total": 227.5
    }
   }
  },
  {
   "id": "401909451",
   "date": "2026-12-04",
   "tip": "2026-12-05T02:30Z",
   "home": "DAL",
   "away": "SA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.223,
   "marginOursClean": -9.53,
   "totalOurs": 223.3,
   "pOursReport": 0.223,
   "pOursMorning": 0.223,
   "pOursEve": 0.223,
   "pMarket": 0.2646,
   "mlHome": 263,
   "mlAway": -327,
   "spreadHome": 8.5,
   "totalMarket": 224.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0112,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-04T23:00:00.000Z",
   "report": "Injury-Report_2026-12-04_08_30PM.pdf",
   "result": {
    "homeScore": 122,
    "awayScore": 129
   },
   "close": {
    "mlHome": 263,
    "mlAway": -327,
    "spreadHome": 8.5,
    "total": 224.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 288,
     "mlAway": -361,
     "spreadHome": 9.5,
     "total": 221.5
    }
   }
  },
  {
   "id": "401909452",
   "date": "2026-12-05",
   "tip": "2026-12-06T00:30Z",
   "home": "DET",
   "away": "BOS",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4226,
   "marginOursClean": -2.44,
   "totalOurs": 213.6,
   "pOursReport": 0.4226,
   "pOursMorning": 0.4229,
   "pOursEve": 0.4229,
   "pMarket": 0.3626,
   "mlHome": 165,
   "mlAway": -197,
   "spreadHome": 5.5,
   "totalMarket": 205.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0452,
    "driver": "change",
    "rule": "R2"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-05T23:30:00.000Z",
   "report": "Injury-Report_2026-12-05_06_30PM.pdf",
   "result": {
    "homeScore": 103,
    "awayScore": 117
   },
   "close": {
    "mlHome": 165,
    "mlAway": -197,
    "spreadHome": 5.5,
    "total": 205.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 101,
     "mlAway": -120,
     "spreadHome": 1.5,
     "total": 212.5
    }
   }
  },
  {
   "id": "401937096",
   "date": "2026-12-06",
   "tip": "2026-12-06T20:30Z",
   "home": "HOU",
   "away": "PHX",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7741,
   "marginOursClean": 9.4,
   "totalOurs": 226.4,
   "pOursReport": 0.7741,
   "pOursMorning": 0.7702,
   "pOursEve": 0.7702,
   "pMarket": 0.7723,
   "mlHome": -410,
   "mlAway": 322,
   "spreadHome": -9.5,
   "totalMarket": 218.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0111,
    "driver": "absent",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-06T19:30:00.000Z",
   "report": "Injury-Report_2026-12-06_02_30PM.pdf",
   "result": {
    "homeScore": 121,
    "awayScore": 110
   },
   "close": {
    "mlHome": -410,
    "mlAway": 322,
    "spreadHome": -9.5,
    "total": 218.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -341,
     "mlAway": 274,
     "spreadHome": -8.5,
     "total": 220.5
    }
   }
  },
  {
   "id": "401937097",
   "date": "2026-12-06",
   "tip": "2026-12-06T22:00Z",
   "home": "UTAH",
   "away": "MIL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5774,
   "marginOursClean": 2.44,
   "totalOurs": 228.4,
   "pOursReport": 0.5774,
   "pOursMorning": 0.5786,
   "pOursEve": 0.5786,
   "pMarket": 0.5436,
   "mlHome": -131,
   "mlAway": 110,
   "spreadHome": -2.5,
   "totalMarket": 229.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0103,
    "driver": null,
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-06T19:30:00.000Z",
   "report": "Injury-Report_2026-12-06_04_00PM.pdf",
   "result": {
    "homeScore": 136,
    "awayScore": 109
   },
   "close": {
    "mlHome": -131,
    "mlAway": 110,
    "spreadHome": -2.5,
    "total": 229.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -142,
     "mlAway": 119,
     "spreadHome": -2.5,
     "total": 232.5
    }
   }
  },
  {
   "id": "401937098",
   "date": "2026-12-06",
   "tip": "2026-12-06T23:00Z",
   "home": "CLE",
   "away": "ORL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5525,
   "marginOursClean": 1.65,
   "totalOurs": 225.5,
   "pOursReport": 0.5525,
   "pOursMorning": 0.5588,
   "pOursEve": 0.5588,
   "pMarket": 0.5252,
   "mlHome": -121,
   "mlAway": 102,
   "spreadHome": -1.5,
   "totalMarket": 220.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.005,
    "driver": null,
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-06T19:30:00.000Z",
   "report": "Injury-Report_2026-12-06_05_00PM.pdf",
   "result": {
    "homeScore": 105,
    "awayScore": 118
   },
   "close": {
    "mlHome": -121,
    "mlAway": 102,
    "spreadHome": -1.5,
    "total": 220.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -146,
     "mlAway": 123,
     "spreadHome": -3.5,
     "total": 221.5
    }
   }
  },
  {
   "id": "401937099",
   "date": "2026-12-06",
   "tip": "2026-12-06T23:00Z",
   "home": "NY",
   "away": "WSH",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8102,
   "marginOursClean": 10.98,
   "totalOurs": 222.5,
   "pOursReport": 0.8102,
   "pOursMorning": 0.8271,
   "pOursEve": 0.8271,
   "pMarket": 0.7616,
   "mlHome": -382,
   "mlAway": 303,
   "spreadHome": -9.5,
   "totalMarket": 216.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0177,
    "driver": "rest",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-06T19:30:00.000Z",
   "report": "Injury-Report_2026-12-06_05_00PM.pdf",
   "result": {
    "homeScore": 112,
    "awayScore": 115
   },
   "close": {
    "mlHome": -382,
    "mlAway": 303,
    "spreadHome": -9.5,
    "total": 216.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -546,
     "mlAway": 412,
     "spreadHome": -12.5,
     "total": 215.5
    }
   }
  },
  {
   "id": "401937100",
   "date": "2026-12-06",
   "tip": "2026-12-07T00:00Z",
   "home": "MIN",
   "away": "LAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7181,
   "marginOursClean": 7.22,
   "totalOurs": 220.4,
   "pOursReport": 0.7181,
   "pOursMorning": 0.7592,
   "pOursEve": 0.7592,
   "pMarket": 0.656,
   "mlHome": -216,
   "mlAway": 179,
   "spreadHome": -5.5,
   "totalMarket": 219.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0346,
    "driver": "change",
    "rule": "R2"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-06T19:30:00.000Z",
   "report": "Injury-Report_2026-12-06_06_00PM.pdf",
   "result": {
    "homeScore": 105,
    "awayScore": 104
   },
   "close": {
    "mlHome": -216,
    "mlAway": 179,
    "spreadHome": -5.5,
    "total": 219.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -248,
     "mlAway": 204,
     "spreadHome": -7.5,
     "total": 221.5
    }
   }
  },
  {
   "id": "401937101",
   "date": "2026-12-06",
   "tip": "2026-12-07T00:00Z",
   "home": "OKC",
   "away": "LAL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4937,
   "marginOursClean": -0.2,
   "totalOurs": 225.5,
   "pOursReport": 0.4937,
   "pOursMorning": 0.4937,
   "pOursEve": 0.4937,
   "pMarket": 0.5273,
   "mlHome": -122,
   "mlAway": 103,
   "spreadHome": -1.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0137,
    "driver": "current",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-06T19:30:00.000Z",
   "report": "Injury-Report_2026-12-06_06_00PM.pdf",
   "result": {
    "homeScore": 113,
    "awayScore": 117
   },
   "close": {
    "mlHome": -122,
    "mlAway": 103,
    "spreadHome": -1.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 115,
     "mlAway": -136,
     "spreadHome": 2.5,
     "total": 223.5
    }
   }
  },
  {
   "id": "401937102",
   "date": "2026-12-06",
   "tip": "2026-12-07T02:00Z",
   "home": "DEN",
   "away": "SAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.897,
   "marginOursClean": 15.81,
   "totalOurs": 231.1,
   "pOursReport": 0.897,
   "pOursMorning": 0.897,
   "pOursEve": 0.897,
   "pMarket": 0.8626,
   "mlHome": -880,
   "mlAway": 599,
   "spreadHome": -14.5,
   "totalMarket": 230.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.001,
    "driver": "change",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-06T19:30:00.000Z",
   "report": "Injury-Report_2026-12-06_08_00PM.pdf",
   "result": {
    "homeScore": 115,
    "awayScore": 102
   },
   "close": {
    "mlHome": -880,
    "mlAway": 599,
    "spreadHome": -14.5,
    "total": 230.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -640,
     "mlAway": 466,
     "spreadHome": -14.5,
     "total": 228.5
    }
   }
  },
  {
   "id": "401937103",
   "date": "2026-12-07",
   "tip": "2026-12-08T00:00Z",
   "home": "IND",
   "away": "MIA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6061,
   "marginOursClean": 3.36,
   "totalOurs": 230.3,
   "pOursReport": 0.6061,
   "pOursMorning": 0.5215,
   "pOursEve": 0.5215,
   "pMarket": 0.5928,
   "mlHome": -161,
   "mlAway": 136,
   "spreadHome": -3.5,
   "totalMarket": 232.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0108,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-07T23:00:00.000Z",
   "report": "Injury-Report_2026-12-07_06_00PM.pdf",
   "result": {
    "homeScore": 138,
    "awayScore": 110
   },
   "close": {
    "mlHome": -161,
    "mlAway": 136,
    "spreadHome": -3.5,
    "total": 232.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -114,
     "mlAway": -104,
     "spreadHome": -1.5,
     "total": 237.5
    }
   }
  },
  {
   "id": "401937104",
   "date": "2026-12-07",
   "tip": "2026-12-08T00:30Z",
   "home": "TOR",
   "away": "CHA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7278,
   "marginOursClean": 7.58,
   "totalOurs": 217.3,
   "pOursReport": 0.7278,
   "pOursMorning": 0.7328,
   "pOursEve": 0.7328,
   "pMarket": 0.6641,
   "mlHome": -224,
   "mlAway": 186,
   "spreadHome": -5.5,
   "totalMarket": 207.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0364,
    "driver": "change",
    "rule": "R2"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-07T23:00:00.000Z",
   "report": "Injury-Report_2026-12-07_06_30PM.pdf",
   "result": {
    "homeScore": 117,
    "awayScore": 111
   },
   "close": {
    "mlHome": -224,
    "mlAway": 186,
    "spreadHome": -5.5,
    "total": 207.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -212,
     "mlAway": 176,
     "spreadHome": -6.5,
     "total": 210.5
    }
   }
  },
  {
   "id": "401937105",
   "date": "2026-12-07",
   "tip": "2026-12-08T01:00Z",
   "home": "CHI",
   "away": "BKN",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5956,
   "marginOursClean": 3.02,
   "totalOurs": 231.3,
   "pOursReport": 0.5956,
   "pOursMorning": 0.6422,
   "pOursEve": 0.6422,
   "pMarket": 0.5252,
   "mlHome": -121,
   "mlAway": 102,
   "spreadHome": -1.5,
   "totalMarket": 226.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0481,
    "driver": "current",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-07T23:00:00.000Z",
   "report": "Injury-Report_2026-12-07_07_00PM.pdf",
   "result": {
    "homeScore": 91,
    "awayScore": 118
   },
   "close": {
    "mlHome": -121,
    "mlAway": 102,
    "spreadHome": -1.5,
    "total": 226.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -138,
     "mlAway": 116,
     "spreadHome": -2.5,
     "total": 233.5
    }
   }
  },
  {
   "id": "401937106",
   "date": "2026-12-07",
   "tip": "2026-12-08T01:00Z",
   "home": "NO",
   "away": "GS",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.448,
   "marginOursClean": -1.63,
   "totalOurs": 230.4,
   "pOursReport": 0.448,
   "pOursMorning": 0.5066,
   "pOursEve": 0.5066,
   "pMarket": 0.4279,
   "mlHome": 124,
   "mlAway": -148,
   "spreadHome": 3.5,
   "totalMarket": 234.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0016,
    "driver": "absent",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-07T23:00:00.000Z",
   "report": "Injury-Report_2026-12-07_07_00PM.pdf",
   "result": {
    "homeScore": 119,
    "awayScore": 120
   },
   "close": {
    "mlHome": 124,
    "mlAway": -148,
    "spreadHome": 3.5,
    "total": 234.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 121,
     "mlAway": -143,
     "spreadHome": 3.5,
     "total": 228.5
    }
   }
  },
  {
   "id": "401937079",
   "date": "2026-12-08",
   "tip": "2026-12-09T00:00Z",
   "home": "ATL",
   "away": "BOS",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4017,
   "marginOursClean": -3.11,
   "totalOurs": 220.3,
   "pOursReport": 0.4017,
   "pOursMorning": 0.4017,
   "pOursEve": 0.4017,
   "pMarket": 0.3544,
   "mlHome": 171,
   "mlAway": -205,
   "spreadHome": 5.5,
   "totalMarket": 217.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0327,
    "driver": "rest",
    "rule": "R3"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-08T23:00:00.000Z",
   "report": "Injury-Report_2026-12-08_06_00PM.pdf",
   "result": {
    "homeScore": 97,
    "awayScore": 111
   },
   "close": {
    "mlHome": 171,
    "mlAway": -205,
    "spreadHome": 5.5,
    "total": 217.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 151,
     "mlAway": -180,
     "spreadHome": 4.5,
     "total": 207.5
    }
   }
  },
  {
   "id": "401937080",
   "date": "2026-12-08",
   "tip": "2026-12-09T02:30Z",
   "home": "MEM",
   "away": "SA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2521,
   "marginOursClean": -8.35,
   "totalOurs": 223.8,
   "pOursReport": 0.2521,
   "pOursMorning": 0.2663,
   "pOursEve": 0.2663,
   "pMarket": 0.2277,
   "mlHome": 322,
   "mlAway": -410,
   "spreadHome": 9.5,
   "totalMarket": 218.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0151,
    "driver": null,
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-08T23:00:00.000Z",
   "report": "Injury-Report_2026-12-08_08_30PM.pdf",
   "result": {
    "homeScore": 91,
    "awayScore": 109
   },
   "close": {
    "mlHome": 322,
    "mlAway": -410,
    "spreadHome": 9.5,
    "total": 218.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 234,
     "mlAway": -287,
     "spreadHome": 7.5,
     "total": 215.5
    }
   }
  },
  {
   "id": "401937107",
   "date": "2026-12-10",
   "tip": "2026-12-11T00:00Z",
   "home": "CHA",
   "away": "NY",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.3114,
   "marginOursClean": -6.15,
   "totalOurs": 214.4,
   "pOursReport": 0.3114,
   "pOursMorning": 0.3075,
   "pOursEve": 0.3075,
   "pMarket": 0.3826,
   "mlHome": 151,
   "mlAway": -180,
   "spreadHome": 4.5,
   "totalMarket": 208.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0457,
    "driver": "change",
    "rule": "R2"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_06_00PM.pdf",
   "result": {
    "homeScore": 103,
    "awayScore": 114
   },
   "close": {
    "mlHome": 151,
    "mlAway": -180,
    "spreadHome": 4.5,
    "total": 208.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 186,
     "mlAway": -224,
     "spreadHome": 5.5,
     "total": 206.5
    }
   }
  },
  {
   "id": "401937108",
   "date": "2026-12-10",
   "tip": "2026-12-11T00:00Z",
   "home": "ORL",
   "away": "CHI",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7119,
   "marginOursClean": 6.99,
   "totalOurs": 226.8,
   "pOursReport": 0.7119,
   "pOursMorning": 0.7163,
   "pOursEve": 0.7163,
   "pMarket": 0.7479,
   "mlHome": -352,
   "mlAway": 281,
   "spreadHome": -8.5,
   "totalMarket": 221.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0256,
    "driver": "absent",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_06_00PM.pdf",
   "result": {
    "homeScore": 101,
    "awayScore": 106
   },
   "close": {
    "mlHome": -352,
    "mlAway": 281,
    "spreadHome": -8.5,
    "total": 221.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -351,
     "mlAway": 281,
     "spreadHome": -8.5,
     "total": 221.5
    }
   }
  },
  {
   "id": "401937109",
   "date": "2026-12-10",
   "tip": "2026-12-11T00:00Z",
   "home": "WSH",
   "away": "IND",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4227,
   "marginOursClean": -2.44,
   "totalOurs": 229.1,
   "pOursReport": 0.4227,
   "pOursMorning": 0.4227,
   "pOursEve": 0.4227,
   "pMarket": 0.3635,
   "mlHome": 164,
   "mlAway": -197,
   "spreadHome": 5.5,
   "totalMarket": 234.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0439,
    "driver": "rest",
    "rule": "R3"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_06_00PM.pdf",
   "result": {
    "homeScore": 106,
    "awayScore": 105
   },
   "close": {
    "mlHome": 164,
    "mlAway": -197,
    "spreadHome": 5.5,
    "total": 234.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 151,
     "mlAway": -180,
     "spreadHome": 4.5,
     "total": 231.5
    }
   }
  },
  {
   "id": "401938680",
   "date": "2026-12-10",
   "tip": "2026-12-11T00:00Z",
   "home": "PHI",
   "away": "DET",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6566,
   "marginOursClean": 5.04,
   "totalOurs": 217.4,
   "pOursReport": 0.6566,
   "pOursMorning": 0.6566,
   "pOursEve": 0.6566,
   "pMarket": 0.6292,
   "mlHome": -190,
   "mlAway": 159,
   "spreadHome": -4.5,
   "totalMarket": 214.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0014,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_06_00PM.pdf",
   "result": {
    "homeScore": 93,
    "awayScore": 110
   },
   "close": {
    "mlHome": -190,
    "mlAway": 159,
    "spreadHome": -4.5,
    "total": 214.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -180,
     "mlAway": 151,
     "spreadHome": -5.5,
     "total": 214.5
    }
   }
  },
  {
   "id": "401937110",
   "date": "2026-12-10",
   "tip": "2026-12-11T00:30Z",
   "home": "BKN",
   "away": "NO",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4626,
   "marginOursClean": -1.17,
   "totalOurs": 232.3,
   "pOursReport": 0.4626,
   "pOursMorning": 0.4642,
   "pOursEve": 0.4642,
   "pMarket": 0.4758,
   "mlHome": 102,
   "mlAway": -120,
   "spreadHome": 1.5,
   "totalMarket": 226.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0081,
    "driver": "current",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_06_30PM.pdf",
   "result": {
    "homeScore": 121,
    "awayScore": 116
   },
   "close": {
    "mlHome": 102,
    "mlAway": -120,
    "spreadHome": 1.5,
    "total": 226.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -114,
     "mlAway": -104,
     "spreadHome": -1.5,
     "total": 231.5
    }
   }
  },
  {
   "id": "401937111",
   "date": "2026-12-10",
   "tip": "2026-12-11T00:30Z",
   "home": "MIA",
   "away": "CLE",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5292,
   "marginOursClean": 0.92,
   "totalOurs": 236.5,
   "pOursReport": 0.5292,
   "pOursMorning": 0.4604,
   "pOursEve": 0.4604,
   "pMarket": 0.5514,
   "mlHome": -135,
   "mlAway": 114,
   "spreadHome": -2.5,
   "totalMarket": 233.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0035,
    "driver": "prior",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_06_30PM.pdf",
   "result": {
    "homeScore": 139,
    "awayScore": 89
   },
   "close": {
    "mlHome": -135,
    "mlAway": 114,
    "spreadHome": -2.5,
    "total": 233.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -113,
     "mlAway": -105,
     "spreadHome": -1.5,
     "total": 237.5
    }
   }
  },
  {
   "id": "401937112",
   "date": "2026-12-10",
   "tip": "2026-12-11T01:00Z",
   "home": "MIL",
   "away": "TOR",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.301,
   "marginOursClean": -6.52,
   "totalOurs": 226.8,
   "pOursReport": 0.301,
   "pOursMorning": 0.3131,
   "pOursEve": 0.3131,
   "pMarket": 0.3099,
   "mlHome": 210,
   "mlAway": -255,
   "spreadHome": 7.5,
   "totalMarket": 228.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0193,
    "driver": "rest",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_07_00PM.pdf",
   "result": {
    "homeScore": 119,
    "awayScore": 130
   },
   "close": {
    "mlHome": 210,
    "mlAway": -255,
    "spreadHome": 7.5,
    "total": 228.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 217,
     "mlAway": -264,
     "spreadHome": 6.5,
     "total": 224.5
    }
   }
  },
  {
   "id": "401938765",
   "date": "2026-12-10",
   "tip": "2026-12-11T01:00Z",
   "home": "DAL",
   "away": "POR",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4635,
   "marginOursClean": -1.15,
   "totalOurs": 221.6,
   "pOursReport": 0.4635,
   "pOursMorning": 0.4921,
   "pOursEve": 0.4921,
   "pMarket": 0.5337,
   "mlHome": -125,
   "mlAway": 106,
   "spreadHome": -1.5,
   "totalMarket": 226.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0511,
    "driver": "current",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_07_00PM.pdf",
   "result": {
    "homeScore": 129,
    "awayScore": 95
   },
   "close": {
    "mlHome": -125,
    "mlAway": 106,
    "spreadHome": -1.5,
    "total": 226.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -126,
     "mlAway": 106,
     "spreadHome": -1.5,
     "total": 226.5
    }
   }
  },
  {
   "id": "401937113",
   "date": "2026-12-10",
   "tip": "2026-12-11T02:00Z",
   "home": "PHX",
   "away": "OKC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4352,
   "marginOursClean": -2.04,
   "totalOurs": 221.4,
   "pOursReport": 0.4352,
   "pOursMorning": 0.4532,
   "pOursEve": 0.4532,
   "pMarket": 0.4004,
   "mlHome": 140,
   "mlAway": -166,
   "spreadHome": 3.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0185,
    "driver": "absent",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_08_00PM.pdf",
   "result": {
    "homeScore": 104,
    "awayScore": 123
   },
   "close": {
    "mlHome": 140,
    "mlAway": -166,
    "spreadHome": 3.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 133,
     "mlAway": -158,
     "spreadHome": 2.5,
     "total": 222.5
    }
   }
  },
  {
   "id": "401937114",
   "date": "2026-12-10",
   "tip": "2026-12-11T03:00Z",
   "home": "GS",
   "away": "DEN",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.472,
   "marginOursClean": -0.88,
   "totalOurs": 229.7,
   "pOursReport": 0.472,
   "pOursMorning": 0.4735,
   "pOursEve": 0.4735,
   "pMarket": 0.4573,
   "mlHome": 110,
   "mlAway": -130,
   "spreadHome": 1.5,
   "totalMarket": 234.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0042,
    "driver": "change",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_09_00PM.pdf",
   "result": {
    "homeScore": 142,
    "awayScore": 117
   },
   "close": {
    "mlHome": 110,
    "mlAway": -130,
    "spreadHome": 1.5,
    "total": 234.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -104,
     "mlAway": -114,
     "spreadHome": 1.5,
     "total": 231.5
    }
   }
  },
  {
   "id": "401937115",
   "date": "2026-12-10",
   "tip": "2026-12-11T03:00Z",
   "home": "LAL",
   "away": "UTAH",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6447,
   "marginOursClean": 4.64,
   "totalOurs": 228.4,
   "pOursReport": 0.6447,
   "pOursMorning": 0.6711,
   "pOursEve": 0.6711,
   "pMarket": 0.68,
   "mlHome": -243,
   "mlAway": 200,
   "spreadHome": -6.5,
   "totalMarket": 224.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.022,
    "driver": "change",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_09_00PM.pdf",
   "result": {
    "homeScore": 119,
    "awayScore": 120
   },
   "close": {
    "mlHome": -243,
    "mlAway": 200,
    "spreadHome": -6.5,
    "total": 224.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -235,
     "mlAway": 194,
     "spreadHome": -6.5,
     "total": 223.5
    }
   }
  },
  {
   "id": "401937116",
   "date": "2026-12-10",
   "tip": "2026-12-11T03:00Z",
   "home": "SAC",
   "away": "MIN",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2033,
   "marginOursClean": -10.38,
   "totalOurs": 220.5,
   "pOursReport": 0.2033,
   "pOursMorning": 0.1963,
   "pOursEve": 0.1963,
   "pMarket": 0.2169,
   "mlHome": 343,
   "mlAway": -440,
   "spreadHome": 10.5,
   "totalMarket": 217.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0181,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_09_00PM.pdf",
   "result": {
    "homeScore": 109,
    "awayScore": 106
   },
   "close": {
    "mlHome": 343,
    "mlAway": -440,
    "spreadHome": 10.5,
    "total": 217.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 293,
     "mlAway": -368,
     "spreadHome": 9.5,
     "total": 218.5
    }
   }
  },
  {
   "id": "401937117",
   "date": "2026-12-10",
   "tip": "2026-12-11T03:30Z",
   "home": "LAC",
   "away": "HOU",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.1988,
   "marginOursClean": -10.57,
   "totalOurs": 226.2,
   "pOursReport": 0.1988,
   "pOursMorning": 0.1984,
   "pOursEve": 0.1984,
   "pMarket": 0.2293,
   "mlHome": 319,
   "mlAway": -405,
   "spreadHome": 9.5,
   "totalMarket": 220.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0008,
    "driver": "prior",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "report": "Injury-Report_2026-12-10_09_30PM.pdf",
   "result": {
    "homeScore": 113,
    "awayScore": 127
   },
   "close": {
    "mlHome": 319,
    "mlAway": -405,
    "spreadHome": 9.5,
    "total": 220.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 319,
     "mlAway": -405,
     "spreadHome": 9.5,
     "total": 220.5
    }
   }
  },
  {
   "id": "401910115",
   "date": "2026-12-15",
   "tip": "2026-12-16T01:00Z",
   "home": "CLE",
   "away": "SA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.3088,
   "marginOursClean": -6.24,
   "totalOurs": 227.4,
   "pOursReport": 0.3088,
   "pOursMorning": 0.3213,
   "pOursEve": 0.3213,
   "pMarket": 0.4019,
   "mlHome": 139,
   "mlAway": -165,
   "spreadHome": 3.5,
   "totalMarket": 223.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0686,
    "driver": "change",
    "rule": "R2"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-16T00:00:00.000Z",
   "report": "Injury-Report_2026-12-15_07_00PM.pdf",
   "result": {
    "homeScore": 113,
    "awayScore": 117
   },
   "close": {
    "mlHome": 139,
    "mlAway": -165,
    "spreadHome": 3.5,
    "total": 223.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 162,
     "mlAway": -194,
     "spreadHome": 4.5,
     "total": 227.5
    }
   }
  },
  {
   "id": "401910116",
   "date": "2026-12-15",
   "tip": "2026-12-16T04:00Z",
   "home": "POR",
   "away": "DEN",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4948,
   "marginOursClean": -0.16,
   "totalOurs": 229.9,
   "pOursReport": 0.4948,
   "pOursMorning": 0.4948,
   "pOursEve": 0.4948,
   "pMarket": 0.4663,
   "mlHome": 106,
   "mlAway": -125,
   "spreadHome": 1.5,
   "totalMarket": 234.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0094,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-16T00:00:00.000Z",
   "report": "Injury-Report_2026-12-15_10_00PM.pdf",
   "result": {
    "homeScore": 111,
    "awayScore": 120
   },
   "close": {
    "mlHome": 106,
    "mlAway": -125,
    "spreadHome": 1.5,
    "total": 234.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 106,
     "mlAway": -125,
     "spreadHome": 1.5,
     "total": 230.5
    }
   }
  },
  {
   "id": "401910133",
   "date": "2026-12-18",
   "tip": "2026-12-19T00:00Z",
   "home": "CHA",
   "away": "OKC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.358,
   "marginOursClean": -4.55,
   "totalOurs": 213.9,
   "pOursReport": 0.358,
   "pOursMorning": 0.358,
   "pOursEve": 0.358,
   "pMarket": 0.4014,
   "mlHome": 139,
   "mlAway": -166,
   "spreadHome": 3.5,
   "totalMarket": 210.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0179,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_06_00PM.pdf",
   "result": {
    "homeScore": 121,
    "awayScore": 109
   },
   "close": {
    "mlHome": 139,
    "mlAway": -166,
    "spreadHome": 3.5,
    "total": 210.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 127,
     "mlAway": -151,
     "spreadHome": 3.5,
     "total": 213.5
    }
   }
  },
  {
   "id": "401910135",
   "date": "2026-12-18",
   "tip": "2026-12-19T00:00Z",
   "home": "WSH",
   "away": "NY",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2208,
   "marginOursClean": -9.62,
   "totalOurs": 219.8,
   "pOursReport": 0.2208,
   "pOursMorning": 0.2821,
   "pOursEve": 0.2821,
   "pMarket": 0.2489,
   "mlHome": 286,
   "mlAway": -358,
   "spreadHome": 9.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0025,
    "driver": "change",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_06_00PM.pdf",
   "result": {
    "homeScore": 108,
    "awayScore": 105
   },
   "close": {
    "mlHome": 286,
    "mlAway": -358,
    "spreadHome": 9.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 219,
     "mlAway": -268,
     "spreadHome": 7.5,
     "total": 219.5
    }
   }
  },
  {
   "id": "401910139",
   "date": "2026-12-18",
   "tip": "2026-12-19T00:00Z",
   "home": "TOR",
   "away": "GS",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5525,
   "marginOursClean": 1.65,
   "totalOurs": 222.4,
   "pOursReport": 0.5525,
   "pOursMorning": 0.5376,
   "pOursEve": 0.5376,
   "pMarket": 0.4286,
   "mlHome": 124,
   "mlAway": -147,
   "spreadHome": 2.5,
   "totalMarket": 227.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.1061,
    "driver": "prior",
    "rule": "R1"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_06_00PM.pdf",
   "result": {
    "homeScore": 115,
    "awayScore": 112
   },
   "close": {
    "mlHome": 124,
    "mlAway": -147,
    "spreadHome": 2.5,
    "total": 227.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -116,
     "mlAway": -102,
     "spreadHome": -1.5,
     "total": 222.5
    }
   }
  },
  {
   "id": "401910136",
   "date": "2026-12-18",
   "tip": "2026-12-19T00:30Z",
   "home": "BOS",
   "away": "UTAH",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8827,
   "marginOursClean": 14.86,
   "totalOurs": 222.6,
   "pOursReport": 0.8827,
   "pOursMorning": 0.8805,
   "pOursEve": 0.8805,
   "pMarket": 0.8207,
   "mlHome": -585,
   "mlAway": 436,
   "spreadHome": -12.5,
   "totalMarket": 225.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0287,
    "driver": null,
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_06_30PM.pdf",
   "result": {
    "homeScore": 144,
    "awayScore": 129
   },
   "close": {
    "mlHome": -585,
    "mlAway": 436,
    "spreadHome": -12.5,
    "total": 225.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -780,
     "mlAway": 544,
     "spreadHome": -13.5,
     "total": 221.5
    }
   }
  },
  {
   "id": "401910137",
   "date": "2026-12-18",
   "tip": "2026-12-19T00:30Z",
   "home": "BKN",
   "away": "ORL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4575,
   "marginOursClean": -1.33,
   "totalOurs": 221.6,
   "pOursReport": 0.4575,
   "pOursMorning": 0.4231,
   "pOursEve": 0.4231,
   "pMarket": 0.4304,
   "mlHome": 123,
   "mlAway": -146,
   "spreadHome": 2.5,
   "totalMarket": 215.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0091,
    "driver": "change",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_06_30PM.pdf",
   "result": {
    "homeScore": 97,
    "awayScore": 101
   },
   "close": {
    "mlHome": 123,
    "mlAway": -146,
    "spreadHome": 2.5,
    "total": 215.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 121,
     "mlAway": -143,
     "spreadHome": 2.5,
     "total": 215.5
    }
   }
  },
  {
   "id": "401910138",
   "date": "2026-12-18",
   "tip": "2026-12-19T00:30Z",
   "home": "DET",
   "away": "CLE",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5902,
   "marginOursClean": 2.85,
   "totalOurs": 223.3,
   "pOursReport": 0.5902,
   "pOursMorning": 0.5986,
   "pOursEve": 0.5986,
   "pMarket": 0.49,
   "mlHome": -104,
   "mlAway": -113,
   "spreadHome": 1.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0804,
    "driver": "current",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_06_30PM.pdf",
   "result": {
    "homeScore": 118,
    "awayScore": 109
   },
   "close": {
    "mlHome": -104,
    "mlAway": -113,
    "spreadHome": 1.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -115,
     "mlAway": -103,
     "spreadHome": -1.5,
     "total": 223.5
    }
   }
  },
  {
   "id": "401910134",
   "date": "2026-12-18",
   "tip": "2026-12-19T01:00Z",
   "home": "MIA",
   "away": "LAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7742,
   "marginOursClean": 9.41,
   "totalOurs": 228.2,
   "pOursReport": 0.7742,
   "pOursMorning": 0.8017,
   "pOursEve": 0.8017,
   "pMarket": 0.7616,
   "mlHome": -382,
   "mlAway": 303,
   "spreadHome": -9.5,
   "totalMarket": 232.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0183,
    "driver": null,
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_07_00PM.pdf",
   "result": {
    "homeScore": 117,
    "awayScore": 106
   },
   "close": {
    "mlHome": -382,
    "mlAway": 303,
    "spreadHome": -9.5,
    "total": 232.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -516,
     "mlAway": 392,
     "spreadHome": -11.5,
     "total": 228.5
    }
   }
  },
  {
   "id": "401910140",
   "date": "2026-12-18",
   "tip": "2026-12-19T01:00Z",
   "home": "MEM",
   "away": "HOU",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.3896,
   "marginOursClean": -3.5,
   "totalOurs": 226.6,
   "pOursReport": 0.3896,
   "pOursMorning": 0.3866,
   "pOursEve": 0.3866,
   "pMarket": 0.3466,
   "mlHome": 177,
   "mlAway": -213,
   "spreadHome": 5.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0286,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_07_00PM.pdf",
   "result": {
    "homeScore": 104,
    "awayScore": 131
   },
   "close": {
    "mlHome": 177,
    "mlAway": -213,
    "spreadHome": 5.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 133,
     "mlAway": -158,
     "spreadHome": 3.5,
     "total": 222.5
    }
   }
  },
  {
   "id": "401910141",
   "date": "2026-12-18",
   "tip": "2026-12-19T01:00Z",
   "home": "MIL",
   "away": "PHX",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.315,
   "marginOursClean": -6.02,
   "totalOurs": 227.5,
   "pOursReport": 0.315,
   "pOursMorning": 0.3422,
   "pOursEve": 0.3422,
   "pMarket": 0.2992,
   "mlHome": 221,
   "mlAway": -270,
   "spreadHome": 7.5,
   "totalMarket": 223.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0035,
    "driver": "absent",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_07_00PM.pdf",
   "result": {
    "homeScore": 113,
    "awayScore": 119
   },
   "close": {
    "mlHome": 221,
    "mlAway": -270,
    "spreadHome": 7.5,
    "total": 223.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 198,
     "mlAway": -240,
     "spreadHome": 6.5,
     "total": 227.5
    }
   }
  },
  {
   "id": "401910142",
   "date": "2026-12-18",
   "tip": "2026-12-19T01:00Z",
   "home": "MIN",
   "away": "LAL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6089,
   "marginOursClean": 3.46,
   "totalOurs": 225.5,
   "pOursReport": 0.6089,
   "pOursMorning": 0.5863,
   "pOursEve": 0.5863,
   "pMarket": 0.511,
   "mlHome": -114,
   "mlAway": -104,
   "spreadHome": -1.5,
   "totalMarket": 225.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0762,
    "driver": "current",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_07_00PM.pdf",
   "result": {
    "homeScore": 116,
    "awayScore": 131
   },
   "close": {
    "mlHome": -114,
    "mlAway": -104,
    "spreadHome": -1.5,
    "total": 225.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -111,
     "mlAway": -107,
     "spreadHome": -1.5,
     "total": 224.5
    }
   }
  },
  {
   "id": "401910143",
   "date": "2026-12-18",
   "tip": "2026-12-19T01:00Z",
   "home": "NO",
   "away": "SAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7715,
   "marginOursClean": 9.3,
   "totalOurs": 230.9,
   "pOursReport": 0.7715,
   "pOursMorning": 0.7724,
   "pOursEve": 0.7724,
   "pMarket": 0.7254,
   "mlHome": -308,
   "mlAway": 250,
   "spreadHome": -8.5,
   "totalMarket": 232.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0166,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_07_00PM.pdf",
   "result": {
    "homeScore": 112,
    "awayScore": 123
   },
   "close": {
    "mlHome": -308,
    "mlAway": 250,
    "spreadHome": -8.5,
    "total": 232.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -358,
     "mlAway": 285,
     "spreadHome": -8.5,
     "total": 232.5
    }
   }
  },
  {
   "id": "401910144",
   "date": "2026-12-18",
   "tip": "2026-12-19T01:00Z",
   "home": "SA",
   "away": "CHI",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8711,
   "marginOursClean": 14.14,
   "totalOurs": 228,
   "pOursReport": 0.8711,
   "pOursMorning": 0.8706,
   "pOursEve": 0.8706,
   "pMarket": 0.8233,
   "mlHome": -598,
   "mlAway": 444,
   "spreadHome": -12.5,
   "totalMarket": 224.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0144,
    "driver": "change",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "report": "Injury-Report_2026-12-18_07_00PM.pdf",
   "result": {
    "homeScore": 107,
    "awayScore": 111
   },
   "close": {
    "mlHome": -598,
    "mlAway": 444,
    "spreadHome": -12.5,
    "total": 224.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -680,
     "mlAway": 492,
     "spreadHome": -13.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401910149",
   "date": "2026-12-20",
   "tip": "2026-12-20T20:00Z",
   "home": "BKN",
   "away": "WSH",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.57,
   "marginOursClean": 2.2,
   "totalOurs": 226,
   "pOursReport": 0.57,
   "pOursMorning": 0.6177,
   "pOursEve": 0.6177,
   "pMarket": 0.5066,
   "mlHome": -112,
   "mlAway": -106,
   "spreadHome": -1.5,
   "totalMarket": 223.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0417,
    "driver": "current",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "report": "Injury-Report_2026-12-20_02_00PM.pdf",
   "result": {
    "homeScore": 105,
    "awayScore": 102
   },
   "close": {
    "mlHome": -112,
    "mlAway": -106,
    "spreadHome": -1.5,
    "total": 223.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -154,
     "mlAway": 130,
     "spreadHome": -3.5,
     "total": 224.5
    }
   }
  },
  {
   "id": "401910150",
   "date": "2026-12-20",
   "tip": "2026-12-20T20:30Z",
   "home": "TOR",
   "away": "HOU",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2625,
   "marginOursClean": -7.94,
   "totalOurs": 224.3,
   "pOursReport": 0.2625,
   "pOursMorning": 0.2717,
   "pOursEve": 0.2717,
   "pMarket": 0.2654,
   "mlHome": 262,
   "mlAway": -325,
   "spreadHome": 8.5,
   "totalMarket": 223.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0137,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "report": "Injury-Report_2026-12-20_02_30PM.pdf",
   "result": {
    "homeScore": 108,
    "awayScore": 106
   },
   "close": {
    "mlHome": 262,
    "mlAway": -325,
    "spreadHome": 8.5,
    "total": 223.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 253,
     "mlAway": -312,
     "spreadHome": 7.5,
     "total": 220.5
    }
   }
  },
  {
   "id": "401910151",
   "date": "2026-12-20",
   "tip": "2026-12-20T21:00Z",
   "home": "MEM",
   "away": "PHX",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6652,
   "marginOursClean": 5.34,
   "totalOurs": 224.4,
   "pOursReport": 0.6652,
   "pOursMorning": 0.667,
   "pOursEve": 0.667,
   "pMarket": 0.6305,
   "mlHome": -191,
   "mlAway": 160,
   "spreadHome": -5.5,
   "totalMarket": 220.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0088,
    "driver": null,
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "report": "Injury-Report_2026-12-20_03_00PM.pdf",
   "result": {
    "homeScore": 96,
    "awayScore": 105
   },
   "close": {
    "mlHome": -191,
    "mlAway": 160,
    "spreadHome": -5.5,
    "total": 220.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -177,
     "mlAway": 149,
     "spreadHome": -4.5,
     "total": 222.5
    }
   }
  },
  {
   "id": "401910152",
   "date": "2026-12-20",
   "tip": "2026-12-20T23:00Z",
   "home": "CLE",
   "away": "UTAH",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7163,
   "marginOursClean": 7.15,
   "totalOurs": 233.6,
   "pOursReport": 0.7163,
   "pOursMorning": 0.7163,
   "pOursEve": 0.7163,
   "pMarket": 0.7256,
   "mlHome": -309,
   "mlAway": 250,
   "spreadHome": -8.5,
   "totalMarket": 236.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.002,
    "driver": "change",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "report": "Injury-Report_2026-12-20_05_00PM.pdf",
   "result": {
    "homeScore": 119,
    "awayScore": 115
   },
   "close": {
    "mlHome": -309,
    "mlAway": 250,
    "spreadHome": -8.5,
    "total": 236.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -332,
     "mlAway": 267,
     "spreadHome": -8.5,
     "total": 237.5
    }
   }
  },
  {
   "id": "401910153",
   "date": "2026-12-20",
   "tip": "2026-12-20T23:00Z",
   "home": "MIA",
   "away": "SAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8779,
   "marginOursClean": 14.55,
   "totalOurs": 229.7,
   "pOursReport": 0.8779,
   "pOursMorning": 0.879,
   "pOursEve": 0.879,
   "pMarket": 0.8523,
   "mlHome": -790,
   "mlAway": 550,
   "spreadHome": -14.5,
   "totalMarket": 233.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0097,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "report": "Injury-Report_2026-12-20_05_00PM.pdf",
   "result": {
    "homeScore": 119,
    "awayScore": 107
   },
   "close": {
    "mlHome": -790,
    "mlAway": 550,
    "spreadHome": -14.5,
    "total": 233.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -690,
     "mlAway": 498,
     "spreadHome": -14.5,
     "total": 234.5
    }
   }
  },
  {
   "id": "401910154",
   "date": "2026-12-20",
   "tip": "2026-12-21T00:00Z",
   "home": "ATL",
   "away": "OKC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4585,
   "marginOursClean": -1.3,
   "totalOurs": 218.4,
   "pOursReport": 0.4585,
   "pOursMorning": 0.4464,
   "pOursEve": 0.4407,
   "pMarket": 0.5044,
   "mlHome": -111,
   "mlAway": -107,
   "spreadHome": -1.5,
   "totalMarket": 228.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0246,
    "driver": "prior",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "report": "Injury-Report_2026-12-20_06_00PM.pdf",
   "result": {
    "homeScore": 110,
    "awayScore": 120
   },
   "close": {
    "mlHome": -111,
    "mlAway": -107,
    "spreadHome": -1.5,
    "total": 228.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 103,
     "mlAway": -122,
     "spreadHome": 1.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401910155",
   "date": "2026-12-20",
   "tip": "2026-12-21T00:00Z",
   "home": "NO",
   "away": "SA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2179,
   "marginOursClean": -9.74,
   "totalOurs": 228.6,
   "pOursReport": 0.2179,
   "pOursMorning": 0.2172,
   "pOursEve": 0.2172,
   "pMarket": 0.2184,
   "mlHome": 340,
   "mlAway": -436,
   "spreadHome": 10.5,
   "totalMarket": 225.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0094,
    "driver": "absent",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "report": "Injury-Report_2026-12-20_06_00PM.pdf",
   "result": {
    "homeScore": 96,
    "awayScore": 109
   },
   "close": {
    "mlHome": 340,
    "mlAway": -436,
    "spreadHome": 10.5,
    "total": 225.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 332,
     "mlAway": -425,
     "spreadHome": 10.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401910156",
   "date": "2026-12-20",
   "tip": "2026-12-21T01:00Z",
   "home": "BOS",
   "away": "DET",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7486,
   "marginOursClean": 8.38,
   "totalOurs": 214.9,
   "pOursReport": 0.7486,
   "pOursMorning": 0.7494,
   "pOursEve": 0.7494,
   "pMarket": 0.7346,
   "mlHome": -325,
   "mlAway": 262,
   "spreadHome": -8.5,
   "totalMarket": 213.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0161,
    "driver": "prior",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "report": "Injury-Report_2026-12-20_07_00PM.pdf",
   "result": {
    "homeScore": 118,
    "awayScore": 115
   },
   "close": {
    "mlHome": -325,
    "mlAway": 262,
    "spreadHome": -8.5,
    "total": 213.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -230,
     "mlAway": 191,
     "spreadHome": -6.5,
     "total": 211.5
    }
   }
  },
  {
   "id": "401910157",
   "date": "2026-12-20",
   "tip": "2026-12-21T01:00Z",
   "home": "MIL",
   "away": "GS",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2944,
   "marginOursClean": -6.76,
   "totalOurs": 228.2,
   "pOursReport": 0.2944,
   "pOursMorning": 0.3488,
   "pOursEve": 0.3488,
   "pMarket": 0.2676,
   "mlHome": 259,
   "mlAway": -321,
   "spreadHome": 8.5,
   "totalMarket": 234.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0158,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "report": "Injury-Report_2026-12-20_07_00PM.pdf",
   "result": {
    "homeScore": 101,
    "awayScore": 116
   },
   "close": {
    "mlHome": 259,
    "mlAway": -321,
    "spreadHome": 8.5,
    "total": 234.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 165,
     "mlAway": -198,
     "spreadHome": 5.5,
     "total": 230.5
    }
   }
  },
  {
   "id": "401910158",
   "date": "2026-12-20",
   "tip": "2026-12-21T03:00Z",
   "home": "LAC",
   "away": "IND",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4183,
   "marginOursClean": -2.58,
   "totalOurs": 224,
   "pOursReport": 0.4183,
   "pOursMorning": 0.4049,
   "pOursEve": 0.3818,
   "pMarket": 0.3708,
   "mlHome": 159,
   "mlAway": -190,
   "spreadHome": 5.5,
   "totalMarket": 226.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0322,
    "driver": "prior",
    "rule": "R1"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "report": "Injury-Report_2026-12-20_09_00PM.pdf",
   "result": {
    "homeScore": 124,
    "awayScore": 132
   },
   "close": {
    "mlHome": 159,
    "mlAway": -190,
    "spreadHome": 5.5,
    "total": 226.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 128,
     "mlAway": -152,
     "spreadHome": 3.5,
     "total": 224.5
    }
   }
  },
  {
   "id": "401910159",
   "date": "2026-12-21",
   "tip": "2026-12-22T00:00Z",
   "home": "CHA",
   "away": "PHI",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.3768,
   "marginOursClean": -3.92,
   "totalOurs": 217.1,
   "pOursReport": 0.3768,
   "pOursMorning": 0.3789,
   "pOursEve": 0.3789,
   "pMarket": 0.4696,
   "mlHome": 104,
   "mlAway": -124,
   "spreadHome": 1.5,
   "totalMarket": 212.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0696,
    "driver": "current",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-21T23:00:00.000Z",
   "report": "Injury-Report_2026-12-21_06_00PM.pdf",
   "result": {
    "homeScore": 107,
    "awayScore": 96
   },
   "close": {
    "mlHome": 104,
    "mlAway": -124,
    "spreadHome": 1.5,
    "total": 212.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 100,
     "mlAway": -119,
     "spreadHome": 1.5,
     "total": 209.5
    }
   }
  },
  {
   "id": "401910160",
   "date": "2026-12-21",
   "tip": "2026-12-22T00:00Z",
   "home": "CLE",
   "away": "NY",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5049,
   "marginOursClean": 0.15,
   "totalOurs": 224.3,
   "pOursReport": 0.5049,
   "pOursMorning": 0.5039,
   "pOursEve": 0.5078,
   "pMarket": 0.5598,
   "mlHome": -140,
   "mlAway": 118,
   "spreadHome": -2.5,
   "totalMarket": 220.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0364,
    "driver": "rest",
    "rule": "R3"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-21T23:00:00.000Z",
   "report": "Injury-Report_2026-12-21_06_00PM.pdf",
   "result": {
    "homeScore": 107,
    "awayScore": 100
   },
   "close": {
    "mlHome": -140,
    "mlAway": 118,
    "spreadHome": -2.5,
    "total": 220.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -143,
     "mlAway": 120,
     "spreadHome": -2.5,
     "total": 219.5
    }
   }
  },
  {
   "id": "401910161",
   "date": "2026-12-21",
   "tip": "2026-12-22T00:00Z",
   "home": "ORL",
   "away": "SAC",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8248,
   "marginOursClean": 11.67,
   "totalOurs": 218.8,
   "pOursReport": 0.8248,
   "pOursMorning": 0.8248,
   "pOursEve": 0.8233,
   "pMarket": 0.8055,
   "mlHome": -518,
   "mlAway": 394,
   "spreadHome": -11.5,
   "totalMarket": 219.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0134,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-21T23:00:00.000Z",
   "report": "Injury-Report_2026-12-21_06_00PM.pdf",
   "result": {
    "homeScore": 136,
    "awayScore": 103
   },
   "close": {
    "mlHome": -518,
    "mlAway": 394,
    "spreadHome": -11.5,
    "total": 219.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -540,
     "mlAway": 408,
     "spreadHome": -10.5,
     "total": 219.5
    }
   }
  },
  {
   "id": "401910162",
   "date": "2026-12-21",
   "tip": "2026-12-22T00:30Z",
   "home": "BKN",
   "away": "POR",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2289,
   "marginOursClean": -9.28,
   "totalOurs": 222.5,
   "pOursReport": 0.2289,
   "pOursMorning": 0.3105,
   "pOursEve": 0.3024,
   "pMarket": 0.2502,
   "mlHome": 284,
   "mlAway": -355,
   "spreadHome": 9.5,
   "totalMarket": 221.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0091,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-21T23:00:00.000Z",
   "report": "Injury-Report_2026-12-21_06_30PM.pdf",
   "result": {
    "homeScore": 112,
    "awayScore": 95
   },
   "close": {
    "mlHome": 284,
    "mlAway": -355,
    "spreadHome": 9.5,
    "total": 221.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 173,
     "mlAway": -207,
     "spreadHome": 5.5,
     "total": 223.5
    }
   }
  },
  {
   "id": "401910163",
   "date": "2026-12-21",
   "tip": "2026-12-22T00:30Z",
   "home": "MIA",
   "away": "CHI",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7165,
   "marginOursClean": 7.15,
   "totalOurs": 233.3,
   "pOursReport": 0.7165,
   "pOursMorning": 0.7189,
   "pOursEve": 0.7203,
   "pMarket": 0.7088,
   "mlHome": -281,
   "mlAway": 230,
   "spreadHome": -7.5,
   "totalMarket": 234.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0195,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-21T23:00:00.000Z",
   "report": "Injury-Report_2026-12-21_06_30PM.pdf",
   "result": {
    "homeScore": 128,
    "awayScore": 122
   },
   "close": {
    "mlHome": -281,
    "mlAway": 230,
    "spreadHome": -7.5,
    "total": 234.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -339,
     "mlAway": 272,
     "spreadHome": -9.5,
     "total": 235.5
    }
   }
  },
  {
   "id": "401910164",
   "date": "2026-12-21",
   "tip": "2026-12-22T01:00Z",
   "home": "MIN",
   "away": "PHX",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.7278,
   "marginOursClean": 7.58,
   "totalOurs": 222.1,
   "pOursReport": 0.7278,
   "pOursMorning": 0.756,
   "pOursEve": 0.7534,
   "pMarket": 0.7263,
   "mlHome": -310,
   "mlAway": 251,
   "spreadHome": -8.5,
   "totalMarket": 219.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0127,
    "driver": "aging",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-21T23:00:00.000Z",
   "report": "Injury-Report_2026-12-21_07_00PM.pdf",
   "result": {
    "homeScore": 113,
    "awayScore": 119
   },
   "close": {
    "mlHome": -310,
    "mlAway": 251,
    "spreadHome": -8.5,
    "total": 219.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -315,
     "mlAway": 254,
     "spreadHome": -8.5,
     "total": 223.5
    }
   }
  },
  {
   "id": "401910165",
   "date": "2026-12-21",
   "tip": "2026-12-22T01:00Z",
   "home": "NO",
   "away": "MEM",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4017,
   "marginOursClean": -3.11,
   "totalOurs": 228.8,
   "pOursReport": 0.4017,
   "pOursMorning": 0.4336,
   "pOursEve": 0.4323,
   "pMarket": 0.3968,
   "mlHome": 142,
   "mlAway": -169,
   "spreadHome": 3.5,
   "totalMarket": 230.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0115,
    "driver": "prior",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-21T23:00:00.000Z",
   "report": "Injury-Report_2026-12-21_07_00PM.pdf",
   "result": {
    "homeScore": 90,
    "awayScore": 102
   },
   "close": {
    "mlHome": 142,
    "mlAway": -169,
    "spreadHome": 3.5,
    "total": 230.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 126,
     "mlAway": -150,
     "spreadHome": 3.5,
     "total": 229.5
    }
   }
  },
  {
   "id": "401910166",
   "date": "2026-12-21",
   "tip": "2026-12-22T01:00Z",
   "home": "SA",
   "away": "MIL",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.8587,
   "marginOursClean": 13.43,
   "totalOurs": 221.8,
   "pOursReport": 0.8587,
   "pOursMorning": 0.9524,
   "pOursEve": 0.9505,
   "pMarket": 0.823,
   "mlHome": -597,
   "mlAway": 443,
   "spreadHome": -12.5,
   "totalMarket": 223.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0022,
    "driver": "fit",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-21T23:00:00.000Z",
   "report": "Injury-Report_2026-12-21_07_00PM.pdf",
   "result": {
    "homeScore": 118,
    "awayScore": 103
   },
   "close": {
    "mlHome": -597,
    "mlAway": 443,
    "spreadHome": -12.5,
    "total": 223.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -800,
     "mlAway": 557,
     "spreadHome": -15.5,
     "total": 226.5
    }
   }
  },
  {
   "id": "401910187",
   "date": "2026-12-26",
   "tip": "2026-12-26T18:00Z",
   "home": "WSH",
   "away": "POR",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.252,
   "marginOursClean": -8.35,
   "totalOurs": 221,
   "pOursReport": 0.252,
   "pOursMorning": 0.2996,
   "pOursEve": 0.2996,
   "pMarket": 0.2818,
   "mlHome": 241,
   "mlAway": -296,
   "spreadHome": 7.5,
   "totalMarket": 221.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0005,
    "driver": "change",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-26T17:00:00.000Z",
   "report": "Injury-Report_2026-12-26_12_00PM.pdf",
   "result": {
    "homeScore": 123,
    "awayScore": 113
   },
   "close": {
    "mlHome": 241,
    "mlAway": -296,
    "spreadHome": 7.5,
    "total": 221.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 175,
     "mlAway": -210,
     "spreadHome": 5.5,
     "total": 223.5
    }
   }
  },
  {
   "id": "401910188",
   "date": "2026-12-26",
   "tip": "2026-12-26T20:30Z",
   "home": "ATL",
   "away": "CHA",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.71,
   "marginOursClean": 6.92,
   "totalOurs": 215.2,
   "pOursReport": 0.71,
   "pOursMorning": 0.6899,
   "pOursEve": 0.6899,
   "pMarket": 0.6568,
   "mlHome": -216,
   "mlAway": 180,
   "spreadHome": -5.5,
   "totalMarket": 211.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0265,
    "driver": "change",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-26T17:00:00.000Z",
   "report": "Injury-Report_2026-12-26_02_30PM.pdf",
   "result": {
    "homeScore": 107,
    "awayScore": 111
   },
   "close": {
    "mlHome": -216,
    "mlAway": 180,
    "spreadHome": -5.5,
    "total": 211.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -178,
     "mlAway": 150,
     "spreadHome": -4.5,
     "total": 215.5
    }
   }
  },
  {
   "id": "401910189",
   "date": "2026-12-26",
   "tip": "2026-12-26T22:00Z",
   "home": "UTAH",
   "away": "IND",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4561,
   "marginOursClean": -1.38,
   "totalOurs": 227.7,
   "pOursReport": 0.4561,
   "pOursMorning": 0.4684,
   "pOursEve": 0.4684,
   "pMarket": 0.4573,
   "mlHome": 110,
   "mlAway": -130,
   "spreadHome": 2.5,
   "totalMarket": 232.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": -0.0201,
    "driver": "absent",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-26T17:00:00.000Z",
   "report": "Injury-Report_2026-12-26_04_00PM.pdf",
   "result": {
    "homeScore": 114,
    "awayScore": 118
   },
   "close": {
    "mlHome": 110,
    "mlAway": -130,
    "spreadHome": 2.5,
    "total": 232.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 122,
     "mlAway": -145,
     "spreadHome": 2.5,
     "total": 233.5
    }
   }
  },
  {
   "id": "401910190",
   "date": "2026-12-26",
   "tip": "2026-12-26T23:00Z",
   "home": "BKN",
   "away": "NO",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5471,
   "marginOursClean": 1.48,
   "totalOurs": 227.7,
   "pOursReport": 0.5471,
   "pOursMorning": 0.5467,
   "pOursEve": 0.5467,
   "pMarket": 0.5617,
   "mlHome": -141,
   "mlAway": 119,
   "spreadHome": -2.5,
   "totalMarket": 221.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0037,
    "driver": "prior",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-26T17:00:00.000Z",
   "report": "Injury-Report_2026-12-26_05_00PM.pdf",
   "result": {
    "homeScore": 113,
    "awayScore": 110
   },
   "close": {
    "mlHome": -141,
    "mlAway": 119,
    "spreadHome": -2.5,
    "total": 221.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -143,
     "mlAway": 120,
     "spreadHome": -2.5,
     "total": 225.5
    }
   }
  },
  {
   "id": "401910191",
   "date": "2026-12-26",
   "tip": "2026-12-27T00:00Z",
   "home": "ORL",
   "away": "TOR",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.6169,
   "marginOursClean": 3.72,
   "totalOurs": 216.5,
   "pOursReport": 0.6169,
   "pOursMorning": 0.6236,
   "pOursEve": 0.6236,
   "pMarket": 0.6155,
   "mlHome": -178,
   "mlAway": 150,
   "spreadHome": -4.5,
   "totalMarket": 215.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": -0.0169,
    "driver": "prior",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-26T17:00:00.000Z",
   "report": "Injury-Report_2026-12-26_06_00PM.pdf",
   "result": {
    "homeScore": 94,
    "awayScore": 84
   },
   "close": {
    "mlHome": -178,
    "mlAway": 150,
    "spreadHome": -4.5,
    "total": 215.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -152,
     "mlAway": 128,
     "spreadHome": -3.5,
     "total": 216.5
    }
   }
  },
  {
   "id": "401910192",
   "date": "2026-12-26",
   "tip": "2026-12-27T01:00Z",
   "home": "CHI",
   "away": "DET",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.4115,
   "marginOursClean": -2.8,
   "totalOurs": 223.9,
   "pOursReport": 0.4115,
   "pOursMorning": 0.4171,
   "pOursEve": 0.4171,
   "pMarket": 0.3762,
   "mlHome": 155,
   "mlAway": -186,
   "spreadHome": 4.5,
   "totalMarket": 225.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0193,
    "driver": "absent",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-26T17:00:00.000Z",
   "report": "Injury-Report_2026-12-26_07_00PM.pdf",
   "result": {
    "homeScore": 106,
    "awayScore": 115
   },
   "close": {
    "mlHome": 155,
    "mlAway": -186,
    "spreadHome": 4.5,
    "total": 225.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 133,
     "mlAway": -159,
     "spreadHome": 3.5,
     "total": 227.5
    }
   }
  },
  {
   "id": "401910193",
   "date": "2026-12-26",
   "tip": "2026-12-27T01:00Z",
   "home": "DAL",
   "away": "PHX",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.5502,
   "marginOursClean": 1.58,
   "totalOurs": 223.2,
   "pOursReport": 0.5502,
   "pOursMorning": 0.5695,
   "pOursEve": 0.5695,
   "pMarket": 0.5696,
   "mlHome": -146,
   "mlAway": 123,
   "spreadHome": -2.5,
   "totalMarket": 220.5,
   "book": "DraftKings",
   "trust": {
    "side": "away",
    "edge": 0.0014,
    "driver": "absent",
    "rule": null
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-26T17:00:00.000Z",
   "report": "Injury-Report_2026-12-26_07_00PM.pdf",
   "result": {
    "homeScore": 117,
    "awayScore": 109
   },
   "close": {
    "mlHome": -146,
    "mlAway": 123,
    "spreadHome": -2.5,
    "total": 220.5,
    "book": "DraftKings",
    "open": {
     "mlHome": -160,
     "mlAway": 134,
     "spreadHome": -3.5,
     "total": 222.5
    }
   }
  },
  {
   "id": "401910194",
   "date": "2026-12-26",
   "tip": "2026-12-27T03:30Z",
   "home": "LAC",
   "away": "MEM",
   "pOurs": null,
   "marginOurs": null,
   "pOursClean": 0.2695,
   "marginOursClean": -7.68,
   "totalOurs": 222.6,
   "pOursReport": 0.2695,
   "pOursMorning": 0.2695,
   "pOursEve": 0.2695,
   "pMarket": 0.2293,
   "mlHome": 319,
   "mlAway": -405,
   "spreadHome": 9.5,
   "totalMarket": 222.5,
   "book": "DraftKings",
   "trust": {
    "side": "home",
    "edge": 0.0308,
    "driver": "prior",
    "rule": "R1"
   },
   "pWalk": null,
   "walkNote": null,
   "source": "backfill",
   "engine": "2026-11-07.rotcap",
   "replaySpec": "replay-9",
   "recordedAt": "2026-12-26T17:00:00.000Z",
   "report": "Injury-Report_2026-12-26_09_30PM.pdf",
   "result": {
    "homeScore": 100,
    "awayScore": 122
   },
   "close": {
    "mlHome": 319,
    "mlAway": -405,
    "spreadHome": 9.5,
    "total": 222.5,
    "book": "DraftKings",
    "open": {
     "mlHome": 276,
     "mlAway": -344,
     "spreadHome": 8.5,
     "total": 220.5
    }
   }
  }
 ],
 "nights": [
  {
   "date": "2026-11-19",
   "recordedAt": "2026-11-20T00:00:00.000Z",
   "pitch1": [
    {
     "recipe": "floor",
     "status": "pitched",
     "legs": [
      {
       "type": "prop",
       "game": "401910021",
       "matchup": "NY @ MIN",
       "tip": "2026-11-20T01:00Z",
       "team": "NY",
       "opp": "MIN",
       "player": "3934672",
       "name": "Jalen Brunson",
       "stat": "pra",
       "dir": "over",
       "line": 20.5,
       "mean": 35.6,
       "sd": 11.56,
       "min": 34.2,
       "rank": 1,
       "p": 0.9043,
       "result": {
        "outcome": "hit",
        "actual": 30
       }
      },
      {
       "type": "prop",
       "game": "401910022",
       "matchup": "LAC @ SA",
       "tip": "2026-11-20T01:00Z",
       "team": "LAC",
       "opp": "SA",
       "player": "4396907",
       "name": "Darius Garland",
       "stat": "pra",
       "dir": "over",
       "line": 16.5,
       "mean": 31.1,
       "sd": 10.75,
       "min": 33,
       "rank": 1,
       "p": 0.9128,
       "result": {
        "outcome": "hit",
        "actual": 28
       }
      },
      {
       "type": "prop",
       "game": "401910019",
       "matchup": "GS @ MEM",
       "tip": "2026-11-20T01:00Z",
       "team": "GS",
       "opp": "MEM",
       "player": "5175737",
       "name": "Yaxel Lendeborg",
       "stat": "pra",
       "dir": "over",
       "line": 17.5,
       "mean": 31.4,
       "sd": 10.7,
       "min": 31.5,
       "rank": 2,
       "p": 0.903,
       "result": {
        "outcome": "hit",
        "actual": 26
       }
      }
     ],
     "p": 0.7454,
     "fairAmerican": -293,
     "price": null,
     "quote": null,
     "result": {
      "outcome": "win",
      "legsHit": 3,
      "legsVoid": 0,
      "units": null,
      "settledAt": "backfill"
     }
    },
    {
     "recipe": "edge",
     "status": "no ticket",
     "reason": "0 games with an 8+ pp edge (needs 2)",
     "legs": []
    }
   ],
   "pitch2": {
    "recipe": "favourites",
    "gamesTipped": 0,
    "gamesPriced": 4,
    "status": "pitched",
    "label": "lean",
    "legs": [
     {
      "type": "ml",
      "game": "401910022",
      "matchup": "LAC @ SA",
      "tip": "2026-11-20T01:00Z",
      "side": "home",
      "team": "SA",
      "opp": "LAC",
      "odds": -1020,
      "oddsOther": 660,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.8738,
      "p": 0.8995,
      "pEngine": 0.8863,
      "trustRule": null,
      "top": [
       {
        "id": "4395630",
        "name": "Devin Vassell",
        "min": 30.2
       },
       {
        "id": "5104157",
        "name": "Victor Wembanyama",
        "min": 30
       },
       {
        "id": "4845367",
        "name": "Stephon Castle",
        "min": 29.3
       },
       {
        "id": "4066259",
        "name": "De'Aaron Fox",
        "min": 29
       },
       {
        "id": "4592479",
        "name": "Julian Champagnie",
        "min": 26.3
       }
      ],
      "open": {
       "mlHome": -1140,
       "mlAway": 720
      },
      "minToTip": 60,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401910020",
      "matchup": "POR @ MIL",
      "tip": "2026-11-20T01:00Z",
      "side": "away",
      "team": "POR",
      "opp": "MIL",
      "odds": -380,
      "oddsOther": 301,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7605,
      "p": 0.7769,
      "pEngine": 0.7328,
      "trustRule": null,
      "top": [
       {
        "id": "4683021",
        "name": "Deni Avdija",
        "min": 32.5
       },
       {
        "id": "6606",
        "name": "Damian Lillard",
        "min": 29.2
       },
       {
        "id": "4431736",
        "name": "Toumani Camara",
        "min": 29.1
       },
       {
        "id": "3995",
        "name": "Jrue Holiday",
        "min": 26.5
       },
       {
        "id": "5105565",
        "name": "Donovan Clingan",
        "min": 25.7
       }
      ],
      "open": {
       "mlHome": 293,
       "mlAway": -369
      },
      "minToTip": 60,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401910019",
      "matchup": "GS @ MEM",
      "tip": "2026-11-20T01:00Z",
      "side": "home",
      "team": "MEM",
      "opp": "GS",
      "odds": -205,
      "oddsOther": 171,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.6456,
      "p": 0.6546,
      "pEngine": 0.6787,
      "trustRule": null,
      "top": [
       {
        "id": "5041935",
        "name": "Cameron Boozer",
        "min": 31
       },
       {
        "id": "4903027",
        "name": "Cedric Coward",
        "min": 29
       },
       {
        "id": "5112087",
        "name": "Jaylen Wells",
        "min": 27
       },
       {
        "id": "2991070",
        "name": "Jerami Grant",
        "min": 23.4
       },
       {
        "id": "4433083",
        "name": "Cam Spencer",
        "min": 22.2
       }
      ],
      "open": {
       "mlHome": -334,
       "mlAway": 268
      },
      "minToTip": 60,
      "result": {
       "outcome": "hit"
      }
     }
    ],
    "p": 0.4574,
    "fairAmerican": 119,
    "price": 106,
    "quote": null,
    "result": {
     "outcome": "win",
     "legsHit": 3,
     "units": 1.06
    }
   },
   "pitch3": {
    "legs": [],
    "pair": null
   },
   "flat": [
    {
     "date": "2026-11-19",
     "gameId": "401910019",
     "team": "MEM",
     "side": "home",
     "odds": -205,
     "close": -205,
     "hit": true
    },
    {
     "date": "2026-11-19",
     "gameId": "401910021",
     "team": "NY",
     "side": "away",
     "odds": -113,
     "close": -113,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-11-20",
   "recordedAt": "2026-11-20T23:00:00.000Z",
   "pitch1": [
    {
     "recipe": "floor",
     "status": "pitched",
     "legs": [
      {
       "type": "prop",
       "game": "401909306",
       "matchup": "ORL @ BKN",
       "tip": "2026-11-21T00:30Z",
       "team": "ORL",
       "opp": "BKN",
       "player": "4566434",
       "name": "Franz Wagner",
       "stat": "pra",
       "dir": "over",
       "line": 21.5,
       "mean": 38,
       "sd": 12.26,
       "min": 36.8,
       "rank": 1,
       "p": 0.9108,
       "result": {
        "outcome": "hit",
        "actual": 47
       }
      },
      {
       "type": "prop",
       "game": "401909312",
       "matchup": "HOU @ DEN",
       "tip": "2026-11-21T03:00Z",
       "team": "DEN",
       "opp": "HOU",
       "player": "3112335",
       "name": "Nikola Jokic",
       "stat": "pra",
       "dir": "over",
       "line": 28.5,
       "mean": 48.3,
       "sd": 15.02,
       "min": 36.7,
       "rank": 1,
       "p": 0.9063,
       "result": {
        "outcome": "hit",
        "actual": 44
       }
      },
      {
       "type": "prop",
       "game": "401909313",
       "matchup": "SAC @ LAL",
       "tip": "2026-11-21T03:00Z",
       "team": "SAC",
       "opp": "LAL",
       "player": "5142620",
       "name": "Darius Acuff Jr.",
       "stat": "pra",
       "dir": "over",
       "line": 21.5,
       "mean": 36.8,
       "sd": 11.86,
       "min": 36.6,
       "rank": 1,
       "p": 0.9015,
       "result": {
        "outcome": "hit",
        "actual": 31
       }
      }
     ],
     "p": 0.7442,
     "fairAmerican": -291,
     "price": null,
     "quote": null,
     "result": {
      "outcome": "win",
      "legsHit": 3,
      "legsVoid": 0,
      "units": null,
      "settledAt": "backfill"
     }
    },
    {
     "recipe": "edge",
     "status": "pitched",
     "legs": [
      {
       "type": "ml",
       "game": "401909307",
       "matchup": "IND @ CLE",
       "tip": "2026-11-21T00:30Z",
       "side": "home",
       "team": "CLE",
       "odds": -244,
       "pModel": 0.7653,
       "pMarket": 0.681,
       "p": 0.7189,
       "result": {
        "outcome": "hit"
       }
      },
      {
       "type": "ml",
       "game": "401909305",
       "matchup": "CHA @ ATL",
       "tip": "2026-11-21T00:00Z",
       "side": "home",
       "team": "ATL",
       "odds": -264,
       "pModel": 0.7783,
       "pMarket": 0.6969,
       "p": 0.7335,
       "result": {
        "outcome": "hit"
       }
      }
     ],
     "p": 0.5273,
     "fairAmerican": -112,
     "price": -106,
     "quote": null,
     "result": {
      "outcome": "win",
      "legsHit": 2,
      "legsVoid": 0,
      "units": 0.9434,
      "settledAt": "backfill"
     }
    }
   ],
   "pitch2": {
    "recipe": "favourites",
    "gamesTipped": 0,
    "gamesPriced": 9,
    "status": "pitched",
    "label": "lean",
    "legs": [
     {
      "type": "ml",
      "game": "401909313",
      "matchup": "SAC @ LAL",
      "tip": "2026-11-21T03:00Z",
      "side": "home",
      "team": "LAL",
      "opp": "SAC",
      "odds": -840,
      "oddsOther": 580,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.8587,
      "p": 0.8821,
      "pEngine": 0.8927,
      "trustRule": null,
      "top": [
       {
        "id": "3945274",
        "name": "Luka Doncic",
        "min": 36.4
       },
       {
        "id": "4433136",
        "name": "Walker Kessler",
        "min": 30.9
       },
       {
        "id": "4397014",
        "name": "Quentin Grimes",
        "min": 28.6
       },
       {
        "id": "4592691",
        "name": "Jake LaRavia",
        "min": 25.3
       },
       {
        "id": "3907498",
        "name": "Matisse Thybulle",
        "min": 24.6
       }
      ],
      "open": {
       "mlHome": -1040,
       "mlAway": 670
      },
      "minToTip": 240,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401909310",
      "matchup": "NO @ OKC",
      "tip": "2026-11-21T01:00Z",
      "side": "home",
      "team": "OKC",
      "opp": "NO",
      "odds": -479,
      "oddsOther": 368,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7947,
      "p": 0.8136,
      "pEngine": 0.7612,
      "trustRule": null,
      "top": [
       {
        "id": "4278073",
        "name": "Shai Gilgeous-Alexander",
        "min": 33.3
       },
       {
        "id": "4900671",
        "name": "Ajay Mitchell",
        "min": 27.8
       },
       {
        "id": "4683778",
        "name": "Jared McCain",
        "min": 27.2
       },
       {
        "id": "4222252",
        "name": "Isaiah Hartenstein",
        "min": 25
       },
       {
        "id": "5174983",
        "name": "Aday Mara",
        "min": 22
       }
      ],
      "open": {
       "mlHome": -499,
       "mlAway": 382
      },
      "minToTip": 120,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401909308",
      "matchup": "TOR @ DET",
      "tip": "2026-11-21T00:30Z",
      "side": "home",
      "team": "DET",
      "opp": "TOR",
      "odds": -277,
      "oddsOther": 227,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7061,
      "p": 0.7189,
      "pEngine": 0.6904,
      "trustRule": null,
      "top": [
       {
        "id": "4432166",
        "name": "Cade Cunningham",
        "min": 35
       },
       {
        "id": "5107199",
        "name": "Daniss Jenkins",
        "min": 29.3
       },
       {
        "id": "4684742",
        "name": "Ausar Thompson",
        "min": 28.3
       },
       {
        "id": "3908845",
        "name": "John Collins",
        "min": 26.3
       },
       {
        "id": "4066372",
        "name": "Kevin Huerter",
        "min": 26.1
       }
      ],
      "open": {
       "mlHome": -115,
       "mlAway": -105
      },
      "minToTip": 90,
      "result": {
       "outcome": "miss"
      }
     }
    ],
    "p": 0.5159,
    "fairAmerican": -107,
    "price": -119,
    "quote": null,
    "result": {
     "outcome": "loss",
     "legsHit": 2,
     "units": -1
    }
   },
   "pitch3": {
    "legs": [
     {
      "date": "2026-11-20",
      "gameId": "401909305",
      "matchup": "CHA @ ATL",
      "tip": "2026-11-21T00:00Z",
      "team": "ATL",
      "opp": "CHA",
      "side": "home",
      "tier": "8+",
      "pModel": 0.7783,
      "pFeed": null,
      "pMarket": 0.6969,
      "edge": 0.0814,
      "odds": -264,
      "close": -264,
      "pClose": 0.6969,
      "hours": 1,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-11-20",
      "gameId": "401909307",
      "matchup": "IND @ CLE",
      "tip": "2026-11-21T00:30Z",
      "team": "CLE",
      "opp": "IND",
      "side": "home",
      "tier": "8+",
      "pModel": 0.7653,
      "pFeed": null,
      "pMarket": 0.681,
      "edge": 0.0843,
      "odds": -244,
      "close": -244,
      "pClose": 0.681,
      "hours": 1.5,
      "source": "backfill",
      "hit": true
     }
    ],
    "pair": {
     "date": "2026-11-20",
     "legs": [
      {
       "date": "2026-11-20",
       "gameId": "401909307",
       "matchup": "IND @ CLE",
       "tip": "2026-11-21T00:30Z",
       "team": "CLE",
       "opp": "IND",
       "side": "home",
       "tier": "8+",
       "pModel": 0.7653,
       "pFeed": null,
       "pMarket": 0.681,
       "edge": 0.0843,
       "odds": -244,
       "close": -244,
       "pClose": 0.681,
       "hours": 1.5,
       "source": "backfill",
       "hit": true
      },
      {
       "date": "2026-11-20",
       "gameId": "401909305",
       "matchup": "CHA @ ATL",
       "tip": "2026-11-21T00:00Z",
       "team": "ATL",
       "opp": "CHA",
       "side": "home",
       "tier": "8+",
       "pModel": 0.7783,
       "pFeed": null,
       "pMarket": 0.6969,
       "edge": 0.0814,
       "odds": -264,
       "close": -264,
       "pClose": 0.6969,
       "hours": 1,
       "source": "backfill",
       "hit": true
      }
     ],
     "pModel": 0.5956,
     "pMarket": 0.4746,
     "odds": -106,
     "close": -106,
     "hit": true
    }
   },
   "flat": [
    {
     "date": "2026-11-20",
     "gameId": "401909305",
     "team": "ATL",
     "side": "home",
     "odds": -264,
     "close": -264,
     "hit": true
    },
    {
     "date": "2026-11-20",
     "gameId": "401909306",
     "team": "ORL",
     "side": "away",
     "odds": -249,
     "close": -249,
     "hit": true
    },
    {
     "date": "2026-11-20",
     "gameId": "401909307",
     "team": "CLE",
     "side": "home",
     "odds": -244,
     "close": -244,
     "hit": true
    },
    {
     "date": "2026-11-20",
     "gameId": "401909308",
     "team": "DET",
     "side": "home",
     "odds": -277,
     "close": -277,
     "hit": false
    },
    {
     "date": "2026-11-20",
     "gameId": "401909309",
     "team": "CHI",
     "side": "home",
     "odds": -135,
     "close": -135,
     "hit": false
    },
    {
     "date": "2026-11-20",
     "gameId": "401909311",
     "team": "PHX",
     "side": "away",
     "odds": -192,
     "close": -192,
     "hit": true
    },
    {
     "date": "2026-11-20",
     "gameId": "401909312",
     "team": "HOU",
     "side": "away",
     "odds": -121,
     "close": -121,
     "hit": false
    }
   ]
  },
  {
   "date": "2026-11-21",
   "recordedAt": "2026-11-21T17:00:00.000Z",
   "pitch1": [
    {
     "recipe": "floor",
     "status": "pitched",
     "legs": [
      {
       "type": "prop",
       "game": "401910028",
       "matchup": "BOS @ SAC",
       "tip": "2026-11-22T03:00Z",
       "team": "SAC",
       "opp": "BOS",
       "player": "5142620",
       "name": "Darius Acuff Jr.",
       "stat": "pra",
       "dir": "over",
       "line": 19.5,
       "mean": 35.1,
       "sd": 11.58,
       "min": 36.6,
       "rank": 1,
       "p": 0.911,
       "result": {
        "outcome": "hit",
        "actual": 35
       }
      },
      {
       "type": "prop",
       "game": "401910024",
       "matchup": "POR @ NY",
       "tip": "2026-11-22T00:30Z",
       "team": "NY",
       "opp": "POR",
       "player": "3934672",
       "name": "Jalen Brunson",
       "stat": "pra",
       "dir": "over",
       "line": 20.5,
       "mean": 35.7,
       "sd": 11.59,
       "min": 34.3,
       "rank": 1,
       "p": 0.9052,
       "result": {
        "outcome": "hit",
        "actual": 42
       }
      },
      {
       "type": "prop",
       "game": "401910023",
       "matchup": "MIL @ PHI",
       "tip": "2026-11-21T18:00Z",
       "team": "PHI",
       "opp": "MIL",
       "player": "5124612",
       "name": "VJ Edgecombe",
       "stat": "pra",
       "dir": "over",
       "line": 12.5,
       "mean": 24.6,
       "sd": 9.37,
       "min": 34,
       "rank": 2,
       "p": 0.9017,
       "result": {
        "outcome": "hit",
        "actual": 25
       }
      }
     ],
     "p": 0.7436,
     "fairAmerican": -290,
     "price": null,
     "quote": null,
     "result": {
      "outcome": "win",
      "legsHit": 3,
      "legsVoid": 0,
      "units": null,
      "settledAt": "backfill"
     }
    },
    {
     "recipe": "edge",
     "status": "no ticket",
     "reason": "0 games with an 8+ pp edge (needs 2)",
     "legs": []
    }
   ],
   "pitch2": {
    "recipe": "favourites",
    "gamesTipped": 0,
    "gamesPriced": 6,
    "status": "pitched",
    "label": "safe",
    "legs": [
     {
      "type": "ml",
      "game": "401910027",
      "matchup": "NO @ SA",
      "tip": "2026-11-22T01:00Z",
      "side": "home",
      "team": "SA",
      "opp": "NO",
      "odds": -1700,
      "oddsOther": 940,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.9076,
      "p": 0.9353,
      "pEngine": 0.926,
      "trustRule": null,
      "top": [
       {
        "id": "4395630",
        "name": "Devin Vassell",
        "min": 30.4
       },
       {
        "id": "5104157",
        "name": "Victor Wembanyama",
        "min": 30.2
       },
       {
        "id": "4845367",
        "name": "Stephon Castle",
        "min": 29.5
       },
       {
        "id": "4066259",
        "name": "De'Aaron Fox",
        "min": 29.2
       },
       {
        "id": "4592479",
        "name": "Julian Champagnie",
        "min": 26.4
       }
      ],
      "open": {
       "mlHome": -1440,
       "mlAway": 850
      },
      "minToTip": 480,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401910023",
      "matchup": "MIL @ PHI",
      "tip": "2026-11-21T18:00Z",
      "side": "home",
      "team": "PHI",
      "opp": "MIL",
      "odds": -620,
      "oddsOther": 455,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.827,
      "p": 0.8483,
      "pEngine": 0.8264,
      "trustRule": null,
      "top": [
       {
        "id": "4431678",
        "name": "Tyrese Maxey",
        "min": 36.1
       },
       {
        "id": "5124612",
        "name": "VJ Edgecombe",
        "min": 34
       },
       {
        "id": "1966",
        "name": "LeBron James",
        "min": 32.4
       },
       {
        "id": "3059318",
        "name": "Joel Embiid",
        "min": 31.8
       },
       {
        "id": "2581018",
        "name": "Kentavious Caldwell-Pope",
        "min": 23.1
       }
      ],
      "open": {
       "mlHome": -446,
       "mlAway": 346
      },
      "minToTip": 60,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401910028",
      "matchup": "BOS @ SAC",
      "tip": "2026-11-22T03:00Z",
      "side": "away",
      "team": "BOS",
      "opp": "SAC",
      "odds": -620,
      "oddsOther": 453,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.8264,
      "p": 0.8481,
      "pEngine": 0.8513,
      "trustRule": null,
      "top": [
       {
        "id": "4251",
        "name": "Paul George",
        "min": 29.6
       },
       {
        "id": "4066354",
        "name": "Payton Pritchard",
        "min": 27.2
       },
       {
        "id": "4397424",
        "name": "Neemias Queta",
        "min": 22.3
       },
       {
        "id": "4065804",
        "name": "Sam Hauser",
        "min": 20.3
       },
       {
        "id": "4593841",
        "name": "Baylor Scheierman",
        "min": 19.3
       }
      ],
      "open": {
       "mlHome": 359,
       "mlAway": -465
      },
      "minToTip": 600,
      "result": {
       "outcome": "miss"
      }
     }
    ],
    "p": 0.6729,
    "fairAmerican": -206,
    "price": -234,
    "quote": null,
    "result": {
     "outcome": "loss",
     "legsHit": 2,
     "units": -1
    }
   },
   "pitch3": {
    "legs": [
     {
      "date": "2026-11-21",
      "gameId": "401910025",
      "matchup": "LAC @ DAL",
      "tip": "2026-11-22T01:00Z",
      "team": "DAL",
      "opp": "LAC",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.7033,
      "pFeed": null,
      "pMarket": 0.6305,
      "edge": 0.0728,
      "odds": -191,
      "close": -191,
      "pClose": 0.6305,
      "hours": 8,
      "source": "backfill",
      "hit": true
     }
    ],
    "pair": null
   },
   "flat": [
    {
     "date": "2026-11-21",
     "gameId": "401910024",
     "team": "POR",
     "side": "away",
     "odds": -121,
     "close": -121,
     "hit": false
    },
    {
     "date": "2026-11-21",
     "gameId": "401910025",
     "team": "DAL",
     "side": "home",
     "odds": -191,
     "close": -191,
     "hit": true
    },
    {
     "date": "2026-11-21",
     "gameId": "401910026",
     "team": "MIN",
     "side": "home",
     "odds": -218,
     "close": -218,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-11-22",
   "recordedAt": "2026-11-22T19:30:00.000Z",
   "pitch1": [
    {
     "recipe": "floor",
     "status": "pitched",
     "legs": [
      {
       "type": "prop",
       "game": "401910032",
       "matchup": "DEN @ CHI",
       "tip": "2026-11-23T00:00Z",
       "team": "DEN",
       "opp": "CHI",
       "player": "3112335",
       "name": "Nikola Jokic",
       "stat": "pra",
       "dir": "over",
       "line": 30.5,
       "mean": 50.4,
       "sd": 15.48,
       "min": 36.8,
       "rank": 1,
       "p": 0.9007,
       "result": {
        "outcome": "hit",
        "actual": 66
       }
      },
      {
       "type": "prop",
       "game": "401910031",
       "matchup": "ORL @ WSH",
       "tip": "2026-11-23T00:00Z",
       "team": "ORL",
       "opp": "WSH",
       "player": "4566434",
       "name": "Franz Wagner",
       "stat": "pra",
       "dir": "over",
       "line": 22.5,
       "mean": 39,
       "sd": 12.45,
       "min": 36.7,
       "rank": 1,
       "p": 0.9075,
       "result": {
        "outcome": "hit",
        "actual": 30
       }
      },
      {
       "type": "prop",
       "game": "401910029",
       "matchup": "DET @ ATL",
       "tip": "2026-11-22T20:30Z",
       "team": "ATL",
       "opp": "DET",
       "player": "4701230",
       "name": "Jalen Johnson",
       "stat": "pra",
       "dir": "over",
       "line": 20.5,
       "mean": 36.6,
       "sd": 12.28,
       "min": 34.5,
       "rank": 1,
       "p": 0.9051,
       "result": {
        "outcome": "hit",
        "actual": 23
       }
      }
     ],
     "p": 0.7398,
     "fairAmerican": -284,
     "price": null,
     "quote": null,
     "result": {
      "outcome": "win",
      "legsHit": 3,
      "legsVoid": 0,
      "units": null,
      "settledAt": "backfill"
     }
    },
    {
     "recipe": "edge",
     "status": "no ticket",
     "reason": "0 games with an 8+ pp edge (needs 2)",
     "legs": []
    }
   ],
   "pitch2": {
    "recipe": "favourites",
    "gamesTipped": 0,
    "gamesPriced": 7,
    "status": "pitched",
    "label": "lean",
    "legs": [
     {
      "type": "ml",
      "game": "401910032",
      "matchup": "DEN @ CHI",
      "tip": "2026-11-23T00:00Z",
      "side": "away",
      "team": "DEN",
      "opp": "CHI",
      "odds": -419,
      "oddsOther": 328,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7756,
      "p": 0.793,
      "pEngine": 0.7785,
      "trustRule": null,
      "top": [
       {
        "id": "3112335",
        "name": "Nikola Jokic",
        "min": 36.8
       },
       {
        "id": "3936299",
        "name": "Jamal Murray",
        "min": 36.4
       },
       {
        "id": "4431767",
        "name": "Christian Braun",
        "min": 33.6
       },
       {
        "id": "3064290",
        "name": "Aaron Gordon",
        "min": 29.2
       },
       {
        "id": "3138196",
        "name": "Cameron Johnson",
        "min": 28.4
       }
      ],
      "open": {
       "mlHome": 268,
       "mlAway": -333
      },
      "minToTip": 270,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401910035",
      "matchup": "BOS @ GS",
      "tip": "2026-11-23T01:30Z",
      "side": "away",
      "team": "BOS",
      "opp": "GS",
      "odds": -336,
      "oddsOther": 270,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7404,
      "p": 0.7554,
      "pEngine": 0.7063,
      "trustRule": null,
      "top": [
       {
        "id": "4065648",
        "name": "Jayson Tatum",
        "min": 34.1
       },
       {
        "id": "3078576",
        "name": "Derrick White",
        "min": 29.9
       },
       {
        "id": "4066354",
        "name": "Payton Pritchard",
        "min": 27.6
       },
       {
        "id": "4397424",
        "name": "Neemias Queta",
        "min": 22.8
       },
       {
        "id": "4065804",
        "name": "Sam Hauser",
        "min": 21
       }
      ],
      "open": {
       "mlHome": 299,
       "mlAway": -378
      },
      "minToTip": 360,
      "result": {
       "outcome": "miss"
      }
     },
     {
      "type": "ml",
      "game": "401910034",
      "matchup": "IND @ NY",
      "tip": "2026-11-23T01:00Z",
      "side": "home",
      "team": "NY",
      "opp": "IND",
      "odds": -237,
      "oddsOther": 196,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.6755,
      "p": 0.6864,
      "pEngine": 0.7106,
      "trustRule": null,
      "top": [
       {
        "id": "3934672",
        "name": "Jalen Brunson",
        "min": 34.4
       },
       {
        "id": "3136195",
        "name": "Karl-Anthony Towns",
        "min": 32.7
       },
       {
        "id": "3062679",
        "name": "Josh Hart",
        "min": 30.1
       },
       {
        "id": "3914044",
        "name": "Landry Shamet",
        "min": 26.6
       },
       {
        "id": "3147657",
        "name": "Mikal Bridges",
        "min": 26.1
       }
      ],
      "open": {
       "mlHome": -373,
       "mlAway": 296
      },
      "minToTip": 330,
      "result": {
       "outcome": "hit"
      }
     }
    ],
    "p": 0.4112,
    "fairAmerican": 143,
    "price": 129,
    "quote": null,
    "result": {
     "outcome": "loss",
     "legsHit": 2,
     "units": -1
    }
   },
   "pitch3": {
    "legs": [],
    "pair": null
   },
   "flat": [
    {
     "date": "2026-11-22",
     "gameId": "401910029",
     "team": "DET",
     "side": "away",
     "odds": -135,
     "close": -135,
     "hit": false
    },
    {
     "date": "2026-11-22",
     "gameId": "401910030",
     "team": "MIA",
     "side": "home",
     "odds": -184,
     "close": -184,
     "hit": true
    },
    {
     "date": "2026-11-22",
     "gameId": "401910031",
     "team": "ORL",
     "side": "away",
     "odds": -196,
     "close": -196,
     "hit": false
    },
    {
     "date": "2026-11-22",
     "gameId": "401910033",
     "team": "DAL",
     "side": "away",
     "odds": -135,
     "close": -135,
     "hit": true
    },
    {
     "date": "2026-11-22",
     "gameId": "401910034",
     "team": "NY",
     "side": "home",
     "odds": -237,
     "close": -237,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-11-23",
   "recordedAt": "2026-11-23T23:00:00.000Z",
   "pitch1": [
    {
     "recipe": "floor",
     "status": "pitched",
     "legs": [
      {
       "type": "prop",
       "game": "401910045",
       "matchup": "SA @ SAC",
       "tip": "2026-11-24T03:00Z",
       "team": "SAC",
       "opp": "SA",
       "player": "5142620",
       "name": "Darius Acuff Jr.",
       "stat": "pra",
       "dir": "over",
       "line": 20.5,
       "mean": 35.7,
       "sd": 11.72,
       "min": 36.8,
       "rank": 1,
       "p": 0.9027,
       "result": {
        "outcome": "miss",
        "actual": 17
       }
      },
      {
       "type": "prop",
       "game": "401910044",
       "matchup": "UTAH @ LAL",
       "tip": "2026-11-24T03:00Z",
       "team": "LAL",
       "opp": "UTAH",
       "player": "3945274",
       "name": "Luka Doncic",
       "stat": "pra",
       "dir": "over",
       "line": 31.5,
       "mean": 51.4,
       "sd": 15.11,
       "min": 36.3,
       "rank": 1,
       "p": 0.9061,
       "result": {
        "outcome": "hit",
        "actual": 40
       }
      },
      {
       "type": "prop",
       "game": "401910037",
       "matchup": "POR @ PHI",
       "tip": "2026-11-24T00:00Z",
       "team": "PHI",
       "opp": "POR",
       "player": "4431678",
       "name": "Tyrese Maxey",
       "stat": "pra",
       "dir": "over",
       "line": 20.5,
       "mean": 35.5,
       "sd": 11.51,
       "min": 36.1,
       "rank": 1,
       "p": 0.9037,
       "result": {
        "outcome": "hit",
        "actual": 29
       }
      }
     ],
     "p": 0.7392,
     "fairAmerican": -283,
     "price": null,
     "quote": null,
     "result": {
      "outcome": "loss",
      "legsHit": 2,
      "legsVoid": 0,
      "units": null,
      "settledAt": "backfill"
     }
    },
    {
     "recipe": "edge",
     "status": "no ticket",
     "reason": "1 game with an 8+ pp edge (needs 2)",
     "legs": []
    }
   ],
   "pitch2": {
    "recipe": "favourites",
    "gamesTipped": 0,
    "gamesPriced": 10,
    "status": "pitched",
    "label": "safe",
    "legs": [
     {
      "type": "ml",
      "game": "401910044",
      "matchup": "UTAH @ LAL",
      "tip": "2026-11-24T03:00Z",
      "side": "home",
      "team": "LAL",
      "opp": "UTAH",
      "odds": -750,
      "oddsOther": 530,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.8475,
      "p": 0.8703,
      "pEngine": 0.8906,
      "trustRule": null,
      "top": [
       {
        "id": "3945274",
        "name": "Luka Doncic",
        "min": 36.3
       },
       {
        "id": "4433136",
        "name": "Walker Kessler",
        "min": 30.8
       },
       {
        "id": "4397014",
        "name": "Quentin Grimes",
        "min": 29.1
       },
       {
        "id": "4592691",
        "name": "Jake LaRavia",
        "min": 25.2
       },
       {
        "id": "3907498",
        "name": "Matisse Thybulle",
        "min": 24.8
       }
      ],
      "open": {
       "mlHome": -700,
       "mlAway": 501
      },
      "minToTip": 240,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401910043",
      "matchup": "LAC @ HOU",
      "tip": "2026-11-24T01:30Z",
      "side": "home",
      "team": "HOU",
      "opp": "LAC",
      "odds": -700,
      "oddsOther": 504,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.8409,
      "p": 0.8629,
      "pEngine": 0.8498,
      "trustRule": null,
      "top": [
       {
        "id": "3202",
        "name": "Kevin Durant",
        "min": 33.6
       },
       {
        "id": "4432639",
        "name": "Jabari Smith Jr.",
        "min": 33.2
       },
       {
        "id": "4871144",
        "name": "Alperen Sengun",
        "min": 33
       },
       {
        "id": "4684740",
        "name": "Amen Thompson",
        "min": 32.7
       },
       {
        "id": "2991230",
        "name": "Fred VanVleet",
        "min": 30.1
       }
      ],
      "open": {
       "mlHome": -610,
       "mlAway": 448
      },
      "minToTip": 150,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401910040",
      "matchup": "BKN @ MIN",
      "tip": "2026-11-24T00:30Z",
      "side": "home",
      "team": "MIN",
      "opp": "BKN",
      "odds": -521,
      "oddsOther": 396,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.8062,
      "p": 0.8257,
      "pEngine": 0.81,
      "trustRule": null,
      "top": [
       {
        "id": "4431671",
        "name": "Jaden McDaniels",
        "min": 34
       },
       {
        "id": "4397002",
        "name": "Ayo Dosunmu",
        "min": 31.8
       },
       {
        "id": "4433247",
        "name": "Jonathan Kuminga",
        "min": 31.1
       },
       {
        "id": "3032976",
        "name": "Rudy Gobert",
        "min": 29.4
       },
       {
        "id": "4432816",
        "name": "LaMelo Ball",
        "min": 28.4
       }
      ],
      "open": {
       "mlHome": -578,
       "mlAway": 431
      },
      "minToTip": 90,
      "result": {
       "outcome": "hit"
      }
     }
    ],
    "p": 0.6201,
    "fairAmerican": -163,
    "price": -184,
    "quote": null,
    "result": {
     "outcome": "win",
     "legsHit": 3,
     "units": 0.5435
    }
   },
   "pitch3": {
    "legs": [
     {
      "date": "2026-11-23",
      "gameId": "401910036",
      "matchup": "MEM @ CHA",
      "tip": "2026-11-24T00:00Z",
      "team": "MEM",
      "opp": "CHA",
      "side": "away",
      "tier": "8+",
      "pModel": 0.7295,
      "pFeed": null,
      "pMarket": 0.5731,
      "edge": 0.1564,
      "odds": -148,
      "close": -148,
      "pClose": 0.5731,
      "hours": 1,
      "source": "backfill",
      "hit": true
     }
    ],
    "pair": null
   },
   "flat": [
    {
     "date": "2026-11-23",
     "gameId": "401910036",
     "team": "MEM",
     "side": "away",
     "odds": -148,
     "close": -148,
     "hit": true
    },
    {
     "date": "2026-11-23",
     "gameId": "401910037",
     "team": "POR",
     "side": "away",
     "odds": -110,
     "close": -110,
     "hit": true
    },
    {
     "date": "2026-11-23",
     "gameId": "401910038",
     "team": "OKC",
     "side": "away",
     "odds": -191,
     "close": -191,
     "hit": false
    },
    {
     "date": "2026-11-23",
     "gameId": "401910042",
     "team": "PHX",
     "side": "away",
     "odds": -155,
     "close": -155,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-11-24",
   "recordedAt": "2026-11-24T23:00:00.000Z",
   "pitch1": [
    {
     "recipe": "floor",
     "status": "pitched",
     "legs": [
      {
       "type": "prop",
       "game": "401909316",
       "matchup": "DAL @ DEN",
       "tip": "2026-11-25T03:00Z",
       "team": "DEN",
       "opp": "DAL",
       "player": "3112335",
       "name": "Nikola Jokic",
       "stat": "pra",
       "dir": "over",
       "line": 29.5,
       "mean": 50.3,
       "sd": 15.5,
       "min": 37.1,
       "rank": 1,
       "p": 0.9102,
       "result": {
        "outcome": "hit",
        "actual": 34
       }
      },
      {
       "type": "prop",
       "game": "401909314",
       "matchup": "DET @ ORL",
       "tip": "2026-11-25T00:00Z",
       "team": "ORL",
       "opp": "DET",
       "player": "4566434",
       "name": "Franz Wagner",
       "stat": "pra",
       "dir": "over",
       "line": 21.5,
       "mean": 37.3,
       "sd": 12.11,
       "min": 36.4,
       "rank": 1,
       "p": 0.904,
       "result": {
        "outcome": "hit",
        "actual": 35
       }
      },
      {
       "type": "prop",
       "game": "401909315",
       "matchup": "BOS @ WSH",
       "tip": "2026-11-25T01:00Z",
       "team": "WSH",
       "opp": "BOS",
       "player": "4277905",
       "name": "Trae Young",
       "stat": "pra",
       "dir": "over",
       "line": 16.5,
       "mean": 31.5,
       "sd": 11.1,
       "min": 34.6,
       "rank": 1,
       "p": 0.9117,
       "result": {
        "outcome": "hit",
        "actual": 29
       }
      }
     ],
     "p": 0.7502,
     "fairAmerican": -300,
     "price": null,
     "quote": null,
     "result": {
      "outcome": "win",
      "legsHit": 3,
      "legsVoid": 0,
      "units": null,
      "settledAt": "backfill"
     }
    },
    {
     "recipe": "edge",
     "status": "no ticket",
     "reason": "1 game with an 8+ pp edge (needs 2)",
     "legs": []
    }
   ],
   "pitch2": {
    "recipe": "favourites",
    "gamesTipped": 0,
    "gamesPriced": 3,
    "status": "pitched",
    "label": "lean",
    "legs": [
     {
      "type": "ml",
      "game": "401909315",
      "matchup": "BOS @ WSH",
      "tip": "2026-11-25T01:00Z",
      "side": "away",
      "team": "BOS",
      "opp": "WSH",
      "odds": -452,
      "oddsOther": 351,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7869,
      "p": 0.805,
      "pEngine": 0.7896,
      "trustRule": null,
      "top": [
       {
        "id": "4065648",
        "name": "Jayson Tatum",
        "min": 34.3
       },
       {
        "id": "4251",
        "name": "Paul George",
        "min": 30.1
       },
       {
        "id": "3078576",
        "name": "Derrick White",
        "min": 30
       },
       {
        "id": "4066354",
        "name": "Payton Pritchard",
        "min": 27.6
       },
       {
        "id": "4397424",
        "name": "Neemias Queta",
        "min": 23.3
       }
      ],
      "open": {
       "mlHome": 164,
       "mlAway": -198
      },
      "minToTip": 120,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401909316",
      "matchup": "DAL @ DEN",
      "tip": "2026-11-25T03:00Z",
      "side": "home",
      "team": "DEN",
      "opp": "DAL",
      "odds": -277,
      "oddsOther": 227,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7061,
      "p": 0.7189,
      "pEngine": 0.7123,
      "trustRule": null,
      "top": [
       {
        "id": "3112335",
        "name": "Nikola Jokic",
        "min": 37.1
       },
       {
        "id": "3936299",
        "name": "Jamal Murray",
        "min": 37
       },
       {
        "id": "4431767",
        "name": "Christian Braun",
        "min": 33.9
       },
       {
        "id": "3064290",
        "name": "Aaron Gordon",
        "min": 29.5
       },
       {
        "id": "3138196",
        "name": "Cameron Johnson",
        "min": 29
       }
      ],
      "open": {
       "mlHome": -345,
       "mlAway": 275
      },
      "minToTip": 240,
      "result": {
       "outcome": "miss"
      }
     },
     {
      "type": "ml",
      "game": "401909314",
      "matchup": "DET @ ORL",
      "tip": "2026-11-25T00:00Z",
      "side": "home",
      "team": "ORL",
      "opp": "DET",
      "odds": -150,
      "oddsOther": 126,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.5756,
      "p": 0.5804,
      "pEngine": 0.3927,
      "trustRule": null,
      "top": [
       {
        "id": "4566434",
        "name": "Franz Wagner",
        "min": 36.4
       },
       {
        "id": "4066320",
        "name": "Desmond Bane",
        "min": 34.8
       },
       {
        "id": "4712849",
        "name": "Anthony Black",
        "min": 33.2
       },
       {
        "id": "4277847",
        "name": "Wendell Carter Jr.",
        "min": 32.1
       },
       {
        "id": "4702382",
        "name": "Tristan da Silva",
        "min": 29.6
       }
      ],
      "open": {
       "mlHome": 106,
       "mlAway": -125
      },
      "minToTip": 60,
      "result": {
       "outcome": "miss"
      }
     }
    ],
    "p": 0.3359,
    "fairAmerican": 198,
    "price": 177,
    "quote": null,
    "result": {
     "outcome": "loss",
     "legsHit": 1,
     "units": -1
    }
   },
   "pitch3": {
    "legs": [
     {
      "date": "2026-11-24",
      "gameId": "401909314",
      "matchup": "DET @ ORL",
      "tip": "2026-11-25T00:00Z",
      "team": "DET",
      "opp": "ORL",
      "side": "away",
      "tier": "8+",
      "pModel": 0.6073,
      "pFeed": null,
      "pMarket": 0.4244,
      "edge": 0.1829,
      "odds": 126,
      "close": 126,
      "pClose": 0.4244,
      "hours": 1,
      "source": "backfill",
      "hit": true
     }
    ],
    "pair": null
   },
   "flat": [
    {
     "date": "2026-11-24",
     "gameId": "401909314",
     "team": "ORL",
     "side": "home",
     "odds": -150,
     "close": -150,
     "hit": false
    },
    {
     "date": "2026-11-24",
     "gameId": "401909316",
     "team": "DEN",
     "side": "home",
     "odds": -277,
     "close": -277,
     "hit": false
    }
   ]
  },
  {
   "date": "2026-11-25",
   "recordedAt": "2026-11-25T21:00:00.000Z",
   "pitch1": [
    {
     "recipe": "floor",
     "status": "pitched",
     "legs": [
      {
       "type": "prop",
       "game": "401909324",
       "matchup": "SAC @ GS",
       "tip": "2026-11-26T03:00Z",
       "team": "SAC",
       "opp": "GS",
       "player": "5142620",
       "name": "Darius Acuff Jr.",
       "stat": "pra",
       "dir": "over",
       "line": 19.5,
       "mean": 35,
       "sd": 11.55,
       "min": 36.6,
       "rank": 1,
       "p": 0.9102,
       "result": {
        "outcome": "hit",
        "actual": 35
       }
      },
      {
       "type": "prop",
       "game": "401909317",
       "matchup": "MIA @ PHI",
       "tip": "2026-11-25T22:00Z",
       "team": "PHI",
       "opp": "MIA",
       "player": "4431678",
       "name": "Tyrese Maxey",
       "stat": "pra",
       "dir": "over",
       "line": 20.5,
       "mean": 36.1,
       "sd": 11.63,
       "min": 36.1,
       "rank": 1,
       "p": 0.9101,
       "result": {
        "outcome": "hit",
        "actual": 40
       }
      },
      {
       "type": "prop",
       "game": "401909323",
       "matchup": "PHX @ HOU",
       "tip": "2026-11-26T01:30Z",
       "team": "PHX",
       "opp": "HOU",
       "player": "3136193",
       "name": "Devin Booker",
       "stat": "pra",
       "dir": "over",
       "line": 19.5,
       "mean": 34,
       "sd": 11.2,
       "min": 34.4,
       "rank": 1,
       "p": 0.9023,
       "result": {
        "outcome": "hit",
        "actual": 30
       }
      }
     ],
     "p": 0.7474,
     "fairAmerican": -296,
     "price": null,
     "quote": null,
     "result": {
      "outcome": "win",
      "legsHit": 3,
      "legsVoid": 0,
      "units": null,
      "settledAt": "backfill"
     }
    },
    {
     "recipe": "edge",
     "status": "pitched",
     "legs": [
      {
       "type": "ml",
       "game": "401909317",
       "matchup": "MIA @ PHI",
       "tip": "2026-11-25T22:00Z",
       "side": "home",
       "team": "PHI",
       "odds": -108,
       "pModel": 0.6155,
       "pMarket": 0.4989,
       "p": 0.5514,
       "result": {
        "outcome": "hit"
       }
      },
      {
       "type": "ml",
       "game": "401909321",
       "matchup": "LAC @ MEM",
       "tip": "2026-11-26T01:00Z",
       "side": "home",
       "team": "MEM",
       "odds": -269,
       "pModel": 0.7919,
       "pMarket": 0.7,
       "p": 0.7413,
       "result": {
        "outcome": "hit"
       }
      }
     ],
     "p": 0.4088,
     "fairAmerican": 145,
     "price": 164,
     "quote": null,
     "result": {
      "outcome": "win",
      "legsHit": 2,
      "legsVoid": 0,
      "units": 1.64,
      "settledAt": "backfill"
     }
    }
   ],
   "pitch2": {
    "recipe": "favourites",
    "gamesTipped": 0,
    "gamesPriced": 9,
    "status": "pitched",
    "label": "lean",
    "legs": [
     {
      "type": "ml",
      "game": "401909323",
      "matchup": "PHX @ HOU",
      "tip": "2026-11-26T01:30Z",
      "side": "home",
      "team": "HOU",
      "opp": "PHX",
      "odds": -378,
      "oddsOther": 300,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7598,
      "p": 0.7761,
      "pEngine": 0.7371,
      "trustRule": null,
      "top": [
       {
        "id": "3202",
        "name": "Kevin Durant",
        "min": 33.6
       },
       {
        "id": "4871144",
        "name": "Alperen Sengun",
        "min": 32.9
       },
       {
        "id": "4432639",
        "name": "Jabari Smith Jr.",
        "min": 32.9
       },
       {
        "id": "4684740",
        "name": "Amen Thompson",
        "min": 32.4
       },
       {
        "id": "2991230",
        "name": "Fred VanVleet",
        "min": 30.1
       }
      ],
      "open": {
       "mlHome": -369,
       "mlAway": 294
      },
      "minToTip": 270,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401909324",
      "matchup": "SAC @ GS",
      "tip": "2026-11-26T03:00Z",
      "side": "home",
      "team": "GS",
      "opp": "SAC",
      "odds": -324,
      "oddsOther": 261,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7339,
      "p": 0.7487,
      "pEngine": 0.7678,
      "trustRule": null,
      "top": [
       {
        "id": "4709138",
        "name": "Brandin Podziemski",
        "min": 32.4
       },
       {
        "id": "5175737",
        "name": "Yaxel Lendeborg",
        "min": 31.7
       },
       {
        "id": "6589",
        "name": "Draymond Green",
        "min": 25.7
       },
       {
        "id": "4066436",
        "name": "De'Anthony Melton",
        "min": 22.3
       },
       {
        "id": "4897262",
        "name": "Will Richard",
        "min": 19.6
       }
      ],
      "open": {
       "mlHome": -241,
       "mlAway": 199
      },
      "minToTip": 360,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401909321",
      "matchup": "LAC @ MEM",
      "tip": "2026-11-26T01:00Z",
      "side": "home",
      "team": "MEM",
      "opp": "LAC",
      "odds": -269,
      "oddsOther": 220,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7,
      "p": 0.7126,
      "pEngine": 0.7919,
      "trustRule": "R2",
      "top": [
       {
        "id": "4065733",
        "name": "Ty Jerome",
        "min": 30.2
       },
       {
        "id": "4903027",
        "name": "Cedric Coward",
        "min": 28.9
       },
       {
        "id": "5112087",
        "name": "Jaylen Wells",
        "min": 26.3
       },
       {
        "id": "4433083",
        "name": "Cam Spencer",
        "min": 22.8
       },
       {
        "id": "4781746",
        "name": "Javon Small",
        "min": 21.9
       }
      ],
      "open": {
       "mlHome": -276,
       "mlAway": 226
      },
      "minToTip": 240,
      "result": {
       "outcome": "hit"
      }
     }
    ],
    "p": 0.4141,
    "fairAmerican": 142,
    "price": 127,
    "quote": null,
    "result": {
     "outcome": "win",
     "legsHit": 3,
     "units": 1.27
    }
   },
   "pitch3": {
    "legs": [
     {
      "date": "2026-11-25",
      "gameId": "401909317",
      "matchup": "MIA @ PHI",
      "tip": "2026-11-25T22:00Z",
      "team": "PHI",
      "opp": "MIA",
      "side": "home",
      "tier": "8+",
      "pModel": 0.6155,
      "pFeed": null,
      "pMarket": 0.4989,
      "edge": 0.1166,
      "odds": -108,
      "close": -108,
      "pClose": 0.4989,
      "hours": 1,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-11-25",
      "gameId": "401909321",
      "matchup": "LAC @ MEM",
      "tip": "2026-11-26T01:00Z",
      "team": "MEM",
      "opp": "LAC",
      "side": "home",
      "tier": "8+",
      "pModel": 0.7919,
      "pFeed": null,
      "pMarket": 0.7,
      "edge": 0.0919,
      "odds": -269,
      "close": -269,
      "pClose": 0.7,
      "hours": 4,
      "source": "backfill",
      "hit": true
     }
    ],
    "pair": {
     "date": "2026-11-25",
     "legs": [
      {
       "date": "2026-11-25",
       "gameId": "401909317",
       "matchup": "MIA @ PHI",
       "tip": "2026-11-25T22:00Z",
       "team": "PHI",
       "opp": "MIA",
       "side": "home",
       "tier": "8+",
       "pModel": 0.6155,
       "pFeed": null,
       "pMarket": 0.4989,
       "edge": 0.1166,
       "odds": -108,
       "close": -108,
       "pClose": 0.4989,
       "hours": 1,
       "source": "backfill",
       "hit": true
      },
      {
       "date": "2026-11-25",
       "gameId": "401909321",
       "matchup": "LAC @ MEM",
       "tip": "2026-11-26T01:00Z",
       "team": "MEM",
       "opp": "LAC",
       "side": "home",
       "tier": "8+",
       "pModel": 0.7919,
       "pFeed": null,
       "pMarket": 0.7,
       "edge": 0.0919,
       "odds": -269,
       "close": -269,
       "pClose": 0.7,
       "hours": 4,
       "source": "backfill",
       "hit": true
      }
     ],
     "pModel": 0.4874,
     "pMarket": 0.3492,
     "odds": 164,
     "close": 164,
     "hit": true
    }
   },
   "flat": [
    {
     "date": "2026-11-25",
     "gameId": "401909317",
     "team": "MIA",
     "side": "away",
     "odds": -109,
     "close": -109,
     "hit": false
    },
    {
     "date": "2026-11-25",
     "gameId": "401909318",
     "team": "CHA",
     "side": "home",
     "odds": -180,
     "close": -180,
     "hit": false
    },
    {
     "date": "2026-11-25",
     "gameId": "401909319",
     "team": "NY",
     "side": "home",
     "odds": -180,
     "close": -180,
     "hit": true
    },
    {
     "date": "2026-11-25",
     "gameId": "401909320",
     "team": "OKC",
     "side": "home",
     "odds": -135,
     "close": -135,
     "hit": false
    },
    {
     "date": "2026-11-25",
     "gameId": "401909321",
     "team": "MEM",
     "side": "home",
     "odds": -269,
     "close": -269,
     "hit": true
    },
    {
     "date": "2026-11-25",
     "gameId": "401909322",
     "team": "MIL",
     "side": "home",
     "odds": -117,
     "close": -117,
     "hit": false
    },
    {
     "date": "2026-11-25",
     "gameId": "401909325",
     "team": "SA",
     "side": "away",
     "odds": -162,
     "close": -162,
     "hit": false
    }
   ]
  },
  {
   "date": "2026-11-28",
   "recordedAt": "2026-11-28T21:00:00.000Z",
   "pitch1": [
    {
     "recipe": "floor",
     "status": "pitched",
     "legs": [
      {
       "type": "prop",
       "game": "401910046",
       "matchup": "ORL @ WSH",
       "tip": "2026-11-28T22:00Z",
       "team": "ORL",
       "opp": "WSH",
       "player": "4566434",
       "name": "Franz Wagner",
       "stat": "pra",
       "dir": "over",
       "line": 22.5,
       "mean": 38.4,
       "sd": 12.36,
       "min": 36.5,
       "rank": 1,
       "p": 0.9008,
       "result": {
        "outcome": "hit",
        "actual": 33
       }
      },
      {
       "type": "prop",
       "game": "401910050",
       "matchup": "PHI @ HOU",
       "tip": "2026-11-29T01:30Z",
       "team": "PHI",
       "opp": "HOU",
       "player": "4431678",
       "name": "Tyrese Maxey",
       "stat": "pra",
       "dir": "over",
       "line": 19.5,
       "mean": 34.3,
       "sd": 11.24,
       "min": 35.7,
       "rank": 1,
       "p": 0.906,
       "result": {
        "outcome": "hit",
        "actual": 26
       }
      },
      {
       "type": "prop",
       "game": "401910049",
       "matchup": "OKC @ MIL",
       "tip": "2026-11-29T01:00Z",
       "team": "OKC",
       "opp": "MIL",
       "player": "4278073",
       "name": "Shai Gilgeous-Alexander",
       "stat": "pra",
       "dir": "over",
       "line": 25.5,
       "mean": 42.3,
       "sd": 12.84,
       "min": 33.9,
       "rank": 1,
       "p": 0.9046,
       "result": {
        "outcome": "hit",
        "actual": 40
       }
      }
     ],
     "p": 0.7383,
     "fairAmerican": -282,
     "price": null,
     "quote": null,
     "result": {
      "outcome": "win",
      "legsHit": 3,
      "legsVoid": 0,
      "units": null,
      "settledAt": "backfill"
     }
    },
    {
     "recipe": "edge",
     "status": "no ticket",
     "reason": "1 game with an 8+ pp edge (needs 2)",
     "legs": []
    }
   ],
   "pitch2": {
    "recipe": "favourites",
    "gamesTipped": 0,
    "gamesPriced": 5,
    "status": "pitched",
    "label": "lean",
    "legs": [
     {
      "type": "ml",
      "game": "401910049",
      "matchup": "OKC @ MIL",
      "tip": "2026-11-29T01:00Z",
      "side": "away",
      "team": "OKC",
      "opp": "MIL",
      "odds": -670,
      "oddsOther": 483,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.8353,
      "p": 0.8575,
      "pEngine": 0.8643,
      "trustRule": null,
      "top": [
       {
        "id": "4278073",
        "name": "Shai Gilgeous-Alexander",
        "min": 33.9
       },
       {
        "id": "4900671",
        "name": "Ajay Mitchell",
        "min": 28.2
       },
       {
        "id": "4683778",
        "name": "Jared McCain",
        "min": 27.9
       },
       {
        "id": "4222252",
        "name": "Isaiah Hartenstein",
        "min": 25.6
       },
       {
        "id": "3133626",
        "name": "Kenrich Williams",
        "min": 21.6
       }
      ],
      "open": {
       "mlHome": 395,
       "mlAway": -521
      },
      "minToTip": 240,
      "result": {
       "outcome": "miss"
      }
     },
     {
      "type": "ml",
      "game": "401910050",
      "matchup": "PHI @ HOU",
      "tip": "2026-11-29T01:30Z",
      "side": "home",
      "team": "HOU",
      "opp": "PHI",
      "odds": -620,
      "oddsOther": 453,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.8264,
      "p": 0.8481,
      "pEngine": 0.8491,
      "trustRule": null,
      "top": [
       {
        "id": "3202",
        "name": "Kevin Durant",
        "min": 33.5
       },
       {
        "id": "4432639",
        "name": "Jabari Smith Jr.",
        "min": 32.9
       },
       {
        "id": "4871144",
        "name": "Alperen Sengun",
        "min": 32.8
       },
       {
        "id": "4684740",
        "name": "Amen Thompson",
        "min": 32.6
       },
       {
        "id": "2991230",
        "name": "Fred VanVleet",
        "min": 30.4
       }
      ],
      "open": {
       "mlHome": -486,
       "mlAway": 373
      },
      "minToTip": 270,
      "result": {
       "outcome": "hit"
      }
     },
     {
      "type": "ml",
      "game": "401910047",
      "matchup": "BKN @ CHA",
      "tip": "2026-11-28T23:00Z",
      "side": "home",
      "team": "CHA",
      "opp": "BKN",
      "odds": -257,
      "oddsOther": 211,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.6912,
      "p": 0.7033,
      "pEngine": 0.7258,
      "trustRule": null,
      "top": [
       {
        "id": "4396971",
        "name": "Naz Reid",
        "min": 31.8
       },
       {
        "id": "4433287",
        "name": "Brandon Miller",
        "min": 31.2
       },
       {
        "id": "4433249",
        "name": "Moussa Diabate",
        "min": 30.5
       },
       {
        "id": "4602025",
        "name": "Sion James",
        "min": 27.4
       },
       {
        "id": "3135045",
        "name": "Grayson Allen",
        "min": 27.2
       }
      ],
      "open": {
       "mlHome": -224,
       "mlAway": 186
      },
      "minToTip": 120,
      "result": {
       "outcome": "miss"
      }
     }
    ],
    "p": 0.5115,
    "fairAmerican": -105,
    "price": -117,
    "quote": null,
    "result": {
     "outcome": "loss",
     "legsHit": 1,
     "units": -1
    }
   },
   "pitch3": {
    "legs": [
     {
      "date": "2026-11-28",
      "gameId": "401910048",
      "matchup": "IND @ CHI",
      "tip": "2026-11-29T01:00Z",
      "team": "CHI",
      "opp": "IND",
      "side": "home",
      "tier": "8+",
      "pModel": 0.564,
      "pFeed": null,
      "pMarket": 0.4383,
      "edge": 0.1257,
      "odds": 119,
      "close": 119,
      "pClose": 0.4383,
      "hours": 4,
      "source": "backfill",
      "hit": true
     }
    ],
    "pair": null
   },
   "flat": [
    {
     "date": "2026-11-28",
     "gameId": "401910046",
     "team": "ORL",
     "side": "away",
     "odds": -222,
     "close": -222,
     "hit": true
    },
    {
     "date": "2026-11-28",
     "gameId": "401910047",
     "team": "CHA",
     "side": "home",
     "odds": -257,
     "close": -257,
     "hit": false
    },
    {
     "date": "2026-11-28",
     "gameId": "401910048",
     "team": "IND",
     "side": "away",
     "odds": -141,
     "close": -141,
     "hit": false
    }
   ]
  },
  {
   "date": "2026-11-30",
   "recordedAt": "2026-11-30T23:00:00.000Z",
   "method": "replay-auto",
   "note": "The daily record did not run before tip. Rebuilt by backfill-day.js on 2026-12-05: the replay-9 prediction for the 7 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [
     {
      "date": "2026-11-30",
      "gameId": "401910066",
      "matchup": "SA @ MIL",
      "tip": "2026-12-01T01:00Z",
      "team": "MIL",
      "opp": "SA",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.3032,
      "pFeed": null,
      "pMarket": 0.2522,
      "edge": 0.051,
      "odds": 281,
      "close": 281,
      "pClose": 0.2522,
      "hours": 2,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-11-30",
      "gameId": "401910067",
      "matchup": "NO @ SAC",
      "tip": "2026-12-01T03:00Z",
      "team": "NO",
      "opp": "SAC",
      "side": "away",
      "tier": "5–8",
      "pModel": 0.609,
      "pFeed": null,
      "pMarket": 0.5325,
      "edge": 0.0765,
      "odds": -125,
      "close": -125,
      "pClose": 0.5325,
      "hours": 4,
      "source": "backfill",
      "hit": true
     }
    ],
    "pair": {
     "date": "2026-11-30",
     "legs": [
      {
       "date": "2026-11-30",
       "gameId": "401910067",
       "matchup": "NO @ SAC",
       "tip": "2026-12-01T03:00Z",
       "team": "NO",
       "opp": "SAC",
       "side": "away",
       "tier": "5–8",
       "pModel": 0.609,
       "pFeed": null,
       "pMarket": 0.5325,
       "edge": 0.0765,
       "odds": -125,
       "close": -125,
       "pClose": 0.5325,
       "hours": 4,
       "source": "backfill",
       "hit": true
      },
      {
       "date": "2026-11-30",
       "gameId": "401910066",
       "matchup": "SA @ MIL",
       "tip": "2026-12-01T01:00Z",
       "team": "MIL",
       "opp": "SA",
       "side": "home",
       "tier": "5–8",
       "pModel": 0.3032,
       "pFeed": null,
       "pMarket": 0.2522,
       "edge": 0.051,
       "odds": 281,
       "close": 281,
       "pClose": 0.2522,
       "hours": 2,
       "source": "backfill",
       "hit": true
      }
     ],
     "pModel": 0.1846,
     "pMarket": 0.1343,
     "odds": 586,
     "close": 586,
     "hit": true
    }
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-11-30",
     "gameId": "401910061",
     "team": "CHA",
     "side": "home",
     "odds": -154,
     "close": -154,
     "hit": true
    },
    {
     "date": "2026-11-30",
     "gameId": "401910062",
     "team": "DET",
     "side": "home",
     "odds": -191,
     "close": -191,
     "hit": true
    },
    {
     "date": "2026-11-30",
     "gameId": "401910064",
     "team": "HOU",
     "side": "home",
     "odds": -205,
     "close": -205,
     "hit": true
    },
    {
     "date": "2026-11-30",
     "gameId": "401910065",
     "team": "BOS",
     "side": "away",
     "odds": -135,
     "close": -135,
     "hit": true
    },
    {
     "date": "2026-11-30",
     "gameId": "401910067",
     "team": "NO",
     "side": "away",
     "odds": -125,
     "close": -125,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-12-01",
   "recordedAt": "2026-12-01T23:05:00.000Z",
   "method": "snapshot",
   "note": "The daily record ran at 9:51 PM ET, after 6 of 8 games had tipped. Rebuilt as a 6:05 PM run: the 6:04 PM NB.AI snapshot, the official injury report out by then (Injury-Report_2026-12-01_06_00PM.pdf), DraftKings prices on the snapshot. Tickets cover all 8 games; the 2 late games' recorded rows stay as recorded.",
   "pitch1": [
    {
     "recipe": "floor",
     "status": "pitched",
     "legs": [
      {
       "type": "prop",
       "game": "401910075",
       "matchup": "UTAH @ GS",
       "tip": "2026-12-02T03:00Z",
       "team": "UTAH",
       "opp": "GS",
       "player": "4433627",
       "name": "Keyonte George",
       "stat": "pra",
       "dir": "over",
       "line": 19.5,
       "mean": 34.6,
       "sd": 11.49,
       "min": 37.4,
       "rank": 1,
       "p": 0.9056,
       "result": {
        "outcome": "hit",
        "actual": 27
       }
      },
      {
       "type": "prop",
       "game": "401910072",
       "matchup": "TOR @ HOU",
       "tip": "2026-12-02T01:30Z",
       "team": "TOR",
       "opp": "HOU",
       "player": "4433134",
       "name": "Scottie Barnes",
       "stat": "pra",
       "dir": "over",
       "line": 20.5,
       "mean": 36.2,
       "sd": 11.95,
       "min": 36.8,
       "rank": 1,
       "p": 0.9055,
       "result": {
        "outcome": "hit",
        "actual": 52
       }
      },
      {
       "type": "prop",
       "game": "401910070",
       "matchup": "ATL @ MIA",
       "tip": "2026-12-02T00:30Z",
       "team": "MIA",
       "opp": "ATL",
       "player": "4066261",
       "name": "Bam Adebayo",
       "stat": "pra",
       "dir": "over",
       "line": 19.5,
       "mean": 34.5,
       "sd": 11.55,
       "min": 36.6,
       "rank": 1,
       "p": 0.903,
       "result": {
        "outcome": "hit",
        "actual": 23
       }
      }
     ],
     "p": 0.7405,
     "fairAmerican": -285,
     "price": null,
     "quote": null,
     "result": {
      "outcome": "win",
      "legsHit": 3,
      "legsVoid": 0,
      "units": null,
      "settledAt": "backfill"
     }
    },
    {
     "recipe": "edge",
     "status": "no ticket",
     "reason": "0 games with an 8+ pp edge (needs 2)",
     "legs": []
    }
   ],
   "pitch2": {
    "recipe": "favourites",
    "gamesTipped": 0,
    "gamesPriced": 8,
    "status": "pitched",
    "label": "lean",
    "legs": [
     {
      "type": "ml",
      "game": "401910071",
      "matchup": "NY @ CHI",
      "tip": "2026-12-02T01:00Z",
      "side": "away",
      "team": "NY",
      "opp": "CHI",
      "odds": -324,
      "oddsOther": 261,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.7339,
      "p": 0.7487,
      "pEngine": 0.675,
      "trustRule": "R4",
      "top": [
       {
        "id": "3934719",
        "name": "OG Anunoby",
        "min": 34
       },
       {
        "id": "3147657",
        "name": "Mikal Bridges",
        "min": 34
       },
       {
        "id": "3934672",
        "name": "Jalen Brunson",
        "min": 34
       },
       {
        "id": "3136195",
        "name": "Karl-Anthony Towns",
        "min": 33
       },
       {
        "id": "3914044",
        "name": "Landry Shamet",
        "min": 30
       }
      ],
      "open": null,
      "minToTip": 115,
      "result": {
       "outcome": "miss"
      }
     },
     {
      "type": "ml",
      "game": "401910073",
      "matchup": "LAC @ PHX",
      "tip": "2026-12-02T02:00Z",
      "side": "home",
      "team": "PHX",
      "opp": "LAC",
      "odds": -249,
      "oddsOther": 205,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.6851,
      "p": 0.6968,
      "pEngine": 0.7496,
      "trustRule": null,
      "top": [
       {
        "id": "3136193",
        "name": "Devin Booker",
        "min": 34.8
       },
       {
        "id": "4066383",
        "name": "Miles Bridges",
        "min": 30.5
       },
       {
        "id": "3155526",
        "name": "Dillon Brooks",
        "min": 28.7
       },
       {
        "id": "4601023",
        "name": "Oso Ighodaro",
        "min": 27.1
       },
       {
        "id": "4278585",
        "name": "Collin Gillespie",
        "min": 27
       }
      ],
      "open": null,
      "minToTip": 175,
      "result": {
       "outcome": "miss"
      }
     },
     {
      "type": "ml",
      "game": "401910072",
      "matchup": "TOR @ HOU",
      "tip": "2026-12-02T01:30Z",
      "side": "home",
      "team": "HOU",
      "opp": "TOR",
      "odds": -217,
      "oddsOther": 180,
      "book": "DraftKings",
      "flagBook": false,
      "priceSource": "slate",
      "pNoVig": 0.6571,
      "p": 0.6671,
      "pEngine": 0.6384,
      "trustRule": null,
      "top": [
       {
        "id": "4684740",
        "name": "Amen Thompson",
        "min": 36.2
       },
       {
        "id": "4432639",
        "name": "Jabari Smith Jr.",
        "min": 33.9
       },
       {
        "id": "4871144",
        "name": "Alperen Sengun",
        "min": 33.7
       },
       {
        "id": "3202",
        "name": "Kevin Durant",
        "min": 32.3
       },
       {
        "id": "2990992",
        "name": "Marcus Smart",
        "min": 24.1
       }
      ],
      "open": null,
      "minToTip": 145,
      "result": {
       "outcome": "hit"
      }
     }
    ],
    "p": 0.348,
    "fairAmerican": 187,
    "price": 168,
    "quote": null,
    "result": {
     "outcome": "loss",
     "legsHit": 1,
     "units": -1
    }
   },
   "pitch3": {
    "legs": [
     {
      "date": "2026-12-01",
      "gameId": "401910068",
      "matchup": "IND @ CLE",
      "tip": "2026-12-02T00:00Z",
      "team": "IND",
      "opp": "CLE",
      "side": "away",
      "tier": "5–8",
      "pModel": 0.5153,
      "pFeed": 0.5153,
      "pMarket": 0.4383,
      "edge": 0.077,
      "odds": 119,
      "close": null,
      "pClose": null,
      "hours": 0.9,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-12-01",
      "gameId": "401910069",
      "matchup": "MEM @ PHI",
      "tip": "2026-12-02T00:00Z",
      "team": "MEM",
      "opp": "PHI",
      "side": "away",
      "tier": "5–8",
      "pModel": 0.4446,
      "pFeed": 0.4446,
      "pMarket": 0.3918,
      "edge": 0.0528,
      "odds": 145,
      "close": null,
      "pClose": null,
      "hours": 0.9,
      "source": "backfill",
      "hit": false
     },
     {
      "date": "2026-12-01",
      "gameId": "401910070",
      "matchup": "ATL @ MIA",
      "tip": "2026-12-02T00:30Z",
      "team": "ATL",
      "opp": "MIA",
      "side": "away",
      "tier": "5–8",
      "pModel": 0.447,
      "pFeed": 0.447,
      "pMarket": 0.3953,
      "edge": 0.0517,
      "odds": 143,
      "close": null,
      "pClose": null,
      "hours": 1.4,
      "source": "backfill",
      "hit": false
     },
     {
      "date": "2026-12-01",
      "gameId": "401910071",
      "matchup": "NY @ CHI",
      "tip": "2026-12-02T01:00Z",
      "team": "CHI",
      "opp": "NY",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.3435,
      "pFeed": 0.3435,
      "pMarket": 0.2661,
      "edge": 0.0774,
      "odds": 261,
      "close": null,
      "pClose": null,
      "hours": 1.9,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-12-01",
      "gameId": "401910073",
      "matchup": "LAC @ PHX",
      "tip": "2026-12-02T02:00Z",
      "team": "PHX",
      "opp": "LAC",
      "side": "home",
      "tier": "8+",
      "pModel": 0.7838,
      "pFeed": 0.7838,
      "pMarket": 0.6851,
      "edge": 0.0987,
      "odds": -249,
      "close": null,
      "pClose": null,
      "hours": 2.9,
      "source": "backfill",
      "hit": false
     }
    ],
    "pair": {
     "date": "2026-12-01",
     "legs": [
      {
       "date": "2026-12-01",
       "gameId": "401910073",
       "matchup": "LAC @ PHX",
       "tip": "2026-12-02T02:00Z",
       "team": "PHX",
       "opp": "LAC",
       "side": "home",
       "tier": "8+",
       "pModel": 0.7838,
       "pFeed": 0.7838,
       "pMarket": 0.6851,
       "edge": 0.0987,
       "odds": -249,
       "close": null,
       "pClose": null,
       "hours": 2.9,
       "source": "backfill",
       "hit": false
      },
      {
       "date": "2026-12-01",
       "gameId": "401910071",
       "matchup": "NY @ CHI",
       "tip": "2026-12-02T01:00Z",
       "team": "CHI",
       "opp": "NY",
       "side": "home",
       "tier": "5–8",
       "pModel": 0.3435,
       "pFeed": 0.3435,
       "pMarket": 0.2661,
       "edge": 0.0774,
       "odds": 261,
       "close": null,
       "pClose": null,
       "hours": 1.9,
       "source": "backfill",
       "hit": true
      }
     ],
     "pModel": 0.2692,
     "pMarket": 0.1823,
     "odds": 406,
     "close": null,
     "hit": false
    }
   },
   "flat": [
    {
     "date": "2026-12-01",
     "gameId": "401910068",
     "team": "CLE",
     "side": "home",
     "odds": -141,
     "close": null,
     "hit": false
    },
    {
     "date": "2026-12-01",
     "gameId": "401910069",
     "team": "PHI",
     "side": "home",
     "odds": -173,
     "close": null,
     "hit": true
    },
    {
     "date": "2026-12-01",
     "gameId": "401910070",
     "team": "MIA",
     "side": "home",
     "odds": -170,
     "close": null,
     "hit": true
    },
    {
     "date": "2026-12-01",
     "gameId": "401910072",
     "team": "HOU",
     "side": "home",
     "odds": -217,
     "close": null,
     "hit": true
    },
    {
     "date": "2026-12-01",
     "gameId": "401910073",
     "team": "PHX",
     "side": "home",
     "odds": -249,
     "close": null,
     "hit": false
    },
    {
     "date": "2026-12-01",
     "gameId": "401910075",
     "team": "GS",
     "side": "home",
     "odds": -185,
     "close": null,
     "hit": false
    },
    {
     "date": "2026-12-01",
     "gameId": "401910074",
     "team": "POR",
     "side": "home",
     "odds": -135,
     "close": null,
     "hit": false
    }
   ]
  },
  {
   "date": "2026-12-04",
   "recordedAt": "2026-12-04T23:00:00.000Z",
   "method": "replay-auto",
   "note": "The daily record did not run before tip. Rebuilt by backfill-day.js on 2026-12-05: the replay-9 prediction for the 2 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [],
    "pair": null
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-12-04",
     "gameId": "401909450",
     "team": "PHI",
     "side": "away",
     "odds": -115,
     "close": -115,
     "hit": false
    }
   ]
  },
  {
   "date": "2026-12-05",
   "recordedAt": "2026-12-05T23:30:00.000Z",
   "method": "replay-auto",
   "note": "The daily record recorded 1 of 2 games before tip. Rebuilt by backfill-day.js on 2026-12-11: the replay-9 prediction for the 1 missed game with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [
     {
      "date": "2026-12-05",
      "gameId": "401909452",
      "matchup": "BOS @ DET",
      "tip": "2026-12-06T00:30Z",
      "team": "DET",
      "opp": "BOS",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.4226,
      "pFeed": null,
      "pMarket": 0.3626,
      "edge": 0.06,
      "odds": 165,
      "close": 165,
      "pClose": 0.3626,
      "hours": 1,
      "source": "backfill",
      "hit": false
     }
    ],
    "pair": null
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-12-05",
     "gameId": "401909452",
     "team": "BOS",
     "side": "away",
     "odds": -197,
     "close": -197,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-12-06",
   "recordedAt": "2026-12-06T19:30:00.000Z",
   "method": "replay-auto",
   "note": "The daily record did not run before tip. Rebuilt by backfill-day.js on 2026-12-11: the replay-9 prediction for the 7 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [
     {
      "date": "2026-12-06",
      "gameId": "401937100",
      "matchup": "LAC @ MIN",
      "tip": "2026-12-07T00:00Z",
      "team": "MIN",
      "opp": "LAC",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.7181,
      "pFeed": null,
      "pMarket": 0.656,
      "edge": 0.0621,
      "odds": -216,
      "close": -216,
      "pClose": 0.656,
      "hours": 4.5,
      "source": "backfill",
      "hit": true
     }
    ],
    "pair": null
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-12-06",
     "gameId": "401937097",
     "team": "UTAH",
     "side": "home",
     "odds": -131,
     "close": -131,
     "hit": true
    },
    {
     "date": "2026-12-06",
     "gameId": "401937098",
     "team": "CLE",
     "side": "home",
     "odds": -121,
     "close": -121,
     "hit": false
    },
    {
     "date": "2026-12-06",
     "gameId": "401937100",
     "team": "MIN",
     "side": "home",
     "odds": -216,
     "close": -216,
     "hit": true
    },
    {
     "date": "2026-12-06",
     "gameId": "401937101",
     "team": "OKC",
     "side": "home",
     "odds": -122,
     "close": -122,
     "hit": false
    }
   ]
  },
  {
   "date": "2026-12-07",
   "recordedAt": "2026-12-07T23:00:00.000Z",
   "method": "replay-auto",
   "note": "The daily record did not run before tip. Rebuilt by backfill-day.js on 2026-12-11: the replay-9 prediction for the 4 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [
     {
      "date": "2026-12-07",
      "gameId": "401937104",
      "matchup": "CHA @ TOR",
      "tip": "2026-12-08T00:30Z",
      "team": "TOR",
      "opp": "CHA",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.7278,
      "pFeed": null,
      "pMarket": 0.6641,
      "edge": 0.0637,
      "odds": -224,
      "close": -224,
      "pClose": 0.6641,
      "hours": 1.5,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-12-07",
      "gameId": "401937105",
      "matchup": "BKN @ CHI",
      "tip": "2026-12-08T01:00Z",
      "team": "CHI",
      "opp": "BKN",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.5956,
      "pFeed": null,
      "pMarket": 0.5252,
      "edge": 0.0704,
      "odds": -121,
      "close": -121,
      "pClose": 0.5252,
      "hours": 2,
      "source": "backfill",
      "hit": false
     }
    ],
    "pair": {
     "date": "2026-12-07",
     "legs": [
      {
       "date": "2026-12-07",
       "gameId": "401937105",
       "matchup": "BKN @ CHI",
       "tip": "2026-12-08T01:00Z",
       "team": "CHI",
       "opp": "BKN",
       "side": "home",
       "tier": "5–8",
       "pModel": 0.5956,
       "pFeed": null,
       "pMarket": 0.5252,
       "edge": 0.0704,
       "odds": -121,
       "close": -121,
       "pClose": 0.5252,
       "hours": 2,
       "source": "backfill",
       "hit": false
      },
      {
       "date": "2026-12-07",
       "gameId": "401937104",
       "matchup": "CHA @ TOR",
       "tip": "2026-12-08T00:30Z",
       "team": "TOR",
       "opp": "CHA",
       "side": "home",
       "tier": "5–8",
       "pModel": 0.7278,
       "pFeed": null,
       "pMarket": 0.6641,
       "edge": 0.0637,
       "odds": -224,
       "close": -224,
       "pClose": 0.6641,
       "hours": 1.5,
       "source": "backfill",
       "hit": true
      }
     ],
     "pModel": 0.4335,
     "pMarket": 0.3488,
     "odds": 164,
     "close": 164,
     "hit": false
    }
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-12-07",
     "gameId": "401937103",
     "team": "IND",
     "side": "home",
     "odds": -161,
     "close": -161,
     "hit": true
    },
    {
     "date": "2026-12-07",
     "gameId": "401937104",
     "team": "TOR",
     "side": "home",
     "odds": -224,
     "close": -224,
     "hit": true
    },
    {
     "date": "2026-12-07",
     "gameId": "401937105",
     "team": "CHI",
     "side": "home",
     "odds": -121,
     "close": -121,
     "hit": false
    },
    {
     "date": "2026-12-07",
     "gameId": "401937106",
     "team": "GS",
     "side": "away",
     "odds": -148,
     "close": -148,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-12-08",
   "recordedAt": "2026-12-08T23:00:00.000Z",
   "method": "replay-auto",
   "note": "The daily record did not run before tip. Rebuilt by backfill-day.js on 2026-12-11: the replay-9 prediction for the 2 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [],
    "pair": null
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-12-08",
     "gameId": "401937079",
     "team": "BOS",
     "side": "away",
     "odds": -205,
     "close": -205,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-12-10",
   "recordedAt": "2026-12-10T23:00:00.000Z",
   "method": "replay-auto",
   "note": "The daily record did not run before tip. Rebuilt by backfill-day.js on 2026-12-11: the replay-9 prediction for the 13 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [
     {
      "date": "2026-12-10",
      "gameId": "401937107",
      "matchup": "NY @ CHA",
      "tip": "2026-12-11T00:00Z",
      "team": "NY",
      "opp": "CHA",
      "side": "away",
      "tier": "5–8",
      "pModel": 0.6886,
      "pFeed": null,
      "pMarket": 0.6174,
      "edge": 0.0712,
      "odds": -180,
      "close": -180,
      "pClose": 0.6174,
      "hours": 1,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-12-10",
      "gameId": "401937109",
      "matchup": "IND @ WSH",
      "tip": "2026-12-11T00:00Z",
      "team": "WSH",
      "opp": "IND",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.4227,
      "pFeed": null,
      "pMarket": 0.3635,
      "edge": 0.0592,
      "odds": 164,
      "close": 164,
      "pClose": 0.3635,
      "hours": 1,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-12-10",
      "gameId": "401938765",
      "matchup": "POR @ DAL",
      "tip": "2026-12-11T01:00Z",
      "team": "POR",
      "opp": "DAL",
      "side": "away",
      "tier": "5–8",
      "pModel": 0.5365,
      "pFeed": null,
      "pMarket": 0.4663,
      "edge": 0.0702,
      "odds": 106,
      "close": 106,
      "pClose": 0.4663,
      "hours": 2,
      "source": "backfill",
      "hit": false
     }
    ],
    "pair": {
     "date": "2026-12-10",
     "legs": [
      {
       "date": "2026-12-10",
       "gameId": "401937107",
       "matchup": "NY @ CHA",
       "tip": "2026-12-11T00:00Z",
       "team": "NY",
       "opp": "CHA",
       "side": "away",
       "tier": "5–8",
       "pModel": 0.6886,
       "pFeed": null,
       "pMarket": 0.6174,
       "edge": 0.0712,
       "odds": -180,
       "close": -180,
       "pClose": 0.6174,
       "hours": 1,
       "source": "backfill",
       "hit": true
      },
      {
       "date": "2026-12-10",
       "gameId": "401938765",
       "matchup": "POR @ DAL",
       "tip": "2026-12-11T01:00Z",
       "team": "POR",
       "opp": "DAL",
       "side": "away",
       "tier": "5–8",
       "pModel": 0.5365,
       "pFeed": null,
       "pMarket": 0.4663,
       "edge": 0.0702,
       "odds": 106,
       "close": 106,
       "pClose": 0.4663,
       "hours": 2,
       "source": "backfill",
       "hit": false
      }
     ],
     "pModel": 0.3694,
     "pMarket": 0.2879,
     "odds": 220,
     "close": 220,
     "hit": false
    }
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-12-10",
     "gameId": "401937107",
     "team": "NY",
     "side": "away",
     "odds": -180,
     "close": -180,
     "hit": true
    },
    {
     "date": "2026-12-10",
     "gameId": "401937109",
     "team": "IND",
     "side": "away",
     "odds": -197,
     "close": -197,
     "hit": false
    },
    {
     "date": "2026-12-10",
     "gameId": "401938680",
     "team": "PHI",
     "side": "home",
     "odds": -190,
     "close": -190,
     "hit": false
    },
    {
     "date": "2026-12-10",
     "gameId": "401937110",
     "team": "NO",
     "side": "away",
     "odds": -120,
     "close": -120,
     "hit": false
    },
    {
     "date": "2026-12-10",
     "gameId": "401937111",
     "team": "MIA",
     "side": "home",
     "odds": -135,
     "close": -135,
     "hit": true
    },
    {
     "date": "2026-12-10",
     "gameId": "401937112",
     "team": "TOR",
     "side": "away",
     "odds": -255,
     "close": -255,
     "hit": true
    },
    {
     "date": "2026-12-10",
     "gameId": "401938765",
     "team": "DAL",
     "side": "home",
     "odds": -125,
     "close": -125,
     "hit": true
    },
    {
     "date": "2026-12-10",
     "gameId": "401937113",
     "team": "OKC",
     "side": "away",
     "odds": -166,
     "close": -166,
     "hit": true
    },
    {
     "date": "2026-12-10",
     "gameId": "401937114",
     "team": "DEN",
     "side": "away",
     "odds": -130,
     "close": -130,
     "hit": false
    },
    {
     "date": "2026-12-10",
     "gameId": "401937115",
     "team": "LAL",
     "side": "home",
     "odds": -243,
     "close": -243,
     "hit": false
    }
   ]
  },
  {
   "date": "2026-12-15",
   "recordedAt": "2026-12-16T00:00:00.000Z",
   "method": "replay-auto",
   "note": "The daily record did not run before tip. Rebuilt by backfill-day.js on 2026-12-16: the replay-9 prediction for the 2 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [
     {
      "date": "2026-12-15",
      "gameId": "401910115",
      "matchup": "SA @ CLE",
      "tip": "2026-12-16T01:00Z",
      "team": "SA",
      "opp": "CLE",
      "side": "away",
      "tier": "8+",
      "pModel": 0.6912,
      "pFeed": null,
      "pMarket": 0.5981,
      "edge": 0.0931,
      "odds": -165,
      "close": -165,
      "pClose": 0.5981,
      "hours": 1,
      "source": "backfill",
      "hit": true
     }
    ],
    "pair": null
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-12-15",
     "gameId": "401910115",
     "team": "SA",
     "side": "away",
     "odds": -165,
     "close": -165,
     "hit": true
    },
    {
     "date": "2026-12-15",
     "gameId": "401910116",
     "team": "DEN",
     "side": "away",
     "odds": -125,
     "close": -125,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-12-18",
   "recordedAt": "2026-12-18T23:00:00.000Z",
   "method": "replay-auto",
   "note": "The daily record did not run before tip. Rebuilt by backfill-day.js on 2026-12-19: the replay-9 prediction for the 12 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [
     {
      "date": "2026-12-18",
      "gameId": "401910139",
      "matchup": "GS @ TOR",
      "tip": "2026-12-19T00:00Z",
      "team": "TOR",
      "opp": "GS",
      "side": "home",
      "tier": "8+",
      "pModel": 0.5525,
      "pFeed": null,
      "pMarket": 0.4286,
      "edge": 0.1239,
      "odds": 124,
      "close": 124,
      "pClose": 0.4286,
      "hours": 1,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-12-18",
      "gameId": "401910136",
      "matchup": "UTAH @ BOS",
      "tip": "2026-12-19T00:30Z",
      "team": "BOS",
      "opp": "UTAH",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.8827,
      "pFeed": null,
      "pMarket": 0.8207,
      "edge": 0.062,
      "odds": -585,
      "close": -585,
      "pClose": 0.8207,
      "hours": 1.5,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-12-18",
      "gameId": "401910138",
      "matchup": "CLE @ DET",
      "tip": "2026-12-19T00:30Z",
      "team": "DET",
      "opp": "CLE",
      "side": "home",
      "tier": "8+",
      "pModel": 0.5902,
      "pFeed": null,
      "pMarket": 0.49,
      "edge": 0.1002,
      "odds": -104,
      "close": -104,
      "pClose": 0.49,
      "hours": 1.5,
      "source": "backfill",
      "hit": true
     },
     {
      "date": "2026-12-18",
      "gameId": "401910142",
      "matchup": "LAL @ MIN",
      "tip": "2026-12-19T01:00Z",
      "team": "MIN",
      "opp": "LAL",
      "side": "home",
      "tier": "8+",
      "pModel": 0.6089,
      "pFeed": null,
      "pMarket": 0.511,
      "edge": 0.0979,
      "odds": -114,
      "close": -114,
      "pClose": 0.511,
      "hours": 2,
      "source": "backfill",
      "hit": false
     }
    ],
    "pair": {
     "date": "2026-12-18",
     "legs": [
      {
       "date": "2026-12-18",
       "gameId": "401910139",
       "matchup": "GS @ TOR",
       "tip": "2026-12-19T00:00Z",
       "team": "TOR",
       "opp": "GS",
       "side": "home",
       "tier": "8+",
       "pModel": 0.5525,
       "pFeed": null,
       "pMarket": 0.4286,
       "edge": 0.1239,
       "odds": 124,
       "close": 124,
       "pClose": 0.4286,
       "hours": 1,
       "source": "backfill",
       "hit": true
      },
      {
       "date": "2026-12-18",
       "gameId": "401910138",
       "matchup": "CLE @ DET",
       "tip": "2026-12-19T00:30Z",
       "team": "DET",
       "opp": "CLE",
       "side": "home",
       "tier": "8+",
       "pModel": 0.5902,
       "pFeed": null,
       "pMarket": 0.49,
       "edge": 0.1002,
       "odds": -104,
       "close": -104,
       "pClose": 0.49,
       "hours": 1.5,
       "source": "backfill",
       "hit": true
      }
     ],
     "pModel": 0.3261,
     "pMarket": 0.21,
     "odds": 339,
     "close": 339,
     "hit": true
    }
   },
   "pitch4": {
    "calls": [
     {
      "date": "2026-12-18",
      "gameId": "401910139",
      "matchup": "GS @ TOR",
      "tip": "2026-12-19T00:00Z",
      "team": "TOR",
      "opp": "GS",
      "side": "home",
      "odds": 124,
      "pModel": 0.5525,
      "pMarket": 0.4286,
      "gap": 0.1239,
      "rule": "R1",
      "avoid": false,
      "pClose": 0.4286,
      "hit": true
     },
     {
      "date": "2026-12-18",
      "gameId": "401910138",
      "matchup": "CLE @ DET",
      "tip": "2026-12-19T00:30Z",
      "team": "DET",
      "opp": "CLE",
      "side": "home",
      "odds": -104,
      "pModel": 0.5902,
      "pMarket": 0.49,
      "gap": 0.1002,
      "rule": null,
      "avoid": false,
      "pClose": 0.49,
      "hit": true
     }
    ],
    "shadow": [
     {
      "date": "2026-12-18",
      "gameId": "401910139",
      "matchup": "GS @ TOR",
      "tip": "2026-12-19T00:00Z",
      "team": "TOR",
      "opp": "GS",
      "side": "home",
      "odds": 124,
      "pModel": 0.5525,
      "pMarket": 0.4286,
      "gap": 0.1239,
      "rule": "R1",
      "avoid": false,
      "pClose": 0.4286,
      "hit": true
     },
     {
      "date": "2026-12-18",
      "gameId": "401910138",
      "matchup": "CLE @ DET",
      "tip": "2026-12-19T00:30Z",
      "team": "DET",
      "opp": "CLE",
      "side": "home",
      "odds": -104,
      "pModel": 0.5902,
      "pMarket": 0.49,
      "gap": 0.1002,
      "rule": null,
      "avoid": false,
      "pClose": 0.49,
      "hit": true
     }
    ]
   },
   "flat": [
    {
     "date": "2026-12-18",
     "gameId": "401910133",
     "team": "OKC",
     "side": "away",
     "odds": -166,
     "close": -166,
     "hit": false
    },
    {
     "date": "2026-12-18",
     "gameId": "401910139",
     "team": "GS",
     "side": "away",
     "odds": -147,
     "close": -147,
     "hit": false
    },
    {
     "date": "2026-12-18",
     "gameId": "401910137",
     "team": "ORL",
     "side": "away",
     "odds": -146,
     "close": -146,
     "hit": true
    },
    {
     "date": "2026-12-18",
     "gameId": "401910138",
     "team": "CLE",
     "side": "away",
     "odds": -113,
     "close": -113,
     "hit": false
    },
    {
     "date": "2026-12-18",
     "gameId": "401910140",
     "team": "HOU",
     "side": "away",
     "odds": -213,
     "close": -213,
     "hit": true
    },
    {
     "date": "2026-12-18",
     "gameId": "401910141",
     "team": "PHX",
     "side": "away",
     "odds": -270,
     "close": -270,
     "hit": true
    },
    {
     "date": "2026-12-18",
     "gameId": "401910142",
     "team": "MIN",
     "side": "home",
     "odds": -114,
     "close": -114,
     "hit": false
    }
   ]
  },
  {
   "date": "2026-12-20",
   "recordedAt": "2026-12-20T19:00:00.000Z",
   "method": "replay-auto",
   "note": "The daily record did not run before tip. Rebuilt by backfill-day.js on 2026-12-21: the replay-9 prediction for the 10 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [
     {
      "date": "2026-12-20",
      "gameId": "401910149",
      "matchup": "WSH @ BKN",
      "tip": "2026-12-20T20:00Z",
      "team": "BKN",
      "opp": "WSH",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.57,
      "pFeed": null,
      "pMarket": 0.5066,
      "edge": 0.0634,
      "odds": -112,
      "close": -112,
      "pClose": 0.5066,
      "hours": 1,
      "source": "backfill",
      "hit": true
     }
    ],
    "pair": null
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-12-20",
     "gameId": "401910149",
     "team": "BKN",
     "side": "home",
     "odds": -112,
     "close": -112,
     "hit": true
    },
    {
     "date": "2026-12-20",
     "gameId": "401910151",
     "team": "MEM",
     "side": "home",
     "odds": -191,
     "close": -191,
     "hit": false
    },
    {
     "date": "2026-12-20",
     "gameId": "401910154",
     "team": "ATL",
     "side": "home",
     "odds": -111,
     "close": -111,
     "hit": false
    },
    {
     "date": "2026-12-20",
     "gameId": "401910158",
     "team": "IND",
     "side": "away",
     "odds": -190,
     "close": -190,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-12-21",
   "recordedAt": "2026-12-21T23:00:00.000Z",
   "method": "replay-auto",
   "note": "The daily record recorded 2 of 10 games before tip. Rebuilt by backfill-day.js on 2026-12-22: the replay-9 prediction for the 8 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [
     {
      "date": "2026-12-21",
      "gameId": "401910159",
      "matchup": "PHI @ CHA",
      "tip": "2026-12-22T00:00Z",
      "team": "PHI",
      "opp": "CHA",
      "side": "away",
      "tier": "8+",
      "pModel": 0.6232,
      "pFeed": null,
      "pMarket": 0.5304,
      "edge": 0.0928,
      "odds": -124,
      "close": -124,
      "pClose": 0.5304,
      "hours": 1,
      "source": "backfill",
      "hit": false
     },
     {
      "date": "2026-12-21",
      "gameId": "401910160",
      "matchup": "NY @ CLE",
      "tip": "2026-12-22T00:00Z",
      "team": "NY",
      "opp": "CLE",
      "side": "away",
      "tier": "5–8",
      "pModel": 0.4951,
      "pFeed": null,
      "pMarket": 0.4402,
      "edge": 0.0549,
      "odds": 118,
      "close": 118,
      "pClose": 0.4402,
      "hours": 1,
      "source": "backfill",
      "hit": false
     }
    ],
    "pair": {
     "date": "2026-12-21",
     "legs": [
      {
       "date": "2026-12-21",
       "gameId": "401910159",
       "matchup": "PHI @ CHA",
       "tip": "2026-12-22T00:00Z",
       "team": "PHI",
       "opp": "CHA",
       "side": "away",
       "tier": "8+",
       "pModel": 0.6232,
       "pFeed": null,
       "pMarket": 0.5304,
       "edge": 0.0928,
       "odds": -124,
       "close": -124,
       "pClose": 0.5304,
       "hours": 1,
       "source": "backfill",
       "hit": false
      },
      {
       "date": "2026-12-21",
       "gameId": "401910160",
       "matchup": "NY @ CLE",
       "tip": "2026-12-22T00:00Z",
       "team": "NY",
       "opp": "CLE",
       "side": "away",
       "tier": "5–8",
       "pModel": 0.4951,
       "pFeed": null,
       "pMarket": 0.4402,
       "edge": 0.0549,
       "odds": 118,
       "close": 118,
       "pClose": 0.4402,
       "hours": 1,
       "source": "backfill",
       "hit": false
      }
     ],
     "pModel": 0.3085,
     "pMarket": 0.2335,
     "odds": 294,
     "close": 294,
     "hit": false
    }
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-12-21",
     "gameId": "401910159",
     "team": "PHI",
     "side": "away",
     "odds": -124,
     "close": -124,
     "hit": false
    },
    {
     "date": "2026-12-21",
     "gameId": "401910160",
     "team": "CLE",
     "side": "home",
     "odds": -140,
     "close": -140,
     "hit": true
    },
    {
     "date": "2026-12-21",
     "gameId": "401910163",
     "team": "MIA",
     "side": "home",
     "odds": -281,
     "close": -281,
     "hit": true
    },
    {
     "date": "2026-12-21",
     "gameId": "401910165",
     "team": "MEM",
     "side": "away",
     "odds": -169,
     "close": -169,
     "hit": true
    }
   ]
  },
  {
   "date": "2026-12-26",
   "recordedAt": "2026-12-26T17:00:00.000Z",
   "method": "replay-auto",
   "note": "The daily record did not run before tip. Rebuilt by backfill-day.js on 2026-12-27: the replay-9 prediction for the 8 missed games with the injury report 60+ minutes before tip, priced at DraftKings' close; tickets over those games only (pitch-1 and pitch-2 not rebuilt).",
   "pitch1": [],
   "pitch2": null,
   "pitch3": {
    "legs": [
     {
      "date": "2026-12-26",
      "gameId": "401910188",
      "matchup": "CHA @ ATL",
      "tip": "2026-12-26T20:30Z",
      "team": "ATL",
      "opp": "CHA",
      "side": "home",
      "tier": "5–8",
      "pModel": 0.71,
      "pFeed": null,
      "pMarket": 0.6568,
      "edge": 0.0532,
      "odds": -216,
      "close": -216,
      "pClose": 0.6568,
      "hours": 3.5,
      "source": "backfill",
      "hit": false
     }
    ],
    "pair": null
   },
   "pitch4": {
    "calls": [],
    "shadow": []
   },
   "flat": [
    {
     "date": "2026-12-26",
     "gameId": "401910187",
     "team": "POR",
     "side": "away",
     "odds": -296,
     "close": -296,
     "hit": false
    },
    {
     "date": "2026-12-26",
     "gameId": "401910188",
     "team": "ATL",
     "side": "home",
     "odds": -216,
     "close": -216,
     "hit": false
    },
    {
     "date": "2026-12-26",
     "gameId": "401910189",
     "team": "IND",
     "side": "away",
     "odds": -130,
     "close": -130,
     "hit": true
    },
    {
     "date": "2026-12-26",
     "gameId": "401910190",
     "team": "BKN",
     "side": "home",
     "odds": -141,
     "close": -141,
     "hit": true
    },
    {
     "date": "2026-12-26",
     "gameId": "401910191",
     "team": "ORL",
     "side": "home",
     "odds": -178,
     "close": -178,
     "hit": true
    },
    {
     "date": "2026-12-26",
     "gameId": "401910192",
     "team": "DET",
     "side": "away",
     "odds": -186,
     "close": -186,
     "hit": true
    },
    {
     "date": "2026-12-26",
     "gameId": "401910193",
     "team": "DAL",
     "side": "home",
     "odds": -146,
     "close": -146,
     "hit": true
    }
   ]
  }
 ],
 "summary": {
  "floor": {
   "n": 9,
   "won": 8
  },
  "edge": {
   "n": 2,
   "won": 2,
   "units": 2.58
  },
  "favourites": {
   "n": 9,
   "won": 3,
   "units": -3.13
  },
  "pitch3Straights": {
   "n": 31,
   "won": 21,
   "open": 0,
   "beWins": 16.92,
   "z": 1.53,
   "staked": 775,
   "profit": 253.05,
   "margin": 0.3265
  },
  "pitch3Pairs": {
   "n": 8,
   "won": 4,
   "open": 0,
   "beWins": 2.41,
   "z": 1.26,
   "staked": 200,
   "profit": 195.83,
   "margin": 0.9792
  },
  "flat": {
   "n": 90,
   "won": 52,
   "open": 0,
   "beWins": 56.16,
   "z": -0.91,
   "staked": 2250,
   "profit": -186.52,
   "margin": -0.0829
  }
 }
};
