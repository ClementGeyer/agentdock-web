#!/usr/bin/env bash
# Usage: ./new-project.sh nom-du-projet [--public]
set -euo pipefail

NAME=${1:?Usage: ./new-project.sh nom-du-projet [--public]}
VISIBILITY=${2:---private}
case "$VISIBILITY" in --public|--private) ;; *) echo "Option inconnue : $VISIBILITY"; exit 1 ;; esac
gh auth status >/dev/null 2>&1 || { echo "Connecte-toi d'abord : gh auth login"; exit 1; }

OWNER=$(gh api user --jq .login)
REPO="$OWNER/$NAME"
TEMPLATE="$OWNER/project-template"

cd "$(dirname "${BASH_SOURCE[0]}")/.."
[ ! -e "$NAME" ] || { echo "Le dossier $PWD/$NAME existe déjà."; exit 1; }

echo "→ Création de $REPO"
gh repo create "$REPO" "$VISIBILITY" --template "$TEMPLATE"
for _ in $(seq 1 20); do # GitHub copie les fichiers en différé
  gh api "repos/$REPO/contents/BRIEF.md" >/dev/null 2>&1 && break
  sleep 2
done
gh repo clone "$REPO" "$NAME"
cd "$NAME"

sed -i.bak "s|__REPO__|$REPO|" docs/GROKTEAM.md && rm docs/GROKTEAM.md.bak
printf '# %s\n\nLe but et les priorités du projet sont dans [BRIEF.md](BRIEF.md).\n' "$NAME" > README.md
git rm -q --cached new-project.sh && rm new-project.sh
git add -A
git commit -qm "Set up project"
git push -q origin HEAD:main

echo "→ Branche debug (par défaut) et réglages"
git checkout -qb debug
git push -qu origin debug
gh repo edit "$REPO" --default-branch debug --delete-branch-on-merge --enable-squash-merge

echo "→ Labels"
gh label create ready --repo "$REPO" --color 0E8A16 --description "Prête à être codée" --force
gh label create in-progress --repo "$REPO" --color FBCA04 --description "Claude est dessus" --force
gh label create blocked --repo "$REPO" --color D93F0B --description "Attend une réponse" --force

echo "→ Secrets (la saisie reste masquée)"
for S in CLAUDE_CODE_OAUTH_TOKEN BOT_PAT; do
  if [ -n "${!S:-}" ]; then printf '%s' "${!S}" | gh secret set "$S" --repo "$REPO"
  else gh secret set "$S" --repo "$REPO"; fi
done

echo "→ Protection de main"
gh api -X POST "repos/$REPO/rulesets" --input - >/dev/null 2>&1 <<'JSON' || echo "  Pas disponible (repo privé sur un compte gratuit) : main n'est pas protégée."
{"name":"main","target":"branch","enforcement":"active",
 "conditions":{"ref_name":{"include":["refs/heads/main"],"exclude":[]}},
 "rules":[{"type":"deletion"},{"type":"non_fast_forward"},
  {"type":"pull_request","parameters":{"required_approving_review_count":0,"dismiss_stale_reviews_on_push":false,"require_code_owner_review":false,"require_last_push_approval":false,"required_review_thread_resolution":false}}]}
JSON

echo
echo "✓ Prêt : https://github.com/$REPO (dossier : $PWD)"
echo "Vérifie que l'app Claude a accès à ce repo : https://github.com/apps/claude"
echo "Puis envoie ce message à la team Grok : $PWD/docs/GROKTEAM.md"
