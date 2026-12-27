#!/usr/bin/env bash
# ============================================================
# auto-daily.sh — the hands-off daily run: record, test, commit, push
# ============================================================
# Started by the Claude app's scheduled task; safe to run by hand.
#
#   ./auto-daily.sh           the 11 AM run (season-daily.sh), then publish
#   ./auto-daily.sh --night   the night-before prices (season-daily.sh --night), then publish
#
# Publishing means: commit only the daily DATA files below, push to main (the
# live site) and to this branch. It never commits code, specs, the user's bets
# or the ball-knower files, and it stops without pushing if:
#   - the checkout isn't on the daily branch, or is mid-merge
#   - a test suite fails
#   - someone else's commits are waiting unpushed, or main has moved on in a
#     way that can't be fast-forwarded
# The last line is always "[auto-daily] RESULT: ...". Exit 0 = fine, 1 = needs a look.
# ============================================================
set -u
cd "$(dirname "$0")" || exit 1
BRANCH=${AUTO_BRANCH:-claude/daily-5-22}
FILES="slate-snapshot season-ledger props-ledger pitch-ledger pitch2-ledger morning-ledger season-backfill night-ledger"
MODE=day; [ "${1:-}" = "--night" ] && MODE=night

say() { echo "[auto-daily] $*"; }
stop() { say "RESULT: $*"; exit 1; }

LOCK=.git/auto-daily.lock
if ! mkdir "$LOCK" 2>/dev/null; then
  # a lock left by a run that died is cleared after an hour
  [ -n "$(find "$LOCK" -maxdepth 0 -mmin +60 2>/dev/null)" ] || stop "another automatic run is in progress"
fi
trap 'rmdir "$LOCK" 2>/dev/null' EXIT

[ "$(git branch --show-current)" = "$BRANCH" ] || stop "not on $BRANCH; nothing run"
[ ! -e .git/MERGE_HEAD ] && [ ! -d .git/rebase-merge ] && [ ! -d .git/rebase-apply ] || stop "a merge or rebase is in progress; nothing run"

# Start from what's published. Unpushed commits are someone's unfinished work: record, but don't publish them.
HOLD=""
if git fetch -q origin main; then
  # (its own commits from a day the push failed are fine to publish now)
  if git log --format=%s origin/main..HEAD | grep -qv '(automatic)$'; then HOLD="there are unpushed commits that this run didn't make"
  elif [ -n "$(git rev-list HEAD..origin/main)" ]; then git merge -q --ff-only origin/main || HOLD="main has changes that can't be merged cleanly here"; fi
else HOLD="GitHub couldn't be reached"; fi

T=$(mktemp -d); trap 'rm -rf "$T"; rmdir "$LOCK" 2>/dev/null' EXIT
if [ "$MODE" = night ]; then ./season-daily.sh --night || stop "night-before prices not recorded (see above)"
else ./season-daily.sh 2>&1 | tee "$T/run"; fi
WARN=""; grep -q 'FAILED' "$T/run" 2>/dev/null && WARN=" — but a step failed: $(grep -h -m1 'FAILED' "$T/run" | sed 's/^\[season-daily\] //')"
finish() { say "RESULT: $*$WARN"; [ -z "$WARN" ] && exit 0 || exit 1; }

# Only files git already tracks, and only those that changed.
CHANGED=()
for f in $FILES; do
  p="js/season/data/$f.js"
  git ls-files --error-unmatch "$p" >/dev/null 2>&1 && ! git diff --quiet HEAD -- "$p" && CHANGED+=("$p")
done
if [ ${#CHANGED[@]} -eq 0 ]; then
  [ -z "$HOLD" ] && [ -n "$(git rev-list origin/main..HEAD 2>/dev/null)" ] || finish "nothing new to publish"
fi

env -u ODDS_API_KEY node test-season.js >"$T/season" 2>&1 & A=$!
env -u ODDS_API_KEY node test-odds.js >"$T/odds" 2>&1 & B=$!
wait $A; RA=$?; wait $B; RB=$?
say "tests: $(grep -h ' passed, ' "$T/season" "$T/odds" | tr '\n' ' ')"
if [ $RA -ne 0 ] || [ $RB -ne 0 ]; then
  grep -h -E '✗|Error' "$T/season" "$T/odds" | head -10
  stop "tests failed; the data is saved on this Mac but not committed or pushed"
fi

DAY=$(TZ=America/New_York date '+%b %-d')
[ "$MODE" = night ] && MSG="Night-before prices, recorded $DAY (automatic)" || MSG="Daily run $DAY: settle and record (automatic)"
if [ ${#CHANGED[@]} -gt 0 ]; then
  git commit -q -m "$MSG" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" -- "${CHANGED[@]}" || stop "the commit failed; nothing pushed"
  say "committed: ${CHANGED[*]##*/}"
fi
[ -z "$HOLD" ] || stop "committed but not pushed: $HOLD"
git push -q origin HEAD:main || stop "committed, but the push to main failed"
git push -q origin "HEAD:$BRANCH" || stop "main is updated, but the push to $BRANCH failed"
finish "published to the live site ($(git rev-parse --short HEAD)); the page updates in a minute or two"
