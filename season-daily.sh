#!/usr/bin/env bash
# ============================================================
# season-daily.sh — run the right fetch-slate.js phase for the
# time of day, at most once per phase per day.
#
#   any hour        settle open ledger rows via ESPN (safe to repeat), then backfill any
#                   finished game of the last 7 days the record missed (backfill-day.js;
#                   display only, tagged "Backfilled", never counted — commit season-backfill.js)
#   from 11:00 ET   snapshot the NB.AI feed + record tonight's predictions
#                   (the feed refreshes early afternoon; before that it is
#                   usually yesterday's slate, which --record refuses)
#   11:00–13:00 ET  the morning window (morning-1, MORNING_SPEC.md): if NB.AI
#                   is still stale, record from the ESPN fallback right away,
#                   so the morning rows (our number + DraftKings' price at that
#                   moment) are written. They are never replaced; the main
#                   ledger rows are, by a later NB.AI run before tip-off.
#   from 17:00 ET   if NB.AI is still stale or unreachable, record from the ESPN fallback
#                   slate instead (fetch-slate.js --espn). The day stays
#                   open, so a later run records from NB.AI once it
#                   refreshes, replacing the fallback rows before tip-off.
#
# State lives in .season-daily-state (gitignored) so repeat runs in a
# day are no-ops. Run by hand; commands are pinned at the top of
# DAILY_UPDATE.md. auto-daily.sh runs this unattended, then tests, commits the data and pushes.
#
#   ./season-daily.sh            normal run
#   ./season-daily.sh --force    ignore the once-per-day state
#   ./season-daily.sh --hook     never exits non-zero (for any automation)
#   ./season-daily.sh --status   show what has run today (and whether the morning rows were written), do nothing
#   ./season-daily.sh --espn     use the ESPN fallback now (any hour) if NB.AI is stale or down
#   ./season-daily.sh --night    only record the next day's night-before prices (night-1, NIGHT_SPEC.md):
#                                after the last game ends, 8 PM to 10 AM ET; needs no API key
# ============================================================
set -u
cd "$(dirname "$0")" || exit 1

STATE=.season-daily-state
RECORD_FROM_HOUR=11
FALLBACK_FROM_HOUR=17
MORNING_FROM_HOUR=11   # morning-1's window, 11:00 to 13:00 ET (js/season/morning.js)
MORNING_TO_HOUR=13
FORCE=0; HOOK=0; STATUS=0; ESPN=0; NIGHT=0
for a in "$@"; do
  case "$a" in
    --force) FORCE=1 ;;
    --hook) HOOK=1 ;;
    --status) STATUS=1 ;;
    --espn) ESPN=1 ;;
    --night) NIGHT=1 ;;
  esac
done

TODAY=$(TZ=America/New_York date +%F)
HOUR=$((10#$(TZ=America/New_York date +%H)))
touch "$STATE"

log() { echo "[season-daily] $*"; }
done_today() { grep -q "^$1=$TODAY\$" "$STATE"; }
mark() {
  grep -v "^$1=" "$STATE" > "$STATE.tmp" 2>/dev/null || true
  echo "$1=$TODAY" >> "$STATE.tmp"
  mv "$STATE.tmp" "$STATE"
}
fail_exit() { [ "$HOOK" -eq 1 ] && exit 0 || exit 1; }

if [ "$STATUS" -eq 1 ]; then
  log "today (ET) $TODAY, hour $HOUR"
  done_today settle && log "settle: done today" || log "settle: not yet today"
  done_today record && log "record: done today" || log "record: not yet today"
  MROWS=$(grep -c "\"date\":\"$TODAY\"" js/season/data/morning-ledger.js 2>/dev/null || true)
  if [ "${MROWS:-0}" -gt 0 ]; then log "morning rows: ${MROWS} recorded today"
  elif [ "$HOUR" -lt "$MORNING_TO_HOUR" ]; then log "morning rows: none yet — run between ${MORNING_FROM_HOUR}:00 and ${MORNING_TO_HOUR}:00 ET"
  else log "morning rows: none today (the ${MORNING_FROM_HOUR}:00–${MORNING_TO_HOUR}:00 ET window has passed)"; fi
  exit 0
fi

if ! command -v node >/dev/null 2>&1; then
  log "node not found on PATH — nothing run"
  fail_exit
fi

# ── night-before prices (--night): nothing else runs ─────────
if [ "$NIGHT" -eq 1 ]; then
  if out=$(node record-night.js 2>&1); then rc=0; else rc=1; fi
  printf '%s\n' "$out" | sed 's/^/[season-daily] /'
  if printf '%s\n' "$out" | grep -q '(night-1): +[1-9]'; then log "new rows recorded — commit js/season/data/night-ledger.js"; fi
  [ "$rc" -eq 0 ] && exit 0 || fail_exit
fi

# ── 1. settle yesterday's open rows ──────────────────────────
if [ "$FORCE" -eq 1 ] || ! done_today settle; then
  if out=$(node fetch-slate.js --settle 2>&1); then
    mark settle
    log "settle: $(printf '%s\n' "$out" | grep -E '^(Settled|Nothing)' | head -1)"
    printf '%s\n' "$out" | grep -E '^  (ours|report|friend|market|blend|baseline|props|pitch|flat|fade|morning-1) ' | sed 's/^/[season-daily]   /'
    # Last night with the official injury report laid over the feed, as of each tip
    # (injury-view.js; a reconstruction for review, not ledger evidence).
    if iv=$(node injury-view.js --brief 2>&1); then
      printf '%s\n' "$iv" | sed 's/^/[season-daily]   /'
    else
      log "injury view unavailable: $(printf '%s\n' "$iv" | tail -1)"
    fi
  else
    log "settle FAILED: $(printf '%s\n' "$out" | tail -2 | tr '\n' ' ')"
  fi
else
  log "settle: already ran today"
fi

# ── 1b. backfill games the record missed (last 7 days) ───────
# Display-only rows in season-backfill.js (backfill-day.js): the leak-free replay with the injury
# report 60+ minutes before tip, priced at DraftKings' close. Never counted in any record.
if bf=$(node backfill-day.js --write 2>&1); then
  printf '%s\n' "$bf" | grep -E '^(Backfill:|[0-9]{4}-[0-9]{2}-[0-9]{2}: |  [A-Z]{2,4} @ )' | sed 's/^/[season-daily]   /'
else
  log "backfill FAILED: $(printf '%s\n' "$bf" | tail -2 | tr '\n' ' ')"
fi

# ── 1c. grade the night-before prices (after the backfill, which covers missed games) ──
if nt=$(node record-night.js --settle 2>&1); then
  printf '%s\n' "$nt" | grep '^Night ' | sed 's/^/[season-daily]   /'
else
  log "night-before settle FAILED: $(printf '%s\n' "$nt" | tail -1)"
fi

# ── 2. snapshot + record tonight's slate ─────────────────────
espn_fallback() {
  if fb=$(node fetch-slate.js --espn --record 2>&1); then
    log "ESPN fallback: $(printf '%s\n' "$fb" | grep -E '^(Slate |Ledger:|Props ledger:|Pitch |Odds ladders|Morning ledger)' | tr '\n' ' ')"
    printf '%s\n' "$fb" | grep -E '^  ([A-Z]{2,4} @ |check: )' | sed 's/^/[season-daily]   /'
    if printf '%s\n' "$fb" | grep -q '^Ledger: +[1-9]\|[1-9][0-9]* replaced'; then
      log "fallback rows recorded (no NB.AI) — review any 'check:' lines, commit js/season/data/slate-snapshot.js, season-ledger.js, props-ledger.js, pitch-ledger.js, pitch2-ledger.js and morning-ledger.js; run again if NB.AI refreshes before tip-off"
    fi
  else
    log "ESPN fallback FAILED: $(printf '%s\n' "$fb" | tail -2 | tr '\n' ' ')"
  fi
}

if [ "$HOUR" -lt "$RECORD_FROM_HOUR" ] && [ "$FORCE" -eq 0 ] && [ "$ESPN" -eq 0 ]; then
  log "record: before ${RECORD_FROM_HOUR}:00 ET (now ${HOUR}:xx) — run again between ${MORNING_FROM_HOUR}:00 and ${MORNING_TO_HOUR}:00 ET for the morning rows"
elif [ "$FORCE" -eq 1 ] || ! done_today record; then
  NBAI_DOWN=0
  if out=$(node fetch-slate.js --record 2>&1); then
    # Only count the day as done when the feed was today's slate; a stale
    # feed leaves the phase open so a later run retries.
    if printf '%s\n' "$out" | grep -q '^Ledger: +'; then mark record; fi
    log "record: $(printf '%s\n' "$out" | grep -E '^(Slate |Ledger:|Props ledger:|Pitch |Odds ladders|Morning ledger|record skipped)' | tr '\n' ' ')"
    printf '%s\n' "$out" | grep -E '^  [A-Z]{2,4} @ ' | sed 's/^/[season-daily]   /'
    if printf '%s\n' "$out" | grep -q '^Ledger: +[1-9]\|[1-9][0-9]* replaced'; then
      log "new rows recorded — commit js/season/data/slate-snapshot.js, season-ledger.js, props-ledger.js, pitch-ledger.js, pitch2-ledger.js and morning-ledger.js"
    fi
    printf '%s\n' "$out" | grep -q '^record skipped: feed slate is' && NBAI_DOWN=1
  else
    log "record FAILED (NB.AI): $(printf '%s\n' "$out" | tail -2 | tr '\n' ' ')"
    NBAI_DOWN=1
  fi
  # NB.AI stale or unreachable: in the morning window, from FALLBACK_FROM_HOUR,
  # or with --espn, record from ESPN instead. The phase stays open so NB.AI can
  # still replace these rows before tip-off (the morning rows stay as written).
  if [ "$NBAI_DOWN" -eq 1 ]; then
    if [ "$HOUR" -ge "$MORNING_FROM_HOUR" ] && [ "$HOUR" -lt "$MORNING_TO_HOUR" ]; then
      log "morning window (${MORNING_FROM_HOUR}:00–${MORNING_TO_HOUR}:00 ET) and NB.AI not usable yet — recording from ESPN now so the morning rows are written"
      espn_fallback
    elif [ "$HOUR" -ge "$FALLBACK_FROM_HOUR" ] || [ "$ESPN" -eq 1 ]; then
      espn_fallback
    else
      log "NB.AI not usable yet — run again later; from ${FALLBACK_FROM_HOUR}:00 ET this records from ESPN instead (or now: ./season-daily.sh --espn)"
    fi
  fi
else
  log "record: already ran today"
fi

exit 0
