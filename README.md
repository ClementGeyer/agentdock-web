# project-template

Le point de départ de mes projets Grokbot + Claude.

Grokbot remplit `BRIEF.md` et crée les issues. Claude les code une par une. Une PR verte est mergée dans `debug`, puis l'issue suivante démarre. Je passe `debug` sur `main` à la main.

## Installer le template (une seule fois)

Depuis ce dossier, avec [`gh`](https://cli.github.com) connecté :

```bash
git init -b main && git add -A && git commit -m "Template"
gh repo create project-template --private --source . --push
gh repo edit --template
```

Il faut aussi :

1. **L'app Claude** installée sur tous tes repos : https://github.com/apps/claude
2. **`CLAUDE_CODE_OAUTH_TOKEN`** : lance `claude setup-token`.
3. **`BOT_PAT`** : un token GitHub « fine-grained » sur tous tes repos, avec *Issues* et *Pull requests* en lecture et écriture. Il sert à taguer Claude à ta place. Note sa date d'expiration.

Garde les deux tokens dans ton gestionnaire de mots de passe : le script les demande à chaque projet.

## Commencer un projet

```bash
./new-project.sh nom-du-projet            # privé
./new-project.sh nom-du-projet --public
```

Ensuite, envoie le contenu de `docs/GROKTEAM.md` à la team Grok. Tous les projets sont en Next.js sur Vercel. Une fois la première issue mergée, connecte le repo dans Vercel, vérifie que la branche de production est `main` et ajoute les variables d'environnement. Le déploiement Vercel devra alors aussi être vert pour merger.

## Qui écrit quoi

Chaque issue est codée par un nouveau Claude, sans mémoire des précédentes : tout ce qu'il doit savoir est dans le repo ou dans l'issue.

| Fichier | Contenu | Tenu par |
| --- | --- | --- |
| `BRIEF.md` | but, priorités, décisions (une page) | Grok, avec ta validation |
| `docs/MARKETING.md` | cible, messages, ton, SEO | rôle marketing |
| `docs/DESIGN.md` | style, couleurs, composants | rôle design |
| `docs/ARCHITECTURE.md` | organisation du code, choix techniques | Claude, en codant |
| `CLAUDE.md` | règles de travail de Claude | toi |

## Les labels

| Label | Sens |
| --- | --- |
| `ready` | prête, attend son tour (la plus petite en numéro passe en premier) |
| `in-progress` | Claude est dessus |
| `blocked` | attend une réponse ; remets `ready` pour relancer |

## Quand Grok n'a plus de quota

Sur claude.ai/code (ou l'onglet Code de l'appli), ouvre le repo sur la branche `debug` et écris :

> Utilise le skill grokteam. Je veux avancer sur la page de contact.

Claude fait le point, discute avec toi, met `BRIEF.md` et `docs/` à jour et crée les issues. Quand Grok revient, il relit le brief et les issues, et reprend de là.

## Si ça coince

- **Claude n'a plus de quota :** rien à faire, l'issue est relancée toutes les 3 heures environ. Si c'est la review qui a échoué, elle est relancée aussi (20 essais maximum, puis `blocked`).
- **La PR ne merge pas** (check rouge, conflit, remarque de review) : Claude est relancé jusqu'à 3 fois, puis l'issue passe en `blocked`.
- **Rien ne démarre :** regarde l'onglet Actions → *Next issue*. La cause la plus probable est un `BOT_PAT` expiré.
