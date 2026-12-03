# Does the market overrate old rotations? — spec `age-level-1` (pre-registered 2026-12-02)

Provenance, disclosed in full: this question came out of `age-season-1`'s **descriptive** output
(AGE_SEASON_RESEARCH.md). On the 2021-24 build seasons, the main effect of the rotation-age gap on
the residual against the close was −0.23 ± 0.09 points per year (t −2.68), negative in each of the
three seasons, with the engine's aging-curve variant agreeing from the other side (t +2.80). That
number was *looked at*, so 2021-24 can never judge this question. This spec freezes the question
and scores it only on seasons the feature has never been scored on: 2024-26 and 2015-21.
Committed before either is computed. Roughly question 153 against the close; a change above
Results becomes `age-level-2`.

## Question

The team with the older rotation does worse against the closing line — uniformly, about a quarter
of a point per year of minutes-weighted age gap — because the market prices last season's results
and this season's news, and a roster's age-driven decline (or a young roster's improvement) sits
in neither until it has already shown up in results.

**Mechanism (why the market would miss it):** ratings built on results are a trailing average;
age predicts the *direction of drift* of true strength. Recreational money also favours famous
veteran rosters, which shades popular sides the same way. The engine's own aging term
(aging-fit.js, built Nov 2 from 330 team-seasons) models exactly this season-over-season decline,
so a pass would mean the engine carries a piece of information the close does not — which
engine-close-1/2 could not see because the engine's other parts drown it.

## Data and feature

Identical to `age-season-1` (AGE_SEASON_RESEARCH.md): same loaders, same boxes, same closes, same
matching, same walk-forward rotation age (minutes-weighted mean B-Ref age over all players with
minutes for the team season-to-date, both teams ≥ 8 prior games).

**Regression:** OLS `resid ~ 1 + dAge` where `dAge = A(home) − A(away)`. The judged number is the
slope on `dAge`. **Predicted sign: negative.**

## Pass rule

Treating 2021-24 as the (already-seen) training estimate:

- **Judge 1, 2024-25 … 2025-26 pooled, scored once:** slope < 0 with **t ≤ −1.5**.
- **Judge 2, 2015-16 … 2020-21 pooled, scored once:** slope < 0 with **t ≤ −1.5**.
- **PASS requires both.** Anything less is FAIL. A pass means a live shadow (a `*-shadow`
  recorded on ledger rows like b2b-1), never an engine change or a bet before the shadow holds.

Both bars at −1.5 rather than −1 because the hypothesis was data-dredged from a descriptive;
two independent same-sign confirmations at t ≤ −1.5 are jointly stricter than one fresh t ≤ −2.

## Power, stated before looking

If the true slope is the training estimate (−0.23):
- 2024-26: ≈ 2,200 rows, sd(dAge) ≈ 2.7 → se ≈ 0.098, E[t] ≈ −2.3, P(t ≤ −1.5) ≈ 0.8.
- 2015-21: ≈ 5,000–6,000 rows with closes → se ≈ 0.06–0.07, E[t] ≈ −3.3 if the effect is
  era-stable; an era-specific effect fails here, which is what the second judge is for.
- Joint power ≈ 0.7 if real and stable. A FAIL on 2015-21 alone would say "recent league only" —
  reported as such, but still FAIL.

## Reported beside the verdict (descriptive, not part of it)

- Per-season slopes in both judge eras.
- Robustness (direction only): top-8 rotation age; the aging-curve variant (predicted +);
  controlling for the closing spread; controlling for back-to-back flags (M from depth-b2b-1);
  dropping the 1% largest |resid|.
- Translation to picks: on games where |dAge| ≥ 2 years, the younger side's record against the
  closing moneyline's no-vig probability (win rate vs expected, z) — the number a bet would need.
- Whether the effect concentrates in high-|dAge| games or is linear.

## Results

(To be filled after the pre-registration commit.)
