# var-1 — do underdogs in high-variance games win more than their moneyline says? (B1)

Written 2026-12-02, before any of the numbers below were computed. The code (`research-variance.js`)
is written after this file. The definitions and the bar below don't change after the first run; a
different definition is var-2.

## Why

The user wants to predict winners, including upsets, using information the market doesn't use.
`BASKETBALL_PLAN.md` question B1 ("live by the three") is the highest-rated idea never tested:
- a book that turns a spread into a moneyline with one fixed spread of outcomes;
- but a game between two teams that shoot a lot of threes swings more;
- so the underdog's moneyline would be too long in those games and too short in low-three games.

## What was already tested (and what that predicts)

coinflip-1 (`COINFLIP_RESEARCH.md`, 2026-11-16) already scored half of B1's premise on the same
games: does the mean three-point attempt rate (V1) or pace (V2) predict the size of the miss
against the closing spread? Neither passed:
- V1, train t 1.70, holdout t 0.36;
- V2, train t 0.61, holdout t −0.55;
- by quintile of V1, the sd of the miss rose only from 12.87 to 13.88 points.

**What that predicts for this study:**
- A 1-point wider spread of outcomes moves a typical underdog (6 points back) by under 1 percentage point.
- This test can only see about 3+ points:
  - about 690 top-quintile games in the train seasons, so one standard error is about 1.7 points;
  - about 460 in the holdout, so about 2.0.
- **A FAIL is the expected result even if the mechanism is real.** A PASS would mean the books
  under-price these underdogs far more than the swing sizes suggest.

The study is still worth running because it is cheap and it answers the user's question
directly (underdogs winning, not spread misses). It also adds one new, prices-only check (M1): do
the books already widen their own implied spread of outcomes when both teams take a lot of threes?

**By construction, this can rarely change a predicted winner:** it moves underdog chances by a point
or two, almost never past 50%. A pass would flag games where an upset is likelier than the price
says, not pick upsets.

## Data

- **Games:** 2021-22 to 2025-26 regular seasons, the same games and closes as coinflip-1
  (`research-coinflip.js` `build()`):
  - ESPN team box lines;
  - DraftKings' listed line (2021-23), DraftKings' close else ESPN BET's (2023-26);
  - lines whose spread contradicts the moneyline are dropped;
  - both teams need 5+ prior games that season.
- **Point in time:** every feature uses only the team's games before tonight that season.
- **Train:** 2021-22 to 2023-24. **Holdout:** 2024-25 and 2025-26.
- **Not included:**
  - 2015-21, which has scores and lines but no box lines, so no three-point rates;
  - 2026-27, which has no box-line cache.

## Definitions

- **X (three-point rate):** the mean of the two teams' season-to-date 3PA / FGA. This is
  coinflip-1's V1, unchanged.
- **Quintiles of X:** cut points from the train seasons only, applied to every season.
- **Underdog:** the side whose no-vig closing moneyline probability is below 0.5. Games at exactly
  0.5 are dropped.
- **Expected underdog wins:** the sum of the underdogs' no-vig probabilities.
- **z:** (underdog wins − expected) / √Σ p(1 − p).
- **Book's implied spread of outcomes (σ):** for a game with |spread| ≥ 2 and a no-vig home
  probability p, σ = −spreadHome / Φ⁻¹(p). This is the normal sd that makes the spread and the
  moneyline agree. Games where the sign disagrees or σ falls outside 4–40 are dropped from M1 only.

## The decisions

- **Q1, top quintile of X:** underdogs win more than expected. PASS needs both:
  - train z ≥ 2;
  - holdout z ≥ 1.
- **Q2, bottom quintile of X:** underdogs win less than expected. PASS needs both:
  - train z ≤ −2;
  - holdout z ≤ −1.
- **M1, prices only:** the slope of the book's implied σ on X.
  - "Books already adjust" needs train t ≥ 2 and holdout t ≥ 1, positive.
  - M1 explains Q1 and Q2; it doesn't decide anything on its own.
- **False passes:** three decisions, so about a 5% chance that noise passes Q1 or Q2.

## Described, not decided

- Underdogs' wins against expected in every quintile, in each season.
- The realized sd of (margin − closing margin) by quintile, for comparison with the book's implied σ by quintile.
- Q1 by spread band: underdog by 1–5, 5.5–10 and 10.5+ points.
- The same tables with pace (coinflip-1's V2) in place of X.
- A return at the close for $1 on every top-quintile underdog, to set the size against the vig.
  The user cares about predicting winners, not bets, so this only describes the size.
- **Straight-up check:** in the top quintile, how often an underdog's chance moves past 50% if the
  realized σ replaces the book's implied σ. This is the "does it ever change a pick" number.

## Checks

- Game counts and the mean of X against coinflip-1's (5,728 games; V1 is the same feature).
- A second implementation, written separately from the raw files, must match every decision count.
- One game rebuilt by hand: X, the underdog, its no-vig probability and the book's σ.

## What follows

- **PASS (Q1 or Q2):**
  - a frozen shadow flag on ledger rows (high-variance underdog);
  - judged live on results against the close, like b2b-1;
  - never an engine change before it holds live.
- **FAIL:** B1 is closed. The books' moneylines already price the swing in high-three games, or the
  swing is too small to matter, and M1 says which.

## Results (run 2026-12-02; everything above was written before the run)

**Decisions: Q1 FAIL, Q2 FAIL.** M1 found the books do not widen their implied spread of outcomes in high-three games.

`node research-variance.js`: 5,682 games (train 3,417, holdout 2,265). coinflip-1 had 5,728; the 46
fewer are games whose no-vig line was exactly 50/50, which have no underdog. The train-season cut
points for X are 0.3698 / 0.3844 / 0.3997 / 0.4178.

| Decision | Train | Holdout | Result |
|---|---|---|---|
| Q1: top-quintile underdogs win more than expected | 202/684 vs 211.1, z −0.77 | 353/1,145 vs 343.4, z +0.64 | FAIL |
| Q2: bottom-quintile underdogs win less than expected | 212/683 vs 226.6, z −1.22 | 37/96 vs 30.2, z +1.53 | FAIL |
| M1: the book's implied σ rises with X | −0.14 pts per sd, t −2.97 | −0.14, t −2.78 | No (if anything it narrows) |

**What the numbers say:**
- **High-three games swing a little more, but mostly because low-three games swing less.**
  - The realized sd of the miss is 12.73 ± 0.32 in the bottom quintile and 13.89 ± 0.23 in the
    top (corrected in the second round of checks below).
  - Within each season, only the bottom quintile is tighter: 12.85 against 13.46–13.69 for the
    other four.
- **The books don't widen their moneylines for it.** Their implied σ is about 13.2 in every
  quintile.
- **Underdogs win as often as priced, within noise.**
  - Top quintile, all seasons: 555 of 1,829 against 554.4 expected (z +0.03).
  - That is the size the pre-registration predicted. Swapping in the top quintile's realized sd
    moves underdog chances by about 1.0 point on average.
  - "0 of 1,674 pushed past 50%" (the script's straight-up check) is true by the maths, not a
    finding. Under a normal spread of outcomes, a team getting points stays below 50% whatever
    the σ (see the second round of checks).
- **No season, spread band or pace quintile stands out.** The largest |z| is 1.6, in the 2023-24
  bottom quintile.

**Described after the run (not pre-registered):**
- **The league's three-point rate rose over these seasons.** So the train cut points put half the
  holdout in the top quintile and only 96 games in the bottom.
- **Quintiles within each season** answer that: top-quintile underdogs 334/1,138 against 345.2
  (z −0.74), bottom 348/1,134 against 370.0 (z −1.43). No pattern either way.
- **M1 by season:**

  | Season | t | Book |
  |---|---|---|
  | 2021-22 | −3.55 | DraftKings |
  | 2022-23 | −2.23 | DraftKings |
  | 2023-24 | +1.10 | DraftKings |
  | 2024-25 | −3.57 | ESPN BET |
  | 2025-26 | 0.00 | mostly DraftKings |

  The books never significantly widen the moneyline in high-three games. The one positive season
  (2023-24, t +1.10) is noise, and three seasons narrow it slightly.

**Checks:**
- **Second implementation:** written separately (scratch `var1-check.js`) from the raw ESPN team and odds files, with no research-*.js code.
  - It matched all 5,682 rows: no rows missing on either side, and no mismatches in X, the underdog's probability, the result or the season.
  - It reproduced the decision tallies exactly.
- **M1:** recomputed in Python with the closed-form slope: −0.136 (t −2.97) and −0.144 (t −2.78), matching.
- **One game by hand:** SA at DAL, 2024-11-16, −800 / +550, spread −13.5.
  - X 0.4321;
  - no-vig home 0.8525;
  - book σ = 13.5 / Φ⁻¹(0.8525) = 12.894.
  - All match the script.

## Conclusion

- **B1 is closed.**
  - Games between high-three teams swing slightly more than low-three games, and the books don't
    widen their moneylines for it.
  - The difference is worth about one point of underdog chance. That's too small to show in
    1,800 games: the strongest test leans the predicted way, z +1.2 then +0.6, far short of
    the bar.
  - It can't change a predicted winner.
- **For picking upsets, variance is a dead end.** A wider spread of outcomes makes every
  underdog a little likelier but, by the maths, never the favourite. Calling an upset needs a
  reason the underdog's *expected* margin is better than the line, not a wider spread.
- **No tracker.** BASKETBALL_PLAN.md's rule 3 (don't lay a big price against a five-out underdog)
  has no support from this.

## Second round of checks (2026-12-02, at the user's ask)

No decision changed. Two statements were too strong and are corrected above.

- **The 46 games coinflip-1 has and var-1 doesn't:** all 46 have a no-vig line of exactly 50/50,
  as stated.
- **The inverse-normal routine:** round-trips to within 4 × 10⁻⁸ across 1–99.5%.
- **M1's 4–40 trim:**
  - It dropped one game (σ above 40). No game had a sign clash or σ below 4.
  - Without the trim, holdout t is −1.69 instead of −2.78. That single game moves the holdout t,
    but not the conclusion.
- **M1 under other filters:**

  | Filter | Train t | Holdout t |
  |---|---|---|
  | \|spread\| ≥ 4 | −2.34 | −2.24 |
  | \|spread\| 2–10 | −2.12 | −0.61 |
  | Underdog's no-vig probability on X, within 1-point spread bins | −1.99 (−0.04 pts per sd) | −1.81 (−0.05 pts per sd) |

  The books never price high-three underdogs longer. Any narrowing is a few hundredths of a
  point, so "if anything it narrows" is real but negligible.
- **The "0 of 1,674 past 50%" check is a tautology.**
  - Every underdog by the moneyline is also getting points (no sign clashes; 4 pick'em spreads).
  - Under a normal model, Φ(−spread/σ) stays below 50% for any σ, so that line in the script
    can't come out any other way.
  - The conclusion (variance can't call an upset) still holds, as a property of the maths rather
    than a measured result.
- **A stronger test, described rather than decided:**
  - It uses every underdog, weighted by how much a wider σ would help it at its spread, against
    X. That's a score test with more power than the quintile split.
  - Train z +1.20, holdout z +0.62 (within-season centred: +1.23, +0.57).
  - Both lean the predicted way (high-three underdogs slightly beat their price) but nowhere near
    z 2. That matches a real effect of about a point that these seasons can't confirm.
- **The realized sd by quintile, with standard errors:** 12.73 ± 0.32, 13.23 ± 0.32, 13.38 ± 0.29,
  13.43 ± 0.28, 13.89 ± 0.23.
  - The top-to-bottom gap (1.2 ± 0.4) is partly the season mix. 2022-23 had the lowest three-point
    rate and the lowest sd (12.46), and the other seasons all ran 13.6–13.9.
  - Within seasons, only the bottom quintile is tighter (12.85 against 13.46–13.69 for the rest).
- **Decision tallies:** recomputed from the rows once more. They match (top 555/1,829 against
  554.4; bottom 249/779 against 256.9).

## The recent era (2026-12-02, at the user's ask; described, not decided)

The user's point: players are more skilled and the pace is higher now, so recent seasons should
count for more. Two notes on that:
- **2024-25 and 2025-26 were already var-1's holdout.** The only unseen data is this season.
- **2026-27 to Nov 30:** 225 games scored, from the cached ESPN summaries and DraftKings closes,
  with the same features (both teams 5+ prior games).

| Season | Three-point rate | Pace | Realized sd | Book σ (median) | Underdogs won (z) |
|---|---|---|---|---|---|
| 2021-22 | 0.402 | 101.3 | 13.60 | 13.02 | 366/1,140 vs 369.6 (−0.23) |
| 2022-23 | 0.388 | 102.6 | 12.46 | 13.20 | 387/1,138 vs 383.5 (+0.23) |
| 2023-24 | 0.392 | 102.3 | 13.61 | 13.14 | 346/1,139 vs 359.3 (−0.88) |
| 2024-25 | 0.422 | 102.2 | 13.62 | 13.16 | 336/1,129 vs 345.4 (−0.62) |
| 2025-26 | 0.415 | 103.1 | 13.90 | 13.48 | 344/1,136 vs 348.1 (−0.27) |
| 2026-27 | 0.429 | 102.6 | 13.68 | 13.54 | 75/225 vs 72.4 (+0.38) |

- **The game has changed.**
  - The three-point rate rose from about 0.39 to 0.43, and pace from about 101 to 103.
  - Games swing more: the realized sd is 13.6–13.9 in every season except 2022-23.
- **The books changed with it.** Their implied σ went from 13.0 to 13.5. On the same games
  (|spread| ≥ 2), the gap to the realized swing narrowed from +0.53 (2021-22) to +0.14
  (2025-26) and +0.11 (2026-27).
- **Underdogs won as priced in every season.**
- **Within the recent era (2024-27, quintiles within each season), high-three games aren't
  swingier.**
  - The middle quintiles swing most (14.3, 14.2), and the top quintile is 13.38.
  - Underdogs: Q1 z −0.71, Q2 −0.99, Q3 −0.15, Q4 +1.11, Q5 −0.35.
  - 2026-27's top quintile: 14 of 45 against 14.0 expected.
- **Reading:** the modern game produces more upsets in absolute terms, but the market prices
  that, and nothing in the recent seasons points to B1's mechanism. B1 stays closed.
