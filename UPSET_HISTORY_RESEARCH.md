# The model's upset calls on 11 past seasons — research `upset-1h` (pre-registered 2026-11-29)

Written and committed before any upset call on past seasons is joined to a result. Code:
`research-upset-history.js`, written after this file is committed. Before this commit, the only thing
computed for this study was how many calls each season holds, from predictions and prices alone.

## Why

The user plans `pitch-4`: bet the model's **upset calls**, games where our model makes the market's
underdog the favourite, keeping only those **8+ points** off the market.

The 8+ cut came from slicing this season's data after the results were known:

| Upset calls, this season | Gap 8+ | Gap under 8 |
|---|---|---|
| Replay, model at tip | 6 of 10 (4.4 expected) | 2 of 7 (3.3 expected) |
| Replay, model the evening before | 12 of 18 (7.6 expected) | 3 of 8 (3.7 expected) |

Live, all calls went 8 of 14 (6.0 expected). Those samples are far too small to tell. This tests the
same rule on 11 past seasons.

## What is tested, and its limit

**The model is the engine's "core":** `research-season-update.js` with `ENGINE_OUT`, the walk
engine-close-1 and engine-close-2 used, cached in `.cache/engine-walk.json`.
- **What the core is:** last season's rating shrunk into this season's margins, home court and rest.
- **Win chance:** P = Φ(margin / 12.5).
- **Leak-free:** every prediction uses earlier games only.

**The limit: the core has no game-day injuries or roster moves.** The live model has both, and the
market has both. Many of the core's "upsets" will be games where the favourite is only the favourite
because of news the core can't see. So:
- **A fail** means the engine's ratings alone don't find mispriced underdogs. It doesn't rule out the live model's injury-aware calls.
- **A pass** supports the rule, though the live record still decides.
- **Q1b** (healthy games) removes most of that gap and is the closest test of the live model.

**What's been seen on these games already (disclosed):**
- engine-close-1 (2021-26) found the core's disagreements carry no information against the close overall (slope ≈ 0).
- engine-close-2 (2015-21) closed its first-five-games lead.
- Neither scored the upset subset, so the overall result is known; this subset isn't.

## Data

- **Games:** 2015-16 to 2025-26 regular seasons, 13,107 priced games.
- **The close:**
  - 2021-26: DraftKings' close, else ESPN BET's (engine-close-1's join, `espnGames`).
  - 2015-21: the median across listed books, no-vig (engine-close-2's join, `earlyGames`).
  - Lines whose spread favourite contradicts the moneyline are dropped, as there.
- **The underdog's price, for returns:**
  - 2021-26: that book's closing moneyline.
  - 2015-21: the median moneyline across the same books.
- **Results:** the walk's final margins, checked equal to ESPN's (as engine-close did).

**Definitions:**
- **An upset call:** the market's no-vig chance for a team is under 50% and the core's is over 50%.
- **The gap:** core chance − market chance for that team, in points. Calls with a gap of 8+: 1,235. Under 8: 523.
- **Market expectation:** Σ market chance over the calls.
- **z:** (wins − expectation) / √Σ p(1 − p).

## Questions

**Q1. Do 8+ point upset calls beat the market? (decided)**
- Wins against the market's expectation over all 1,235, pooled.
- **Pass:** z ≥ 2 pooled, and wins above expectation in at least 7 of the 11 seasons.
- **Fail:** anything else.

**Q1b. The same on healthy games (decided, 2021-26 only).**
- Both teams have played 5+ games and each team's top 5 by minutes plays (engine-close-1's healthy flag; past box scores don't exist before 2021).
- **Pass:** z ≥ 2, and above expectation in at least 4 of the 5 seasons.

**Q2. Is 8+ really better than under 8? (described)**
- Each group's excess win rate (wins − expected) / calls, and the difference with its standard error.
- **What it shows:** whether the gap size matters, which is what the 8+ cut assumes.

**Q3. Shape (described):**
- Gaps 8–12, 12–20 and 20+.
- Underdog +120 or longer, or shorter.
- Before or after both teams' 10th game.
- By season.
- Returns at the closing underdog price for every group.

## What follows

- **Q1 or Q1b passes:** pitch-4 is frozen with the 8+ rule and tracked live (read at 100 calls). Nothing is recommended before then.
- **Both fail:** pitch-4 can still be tracked, but on the live model's record alone, and labelled "untested on history".
- **Q2:** decides whether the 8+ cut is worth keeping or whether all calls are the cleaner rule.

The results are appended below a line after one run. A change of method is `upset-2h`.
