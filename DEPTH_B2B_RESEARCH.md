# Bench depth behind the back-to-back split — spec `depth-b2b-1` (pre-registered 2026-12-02)

BASKETBALL_PLAN.md question **B2**, run to the MODEL_AUDIT.md section-4 standard. Committed before
any number below the Results heading is computed. A change to anything above Results becomes
`depth-b2b-2`.

## Question

b2b-1 (the team back-to-back split, MATCHUP_RESEARCH.md Q3b) is the only feature out of ~150 that
has beaten the closing line. It is a label: *this team* plays worse on the second night. The claimed
cause here is the bench. A team whose rotation spots 6–10 are real NBA players loses little on a
back-to-back, because the coach can shift minutes down the roster at small cost; a top-heavy roster
bleeds. If true, bench depth interacted with the back-to-back flag predicts the residual against
the close, and it transfers to new seasons and new rosters the way an observed split cannot.

**Mechanism (why the market would miss it):** books apply a schedule penalty that is roughly
uniform (a point or so for the second night, adjusted for travel). A depth-conditioned penalty
requires modelling the roster below the stars, which injury-driven pricing does not do. fav-b2b-1
showed the market prices the *average* back-to-back correctly (144/687 vs 145.5 expected); this
asks whether it misses the *spread around* that average.

## Data (all cached, no fetches, Odds API key cleared)

- **Boxes with minutes:** `.cache/espn-nba/old` + `hist` (2021-22 … 2025-26), `early-box`
  (2015-16 … 2020-21), filtered exactly as absence-1: NBA-30 teams only, each team 5+ players and
  200+ minutes in the box.
- **Closes:** `research-engine-close.js` — `espnGames()` (DraftKings, ESPN BET fallback, 2021-26)
  and `earlyGames()` (median closing spread over 2+ books, 2015-21). Target:
  `resid = (home − away score) − (−spreadHome)`.
- **Player values:** Basketball-Reference advanced tables (`.cache/bref`), prior two seasons,
  exactly injury-close-1 / absence-1's profile: regressed BPM
  `(Σ bpm·mp·w + REPL·REGRESS) / (Σ mp·w + REGRESS)` with weights 1.0 / 0.5, `REPL = −2.0`,
  `REGRESS = 300`. ESPN→B-Ref matching by normalised name within team, then unique name league-wide
  (injury-close-1's rule). An unmatched player counts at `REPL`.

## Feature (frozen)

Walk-forward; for each team at each game date only games strictly before that date are used.

1. **Rotation order:** the team's players this season to date, ranked by total minutes for that
   team. Defined only when the team has **≥ 8 prior games** this season (else the game is skipped).
2. **Bench:** rotation spots **6–10** in that order.
3. **Bench value** `B(team, date)` = unweighted mean prior-BPM of those five players.
4. **Centring:** `B*(team, date) = B − mean of B over the 30 teams on that date` (each team at its
   latest rotation before the date; teams with < 8 games enter the mean at their current B so the
   mean is always over 30 teams — their own games are still skipped as features).
5. **Back-to-back:** the team played the previous calendar day in the same season (fav-b2b-1's
   `markB2b`).
6. **Feature** `F = b2bHome·B*home − b2bAway·B*away`; the control `M = b2bHome − b2bAway`
   (the uniform back-to-back effect). Games with `F = 0` and `M = 0` (neither team on a
   back-to-back) are excluded from the regression.

**Regression:** OLS `resid ~ 1 + M + F` on games with a closing spread and at least one team on a
back-to-back. The judged number is the slope on `F`.

**Predicted sign: positive.** A deeper bench (higher B*) on a back-to-back beats the close.

## Pass rule

- **Build, 2021-22 … 2023-24 pooled:** slope on `F` > 0 with t ≥ 2.
- **Judge, 2024-25 … 2025-26 pooled (scored once, only if the build passes):** same sign with
  t ≥ 1.
- **If both pass:** re-scored once on 2015-16 … 2020-21 (unused for this question): same sign,
  t ≥ 1.
- Anything less is **FAIL**. A significant negative slope is reported, not passed.

## Power, stated before looking

About 30% of games have a team on a back-to-back (b2b-1 spec). Build ≈ 3 × 1,100 games with closes
→ ≈ 1,000 regression rows. sd(resid) ≈ 12.5; if sd(F | rows) ≈ 1.2 BPM, the slope's standard error
is ≈ 0.33, so t ≥ 2 needs ≈ 0.65 points per BPM of bench. b2b-1's whole effect was worth 1.3–2
points per sd; if depth carries about half of it, the true slope is ≈ 0.5–0.9 and build power is
roughly 40–70%. A FAIL is therefore expected even if the mechanism is real but small; the spec says
so now.

## Reported beside the verdict (descriptive, not part of it)

- The slope on `M` (the uniform effect — expected ≈ 0 if the market prices the average correctly).
- Cross-section: each team-season's observed b2b split (b2b-1's definition, full season) against
  its mean bench value — does depth *explain* the split label?
- Joint: `resid ~ 1 + M + F + F_split` where `F_split` is b2b-1's walk-forward feature — does
  depth add anything beyond the observed split, or vice versa?
- Robustness (direction only): minutes-weighted bench mean; spots 6–9 and 6–11; ≥ 4 prior games
  instead of ≥ 8; starters' value (spots 1–5) in place of the bench (if starters work as well,
  the finding is "good team", not "deep bench", and the mechanism is wrong).
- Coverage: rows per season, B-Ref match rate by minutes, spread of B*.

## The look is counted

This is roughly question 151 against the close. One real pass (b2b-1) in 150 looks is the base
rate; a build pass here is a hypothesis until the judge seasons and the live shadow agree.

## Results (run 2026-12-02, after the pre-registration commit 6b2151c)

`node research-depth-b2b.js` — build era only. **FAIL.** The judge seasons (2024-26) and the
2015-21 holdout were **not scored**, per the rule above; they remain unused for this question.

**Coverage:** 995 rows (346 / 314 / 335 by season), 100% of box minutes matched to B-Ref,
no short benches. sd(F) = 0.87 BPM — lower than the 1.2 the power section assumed, so t ≥ 2
needed a slope of ≈ 0.93, above the whole plausible band (0.5–0.9).

**Judged regression** (`resid ~ 1 + M + F`, pooled 2021-24):

| | n | M (uniform b2b) | F (bench × b2b) |
|---|---|---|---|
| pooled | 995 | −0.65 (t −1.44) | **+0.67 ± 0.47 (t 1.41)** |
| 2021-22 | 346 | −1.20 (t −1.55) | +1.48 ± 0.83 (t 1.79) |
| 2022-23 | 314 | +0.25 (t 0.32) | +0.19 ± 0.73 (t 0.26) |
| 2023-24 | 335 | −0.73 (t −0.91) | +0.30 ± 0.90 (t 0.33) |

**Verdict: FAIL** — t 1.41 < 2. The slope is positive (the predicted sign) in all three build
seasons, and sits inside the 0.5–0.9 band the power section called 40–70% detectable, so this is
the pre-named case "a FAIL expected even if the mechanism is real but small". The door closes for
this feature as specified; the unscored judge and holdout seasons stay clean for a sharper
`depth-b2b-2` if one is ever worth registering.

**Descriptives:**
- The uniform back-to-back term M is −0.65 (t −1.44): no evidence the market misprices the
  *average* back-to-back, agreeing with fav-b2b-1.
- Mechanism checks lean the right way: starters' value in place of the bench shows nothing
  (t 0.18), and the full-season observed b2b margin split correlates with bench value
  (r 0.29 over 90 team-seasons) but not with starter value (r −0.04). Whatever the b2b split
  label measures, it looks more like the bench than the stars — just not strongly enough to
  beat the close through this feature.
- The walk-forward margin-based split itself adds nothing on these seasons (t 0.17 in the joint
  model). b2b-1's pass came from *net-rating* splits on 2023-26; the margin version on 2021-24
  carries little, which is consistent with b2b-1 being either rating-specific or lucky-era.
- Robustness, direction only: spots 6–9 t 1.15, spots 6–11 t 1.57, minutes-weighted t 1.02,
  ≥ 4 prior games t 1.16. All positive, none near 2.

**What this means for b2b-1:** the live shadow stays as frozen (this study changes nothing).
But the cross-section says its team label is partly bench depth, and the depth version still
can't beat the close — a reason to hold b2b-1 to its full live judgment rather than extend it.
