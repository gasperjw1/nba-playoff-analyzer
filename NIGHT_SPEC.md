# Night-before price test — spec `night-1` (frozen 2026-12-27, judged from 2026-12-27)

A tracked test, not a recommendation. It never changes the engine, our probabilities, the picks or the
tickets. Code: `js/season/night.js`, recorded by `./season-daily.sh --night` (`record-night.js`) into
`js/season/data/night-ledger.js`. Frozen with its code before the first row exists. A change becomes `night-2`.

## The questions
1. **Decides:** does our number, the night before, know anything about who wins that DraftKings' price at
   that moment doesn't?
2. Do three bets make money at prices that could really be taken?

## Why, and what was already seen
All of this used cached games, with the engine core (ratings, form, home court, rest; no injuries).

- **Weight on our number beside the price** (logistic regression, the price as a cubic; 0 = the price has it all):

  | Price | Games | Weight |
  |---|---|---|
  | Open, 2015-17 | 2,411 | +0.54 ± 0.14 |
  | Open, 2023-26 | 3,647 | +0.28 ± 0.10 |
  | Close, 2015-23 | 9,446 | +0.02 ± 0.06 |

- **It fades early.** `MORNING_SPEC.md`: t 2.56 at the open, 1.91 after 10% of the open-to-close move, 1.11 after 25%.
- **Rule search:** 3,754 rules at opening prices. 109 were strong in both eras (z ≥ 1.64), against a median of 7
  by luck (p < 0.01). The three rules below come from it, so their past records are not evidence:

  | Rule, at the open, five seasons | Record | Return |
  |---|---|---|
  | Favourites 2+ | 765–399 | +3.6% ± 2.3 |
  | Upset picks 8+ | 205–257 | +6.0% ± 6.0 |
  | Road teams 8+ | 410–846 | +8.4% ± 5.4 |

- **Against profit:** most of the return comes from ESPN BET's opens. At DraftKings' opens alone (2023-26),
  favourites returned −0.6% ± 3.5 and road teams +0.1% ± 9.1.
- **Picking winners:** 18 more factors (Elo, recent form, streaks, splits, rest, head-to-head and others) added
  nothing once the opening price was known. Winners at the open: price 68.26%, price + engine 68.29%, close 69.05%.
- **Busy nights (9+ games)** looked better in both eras, but shuffled night sizes match it 21% of the time.
  Described here, not a rule.

## What is recorded
One row per game, on the first run between **8:00 PM ET the evening before and 10:00 AM ET on game day**
that finds a DraftKings moneyline for both teams, and only once every game of the day before is final.
- `ours.pHome`: the replay pipeline (`replay-season.js`) with the latest official injury report at that moment.
- `market`: DraftKings' moneyline then, its fair chance (power method), and its opening moneyline.
- `slate`: games that day. Rows are never replaced. `--settle` copies the result and close from the season
  ledger, or from the backfill for a day the ledger missed.

## Judged
- **Question 1:** home win on an intercept, logit(fair chance) and logit(ours) − logit(fair chance), clipped to 1–99%.
  Retire at 300 games if the coefficient is ≤ 0. It holds at the end of the regular season only if it is > 0
  with t ≥ 2. About 700 games give a standard error near 0.25, so an effect the size of past seasons may
  not clear the bar this season; if so, it carries on into the next one.
- **Question 2:** $25 a bet at the recorded price. Wins are compared with the fair chances (z).
  - `fav2`: the favourite, when we rate it 2+ points higher. Read at 150.
  - `upset8`: the underdog, when we pick it to win and rate it 8+ points higher. Read at 50.
  - `road8`: the road team, when we rate it 8+ points higher. Read at 50.
  - At its read, a rule is kept at z ≥ 2 with a profit, dropped at z ≤ 0, and otherwise keeps logging.
- A game can count for two rules, so their profits are never added together.
- **Described only:** busy against quiet nights, winners picked, Brier scores, line movement, and how much of the
  open-to-close move was already done.
