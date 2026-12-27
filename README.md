# agentdock-web

Le but et les priorités du projet sont dans [BRIEF.md](BRIEF.md).

## Commandes

Il faut Node 22 (`.nvmrc`, donc `nvm use`), en 22.22.2 ou plus récent. Aucune variable d'environnement n'est nécessaire. Les deux de `.env.example` sont facultatives : elles activent le suivi des visites et des clics avec revlog.

| Commande | Effet |
| --- | --- |
| `npm ci` | installe les dépendances du lockfile |
| `npm run dev` | lance le site en local sur http://localhost:3000 |
| `npm run lint` | vérifie le code avec ESLint |
| `npm test` | lance les tests une fois, puis s'arrête |
| `npm run build` | vérifie les types et construit la version de production |
| `npm start` | sert la version construite par `npm run build` |

L'organisation du code est décrite dans [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
