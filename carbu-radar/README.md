# CarbuRadar - Vitrine 100 % Cloud & Relais Multi-Agents

Mini-application web mobile-first qui interroge l'API officielle ouverte des prix des carburants en France (`data.economie.gouv.fr`) pour afficher rapidement les stations les moins chères avec un indicateur clair de fraîcheur des prix.

Ce projet accompagne la série d'articles sur **[Moez Tech Corner](https://moeztechcorner.com)** :
> *« Zéro SSD, 100 % Cloud : Coder depuis son téléphone avec un Harnais Multi-Agents »*

## Démo réelle de relais multi-agents (100 % Cloud)

| Jalon | Agent IA | Rôle | Statut |
|---|---|---|---|
| **Jalon 1** | **Google Antigravity** | Harnais Universel (`AGENTS.md` + pointeurs), structure, contrat API vérifié, CI GitHub Actions | ✅ Terminé |
| **Jalon 2** | **OpenAI Codex** | Reprise à froid via `AGENTS.md` + `MEMORY.md`, implémentation complète du MVP + tests unitaires | ✅ Terminé |
| **Jalon 3** | **Google Antigravity** | Revue technique, tests de non-régression, déploiement automatique GitHub Pages | ⏳ À venir |

## Lancer les tests (Node 24+, zéro dépendance)

```bash
cd carbu-radar
npm test
```

## Source de données officielle

- API Open Data du Ministère de l'Économie :
  `https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/prix-des-carburants-en-france-flux-instantane-v2/records`
