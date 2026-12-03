# Understanding the game — a staged plan (drafted 2026-11-17, revised the same day)

Goal: predict which team wins each game better than the closing line, and prove it outside luck.
Not props. Not deeper team ratings, which engine-close-1/2 showed carry nothing beyond the close.
The idea is to understand the game as it is played now, turn that understanding into specific
questions, and test each against the market, cheapest first.

## Where the intuition comes from, honestly

My knowledge of the league stops around June 2026. The 2026-27 recaps in the cache show a league
I only partly know: Antetokounmpo in Miami, Harden in Cleveland, Garland on the Clippers, Trae
Young in Washington, Lillard back in Portland, Paul George in Boston, Milwaukee at 1-13, San
Antonio and Boston at +13 a game. So before any intuition of mine is worth a bet, it has to be
rebuilt on this season. The plan starts there.

**The learning loop (Stage A, starts now, never stops):**
1. **Film room by text.** Every game summary carries a recap, the box score, the officials and
   the full play-by-play. I read the recaps and box scores for all 30 teams (192 on hand, about
   15 a night from here) and write a dated scouting entry per team: who creates, who closes,
   what the defence is built on, what breaks when a given player sits, what changed since last
   season.
2. **Miss review, every slate.** The three games the close got most wrong, explained in basketball
   terms before looking at any model number: was it a rotation, a matchup, a shooting night, a
   coaching call? Logged. When the same explanation shows up three times it becomes a question
   below. This is how a scout builds a read: post-mortems, not formulas.
3. **A take, written before tip.** One to three games a night where my read differs from the
   price, with the reason and a size. Scored on the ledger like any model version. Your own calls
   go in the same ledger, separately labelled, so we can tell whose read is worth more.

Nothing in this stage needs new data. It starts tonight.

**How takes are shared and logged (decided 2026-11-17).** Every take goes in the morning message
with its full reasoning, before tip, so it can be argued with; the ledger records the argument,
not just the pick. One row per take, never edited after tip (a change of mind is a new row that
points at the old one):

| Field | What it holds |
|---|---|
| date, game, side | the game and the team the take is on |
| pTake | my fair chance for that side |
| pMarket, book, time | the no-vig price at the moment the take is written, and when |
| pClose | filled at settle |
| reason | the basketball case in plain words, 2–5 sentences |
| mechanism | one tag from a fixed list: rotation, matchup, fatigue, return ramp, role change, scheme, coaching, variance, motivation, officials, other |
| evidence | what the take rests on: which games, box lines, recaps or scouting entries |
| confidence | low / medium / high, set before the price is compared |
| wouldChangeMind | the one fact that would flip it (a late scratch, a lineup) |
| pushback | your reply, if any, verbatim |
| revised | the take after pushback, with its own pTake, or "held" |
| result, resid | the score and actual minus market margin, at settle |
| postMortem | 1–3 sentences the next morning: was the reason right even if the result wasn't, or wrong even if it won |
| author | me or you; same table, separate records |

Graded at 100 takes: win rate against pMarket, line movement toward the take (pClose − pMarket),
and by mechanism tag, so we learn which kinds of read are worth having. The post-mortem field is
what makes the history reusable: a take that won for the wrong reason counts against the
mechanism, not for it.

The scouting entries (one per team, dated) and the miss reviews (three per slate) are logged the
same way, as dated, never-edited rows, so a take can cite the entry it came from.

### Before a take is written (added 2026-11-18, after the first two takes went 0-2)

The Clippers take (T-2026-11-17-2) lost by 25 with the mechanism itself wrong: I called a size
edge from Utah's injury report without checking that the Clippers rebound. They lost the glass
46-31 to Bamba and Sensabaugh. The rules below are what that night taught, and every take from
now on has to pass them before it goes in the morning message.

1. **Cite the opponent's own numbers for the thing I claim an edge in.** An absence makes an
   edge plausible; it does not create one. "No centre" is not a rebounding deficit until the
   other side's rebounding, paint scoring and rim protection say so.
2. **Check my side's weakness in the same area.** If the edge is "inside", say what my team's
   rebounding rate and paint margin have been this season, not just who is healthy.
3. **Variance before I lay a price.** A bad team that plays five-out and takes 35+ threes is the
   high-variance dog of question B1. Never lay a big number against it on availability alone;
   if anything, that profile is a reason to pass.
4. **Confidence means something specific.** Low: a coin I think is mispriced by a few points.
   Medium: a mechanism with numbers from both sides. High: medium plus a confirmed lineup. A take
   that is "medium" on one injury-report fact is low and should say so.
5. **Fatigue cuts both ways.** A late tip or a third road game is a claim about one side only
   when the other side is rested; otherwise leave it out.
6. **Write the number I would need to see at settle.** For a matchup take, the stat that should
   show it (paint points, rebounding, assists against a scheme). The post-mortem then grades the
   mechanism on that stat, win or lose.

A take that fails one of these is still logged, as low confidence, with the failed check named;
the ledger needs the misses as much as the hits.

### Week 1 review (2026-11-17 to 11-25, written 11-26)

Three real pre-tip takes (11-17, 11-18) and eleven retrospective ones (11-19 to 11-25, written
blind to results on 11-26 from pre-game data only, flagged `retro: true` in the ledger; they are
training, not evidence). Every close and residual was recomputed independently at the end
(`validate.py`): one sign error found and corrected with an erratum.

| | W-L | Resid mean |
|---|---|---|
| Real takes (DAL, BOS, LAC, POR) | 1-3 | |
| Retro takes | 2-8 | |
| By mechanism: rotation | 3-5 | the three wins are all lone-engine absences (GS x2, OKC) |
| matchup | 0-3 | rate-table mismatches that did not appear on the floor |
| variance | 0-3 | dogs that shot 19-26% from three |
| other (rating gap) | 0-1 | |

Named settle stats held in about 9 of 15 takes; the game result went the other way in most of
those. On 2-6 point edges the result is mostly noise, which the plan already says; the stat is
the gradable thing.

**What the week taught, as rules:**

1. **Lone-engine absence is the one read that worked** (DAL and MEM over Curry-less GS, MIA over
   SGA-less OKC), and it has two conditions learned from its two losses: the roster left behind
   must have no second creator and must not already have won without the star (SA with Castle,
   DET without Cunningham are the counter-examples), and the opponent must be able to defend
   (GS scored 129 on SAC at home). Candidate for pre-registration on history: "star out, games
   1-6, team margin vs the close, conditioned on remaining-roster depth and opponent defence".
2. **Season rate tables are not traits.** Two matchup takes were built on 13-game OR%/DR%
   ranks (LAC-UTAH, HOU-DEN) and the mismatch did not show up. A matchup read needs the
   mismatch in the actual head-to-head and in named personnel.
3. **Rating gaps are not reasons.** Season margin against the price is exactly what
   engine-close-1/2 found empty; tagging a take "other" is the tell that it has no mechanism.
   (Paper record of the passes this week: 2-1. Noise.)
4. **A high-variance favourite is a pass, not a downgrade.** Boston lost both takes on its own
   shooting (11-44, 14-47) with the opponent read right. Never take Boston as a favourite.
5. **Two games are not a scouting read.** The Denver entry written after two good nights was
   wrong at the first opportunity. Team entries come from the season log plus the latest game.
6. **Re-check every take against the final report; supersede when the condition fires.**
   The Avdija scratch fired T-2026-11-17-1's own trigger and the take stayed live.
7. **Five-out bottom-three dogs at +300 or longer won outright 3 of 4 times this week**
   (UTAH x2, MIL) but my two variance-dog takes lost; the result on a 20-40% take is noise
   either way. Log every instance with the close; pre-register B1 before another take on it.

**Open questions added this week** (all in `BALL_MISS_REVIEWS.becomesQuestion`): streak pricing
(SA, ORL, TOR), record-margin gap (LAL, PHI), absence over-adjustment for deep teams (DET),
rest-absence under-adjustment (BOS at SAC), pace x 3P rate as a variance term (CHI-BKN).

## The standard every question is held to

Same rules as MODEL_AUDIT.md section 4, fixed here so no stage can relax them:

1. **Pre-registered.** A `*_RESEARCH.md` with the question, the features, the pass rule and the
   power estimate is committed before the data is scored.
2. **Judged against the close.** Target: `resid = actual margin − market margin`. Pass: slope of
   resid on the feature > 0, t ≥ 2 pooled, same sign in 4 of 5 seasons. Brier against the market on
   the same games is reported beside it.
3. **Build and judge on different seasons.** Build on 2021-24, judge on 2024-26; a pass is re-scored
   once on 2015-21 if that history is unused for the question.
4. **Live before money.** A pass goes on the ledger as a shadow, judged by line movement (about
   150 games for +0.5 pp) and results (several hundred). No stake until then.
5. **Count the looks.** Questions are numbered; the verdict reads passes against the total.
6. **A mechanism.** Each question says why a market built on team ratings and injury news would
   miss it.

Expectation set honestly: about 150 questions against the close here have produced one real
pattern, the team back-to-back split. Most of what follows will fail. A fail closes a door; a pass
opens a shadow.

## Stage B — my own questions, testable now on data already here

These come from how the game is played in 2024-26, not from the engine. Each needs only box
scores, schedules and closes we already have (2015-26), so they run before any new fetch. Ordered
by my prior that the market misses it.

**B1. Variance, not the mean: "live by the three."** The market turns a spread into a moneyline
with one fixed spread of outcomes (ours is 12.5 points). But a game between two teams that take
45 threes each has a wider spread of margins than one between two rim-and-midrange teams, and a
faster game has a narrower one per point of spread. If the book prices every game with the same
spread of outcomes, the underdog's moneyline is too long in high-variance games and too short in
low-variance ones. This is the one question where we don't need to know the result better, only
its spread. Feature: both teams' three-point attempt rate and pace, season to date. Tests: (a) the
sd of resid by variance bucket (is it really wider?); (b) the dog's win rate against the
moneyline's implied chance, by bucket, conditional on the spread. Pass: dogs in the top variance
quintile win more than implied with z ≥ 2 and the pattern holds in each judged season. Mechanism:
spread-to-moneyline conversion is a fixed table at most books. **Prior: medium. My best question.**
**Scored 2026-12-02 as var-1: FAIL** (VARIANCE_RESEARCH.md) — dogs in high-three games win as priced.

**B2. Depth is why the back-to-back split exists.** b2b-1 found teams differ in how they handle
the second night. My read: it's the bench. A team whose minutes 6–10 are real players loses
little; a top-heavy or second-apron roster bleeds in the fourth quarter. Feature: minutes-weighted
value of each team's bench (rotation spots 6–10, from the engine's player values) interacted with
the back-to-back flag. Pass: the interaction's slope on resid, t ≥ 2. If it passes it replaces the
team split with its cause, which transfers to new seasons and new rosters. **Prior: medium.**
**Scored 2026-12-02 as depth-b2b-1: FAIL** (DEPTH_B2B_RESEARCH.md) — right sign in all three build
seasons (+0.67 ± 0.47, t 1.41), bench not starters, but under the pre-registered bar.

**B3. The return ramp.** A star back from a 5+ game absence is usually on a minutes limit and off
rhythm for the first few games. The market puts most of his rating back on day one. Feature: a
top-3 player (by minutes per game) in his first 3 games back after missing 5+. Pass: resid < 0 for
his team, t ≥ 2. Also described: the ramp by game 1, 2, 3 and by absence length. **Prior: medium.**

**B4. Young teams, old teams, over the season.** Young rotations improve from November to March;
old ones carry nagging injuries and get managed. The market's ratings are a running average and
lag both. Feature: minutes-weighted rotation age × days into the season. Pass: slope on resid
with the predicted sign (young positive late, old negative late), t ≥ 2. **Prior: low-medium.**
**Scored 2026-12-02 as age-season-1 + age-level-1: both FAIL** (AGE_SEASON_RESEARCH.md,
AGE_LEVEL_RESEARCH.md) — the within-season drift is exactly zero; the age *level* leans young in
2021-26 only (~0.22 pts/year, t −1.88 on fresh 2024-26) and is absent in 2015-21, and converts to
nothing against the closing moneyline (z 0.73) even where the slope is real.

**B5. Team-specific home court.** The engine and, I suspect, the market use one home number.
Denver's altitude, Utah's, Golden State's and Sacramento's crowds, and a few dead buildings are
not the same 2 points. Feature: each team's own home-minus-road margin over the prior two
seasons, shrunk to the league mean with 40 games of prior, minus the league number. Pass: slope on
resid, t ≥ 2. **Prior: low.** The market has had decades to price Denver.

**B6. Integration after a major trade or signing.** A player of 25+ minutes a game in his first 10
games on a new team. The market moves the rating over on day one; the fit takes weeks. Feature:
the flag and the player's value. Pass: resid < 0, t ≥ 2. About 15 events a season, so power is
thin; pool 2015-26 from the start. **Prior: low-medium, low power.**

**B7. New head coach, first 20 games.** Same logic, scheme installation. About 8 events a season.
Needs a coach table (Basketball-Reference). **Prior: low, low power; run with B6.**

## Stage 0 — the play-by-play data layer (one build)

ESPN's game summary carries full play-by-play (shot type, coordinates, shooter, assists,
substitutions, timeouts, fouls), the three officials and the coaches. The current pbp cache keeps
only the last ~30 plays per game. Fetch full summaries for 2021-22 to 2025-26 (about 6,150 games,
roughly 3 GB, a few hours, free) and keep fetching live. Derive and check:

- **shots:** player, zone (rim, short mid, long mid, corner 3, above-break 3, FT) from
  coordinates, assisted, result, margin at the time. Check: made shots match box FGM for 99%.
- **stints:** five on the floor per side between subs, with possessions and points. Check:
  reconstructed minutes match the box within 1 minute for 99% of player-games.
- **officials** per game; **coaches** per team-season with dated changes.
- **context:** margin by time, timeouts, garbage-time flag (20+ with under 6 minutes).

## Stage 1 — referees

Crews post about 9 AM ET. Home bias is real in aggregate (Moskowitz & Wertheim 2011); nothing
published on whether it is persistent per referee and unpriced on sides.
- **R1. Crew home lean:** each referee's career home-minus-away foul differential, shrunk with 50
  games, averaged over the crew. Pass: slope on resid, t ≥ 2. Power: 0.5 points needs ~2,500 games.
- **R2. Whistle rate** against the total, described only.
- **R3. Star treatment:** FT rate of each team's top usage player by referee, shrunk.
**Prior: low.** Cheap once Stage 0 exists.

## Stage 2 — lineups and who actually replaces whom

The engine's weakest live piece is absences (over-penalized ~27% against the market). absence-1's
box-score replacements failed on 2015-21. Stints allow a different test: what the coach actually
did last time.
- **L1. Observed replacement:** the minutes redistribution and lineup net ratings from the last
  3 games this player missed under the same coach, versus the engine's rating subtraction.
- **L2. Lineup fit:** shrunk net rating of the expected starting five minus the sum of its players'
  values.
- **L3. Closers:** net rating of the most-used fourth-quarter five minus the starters', judged on
  games the market has within 4 points. Mechanism: close games are decided by closers; ratings
  weight all minutes equally.

## Stage 3 — style matchups from shot profiles

matchup-1 tested coarse style and found nothing. Zones allow the real intersections:
- **S1.** rim-attempt rate × opponent rim protection (allowed rim rate and accuracy);
- **S2.** unassisted above-break 3 rate × opponent's allowed unassisted 3 rate (pull-ups vs drop);
- **S3.** points off turnovers rate × opponent turnover rate (transition);
- **S4.** offensive rebound rate × opponent defensive rebound rate.
Each as home strength × away weakness minus the reverse. **Prior: low-medium.**

## Stage 4 — coaches

The coach is the unit, followed across teams.
- **C1.** b2b-1's split per coach (feeds B2);
- **C2.** rotation concentration when a starter is out (feeds L1);
- **C3.** points per possession on the first possession after a timeout, shrunk, on close games;
- **C4.** how early starters are pulled at 20 points — a margin effect, reported so the
  margin-based tests above aren't fooled, judged against the spread not the moneyline.

## Order and cadence

| Stage | Why this order | Roughly |
|---|---|---|
| A learning loop | no data needed; builds the read everything else depends on | starts tonight, ongoing |
| B1–B5 | cheap, on data already here, my highest priors | 1–2 weeks, one file per question |
| 0 data layer | everything after needs it | 1 week |
| 1 referees | cheapest once officials are tabled | 1 week |
| 2 lineups | the engine's known weakest piece | 2 weeks |
| 4 coaches | extends the one thing that has passed | 1 week |
| 3 shot profiles | most speculative, most expensive | 2 weeks |
| B6–B7 | low power; run when the coach table exists | with Stage 4 |

One question at a time, each with its own research file and verdict. Nothing in the live engine
changes until a shadow has held against line movement.

## What success looks like

Not a better Brier on past results. A ledger version whose disagreements with the market are
followed by the line (slope > 0, t ≥ 2 on about 150 games) and whose results then follow the line
(several hundred). That is the only reading of "accuracy outside luck" a season's sample supports.
