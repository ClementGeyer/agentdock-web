#!/usr/bin/env bash
# Runs on main. Never fetch or execute source from the pull request.
set -euo pipefail

skip() { echo "$1"; exit 0; }

if [ -z "$PR_NUMBER" ]; then
  PR_NUMBER=$(gh api "repos/$GH_REPO/commits/$HEAD_SHA/pulls" --jq '
    [.[] | select(.state == "open" and .base.ref == "debug" and (.head.ref | startswith("claude/issue-")))]
    | if length == 1 then .[0].number else empty end')
fi
[[ "$PR_NUMBER" =~ ^[0-9]+$ ]] || skip "No unique queued PR."

read_pr() {
  gh api "repos/$GH_REPO/pulls/$PR_NUMBER"
}
eligible() {
  jq -e --arg repo "$GH_REPO" --arg sha "$HEAD_SHA" --arg branch "$branch" '
    .state == "open" and .draft == false and .base.ref == "debug" and
    .user.login == "claude[bot]" and .head.repo.full_name == $repo and
    .head.ref == $branch and .head.sha == $sha' >/dev/null
}
queued() {
  gh api "repos/$GH_REPO/issues/$issue" | jq -e '
    .state == "open" and .pull_request == null and
    any(.labels[]; .name == "in-progress") and
    all(.labels[]; .name != "blocked")' >/dev/null
}

pr=$(read_pr)
branch=$(jq -r .head.ref <<<"$pr")
[[ "$branch" =~ ^claude/issue-([0-9]+)-.+$ ]] || skip "Manual branch."
issue=${BASH_REMATCH[1]}
HEAD_SHA=${HEAD_SHA:-$(jq -r .head.sha <<<"$pr")}
eligible <<<"$pr" || skip "PR is not eligible."
queued || skip "Issue is outside the queue."
gh api --paginate "repos/$GH_REPO/issues/$issue/comments?per_page=100" \
  --jq '.[] | select(.author_association == "OWNER" and (.body | contains("<!-- next-issue:start -->"))) | .id' \
  | grep -E '^[0-9]+$' >/dev/null || skip "Missing owner queue request."

rust=false
if [ "$REQUIRE_VERCEL" != true ]; then
  files=$(gh api --paginate "repos/$GH_REPO/pulls/$PR_NUMBER/files?per_page=100" --jq '.[] | .filename, (.previous_filename // empty)')
  if grep -Eq '^(src-tauri/|scripts/release\.mjs$|\.github/(platforms\.json|workflows/(build|rust)\.yml)$)' <<<"$files"; then
    rust=true
  fi
fi

# CI and Rust each wake this workflow. Give external deployments time to report.
for attempt in {1..16}; do
  checks=$(gh pr view "$PR_NUMBER" --json statusCheckRollup,reviewDecision,headRefOid)
  jq -e --arg sha "$HEAD_SHA" '.headRefOid == $sha and .reviewDecision != "CHANGES_REQUESTED"' <<<"$checks" >/dev/null || skip "New head or changes requested."
  if jq -e --argjson rust "$rust" --argjson web "$REQUIRE_VERCEL" '
    [.statusCheckRollup[] | {name: (.name // .context), result: (.conclusion // .state)} | select(.name != "auto-merge")] |
    def passed($name): any(.[]; .name == $name and .result == "SUCCESS");
    passed("ci") and ($rust == false or passed("rust")) and
    ($web == false or passed("Vercel")) and
    all(.[]; .result | IN("SUCCESS","NEUTRAL","SKIPPED"))
  ' <<<"$checks" >/dev/null; then
    break
  fi
  if [ "$REQUIRE_VERCEL" != true ] || [ "$attempt" = 16 ]; then
    skip "Checks incomplete or failed. Recheck manually once green."
  fi
  sleep 15
done

threads=$(gh api graphql --paginate -F n="$PR_NUMBER" -f owner="${GH_REPO%/*}" -f name="${GH_REPO#*/}" -f query='
  query($owner: String!, $name: String!, $n: Int!, $endCursor: String) {
    repository(owner: $owner, name: $name) { pullRequest(number: $n) {
      reviewThreads(first: 100, after: $endCursor) { pageInfo { hasNextPage endCursor }
        nodes { isResolved isOutdated } } } } }' \
  --jq '.data.repository.pullRequest.reviewThreads.nodes[] | select((.isResolved or .isOutdated) | not) | .id // "open"')
[ -z "$threads" ] || skip "Unresolved review threads."
pr=$(read_pr)
eligible <<<"$pr" && queued || skip "Queue or PR changed."
jq -e '.mergeable == true' <<<"$pr" >/dev/null || skip "PR cannot be merged."
gh pr merge "$PR_NUMBER" --squash --match-head-commit "$HEAD_SHA" --subject "$(jq -r .title <<<"$pr") (#$PR_NUMBER)"
# debug is not the default branch, so closing keywords alone are insufficient.
gh issue close "$issue"
gh workflow run next-issue.yml --ref main
