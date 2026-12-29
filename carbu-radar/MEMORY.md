# MEMORY.md - Journal de Relais Multi-Agents (`carbu-radar`)

> Fichier vivant mis à jour par chaque agent à la fin de son jalon pour passer le relais proprement au suivant.

---

## État courant
- **Version :** `0.1.1` (en production - contact éditeur intégré en pied de page)
- **URL publique :** https://moez-bendhaifallah.github.io/PublicMoez/
- **Tests :** `npm test` (30/30 tests verts sur Node 24)
- **CI & Déploiement GitHub Actions :**
  - `.github/workflows/carbu-radar-ci.yml` (tests automatisés)
  - `.github/workflows/deploy-carbu-radar.yml` (tests + publication statique GitHub Pages)
- **Sauvegarde miroir :** synchronisation automatique vers GitLab à chaque push sur `main` (`.github/workflows/mirror-gitlab.yml`)

---

## Journal de relais

### Jalon 1 - Google Antigravity (2026-12-28)
- Posé le Harnais Universel à la racine de `PublicMoez` : `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`.
- Créé le socle `carbu-radar/` (`package.json`, `src/config.js`, `tests/smoke.test.js`, `README.md`, `MEMORY.md`).
- Vérifié en direct le schéma de l'API officielle `data.economie.gouv.fr` (9 851 stations actives au 28/12/2026).
- Ajouté le workflow CI `.github/workflows/carbu-radar-ci.yml`.
- **Relais passé au Jalon 2 (OpenAI Codex).**

### Jalon 2 - OpenAI Codex (2026-12-28)
- Reprise à froid via `AGENTS.md` et `MEMORY.md` sur la branche `codex/carbu-radar-jalon-2` (PR #1, commit `1b969aa`).
- Ajout de `src/api.js` et `src/radar.js` pour interroger le flux officiel, normaliser les stations, classer les prix et calculer la fraîcheur et les économies.
- Interface mobile dans `index.html`, `styles.css` et `src/app.js` avec six carburants, itinéraires et reprise après erreur (zéro `innerHTML`, 360 px vérifié).
- `tests/api.test.js` et `tests/radar.test.js` ajoutent 22 tests (26/26 verts sous Node 24).
- **Relais passé au Jalon 3 (Google Antigravity).**

### Jalon 3 - Google Antigravity (2026-12-28)
- Revue technique complète de la PR #1 puis fusion propre dans `main` (conservation de l'historique multi-agents).
- **Points détectés et corrigés lors de la revue :**
  1. **Corse (`2A` / `2B`) :** le filtre département ne matchait que `\d{2,3}`, ce qui renvoyait `0` station sur `2A`/`2B` au lieu de 59 stations en direct sur `2A`. Corrigé dans `src/api.js` (`code_departement="2A"` / `"2B"`, insensible à la casse).
  2. **Robustesse réseau mobile :** ajout d'un timeout `AbortController` (10 s par défaut) dans `fetchStations` pour éviter qu'une connexion mobile bloquée ne fige le bouton de recherche, plus garde `typeof query !== "string"`.
  3. **Cohérence typographique :** remplacement des tirets cadratins par des tirets simples dans `src/app.js`.
- Ajout de 3 tests de non-régression dans `tests/api.test.js` (29/29 tests verts sous Node 24).
- Activation de **GitHub Pages** (mode workflow) et ajout de `.github/workflows/deploy-carbu-radar.yml` (tests obligatoires -> staging des fichiers statiques uniquement -> déploiement automatique sur `https://moez-bendhaifallah.github.io/PublicMoez/`).

### Jalon 4 - Google Antigravity (2026-12-29)
- Ajout du lien mailto de contact éditeur (`moez.ben@gmail.com`) dans le pied de page de `index.html` et ajustement de la mise en forme responsive dans `styles.css`.
- Ajout d'un test de non-régression sur le pied de page dans `tests/smoke.test.js` (30/30 tests verts).
- Passage en version `0.1.1` et déploiement automatique GitHub Pages via GitHub Actions.
