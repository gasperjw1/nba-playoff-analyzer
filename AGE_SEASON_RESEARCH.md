# Rotation age over the season — spec `age-season-1` (pre-registered 2026-12-02)

BASKETBALL_PLAN.md question **B4**, run to the MODEL_AUDIT.md section-4 standard. Committed before
any number below the Results heading is computed. A change to anything above Results becomes
`age-season-2`.

## Question

Young rotations improve from November to April (development, minutes settling); old rotations
carry accumulating wear and get managed. Market ratings are a running average of results and lag
both drifts. If true, the *age difference* between the teams predicts the residual against the
close more and more as the season progresses: an older team beats the close early (its rating
still underweights last year's level) and falls short of it late.

**Mechanism (why the market would miss it):** books price off current-form ratings plus injury
news. A systematic within-season drift tied to roster age is a slow signal that a results-average
only picks up after it has happened. (This is distinct from engine-close-2's finding that *our
engine* falls behind the close over the season — that is about the engine's information decaying,
not about age.)

**Prior: low-medium** (the plan's own rating). Honest expectation after ~151 questions: FAIL.

## Data (all cached, no fetches, Odds API key cleared)

Identical loaders to depth-b2b-1 (`research-depth-b2b.js` conventions):
- Boxes with minutes: `.cache/espn-nba/old` + `hist` (2021-26), `early-box` (2015-21), NBA-30
  teams, 5+ players and 200+ minutes a side.
- Closes: `research-engine-close.js` `espnGames()` / `earlyGames()`.
  Target: `resid = actual home margin − (−spreadHome)`.
- Ages: Basketball-Reference advanced tables for the season itself (`loadSeason(Y).players[].age`
  — age on Feb 1, B-Ref convention), matched by injury-close-1's name rule. An unmatched player
  takes the league mean age of that season's matched minutes.

## Feature (frozen)

Walk-forward; only games strictly before the date enter a team's state.

1. **Rotation age** `A(team, date)` = minutes-weighted mean age over every player with minutes for
   the team this season to date (weights = total minutes to date). Defined when the team has
   **≥ 8 prior games**; games where either team has fewer are skipped.
2. **Season progress** `s` = days since the season's first game (in the box set) / 170, capped at
   1; centred as `s* = s − 0.5`.
3. **Age gap** `dAge = A(home) − A(away)`.
4. **Regression:** OLS `resid ~ 1 + dAge + dAge·s*` on all games with a closing spread and both
   teams ≥ 8 prior games. The judged number is the slope on the interaction `dAge·s*`.

**Predicted sign: negative.** The older team does worse against the close later in the season.

## Pass rule

- **Build, 2021-22 … 2023-24 pooled:** interaction slope < 0 with t ≤ −2.
- **Judge, 2024-25 … 2025-26 pooled (scored once, only if the build passes):** same sign, t ≤ −1.
- **If both pass:** re-scored once on 2015-16 … 2020-21: same sign, t ≤ −1.
- Anything less is **FAIL**. A significant slope of the wrong sign is reported, not passed.

## Power, stated before looking

Build ≈ 3 × 1,050 rows (all games with closes, minus each team's first 8). sd(resid) ≈ 12.5.
sd(dAge) ≈ 1.8 years and sd(s*) ≈ 0.27 give sd(dAge·s*) ≈ 0.5, so the interaction's standard error
is ≈ 12.5 / (√3,150 × 0.5) ≈ 0.45: t ≤ −2 needs ≈ 0.9 points per (year × half-season) — a team two
years older losing ≈ 1.8 points more against the close in April than in November. That is a big
drift; power is good only if the market lags age badly. A FAIL is the expected result.

## Reported beside the verdict (descriptive, not part of it)

- The main-effect slope on `dAge` (an *overall* age mispricing, not predicted).
- Per-season interaction slopes.
- Robustness (direction only): top-8 players by minutes instead of all; age replaced by the
  engine's fitted aging curve (`seasonAgeCurve`, aging-fit.js) applied to each player's age —
  expected-change-weighted rather than linear; `s` from calendar days replaced by the team's games
  played / 82.
- Coverage: rows per season, age match rate by minutes, sd of dAge and of the interaction.

## The look is counted

Roughly question 152 against the close; the base rate is one real pass in ~150.

## Results

(To be filled after the pre-registration commit.)
