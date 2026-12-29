# CarbuRadar - Vitrine 100 % Cloud & Relais Multi-Agents

Mini-application web mobile-first qui interroge l'API officielle ouverte des prix des carburants en France (`data.economie.gouv.fr`) pour afficher rapidement les stations les moins chères avec un indicateur clair de fraîcheur des prix.

👉 **Démo en ligne (déployée en 100 % Cloud via GitHub Pages) :**
https://moez-bendhaifallah.github.io/PublicMoez/

Ce projet accompagne la série d'articles sur **[Moez Tech Corner](https://moeztechcorner.com)** :
> *« Zéro SSD, 100 % Cloud : Coder depuis son téléphone avec un Harnais Multi-Agents »*

## Démo réelle de relais multi-agents (100 % Cloud)

| Jalon | Agent IA | Rôle | Statut |
|---|---|---|---|
| **Jalon 1** | **Google Antigravity** | Harnais Universel (`AGENTS.md` + pointeurs), structure, contrat API vérifié, CI GitHub Actions | ✅ Terminé |
| **Jalon 2** | **OpenAI Codex** | Reprise à froid via `AGENTS.md` + `MEMORY.md`, implémentation complète du MVP + 22 tests unitaires ([PR #1](https://github.com/moez-bendhaifallah/PublicMoez/pull/1)) | ✅ Terminé |
| **Jalon 3** | **Google Antigravity** | Revue de code (correction Corse `2A`/`2B` + timeout réseau `AbortController`), tests de non-régression (29 tests verts) et déploiement automatique GitHub Pages | ✅ Terminé |
| **Jalon 4** | **Google Antigravity** | Ajout du lien mailto de contact éditeur (`moez.ben@gmail.com`) en pied de page, test de non-régression (30 tests verts), v0.1.1 et déploiement GitHub Pages | ✅ Terminé |

## Lancer les tests (Node 24+, zéro dépendance)

```bash
cd carbu-radar
npm test
```

## Source de données officielle

- API Open Data du Ministère de l'Économie :
  `https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/prix-des-carburants-en-france-flux-instantane-v2/records`
