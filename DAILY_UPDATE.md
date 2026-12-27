# DAILY UPDATE — Morning Routine

## 📌 2026-27 Regular Season

**The automatic run (from 2026-12-27).** A scheduled task in the Claude app runs `./auto-daily.sh` around 11 AM ET:
`season-daily.sh`, both test suites, then a commit of the data files and a push to the live site. It needs the app
open and the Mac awake. It pushes nothing if a test fails or someone's unpushed commits are waiting. The commands
below still work by hand, and running them twice is safe.

```bash
./auto-daily.sh              # the whole 11 AM routine, published
./auto-daily.sh --night      # the night-before prices and parlay (night-1, pitch-5), published: after the last game ends, before 10 AM ET
```

**Mornings first (from 2026-12-03).** On the same 134 live games, the market improved about four times
more from the open to the close than our model did from the 9 AM report to tip. In the morning the model
is level with the line and often points where it will move; by tip-off that's gone. So the record that
matters is the one between **11:00 AM and 1:00 PM ET**. morning-1 had 0 rows before this because NB.AI
is usually stale then, and the ESPN fallback waited until 5 PM. In the window, the script now records
from ESPN at once.

**Missed days fill themselves in (from 2026-12-05).** Every run also calls `node backfill-day.js --write`.
Any finished game from the last 7 days with no ledger row gets the leak-free replay's prediction (injury
report 60+ minutes before tip, DraftKings' close as the price), plus pitch-3/pitch-4/flat-1 tickets over
those games. It goes into `js/season/data/season-backfill.js`, tagged "Backfilled" on the site and never
counted in any record. Commit that file with the rest. A day missed for more than a week needs
`node backfill-day.js --days N --write`.

```bash
./season-daily.sh            # run between 11:00 AM and 1:00 PM ET: settles yesterday, records tonight, writes the morning rows (ESPN fallback if NB.AI is stale)
# Run it again after NB.AI refreshes (early afternoon) or after the ~5:30 PM injury report: the main ledger rows are replaced before tip,
# the morning rows (morning-1, MORNING_SPEC.md: our number + DraftKings at that moment) never are. Commit morning-ledger.js with the rest.
```
```bash
./season-daily.sh --espn     # NB.AI stale or down? record from ESPN now (automatic from 5 PM ET); review its 'check:' lines; a later NB.AI run replaces these rows before tip-off
```
```bash
./season-daily.sh --status   # what has run today
node fetch-slate.js --injuries # late news NB.AI hasn't picked up? refresh the snapshot with the latest official injury report (recorded rows stay as recorded); commit slate-snapshot.js
```
```bash
node injury-view.js [YYYY-MM-DD]   # a night (default yesterday) with the official report 30+ min before each tip laid over the feed: picks, scores, rebuilt tickets (review only, writes nothing; the settle step prints its scores)
```
```bash
node fetch-slate.js --odds --dry   # which games are due for FanDuel odds, when to run next, the most it could cost (no API call)
node fetch-slate.js --odds         # FanDuel lines + props for games tipping within the hour, once per game (ODDS_SPEC.md); needs ODDS_API_KEY; add --espn on a stale-NB.AI day
# (--record, so ./season-daily.sh too, already pulls every game's FanDuel alt-PRA ladder once: 1 credit a game; --no-odds skips it)
```
```bash
node test-season.js && node test-odds.js   # must be green before committing
```
```bash
node backtest-season.js --compare HEAD --lineups last-game   # after any engine change: new vs committed engine, every game so far
```
```bash
node fetch-priors.js         # once per season: rebuild player priors (ESPN + Basketball-Reference)
```

Then commit `js/season/data/slate-snapshot.js` + `js/season/data/season-ledger.js` + `js/season/data/props-ledger.js` (prop projections, recorded and settled with the games) + `js/season/data/pitch-ledger.js` (the night's pitched tickets, PITCH_SPEC.md) + `js/season/data/pitch2-ledger.js` (the favourites ticket, PITCH2_SPEC.md). To re-price the favourites ticket nearer tip, run the record again after the late-afternoon injury report — `node fetch-slate.js --record`, or `node fetch-slate.js --record --espn` on an ESPN-fallback day (a stale NB.AI feed skips the whole record, pitch-2 included). Safe to repeat before tip: NB.AI rows are kept, ESPN-fallback rows are re-recorded as usual, and the favourites ticket is replaced only until its first leg tips. Best cadence: once in the morning (settle) and once after ~1 PM ET (record, before the first tip). When you place a bet, send its legs with your FanDuel prices: each leg goes into `js/season/data/user-legs.js` (spec `flat-1`, FLAT_SPEC.md) and is graded from the ledger, so the flat-$25 lines in `--settle` and on the Pitch tab stay current. `--force` reruns a phase; `node fetch-slate.js --settle` / `--record` are the underlying commands. The playoff checklist below is the archived 2026 routine.

---

This is the canonical morning checklist for keeping the NBA Playoff
Analyzer in sync with reality. Run it each morning before tip-off so
the deployed site reflects yesterday's results, today's slate, and
current odds.

A scheduled task can fire this prompt at a chosen time (typically 9 AM
ET, after morning injury reports drop). If running manually, paste this
prompt into a fresh Claude Code session.

---

## 0 · Preflight

```
- Confirm working directory is the project root
- Confirm git status is clean (no uncommitted local changes)
- Confirm `node test-projections.js` passes baseline before any edits
- Note today's date in YYYY-MM-DD form for use throughout
```

If any preflight fails, **stop and report** rather than power through.
Stale local edits + an automated commit pipeline is how you accidentally
deploy half-finished work.

### 0a · Skip-early on no-games days

```
- Read js/data/constants.js to get CURRENT_DATE
- Grep BET_SLATES in js/data/bets-data.js for any game whose `date`
  matches CURRENT_DATE OR matches today's date if CURRENT_DATE is stale
- If no game scheduled for today AND no game scheduled for yesterday
  (whose results would need recording), exit cleanly:
    "No games scheduled for {today}; nothing to update. Exiting."
```

This avoids burning through the full checklist on off-days (between
rounds, off-days within a series, post-elimination).

### 0b · Dry-run mode (first-run safety)

```
- If `.daily-task-dry-run` exists at the project root:
    Run the full checklist BUT replace the final `git push` step with:
      git status --short
      git diff HEAD~1 --stat
      git log -1 --format="%s%n%n%b"
    Then STOP and report: "DRY RUN — committed locally as <hash>. Review
    above. Delete .daily-task-dry-run to enable auto-push for next run."
- If `.daily-task-dry-run` does NOT exist:
    Run normally (auto-commit + auto-push).
```

The sentinel file `.daily-task-dry-run` lives in the worktree (untracked
on purpose — it's per-machine). Delete it after one successful manual
review cycle to switch to auto-deploy mode.

### 0c · Schedule lookahead (next 72 hours)

```
- WebSearch the NBA playoff schedule for the next 2-3 days (not just today).
- For each game scheduled within 72 hours, confirm a corresponding
  series.games[N-1] entry exists in js/data/series-data.js. If not, this
  run will need to add a num:N placeholder (covered in step 3).
- Tomorrow's games matter: if DET-CLE G3 and OKC-LAL G3 are 5/9, you'll
  want their num:3 entries authored TONIGHT so Series Analysis renders
  G3 tabs immediately after tonight's slate finishes (no scramble in
  the morning).
```

**Why this matters:** the Series Analysis G-tab is generated by mapping
over `series.games[]`. A series whose games array stops at num:2 will
have NO G3 tab to render — the prediction can't surface no matter what
else you do.

---

## 1 · Bump `CURRENT_DATE`

`js/data/constants.js` has the `CURRENT_DATE` constant that drives the
home-page "Tonight" filter, the bets-page "today's parlays" filter, the
TEST 10 stale-label linter, and the page subtitle.

```
- Read js/data/constants.js
- Update CURRENT_DATE to today's YYYY-MM-DD
- Save
```

---

## 2 · Resolve overnight game results

For each series whose game finished overnight:

```
- Read coverage from a primary source (NBA.com box score, ESPN game page)
- In js/data/series-data.js, locate series.games[N] for that game
- Set winner, homeScore, awayScore, notes (1-2 sentences key facts)
- Add boxScores: { home: [...], away: [...] } using the standard shape
  (look at any prior game with boxScores for the schema)
- Watch for the duplicate-key trap: if you find an existing `result:` or
  `winner:` field, REPLACE it — do not add a new one. JS silently uses
  the last duplicate and TEST 7 will only catch it after the fact.
- SCHEMA GOTCHA: the key is `boxScores` (PLURAL), never `boxScore`
  (singular). Singular is a silent-fail typo — engine code reads
  `priorG.boxScores` so the data is invisible if mistyped. (See OKC-LAL
  G1 retro May 8 — bug had been live for days before being noticed.)
```

For each unresolved BET whose game now has results:

```
- Run reconcileAllBets in your head or via:
    node -e "const v=require('./test-projections.js'); …"
  Realistically: reload the deployed page and check the browser console.
  The boot hook surfaces "auto-fillable" bets with the computed outcome.
- For each auto-fillable bet, find the entry in js/data/bets-data.js
  and set `result: { outcome:'win'|'loss'|'push'|'void', actual:'...' }`
- DO NOT add a duplicate result key. Replace the existing `result: null`
  or whatever's there.
- Props that the auto-resolver couldn't parse (conditional language,
  unusual wording) need manual outcome calls.
```

The reconciliation TEST 9 will fail if any declared outcome disagrees
with the box score, so you'll catch typos before pushing.

### 2a · Append NEWS entries for last night's games + key storylines

The Home page Latest News section reads `js/data/news.js`. If the
news doesn't get refreshed daily it goes stale fast (May 16 retro:
9 days of stale news because no step was capturing it).

```
- For EACH game resolved in step 2, append ONE news entry to NEWS
  with:
    date     : <YYYY-MM-DD>  (yesterday's date, when game was played)
    severity : 'major' for game results, 'minor' for status changes
    series   : <series.id>
    headline : "<WINNER> <home>-<away>: <one-line series state>"
    body     : 2-3 sentences. Key player lines, structural takeaways,
               what it means for the series. Mirror the `notes` text
               from series-data but tighter.
    source   : "NBA.com" or "ESPN" or specific outlet
- For NON-game items (injury updates, league rulings, scheduling
  changes), append a 'minor' or 'major' entry as appropriate.
- Keep older NEWS entries intact — the file is append-only. The Home
  page displays most recent first (sort by date desc client-side —
  TEST 19 guards this).
- Skip entries older than the playoffs (no R1 catchup needed — those
  series are over and weren't authored).
```

**Off-day news (CRITICAL — May 16 retro):** Even on rest days when no
games are played, NEWS must get refreshed. The Home page shows the top
6 entries sorted by date desc — if nothing was added today, the top
slot stays on yesterday's headline. Acceptable but suboptimal. Better:

```
- On rest days (between G6 and G7, between rounds), author 2-3 'minor'
  news items covering:
    - Next game preview (date confirmation, key matchup, market line)
    - Injury/status tracker for players returning or in question
    - Cross-series storylines (when one CF is set but other isn't,
      preview both teams)
- ALWAYS cross-reference BET_SLATES for the actual game date before
  writing "tonight" / "tomorrow" / a specific weekday. Author errors
  here (May 16 retro: I wrote "G7 tonight" but slate showed G7 on
  5/17, one day later than I assumed).
```

### 2b · Settle yesterday's slate end-to-end

After bets are individually resolved, sweep through the parlays AND
the on-page P&L chart. This is one logical pass — don't split it.

```
- For each unsettled FEATURED_PARLAY whose game(s) finished:
    - Set legs[].status = 'hit'|'miss' for each leg, with a brief note.
    - Set result: { outcome:'win'|'loss', delta:'+/-$N', actual:'...' }.
    - For 5/6 + 5/7 patterns: outcome === 'win' iff every leg.status
      is 'hit'.
- Update js/ui/bets.js DAILY P&L chart:
    - Replace yesterday's "PENDING" cells with W-L count + net $ in
      the same format as prior-day rows.
    - Update Floor / Traditional / R2 settled subtotals + record at
      the bottom of each sub-table.
    - Update "In play tonight: $N Floor / $N Traditional" subline
      to reflect today's wagered amount.
- Without this step the deployed page shows yesterday's parlays as
  "live" forever (home page filter is `!result`, not date-based).
```

### 2c · Write the game RESULT to series-data.js (Phase 73f, May 19+)

```
⚠ HARD REQUIREMENT — the 5/19 daily run shipped this gap:
   bets settled, parlays settled, ledger updated, but
   `series.games[N-1].winner / homeScore / awayScore / notes`
   never got written. Downstream consequences:
   - Home page still shows the game as upcoming
   - Series Analysis renders the prediction without an "ACTUAL" badge
   - wrongStreak detector (Phase 73) doesn't fire on the next game
   - Calibration audit can't include the game
   - "Show prior games of bets" accordion misses the slate

   Find the series in js/data/series-data.js, locate
   `games[<gameNum-1>]`, and write:
       result:   <winning team abbr>
       homeScore: <number>
       awayScore: <number>
       winner:    <winning team abbr>
       notes:     <2-3 sentence recap with key player lines + a
                  one-line model retro: "MODEL: predicted X by Y
                  (CONF). ACTUAL Z by W — wrong/right winner,
                  Δpt margin miss/match.">

   Validate: `node test-projections.js` — TEST 11 (homeWin/score/
   margin consistency) + TEST 17 (winner-vs-scores validator)
   catch any miswrite.
```

### 2d · Add modelLessons[] entry for the resolved game (Phase 73f)

```
Established R1/R2 pattern: every resolved game contributes 3-6
modelLessons entries on the series. Daily task must capture:
   - Type 'correct' or 'missed' for each lesson
   - One-sentence learning grounded in the actual result vs prediction
   - At least one lesson tied to a specific Phase fix (e.g.,
     "Phase 71c override pushed Cade to 28; actual was 13. Override
     has high single-game variance even when calibrated.")

If `series.modelLessons` doesn't exist yet, create it:
   modelLessons: [
     { type: "missed", lesson: "..." },
     { type: "correct", lesson: "..." },
   ]

The Series Analysis G1 tab renders this banner; without it the
panel is silent on what we learned. The Phase 71 audit cycle relies
on these accumulating across the series for retrospective review.
```

---

## 3 · Create today's BETS entries + game placeholder + slate flip

When a series finishes G2 and rolls forward to G3, you have three
data-layer changes to make — not just adding the bet entries.

### 3A · Add `series.games[N-1]` placeholder

```
- For each series whose active game number incremented today,
  verify js/data/series-data.js has a num:N entry. If not, add:
    {num:N, result:null, homeScore:null, awayScore:null, winner:null,
     prediction:{
       homeWin:<bool>, homeScore:<int>, awayScore:<int>, margin:<int>,
       confidence:'HIGH'|'MEDIUM'|'LOW',
       character:'SEPARATION'|'COMPETITIVE'|'GRIND'|'COIN FLIP',
       keyTakeaways:[<6 bulletpoints>],
       reasoning:'<full prose>',
       xFactor:'<one-liner>',
       moneyline:'<DK>', spread:'<DK>', ou:'<DK>'
     },
     notes:""}
- Without this entry, Series Analysis has NO G[N] tab to render. The
  tabs are generated by mapping series.games[]. A series whose array
  stops at num:N-1 will silently lack a G[N] tab no matter what else
  is in the data. (See May 8 retro — DET-CLE + OKC-LAL G3.)
```

### 3B · Flip the prior slate from Live to Archive

```
- BET_SLATES['R2-G(N-1)'].label: '(Live)' → '(Archive)'
- For each game in BET_SLATES['R2-G(N-1)'].games:
  Rewrite `recap` from pre-game framing to results framing:
    "<strong>Result:</strong> <winner> <home>-<away> — <series state>.
     <one or two sentences with key stat lines>."
  The pre-game `context: 'X leads N-M'` field stays as-is (it's the
  state going into THAT game, not the state after).
```

### 3C · Add the new BETS entries

```
- For each series whose active game number incremented today:
    Add 4-6 entries to BETS in js/data/bets-data.js with:
      slate:'R2-G{N}', series:'XXX-YYY', game:N, postedAt:CURRENT_DATE
      type: 'ml' | 'spread' | 'total' | 'prop'
      pick: human-readable pick string the auto-resolver can parse
            (see js/engine/auto-resolve.js for accepted formats)
      odds: from DK (best effort — see step 4 caveats)
      facts: structured supporting numbers
      reasoning: prose tying the engine projection to the pick
      confidence: 'best-bet' | 'high' | 'medium' | 'lean' | 'coin-flip'
      thesis: ['model', 'matchup', ...] tags
      result: null
- Watch for the validators (TEST 8) — they'll reject a missing or
  mistyped field at the boot banner.
- Adding a BET that mirrors an existing slate's pattern is the fastest
  way to get the schema right (search for a matching `type` and copy).
```

### 3D · Add today's BET_SLATES entry

```
- BET_SLATES['R2-G{N}'] = { label: 'Round 2 — Game {N} (Live)',
    games: [{series, date, time, venue, context, recap}, ...] }
- Multi-day slates are fine: a single R2-G3 slate can span 5/8 + 5/9
  if NYK-PHI/SAS-MIN play 5/8 and DET-CLE/OKC-LAL play 5/9. The home
  page filters games by `date === CURRENT_DATE` so the right subset
  surfaces each day.
```

If no series advanced today, skip this step entirely — yesterday's
BETS are still the active set.

## 4 · Look up today's lines on DraftKings

The bets in `bets-data.js` were priced when posted. If a line moved
significantly overnight, the displayed odds will be wrong.

```
- Use WebSearch (not WebFetch — DK is JS-heavy and geo-blocked) to
  find current lines: "draftkings <team> ml playoff" or similar.
- For each MAIN line on today's slate (ML, spread, total) — confirm
  current odds and update `odds` + `facts` if it moved more than ~5%.
- Alt-line prop odds (deep alts like "Cade O4.5 ast", "SGA O22.5 pts"
  used in Floor parlays) are NOT reliably scrapeable. Treat the alt
  juice estimates in FEATURED_PARLAYS as approximations and keep the
  "verify on DK before placing" notes intact — that's a feature, not
  a bug, since the live combined payout will only be exact at place
  time.
- Flip Over → Under (or vice versa) when the line crosses the engine's
  projection. Mark big moves explicitly: "-260 → -450 (re-priced)".
- ALSO refresh `moneyline` / `spread` / `ou` on tonight's
  `series.games[N-1].prediction` blocks (in series-data.js). Those
  prediction objects carry their own market-line snapshot and they go
  stale just like the bet odds — engine reasoning text references them.
  Pattern: after a slate flip, the prediction object's market lines
  reflect when the prediction was authored (often days ago); refresh
  them to today's DK lines and add a `5/N update:` addendum to the
  reasoning if the line has moved meaningfully.
```

**Honest limitation:** The agent can't replace your eyes on DK at
slip-build time. It can keep main-line odds fresh and flag big alt-line
moves the user notices, but the alt juice is best-effort.

---

## 5 · Update predictions for tonight's games

Engine output already auto-derives, but `prediction.reasoning` and
`tacticalAdjustments` are hand-authored.

```
- For each tonight's series, read the engine's blended projection:
    Open the deployed page, hover over the projection lineage card
    on the series page, OR run calcBlendedProjection in console
- If the predicted winner / margin / character changed materially
  (>3pt margin shift, or character flips between SEPARATION /
  COMPETITIVE / GRIND), update prediction.reasoning to explain WHY
- Inject any G2 takeaways the model didn't see (e.g. "PHI started
  double-teaming Brunson on PnRs in G1; we expect the same in G3
  with even more aggression"). These belong in keyTakeaways[].
- Don't hand-author homeScore/awayScore/margin if the engine already
  produced them — let the engine drive the numbers, and use prose to
  add context.
```

### 5a · Consistency check (catches silent inversions)

```
- For every series.games[N].prediction with result still null:
  Verify the field set internally agrees with the reasoning prose:
    homeWin === true   → home team must win in reasoning
    homeScore + awayScore must equal the projected score in reasoning
    margin must equal |homeScore - awayScore|
- The Series Analysis renderer derives the displayed favorite + score
  FROM THESE FIELDS, not from the reasoning prose. So if reasoning
  says "NYK by 6" but homeWin:true (where PHI is home), the page
  will show "PHI by 6" with the NYK reasoning underneath — silently
  contradictory. (See May 8 retro — both NYK-PHI and SAS-MIN G3 had
  this exact bug pre-session.)
- TEST 11 (added May 8) catches this programmatically across all
  R2 series; run it as part of step 8.
```

### 5b · Late inactive-list confirmation (Phase 73g, May 19+)

```
⚠ The morning task can't catch late-breaking scratches. NBA teams
release the official inactive list ~30 minutes before tip, and
beat reporters sometimes break news 1-2 hours before. The 5/18
WCF G1 De'Aaron Fox scratch (reported ~7pm for an 8:30pm tip)
was missed by the daily task → CHS Lab generated parlay
candidates against a Fox-active engine → projections were stale.

PROCESS — done same-day, ~30 min before tip:
1. Check the official inactive list at https://official.nba.com/
   OR the Vegas closing lineup tracker (Underdog Fantasy works).
2. For each scratch NOT already in series-data.js with rating:0,
   append an entry to js/engine/lineup-overrides.js LINEUP_OVERRIDES:

     {
       date:       '2026-05-19',
       seriesId:   'NYK-CLE',
       playerName: 'Donovan Mitchell',           // exact roster name
       status:     'OUT',
       reason:     'Late scratch — Achilles tendinitis flare',
       source:     'Shams Charania 19:48 ET',
     }

3. Save the file. The page reloads → app.js boot calls
   applyLineupOverrides() → engine sees rating=0 → CHS Lab MC
   re-runs against the corrected lineup.
4. Verify the orange banner appears at the top of Home/Bets/Lab:
     "⚠ Late lineup overrides active: <Player> (Series, rating
     X→0). Projections + MC sim updated to reflect these scratches."
5. RE-RUN test-projections.js to confirm no regressions.

PERSISTENT FIX — done the NEXT morning during the routine:
- Move the scratch from LINEUP_OVERRIDES to a proper update in
  js/data/series-data.js (set player.rating = 0 + player.injury
  = "OUT — <reason>").
- Remove the override entry (or leave commented out as historical
  reference like the 5/18 Fox example).
- Both belt-and-suspenders gives idempotent behavior — overrides
  are no-ops once SERIES_DATA matches.

GUARD AGAINST MISSING THIS STEP:
- The CHS Lab parlay-candidates panel now shows "MC run N min ago"
  next to each game card. If you see "MC run >60 min ago" and
  tip is in <30 min, that's a signal to reload the page so MC
  re-runs against latest data (overrides or otherwise).
- The Home page renders an ORANGE BANNER whenever
  LINEUP_OVERRIDES has active entries — visible on every nav.
```

---

## 6 · Featured Parlays for today

### Framework (consolidated Phase 68-71c)

Every bet card auto-renders a `PLACE / CAUTION / SKIP` pill via
`edge-detector.js`. **Trust the pills. Drop every SKIP. Reduce stakes
on CAUTION.** Authoring rules:

| Cell                | Verdict   | Reason |
|---------------------|-----------|--------|
| `best-bet × ml` / `lean × ml` | **PLACE** | empirical +EV |
| `*` × prop (threes/STL/BLK)   | **CAUTION** | engine doesn't project these stats |
| `*` × spread                  | **CAUTION** | audit margin MAE 13pt; no spread edge |
| `*` × total at medium conf    | **SKIP**    | 25% hit, −51% ROI historically |
| `high × prop` / `medium × prop` | **SKIP**  | worst cells; 33-42% hit, −20 to −43% ROI |
| G6 / G7 anything PLACE        | auto → **CAUTION** | 50% winner acc + 19.8pt MAE in elimination |

**Engine projections are bias-corrected** via `STAR_BIAS_CONFIG` (tier
deltas) and `PLAYER_BIAS_OVERRIDE` (8 named outliers). Star PTS now
~2pts lower than pre-Phase-71. Trust the numbers.

**Stake sizing** uses Kelly fraction (CHS Lab parlay panels show
recommended $ per bet) — default $500 bankroll, $5 floor, $25 cap.

**Daily checklist before authoring any bet:**
1. Open CHS Lab → check Risk Dashboard. If Sharpe trending negative or
   drawdown approaching 30%, reduce stakes or pause.
2. Check Slate Concentration panel — max 3 bets per directional outcome,
   max 5 per team. Drop the lowest-confidence over-exposed bet.
3. Author bets in `BETS[]` — pills auto-apply via `classifyBet`.
4. Drop every SKIP from the slate. No exceptions.
5. Parlay legs: max 2 per team (parlay-builder enforces). Prefer
   deep alt-line REB props (70% calibrated zone) over PTS at the line.

**Re-run periodically:** `node backtest-calibration-audit.js` after every
3 settled CF games. If tier biases drift >1pp, re-tune
`STAR_BIAS_CONFIG`. Full audit + recommendations in
[CALIBRATION_AUDIT.md](CALIBRATION_AUDIT.md).

**R3 out-of-sample caveat:** the audit was R1+R2 only. CF predictions
are explicit out-of-sample. Reduced stakes (50% normal) for the first
5 CF games while we accumulate R3 evidence.

---

### Building the parlay (after applying the filter)

**The recommended source for parlay authoring is the CHS Lab tab on
the live site** — the page surfaces both a "Reliable Parlay" and a
"Traditional Parlay" automatically from the Monte Carlo sim. Process:

```
1. Open https://gasperjw1.github.io/nba-playoff-analyzer/ → CHS Lab
2. For each upcoming game card, the "Reliable Parlay Candidates"
   panel shows:
     - Top 8-12 alt lines at ≥80% MC hit, ≥-500 juice, realistic DK line
     - A 2-3 leg Reliable Parlay (combined ≥80%) at small payout
     - A 3-5 leg Traditional Parlay (no combined floor) at big payout
3. Take the MC's leg suggestions, verify each line + juice on DK
4. Author the parlay entries in FEATURED_PARLAYS with both date ===
   CURRENT_DATE and category:'floor' or 'traditional'.
```

If the CHS Lab is unavailable (live engine errors), fall back to the
manual workflow below.

```
- In js/data/bets-data.js, find FEATURED_PARLAYS.
- Confirm at least 3 entries with date === CURRENT_DATE.
- At least 2 should be category:'floor'; at least 1 category:'traditional'.
- Note alt-line juice estimates honestly — never claim a deep alt
  line that doesn't exist on DK.
```

### 6a · Floor parlay discipline

- Each Floor leg independently ≥80% hit rate. Combined drops with each added leg — expected.
- Document the math: "0.92 × 0.95 × 0.92 ≈ 80.4% combined" (not "~80% per leg").
- Lines AT the player's average are NOT floor legs — push one tick deeper or swap.
- Sub-80% leg ≠ floor parlay. Either tighten or move to `traditional`.

### 6b · Prop dimension inventory

Don't default to points/rebounds. Available dimensions (with audit notes):
- **PRA (pts+reb+ast composite)** — ⭐ MOST RELIABLE FLOOR (10/10 in the user-bet ledger as of WCF G5). Role-player PRA at deep lines (O9.5) is BLOWOUT-RESILIENT: a 20-25min role player accrues across three stats regardless of game script, so the floor clears even when the team loses big (proven WCF G5 — Champagnie/Keldon/Harper all cleared O9.5 PRA as SAS lost by 13). **Diversify across 3 players** to avoid the correlated single-player suppression that sinks star-concentrated floors. PREFER this over single-stat star floors when building the reliable tier. Auto-resolver supports `pra` (and `pr`/`pa`/`stocks`) natively.
- **Rebounds** — Phase 71-calibrated (bias ±0.2pt across tiers). Strong floor signal BUT vulnerable to matchup-specific suppression: OKC's Hartenstein/Holmgren box-out held Wemby to 4 reb (G3) and 6 reb (G5), and the deep-alt Wemby REB floor LOST both times. Degrade REB ~30% vs a committed box-out scheme; never stack two legs on one player's REB.
- **Assists** — Calibrated. Best for primary ball-handlers in facilitator mode.
- **Points** — Star bias correction applied. Use deep alt lines (proj−5 hits ~70%).
- **Blocks / Steals / 3PM** — Engine returns 0. CAUTION pill auto-applies. Hand-author only with explicit justification. Rotation-player 3PM eruptions (Caruso, McCain, J.Williams, Merrill) are tail-prone AND auto-correlated — under-priced but high-variance.
- **Alt spreads / alt totals** — Same CAUTION as primary spread/total (audit MAE 13pt).

### 6c · Reliable vs Traditional parlays

CHS Lab parlay panels auto-generate both:

- **Reliable** (`category:'floor'`) — 2-3 legs, each ≥80% MC hit, combined ≥80%. Juice ≥-500. Payout typically $30-90 per $100. Low variance.
- **Traditional** (`category:'traditional'`) — 3-5 legs from same pool, no combined floor. Carries `calibratedCombined` (Phase 62 bucket correction — raw 80-95% bucket delivered 67% historically). Big payout, higher variance.

Author BOTH when CHS Lab can assemble each. If neither tier produces a valid candidate, document honestly rather than forcing.

### 6d · Engine modules quick-reference

| Module | Purpose |
|---|---|
| `monte-carlo.js` | `runMonteCarlo(series, gameNum)` — margin distribution, win prob, per-player samples |
| `parlay-builder.js` | `findSafeLines`, `buildReliableParlay`, `buildTraditionalParlay` |
| `edge-detector.js` | `classifyBet` (PLACE/CAUTION/SKIP), Phase 71 guardrails |
| `risk-controls.js` | `analyzeSlateConcentration`, `recommendStake` (Kelly), `shouldSuppressScoringProp` |
| `risk-analytics.js` | `computeSlateRisk`, `computeHistoricalRiskMetrics`, `computeRiskOfRuin` |
| `player-tendencies.js` | `calcExhaustionRisk`, `calcEjectionRisk` per player |

CHS Lab tab on the live site visualizes all of these.

### 6e · Parlay coverage check (Phase 73h, May 22+)

Before moving on to step 7, verify that **every series with a model
prediction for an unsettled game** has at least one FEATURED_PARLAYS
entry on the matching slate. The schema validator
(`validateParlayCoverage` in `js/validators.js`) does this automatically
at boot — any gap surfaces as a `PARLAY-COVERAGE:` error in the red
banner at the top of the page.

```
- After authoring today's parlays, refresh the local server and watch for
  the red validation banner.
- If "PARLAY-COVERAGE: <series> G<N>" appears, you missed a game.
  Common cause: the slate has TWO conference series (e.g., CF-G1 covers
  both OKC-SAS and NYK-CLE) and you only authored parlays for one.
- Add at least one floor or traditional parlay for the missing series
  before committing. The validator will go quiet once coverage exists.
- TEST 28 (Phase 73h) re-runs the same check at test time — push will
  fail if a gap shipped.
```

Why this matters: pre-Phase-73h we silently shipped CF-G1 with three
NYK-CLE parlays but only the model card for the OKC-SAS side — and
nobody noticed until the WCF G1 result review. The validator + test
catch the gap before the deploy.

---

## 7 · Sweep stale labels

```
- Run the linter manually:
    grep -rE "(May|Jun|Jul|Aug)\s+[0-9]+" js/data/bets-data.js js/ui/bets.js js/ui/home.js
  Look for any "TONIGHT (May N)" / "TODAY: ..." / "Wed May N" strings
  that don't match CURRENT_DATE.
- TEST 10 catches most of these automatically, but the linter has a
  ±10 line context window — manually verify section headers and
  banner copy that may not be near archive markers.
```

### 7a · Manual banner sweep (TEST 10 misses these)

```
- TEST 10 looks for date strings near TODAY/TONIGHT keywords. It MISSES:
  (a) Hardcoded slate banners like
      "NEXT — Thu May 7 | R2 G2: CLE @ DET 7:00 PM | ..."
      that don't include TODAY/TONIGHT.
  (b) Section headers like
      "R2 G2 — Thu May N | ..."
      that name a specific game date.
  (c) BET_SLATES['R2-G(N-1)'].label still saying "(Live)" after
      the slate's games have all completed.
- Manually grep js/ui/bets.js for the prior date and the prior slate
  string. Update both:
    - The "NEXT" banner becomes "TONIGHT — <today> | R2 G<today's N>: …"
    - The "R2 G<prior> — <prior date> …" sub-banner becomes
      "R2 G<prior> ARCHIVED — <prior date> | <result summary>"
- This is the same retro that produced TEST 10's "PENDING" trick —
  but bytestrings without TODAY/TONIGHT slip past the regex.
```

---

## 8 · Run the test suite

```
- node test-projections.js
- Expected: "RESULTS: 3481 passed, 0 failed" (or higher if new
  regression guards have been added).
- TEST 9 will fail if any declared bet result disagrees with box
  score reality.
- TEST 10 will fail on stale TODAY/TONIGHT labels.
- TEST 11 (added May 8) will fail on a homeWin/score inversion vs
  reasoning text in any series.games[N].prediction.
- Do not push if anything is failing. Investigate root cause —
  never bypass with --no-verify.
```

---

## 8a · Append CHS shadow ledger entry (CHS Lab tracking)

For each game whose result was just recorded in step 2, also append
a CHS_LEDGER entry to `js/data/chs-ledger.js` so the CHS Lab tab can
score the shadow engine against actuals.

```
- For each new game.winner you set in step 2:
    Compute CHS prediction: calcBlendedProjectionWithCHS(series, seriesId, gameNum)
    Read main prediction:   series.games[N-1].prediction
    Append to CHS_LEDGER:
      {
        date: <CURRENT_DATE>,
        series: <series.id>,
        game: <N>,
        retroactive: false,           // captured pre-game (i.e., this run)
        actual:   { winner, margin, homeScore, awayScore },
        mainPred: { winner, margin, homeScore, awayScore },
        chsPred:  { winner, margin, homeScore, awayScore, marginDeltaVsMain },
      }
- Important: capture chsPred BEFORE editing historical.js this run.
  The point of the ledger is honest pre-game CHS prediction. If you
  refine CHS scenarios mid-run, do it AFTER appending the ledger
  entries for tonight's resolved games.
- TEST 12 validates the ledger schema. If it fails, check the entry
  shape against the schema docstring in chs-ledger.js.
```

**Promote criterion** (CHS Lab scoreboard reports this automatically):
once 10+ ledger entries exist, if CHS clears `winner Δ ≥ +10pp` AND
`MAE Δ ≥ −1.5 pts` vs main, flip `USE_CHS_IN_PROJECTIONS` in
`constants.js` from `false` to `true`. Until then, production stays
on the bare 13-modifier engine.

---

## 8b · Snapshot + settle CHS Lab parlay-builder ledger (Phase 73m)

This is the parlay-builder counterpart to the CHS projection ledger
above. It captures what `buildReliableParlay` + `buildTraditionalParlay`
would suggest for each upcoming game, then settles them after the game.
The CHS Lab tab's "Parlay Builder — Rolling P&L" panel reads this.

```
- Run BEFORE step 10 (commit), AFTER step 2 (results recorded so settle
  can pick up yesterday's games):

    node test-chs-lab-ledger-update.js --settle --snapshot

  This runs settle first (scores yesterday's pending entries against
  the box scores you just recorded), then snapshot (captures tonight's
  + tomorrow's upcoming entries).

- The CLI writes to js/data/chs-lab-ledger.js. Validation:
    - TEST 29 covers schema + outcome consistency
    - boot-time validateChsLabLedger surfaces any schema issues
- If a game's box score lacks per-player detail (no boxScores object),
  settlement will mark legs as 'no-boxscore' and the outcome stays null
  until the box score is filled in. Once boxScores is added (Phase 73i
  pattern), re-run --settle to backfill.

- Output: open the live CHS Lab tab → "Parlay Builder — Rolling P&L"
  panel surfaces the rolling W-L + net P&L + per-entry detail.
- Standalone summary anytime: `node test-chs-lab-ledger-update.js --report`
```

The reliable tier often shows "no parlay" — that's correct behavior.
`buildReliableParlay` only assembles when the joint MC hit rate clears
80% (typically requires positively-correlated legs from the same team).
Most CF games don't pass that bar; the algorithm honestly declines.

---

## 8c · Log + settle your own placed bets (Phase 73n)

Track the bets you actually place — distinct from FEATURED_PARLAYS
(daily-routine-authored) and CHS_LAB_LEDGER (algorithm's own picks).
The CHS Lab tab's "Your Bets vs Algorithm — Rolling P&L" panel reads
this.

**To log a bet** (when placed, typically pre-tip):

```
- Copy USER_BET_TEMPLATE.json to a temp file (e.g., /tmp/bet.json)
  for a single bet, OR build a JSON array of multiple bet objects
  for batch import (recommended when logging several at once).
- Fill in: date, series, game, type ('parlay'|'single'), source
  ('chs-lab' = took algorithm's pick directly, 'chs-lab-modified' =
  swapped/added legs, 'manual-thesis' = pure user pick), stake,
  americanOdds, legs[]. Optional inspiredBy field references a
  CHS_LAB_LEDGER entry by date+series+game.
- Run: node test-user-bet-log.js --add /tmp/bet.json
       (single object)
  OR:   node test-user-bet-log.js --add-batch /tmp/bets.json
       (array of objects)
  Both append to USER_BET_LEDGER with auto-generated ids.
```

**To settle** (after games finish — run after step 2):

```
- node test-user-bet-log.js --settle
  → for each pending entry whose game now has a winner in
    SERIES_DATA, scores legs against actual box score and fills in
    legs[].hit + legs[].actualValue + result = {outcome, pnl}
```

**Anytime**: `node test-user-bet-log.js --report`
→ Rolling P&L summary, per-source breakdown (chs-lab vs modified
vs manual-thesis), per-stat hit rate, divergence signal.

**Divergence signal**: tracks how often you bet outside the
algorithm's direct picks (source !== 'chs-lab') AND won. Once 10+
off-algorithm bets are settled, this distinguishes "you have edge
the model misses" from "algorithm picks beat your modifications."
Long-term goal: at 30+ user-bet history, the algorithm uses these
patterns as a calibration signal.

---

## 9 · Update CONTEXT.md (if anything notable)

```
- New phase entry if the engine, ratings, or scenarios changed
- Bug-fix retrospective entry if a duplicate-key or schema error
  was caught by validators / tests
- Refresh "Last updated" line at the top
- Series Status table refresh (current standings, who's eliminated)
```

Skip if today was purely "record results, update odds, push" — that's
not phase-worthy.

---

## 10 · Commit & deploy

```
- git status to review the change set
- git add only the specific files you touched (NEVER `git add -A`,
  it can pull in stray .tmp / lock files / editor swap files)
- git commit with a descriptive message ending with the standard
  Co-Authored-By trailer
```

**If `.daily-task-dry-run` exists** (first-run safety from step 0b):
```
- DO NOT push. Instead:
    git status --short
    git diff HEAD~1 --stat
    git log -1 --format="%s%n%n%b"
- Report: "DRY RUN — committed locally as <hash>. Review the diff,
  then `rm .daily-task-dry-run` and re-run to enable auto-push."
- Stop here. Skip step 11.
```

**If the sentinel file does NOT exist** (normal mode):
```
- ⚠ PRE-PUSH GUARD (Phase 73f, May 19 2026):
  Before pushing, REBASE on origin/main to absorb anything that
  landed while the daily task was running:

      git fetch origin main
      git pull --rebase origin main

  If the rebase reports NO CONFLICTS:
    - Re-run the test suite (`node test-projections.js`) to confirm
      the rebased state is still green. Engine code on origin/main
      may have changed (e.g. Phase 73 variance amplifier) and the
      data the daily task wrote needs to coexist with it.
    - Proceed with the push below.

  If the rebase reports CONFLICTS:
    - DO NOT auto-resolve. STOP and surface to the user with:
        git status (conflict file list)
        git diff (the actual conflicts)
      Reason: the daily task touches data files that overlap with
      feature work (e.g. the same bet entries, news appends, or
      ledger appends in different positions). Wrong auto-resolve
      can silently corrupt data. Ask the user to resolve.

  WHY this matters: on 5/19 the daily task committed locally at
  09:38 but couldn't push because origin/main had moved 19 commits
  ahead during the run (Phase 73 PR merges landing in parallel).
  The fix was a clean rebase post-facto — the guard above moves
  that step into the daily routine so the push always succeeds OR
  fails loudly with a real reason.

- git push to the working branch
- Fast-forward main:
    git -C <main-worktree> pull --ff-only origin <branch>
    git -C <main-worktree> push origin main
- Verify GitHub Pages picked up the deploy:
    Open https://gasperjw1.github.io/nba-playoff-analyzer/?bust=N
    (bump N each run to bust the CDN cache)
```

---

## 11 · Sanity-check the deployed page

```
- Home page Tonight section shows correct games for today's date
- Featured Parlays section shows ≥3 floor parlays for today
- Bets page subtitle reads "TODAY (YYYY-MM-DD): ..." with right slate
- Per-series tabs show correct active game (G1/G2/G3 …) per series
- Open browser console — no [validators] or [auto-resolve] errors
```

If the validation banner shows up at the top of the page, **fix the
underlying schema issue and redeploy** rather than dismissing it. The
banner is the last line of defense before users see broken data.

---

## Failure modes to watch for

- **Empty per-series tab**: means BETS has no entries for that
  series's active game. Either you forgot to add today's bets, or the
  active-game derivation is off. Check `series.games[N-1].winner` —
  if it's prematurely set, the active game advances too far.
- **`auto-fillable` bets in the console after push**: you forgot to
  fill in a result. Reopen `bets-data.js`, find the bet by id, and
  add the result entry.
- **Validation banner**: a schema error landed despite tests passing.
  Most likely cause: you edited a file the test runner doesn't load
  (e.g. a bets.js literal that violated something). Read the banner
  text and fix the specific field it names.
- **Stale FEATURED_PARLAYS**: today shows yesterday's parlays because
  you forgot to update `date` fields. The home page filters strictly
  by `CURRENT_DATE` — if dates don't match you get an empty grid.

---

## When to **NOT** run this checklist

- During a series midway through G1 (no overnight results yet —
  nothing changes day-to-day except line moves)
- When the user has explicitly told you to pause automated updates
- When you suspect data corruption (banner errors, duplicate keys,
  contradictory predictions). In that case: surface the issue to the
  user, do not auto-fix.

---

## Schema gotchas (silent-fail traps)

These are the data-shape issues that don't fail tests but DO produce
broken UI or wrong renders. Refer back here when something looks off:

- **`boxScores` plural, never `boxScore` singular.** Engine reads
  `priorG.boxScores` so a singular typo makes the data invisible.
  Pre-existing bug found May 8 in OKC-LAL G1 (had been live for days).
- **`homeWin` boolean must match reasoning text.** The Series Analysis
  renderer derives the displayed favorite + score from these fields,
  not the reasoning prose. `homeWin:true` paired with reasoning that
  says away-team-wins produces a card that contradicts itself. TEST 11
  guards this programmatically.
- **`homeScore`/`awayScore` are about the HOME team.** Easy to swap
  when the home team is the road favorite in the betting line. If the
  prediction reasoning says "NYK by 6" and NYK is the away team, then
  homeScore should be the LOWER number, not NYK's number.
- **`margin` must equal `|homeScore - awayScore|`.** Don't hand-author
  margin separately and risk drift from the score fields.
- **Floor parlays use per-leg ≥80%, not combined ≥80%.** Combined
  drops with each leg added; document it honestly. A "floor" parlay
  with a 50% leg is just a regular parlay with marketing.
- **BET_SLATES label + game `recap` text both need flipping** after a
  slate's games complete. Forgot `(Live)` → `(Archive)` is the most
  common; forgetting recap rewrites is the second.
- **`series.games[]` length controls the G-tabs.** A series whose
  array stops at num:2 will silently lack a G3 tab. Add the num:N
  placeholder BEFORE adding bets — otherwise the bets render but
  there's nowhere on Series Analysis to read the prediction.
- **`SLATE_GAME_DATES` is auto-derived** from `BET_SLATES.games[].date`.
  Don't try to hand-edit it; edit the underlying BET_SLATES entry and
  the home page filters update automatically.
- **Multi-day slates are fine.** A single R2-G3 BET_SLATES key can
  span 5/8 (NYK-PHI/SAS-MIN) and 5/9 (DET-CLE/OKC-LAL); the home page
  filters by `date === CURRENT_DATE` so the right subset surfaces
  each day.
- **NEWS is sorted DESC by date in the Home view** (Phase 67). New
  items go at the END of the array, but Latest News surfaces the
  newest 6 via `.sort().slice(0,6)`. If you ever see stale news on
  Home, suspect the sort got reverted (TEST 19 should catch this).
- **Off-day handling**: when today has no scheduled games (rest day
  before G7, between rounds), the Home page's "Tonight's Bets"
  section automatically falls through to tomorrow's bets and
  relabels to "Tomorrow's Bets (Sun May 17)". The daily task
  should:
    - Still author news items even on off-days (G7 preview, rest-day
      injury tracker, opponent preview for the other CF)
    - Verify that tomorrow's BETS entries exist with the right
      `slate`/`series`/`game` fields so the fallback has something
      to show
    - Author at least 1 floor parlay and 1 traditional parlay for
      tomorrow's date so FEATURED_PARLAYS isn't empty
- **Cross-reference BET_SLATES dates** before writing "tonight" /
  "tomorrow" in news bodies. The actual schedule of G7 vs prior
  game depends on the series — G6 5/15 → G7 might be 5/16 (zero
  days rest) or 5/17 (one day rest). DAILY_UPDATE Step 4 (DK
  lookups) is the right place to verify, not authoring news.
