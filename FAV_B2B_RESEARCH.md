# fav-b2b-1 — do heavy favourites on a back-to-back lose more than their price says?

Written 2026-12-01, before any of the numbers below were computed. The code (`research-fav-b2b.js`)
is written after this file. The definitions and the bar below don't change after the first run;
a different definition is fav-b2b-2.

## Why

The user wants to find the nights a heavy favourite loses. Heavy favourites lose about as often as
their prices say: in our recorded 2026-27 games, 70%+ favourites lost 10 of 55, against 12.0
expected. The live model picked none of those 10. The one hint: both recorded heavy favourites on
the second night of a back-to-back lost (0.5 expected), and the Spurs lost at Milwaukee on Nov 30
on a back-to-back (not recorded). The team-specific back-to-back split (`b2b-1`) is the only
feature that has beaten the close on history.

This test uses no model. It asks whether the closing price under-rates the back-to-back for heavy
favourites. That's a question about the market and basketball, so history can answer it even
though our model's history is poor.

**Already tested nearby:** situ-1 included "back-to-back, big favourite (7+ points)" against the
spread on 2023-26, and it wasn't one of the consistent pockets. This test differs in three ways: it
uses the moneyline (does the underdog win, not the cover), favourites at 70%+, and 11 seasons.

## Definitions

- **Games:** regular-season games with a closing moneyline. The closes are the same as upset-1h's:
  - 2015-21: the median across the listed books; the no-vig probability is the median of each
    book's no-vig probability, and the price is the median decimal price;
  - 2021-23: DraftKings' close (else its listed line);
  - 2023-26: DraftKings' close, else ESPN BET's;
  - 2026-27 (Oct 20 – Nov 30): DraftKings' close from ESPN's odds endpoint.
- **Heavy favourite:** no-vig closing probability ≥ 0.70.
- **Back-to-back:** the favourite played a regular-season game on the previous calendar day (the
  date ESPN lists the game on). Every regular-season game counts for this, priced or not.
- **Expected underdog wins:** the sum of (1 − the favourite's no-vig probability).
- **z:** (underdog wins − expected) / √Σ p(1 − p).
- **Return:** $1 on the underdog at its closing price (with the vig), every game.

## The decision (history, 2015-16 … 2025-26)

**Q1, heavy favourite on a back-to-back:** PASS needs all three:
1. z ≥ 2;
2. a positive return at the close;
3. underdogs above expectation in at least 7 of the 11 seasons.

Anything less is FAIL.

## Described, not decided

- **Q2:** heavy favourites on a back-to-back whose opponent is rested (not on a back-to-back).
- **Q3, the control:** heavy favourites not on a back-to-back. Same table.
- **Q4:** bands 70–80% and 80%+.
- **Q5, this season (2026-27, every game to Nov 30):** the same table. It's too small to decide
  anything, so it's described only.
- **Checks:**
  - back-to-backs per team-season against the league's known range (about 12–22);
  - the expected count against the sum of prices;
  - a second implementation written separately must match every count.

## What follows

- **PASS:** a frozen live tracker (underdog at its price whenever a 70%+ favourite is on a
  back-to-back), judged on results like pitch-4.
- **FAIL:** the back-to-back is priced for heavy favourites, and the idea is closed unless new data
  says otherwise.

## Results (run 2026-12-01; everything above was written before the run)

**Decision Q1: FAIL.**
- **History, 2015-26:** underdogs against a heavy favourite on a back-to-back won 144 of 687,
  against 145.5 expected.
  - z −0.14; return at the close −6.6%; above expectation in 4 of 11 seasons.
- **Win rate:** 21.0%, against 21.2% expected. Breaking even at these prices needs 22.0%.
- **95% range for the underdogs' excess:** −3.2 to +2.8 points. Any real effect is small enough to
  sit inside the vig.

| Slice, 2015-26 | Underdogs won | Expected | z | Return at the close |
|---|---|---|---|---|
| Q1 favourite on a back-to-back | 144/687 | 145.5 | −0.14 | −6.6% |
| Q2 … and the underdog rested | 87/415 | 88.5 | −0.19 | −4.9% |
| … underdog also on a back-to-back | 57/272 | 56.9 | +0.01 | −9.2% |
| Q3 control: favourite not on a back-to-back | 949/4,700 | 949.0 | −0.00 | −4.2% |
| Q4 favourite on a back-to-back, 70–80% | 105/405 | 103.4 | +0.18 | −1.7% |
| … 80%+ | 39/282 | 42.0 | −0.51 | −13.7% |
| … favourite on the road | 54/229 | 51.0 | +0.49 | +0.2% |
| … favourite at home | 90/458 | 94.5 | −0.52 | −10.0% |
| All heavy favourites | 1,093/5,387 | 1,094.5 | −0.05 | −4.5% |

By season (Q1): 17/84, 11/53, 12/58, 8/52, 9/39, 15/64, 16/54, 9/44, 10/73, 21/84, 16/82. Above
expectation in 2015-16, 2020-21, 2021-22 and 2024-25.

**Q5, this season (2026-27 to Nov 30, described only):**
- **On a back-to-back:** underdogs won 4 of 12, against 2.6 expected (return +37.3%). The four
  upsets were all from Nov 16 on: ORL at BOS, UTAH at LAL, BOS at GS, SA at MIL.
- **Not on a back-to-back:** 20 of 108, against 23.2 expected.
- **How surprising 4 of 12 is:** given the prices, 4 or more upsets happens about 26% of the time.
  On history, 25% of 12-game stretches within a season had 4 or more.
- **Verdict:** a normal run, not a signal.

**Checks:**
- **Back-to-backs per team-season:** 17.8, 16.4, 14.4, 13.3, 10.6 (bubble season), 15.2, 14.1,
  13.4, 14.1, 15.0 and 14.7, all in the expected range.
- **Fix after the first run:** All-Star games are in the 2021-26 box cache (LEB, GIA, EAST, CHK, STARS
  and others). One is priced at 78%, so games with a team that has fewer than 10 games that season
  are now dropped. That removed 1 heavy-favourite row and changed no decision.
- **Second implementation:** written separately (favb2b-check.js), reading the raw ESPN files
  directly and taking back-to-backs from each team's sorted dates. It matched all 5,507
  heavy-favourite rows, with no mismatches in back-to-back flags, results or prices.
- **This season's back-to-backs, checked by hand:**
  - BOS played DAL on 11-15 before ORL on 11-16, and played at SAC on 11-21 before GS on 11-22;
  - LAL played CHA on 11-17 before UTAH on 11-18;
  - SA played BOS on 11-29 before MIL on 11-30.
- **Price check:** SA at MIL closed −351/+281, a no-vig 74.8%, which matches the table.

**What follows:** no tracker. The closing price already accounts for a heavy favourite's
back-to-back, on 11 seasons and in every slice. This season's 4 of 12 is the kind of run that
shows up a quarter of the time.
