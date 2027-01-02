#!/usr/bin/env bash
# One issue at a time: ready -> in-progress -> closed by the merge, or blocked.
set -euo pipefail

START='<!-- next-issue:start -->'
: "${BOT_PAT:?The BOT_PAT secret is missing}"

say_as_owner() { GH_TOKEN="$BOT_PAT" gh issue comment "$1" --body "$2" >/dev/null; }

# Failed runs stay visible until the owner intervenes. Never re-ping Claude.
busy=$(gh issue list --label in-progress --limit 1 --json number --jq '.[0].number // empty')
if [ -n "$busy" ]; then
  echo "Waiting for #$busy. Resolve it or move it to blocked before resuming."
  exit 0
fi

next=$(gh issue list --label ready --limit 200 --json number --jq '[.[].number] | min // ""')
[ -n "$next" ] || { echo "No ready issue."; exit 0; }

gh issue edit "$next" --remove-label ready --remove-label blocked --add-label in-progress >/dev/null
if ! say_as_owner "$next" "@claude implement this issue on the assigned claude/issue-$next- branch, following AGENTS.md on debug. Open a PR into debug with Closes #$next. $START"; then
  gh issue edit "$next" --remove-label in-progress --add-label ready >/dev/null
  echo "::error::Could not comment: check that BOT_PAT is valid."; exit 1
fi
echo "#$next handed to Claude."
