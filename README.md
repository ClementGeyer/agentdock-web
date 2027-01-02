# agentdock-web

Le but et les priorités du projet sont dans [BRIEF.md](BRIEF.md).

[AGENTS.md](AGENTS.md) décrit le suivi par Grokbot, les petits lots automatisés et le travail en local avec Claude ou Codex.

## Commandes

Il faut Node 22 (`.nvmrc`, donc `nvm use`), en 22.22.2 ou plus récent. Il n'y a aucune variable d'environnement.

| Commande | Effet |
| --- | --- |
| `npm ci` | installe les dépendances du lockfile |
| `npm run dev` | lance le site en local sur http://localhost:3000 |
| `npm run lint` | vérifie le code avec ESLint |
| `npm run typecheck` | vérifie les types, sans construire le site |
| `npm test` | lance les tests une fois, puis s'arrête |
| `npm run build` | vérifie les types et construit la version de production |
| `npm start` | sert la version construite par `npm run build` |

L'organisation du code est décrite dans [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
