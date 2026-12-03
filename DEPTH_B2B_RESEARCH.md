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

## Results

(To be filled after the pre-registration commit.)
