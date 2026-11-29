# Model upset calls — spec `pitch-4` (frozen 2026-11-29, judged from 2026-11-29)

A tracked rule, not a recommendation. Code: `js/season/pitch4.js` (`SEASON_PITCH4_SPEC`). This file is
never edited; a change becomes `pitch-5`. It never suggests a stake size.

## Why

After two nights where the model's outright upset calls won (Memphis, New Orleans, Chicago), the user
asked to revamp the selection:
- drop player props and the favourites parlay;
- bet only the games where our model makes the market's underdog the favourite;
- keep only calls **8+ points** off the market.

**What was known when this was frozen:**

| Upset calls, gap 8+ | Won | Market expected |
|---|---|---|
| Live model, recorded nights, this season | 4 of 4 since Nov 18 | — |
| Replay, last two weeks (Nov 15–28): at tip | 4 of 4 | 1.8 |
| Replay, last two weeks: morning and evening-before models | 7 of 8 | 3.5 |
| Replay, whole season to Nov 28: at tip | 7 of 11 | 4.8 |
| Replay, whole season: evening before | 13 of 19 | 8.0 |
| **Engine core, 11 past seasons (upset-1h)** | **493 of 1,235** | **499.1** |

The last row is a failed pre-registered test, `UPSET_HISTORY_RESEARCH.md`. Its core engine has no
game-day injuries or roster moves; this season's model has both. So the history says the ratings alone
find nothing, and this spec tests whether the injury-aware live model does.

**Caveats:**
- The 8+ cut and the two-week window were both chosen after the results were seen.
- The sample is under 20 calls.
- Expect noise for months.

## The rule

**From each night's ledger rows (recorded before tip by the daily run), for every game with valid
moneylines:**
- **The model:** `pOursReport` when present (the model with the official injury report), else `pOurs`. This is the number the Today page shows.
- **The market:** the recorded no-vig chance, `pMarket`.
- **An upset call:** the market's chance for a team is under 50%, the model's is over 50%, and the gap (model − market, for that team) is **at least 8 points**.
- **The bet:** $25 straight on that team, at the price the ledger recorded.
- **Calls are never skipped.**
  - AVOID-flagged calls are bet and tagged, so the record shows whether that rule helps or hurts.
  - Every other trust rule is recorded beside the call.

**The tracker price (display only):** when the hour-before odds pull ran, shop-2 shows the better of
FanDuel and DraftKings. The record counts the recorded price.

**The shadow:** the same rule on `pOursClean` (the engine on 2025-26 ratings, the replay-tested setup),
recorded beside the primary and never decided on. The morning model has no live record (morning-1 has
no rows), so it isn't part of this spec.

## Judged

1. **Against the market:** wins against Σ market chance, with z.
2. **At the price:** profit and return at $25 a call (recorded price), with its standard error.
3. **Line movement:** DraftKings' closing no-vig chance for the team, minus the recorded chance.
4. **Split by tag:** AVOID-flagged calls and the rest, shown apart.

**Read at 100 calls:**
- **Keep:** z ≥ 2 and profit above zero at the recorded prices.
- **Retire:** z ≤ 0.
- **In between:** keep logging to 200.

**Nothing is recommended before the read.**

---

## Erratum (2026-11-29, appended after the freeze; the rule is unchanged)

The first table's live row was incomplete.
- **Since Nov 18, the recorded nights are 3 of 3:** Philadelphia (Nov 18), Memphis and New Orleans (Nov 27). Chicago (Nov 28) came from the rebuilt night, which was never recorded.
- **The rule applied to every recorded night this season:** 6 of 11, against 4.7 expected; +$46.10 at the recorded prices (+16.8%).
  - Nov 4–7: 1 of 6 (Washington, Cleveland twice, Memphis and Portland lost; Brooklyn won).
  - Since: 5 of 5.
  - AVOID-flagged calls: 2 of 3.
  - The 2025-26-ratings shadow: 2 of 3.

These are seen data, like the rest of the table. The judged record starts on 2026-11-29.
