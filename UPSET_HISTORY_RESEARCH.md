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

---

## Results (scored once, 2026-11-29; appended, method unchanged)

`node research-upset-history.js`. Counts matched the pre-registration: 1,758 calls, 1,235 at 8+ points and 523 under.

**Q1, 8+ point upset calls, 2015-26: FAIL.**
- **Record:** 493 of 1,235 won, against 499.1 expected (z −0.36). Above expectation in 5 of 11 seasons.
- **Return at the closing price:** −5.6%.
- **Seasons run both ways:** from +13.8% (2025-26) to −25.8% (2017-18), typical of noise.

**Q1b, healthy games 2021-26: FAIL.** 18 of 46 won, against 19.4 expected (z −0.42). Above expectation in 1 of 5 seasons.

**Q2, 8+ against under 8:** the big gaps did no better.

| Gap | Won | Expected | Excess |
|---|---|---|---|
| 8+ | 493 / 1,235 | 499.1 | −0.5 pp |
| Under 8 | 254 / 523 | 246.1 | +1.5 pp |

The difference is −2.0 ± 2.6 pp. Every upset call together came to 747 of 1,758, against 745.2 expected: exactly the market's price. The return was −4.2%, about the bookmaker's cut.

**Q3, shape:**
- **Gap size:** gaps of 8–12, 12–20 and 20+ were all within about 1 SE of the market.
- **The replay's "+120 or longer" slice reversed here:** −2.7 pp, a −10.4% return over 848 calls. Shorter underdogs did +4.4 pp (z 1.74): described only, and the opposite of the slice that suggested it.
- **Timing and injuries:** before and after both teams' 10th game, and unhealthy games, were all at the market's price.

**Reading:** on 11 seasons, the engine's ratings alone don't find mispriced underdogs, at any gap size. This season's replay slices (8+ gaps, longer underdogs) were noise. The live model's injury-aware upset calls (8 of 14) remain untested on history, since the core has no game-day news. They can only be judged live.
