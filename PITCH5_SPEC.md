# Night-before parlay — spec `pitch-5` (frozen 2026-12-27, judged from 2026-12-27)

A tracked rule, not a recommendation, and never a stake size. Code: `js/season/pitch5.js`. This file is never
edited; a change becomes `pitch-6`. It is built from `night-1`'s rows (`NIGHT_SPEC.md`), so it records nothing new.

## The rule
- **Legs:** the market's favourites that we rate **2+ points** higher than the night-before price (`fav2`).
- **Parlay:** the **two** of those we give the best chance to win. Fewer than two: no parlay that night.
- **Price:** DraftKings' night-before price. No night-before rows, no parlay: it is never rebuilt from a later price.
- Only the night's first recorded run counts.

## Why, and what was already seen
The user asked for the parlay picker to follow the opening-price research. The favourites ticket (pitch-2: the
safest favourites, whatever we think of them) lost in both eras. Eleven ways to build a parlay were compared, so the
winner's past record flatters it. $25 each, engine core only, opening prices:

| Parlay | 2015-17 | 2023-26 | This season (to Dec 26) |
|---|---|---|---|
| **This rule** | 45 of 98, +18.7% ± 13.5 | 112 of 235, +8.0% ± 7.7 | 22 of 38, +22.1% ± 17.5 |
| Same pool, the two biggest gaps | +29.1% ± 14.3 | +9.9% ± 8.1 | +14.1% ± 19.1 |
| Three safest favourites (like pitch-2) | −12.2% ± 5.7 | −1.7% ± 4.7 | −12.2% ± 14.9 |

The two biggest gaps did better in the past seasons, within noise. The two likeliest were chosen because they held up
better at this season's later prices (halfway from open to close: +2.7% against −24.0%).

**Against it:**
- **Timing decides it.** At prices moved partway from open to close, past seasons: +10.8% at a quarter of the move,
  +7.2% at half, +0.9% at the close. At this season's recorded (mostly midday) prices it won 12 of 28, −17.7% ± 18.4.
- At DraftKings' own openers (2023-26) it returned +0.6% ± 10.1. Most of the profit is at ESPN BET's openers.
- It appears on about 4 nights in 10 in past seasons, 6 in 10 this season.

## Judged
$25 a parlay at the night-before price. Wins are compared with the product of the legs' fair chances (z).
- Read at **50** graded parlays: keep at z ≥ 2 with a profit, drop at z ≤ 0, otherwise keep logging to 150, then drop
  unless it meets the keep rule.
- Fifty parlays give about ± 17% on the return, so this season probably won't settle it.
- **Described only:** the same parlays at the price the 11 AM run records, to show what waiting costs.
