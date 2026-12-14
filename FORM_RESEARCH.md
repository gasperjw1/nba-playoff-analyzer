# Preseason rating vs this season, late in the season — research `form-1` (pre-registered 2026-12-14)

Written before any number below the "Results" heading was computed. Code: `research-form.js`,
written after this file. The file's SHA-256 at registration is recorded with the results.

## Why

The user's goal is to be different from the market and right. Live, our picks against the market
win more than their price says (16 of 28 against 12.5 expected, live and backfill, 2026-12-14), but
the disagreements driven by this season's results ("current") run only at price (3 of 6 against 2.7).

The form question has history:

- **engine-close-1 (2021-26), Q3, decided:** the form piece is priced (+0.07 ± 0.04, t 1.67, no pass).
  The preseason piece is priced too (−0.13 ± 0.09, t −1.56, no pass).
- **engine-close-1, Q3 by window, described only:** in games 21+ the preseason coefficient is
  **−0.42 ± 0.17**. Late in the season the close leans on preseason ratings less than the engine does.
  That would make some of our late-season disagreements come from holding on to last season too long.
- **engine-close-2 (2015-21)** scored only games 0–5 and overall slopes. The piece split was never
  run on 2015-21, so those six seasons are unseen for this question.

Every team has played 23+ games as of 2026-12-14, so from now on every live game is in the games-21+
window.

## Data

- The engine walk (`research-season-update.js`, cached as `.cache/engine-walk.json`), the
  point-in-time core: opening-night prior, this season's form with w = g / (g + 20), home court
  2.0, rest. Unchanged since engine-close-1.
- The close: the median-of-books closing spread for 2015-16 … 2020-21, exactly as engine-close-2
  built it (`earlyGames()` in `research-engine-close.js`), and the DraftKings close for 2021-26 as
  engine-close-1 built it (`espnGames()`).
- Rows are joined with `rowsFor()` from `research-engine-close.js`, unchanged.
- **The window:** games where both teams have played more than 20 games (`gMin > 20`), as in
  engine-close-1.

## The question (one decision)

On **2015-16 … 2020-21, games 21+,** regress

    resid = actual home margin − close home margin

on the three pieces (home minus away), with an intercept:

- **prior:** (1 − w) × the opening-night rating;
- **form:** w × this season's margin per game;
- **rest:** the rest terms.

**PASS** if the prior coefficient is **below 0 with t ≤ −2** pooled over the six seasons, **and
negative in at least 4 of the 6** seasons fitted alone.

A pass says the close leans on preseason ratings less than the engine does once teams have played
20+ games, on seasons this question has never seen. A fail closes the lead: the engine's
preseason/form balance is as priced, and form-driven disagreements stay as they are.

False passes: one decision with a one-sided t ≤ −2 plus the season count; the chance noise passes is
under 2.5%.

## Described, not decided

- The form and rest coefficients on 2015-21 games 21+.
- The prior coefficient in games 6–20 on 2015-21.
- **b10:** the prior coefficient on games 21+ pooled over all ten seasons (2015-26), with its
  standard error. This is the number a shadow would use.
- Each season's prior coefficient, 2015-26.
- On the ten seasons' games 21+, in sample: Brier score and mean squared margin error against the
  close of the engine and of the engine with b10 × prior added.
- On this season's live ledger rows (recorded before tip, `trust.comps.prior` present), how many
  winner picks the shadow would flip. Described only: these rows have been seen.

## What a pass leads to: shadow `form-1`, never an engine edit

Frozen at the moment the result is read:

- **b = b10,** rounded to 2 decimals.
- **For every live ledger row from 2026-12-15 on** that has `trust.comps.prior`:
  - our margin m = 12.5 × Φ⁻¹(p), where p is `pOursReport` (else `pOurs`);
  - shadow margin m′ = m + b × `trust.comps.prior`;
  - pShadow = Φ(m′ / 12.5).
- The live `prior` piece is last season's rating only. The walk's prior also holds roster changes
  and aging (`change` and `aging` in the live split), so the shadow touches less than the walk did.
  That is a known mismatch, fixed in advance, not tuned later.
- **Judged against the DraftKings close,** like b2b-1:
  - Brier score, shadow minus ours, on the same games;
  - where the shadow and ours pick different winners: wins against the close's expected wins.
- **First read at 150 games; retire check at 400.** No tracker or ticket uses it before it holds
  live.

A fail leads to nothing new: the lead is closed and recorded here.

None of this is betting advice.

## Results

Run 2026-12-14, after the specification above was written. The file's SHA-256 at registration (up
to and including the "Results" heading, before this section) was
`909789c9f2953b05b889af9c2662cc1d9f1157476010b60fdf5810662ad2dba2`, recorded at 2:28 PM ET. It was
not committed before the run; the hash is the record.

`node research-form.js`: 6,988 rows on 2015-21, of which 5,061 are in games 21+. 4 walk games
didn't join; 67 games had no usable close (48 with too few books, 19 with a spread that
contradicts the moneyline).

**Checked before the decision** (`node research-form.js --check`):
- the pieces rebuild the walk's prediction (largest error 0.002, from rounding);
- a planted −0.4 on the prior comes back exactly −0.400;
- engine-close-1's described number is reproduced: 2021-26 games 21+, prior −0.42 ± 0.17.
- **Disclosure:** the planted-signal line printed the 2015-21 coefficient (+0.106) as its starting
  point, before the decision run. The rule was already fixed, so it changed nothing.

| Decision | Result |
|---|---|
| prior coefficient, 2015-21, games 21+ | **+0.106 ± 0.174** (t 0.61); by season +0.85, +0.80, −0.26, +0.82, −0.52, −0.56 |
| below 0 with t ≤ −2 | ✗ |
| negative in at least 4 of 6 seasons | ✗ (3) |

**FAIL.** On the six unseen seasons, the close does not lean on preseason ratings less than the
engine does late in the season. The 2021-26 number (−0.42) doesn't carry back.

**Described:**
- **2015-21 games 21+:** form −0.072 ± 0.052, rest −0.048 ± 0.167.
- **2015-21 games 6–20:** prior +0.039 ± 0.153, form −0.002 ± 0.137.
- **b10, games 21+, all ten seasons (9,584 games):** prior −0.205 ± 0.120 (t −1.71), form
  +0.032 ± 0.036.
- **By season, games 21+:** the five seasons since 2021 are negative in 4 of 5 (−0.53, −0.24,
  +0.81, −0.33, −1.06). The six before are split (3 of 6). If anything is there, it's a post-2021
  pattern with no unseen seasons left to confirm it, the same shape as age-level-1.
- **In sample, games 21+ 2015-26, engine + (−0.21 × prior):**
  - squared margin error 181.84 against the engine's 181.98 (the close 169.03);
  - Brier 0.2133 for both (the close 0.2034);
  - it flips 98 of 9,584 winner picks, and the shadow's side won 49 of them.
- **This season's live rows (146 with the split):** the shadow would flip 2 winner picks; 1 won.

## Conclusion

- **The lead is closed.** Late in the season, the engine's balance between last season's rating and
  this season's results is as priced. No shadow is started.
- **Even if it had passed, it would barely matter:** shifting the balance by the ten-season estimate
  changes about 1% of winner picks and nothing in the Brier score.
- **What this means for being different from the market:** our form-driven disagreements don't
  come from weighting last season wrongly. Reweighting the team-level core can't create upset
  calls the market misses: engine-close-1, engine-close-2 and now form-1 all say the close already
  has it. The live disagreements that have beaten their price come from the roster and injury
  pieces (missing players, 4 of 6 against 2.7 expected), which is where any further work belongs.

None of this is betting advice.
