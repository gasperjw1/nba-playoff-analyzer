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

## Results (run 2026-12-02, after the pre-registration commit 10cdbbc)

`node research-age-level.js` — both judges scored once. **FAIL.**

| | n | slope (pts per year of age gap) | t |
|---|---|---|---|
| Judge 1 · 2024-26 | 2,188 | −0.223 ± 0.119 | **−1.88** (≤ −1.5 ✓) |
| Judge 2 · 2015-21 | 5,808 | −0.010 ± 0.071 | **−0.14** (fails) |
| train · 2021-24 (seen, judges nothing) | 3,308 | −0.225 ± 0.084 | −2.70 |

**Verdict: FAIL** — judge 2 is flat, so the pass rule (both at t ≤ −1.5) fails.

**What the split says:** the effect replicates almost exactly on 2024-26 (−0.223 vs the training
−0.225) and does not exist at all in 2015-21 (six seasons, each |t| ≤ 1.44, mixed signs). Two
readings, not distinguishable from here:
1. A real post-2021 phenomenon (the league got younger and more development-driven; or the market's
   age handling changed), in which case 2021-26 is one 5-season sample with no unseen history left
   to confirm it — the same dead end as upset-1h's live-only remainder.
2. The ~1-in-20 fluke that 153 looks are expected to produce a few of.

**Even where the slope is real it is not money.** Picks translation (younger side when |dAge| ≥ 2,
against the closing moneyline): 2024-26 z 0.73, 2015-21 z −0.66, train z 0.36. At −0.22 pts per
year, a typical 2.5-year gap is ≈ 0.55 points ≈ 2% of win probability — inside the vig everywhere.

**Robustness on the pooled judges:** top-8 age t −0.58, aging-curve t +0.92, with market-margin
control t −1.29, drop-1%-outliers t −1.17 — everything shrinks toward 0 once 2015-21 is in the
pool. Linearity: the younger-side residual rises 0.24 → 0.30 → 0.41 through |dAge| 2–3 then falls
to 0.12 above 3 — not the monotone shape a clean mispricing would show.

**Disposition:** B4 is closed in both forms (progressive and level). No shadow, no tracker. If a
third form is ever worth a look it must name a mechanism that explains why 2021-26 differs from
2015-21, before looking at anything.
