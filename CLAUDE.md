# OpenFox

@AGENTS.md

## Équipe d'agents Claude Code (config globale ~/.claude)

Ce projet utilise l'infra globale : agents (analyst, architect, tester, developer, reviewer, etc.), workflows `/feature`, `/fix`, `/ship` et le protocole `~/.claude/team/PROTOCOL.md`.

- Toute demande de développement non triviale lance `/feature`, tout bug lance `/fix`, toute clôture de branche lance `/ship`, même sans que je tape la commande. Pas pour une question ou une modif de quelques lignes.
- Les livrables de workflow vont dans `docs/work/<slug>/`. Ce dossier n'existe pas encore et `docs/` contient la doc du projet : ne rien commiter de `docs/work/` sans me demander.
- Tests : `npm run test:unit` pour le rythme normal, `npm test` (unit + e2e) avant de finir. Qualité : `npm run lint`, `npm run typecheck`, `npm run format`, `npm run duplicate`.
- Le hook git pre-commit (`.husky/pre-commit`) lance prettier, lint, typecheck, duplicate et toute la suite de tests : un commit est lent et peut échouer. Ne jamais contourner avec `--no-verify`.
- Le dev server tourne peut-être déjà (port 10469) : ne pas le tuer.
- Remotes : `origin` est mon fork (ymah/openfox), `upstream` est co-l/openfox. Ne rien pousser sur upstream.
