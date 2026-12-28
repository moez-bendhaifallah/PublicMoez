# AGENTS.md - Portable Multi-Agent Cloud Harness (`PublicMoez`)

> Contrat universel et source de vérité unique pour tout agent IA (**Antigravity Cloud/Local**, **OpenAI Codex**, **Claude Code**, **GitHub Copilot / Codespaces**, **Gemini CLI**, **Cursor**, **OpenCode / Aider / Cline**, ou modèles open-weights **DeepSeek / Qwen / Mistral**) intervenant sur `PublicMoez`.

---

## 0. Mode 100 % Cloud, Prérequis & Protocole d'Initiation

Ce dépôt fonctionne en **mode 100 % Cloud / zéro SSD local** :
- **Source de vérité unique :** GitHub (`moez-bendhaifallah/PublicMoez`, branche `main`), avec miroir temps réel automatique vers GitLab (`.github/workflows/mirror-gitlab.yml`).
- **Tests & livraisons :** 100 % automatisés sur **GitHub Actions**.
- **Pointeurs multi-agents (zéro duplication) :**
  - `AGENTS.md` : cerveau unique (Antigravity, OpenAI Codex, Jules, OpenCode, Aider, Qwen Code).
  - `CLAUDE.md` : pointeur Claude Code -> renvoie ici.
  - `GEMINI.md` : pointeur Gemini CLI -> renvoie ici.
  - `.github/copilot-instructions.md` : pointeur GitHub Copilot / Codespaces -> renvoie ici.

### Protocole d'initiation obligatoire (au début de chaque session)
1. **Vérifier l'environnement et les outils/connecteurs :** confirmer l'accès Git (`git status`, branche `main` synchronisée) et les outils requis (`node`, `npm`, `gh` si présent). Si un connecteur ou plugin manque, le signaler à l'utilisateur au lieu d'improviser.
2. **Lire la mémoire du module visé** avant de toucher une seule ligne :
   - Pour `carbu-radar/` : lire `carbu-radar/MEMORY.md` et `carbu-radar/README.md`.
3. **Vérifier la ligne de base :** lancer `npm test` dans `carbu-radar/` avant toute modification.
4. **Clôture propre :** `npm test` 100 % vert -> mise à jour de `carbu-radar/MEMORY.md` (journal de relais multi-agents) -> commit clair (ou PR) -> vérifier que les workflows GitHub Actions passent au vert.

### Prompt d'amorçage universel (DeepSeek, Qwen, Mistral ou agent générique)
À coller en début de session si l'agent ne lit pas automatiquement `AGENTS.md` :

```text
Ce dépôt tourne en 100 % Cloud sur GitHub (zéro SSD local, CI/CD via GitHub Actions).
Avant toute modification :
1. Vérifie ton accès au dépôt et aux outils requis (git, node, npm) ; signale-moi s'il manque un connecteur.
2. Lis AGENTS.md à la racine, puis carbu-radar/MEMORY.md et carbu-radar/README.md.
3. Lance `npm test` dans `carbu-radar/` pour vérifier la ligne de base.
4. Résume-moi ton plan avant de coder.
```

---

## 1. Règles d'ingénierie (`carbu-radar/`)

- **Zéro dépendance npm lourde :** HTML5 / CSS3 / JavaScript ES Modules natif + `node --test` (Node 24+).
- **Mobile-first strict :** aucun débordement horizontal sur largeur `360 px`, boutons accessibles, lisibilité claire en extérieur.
- **Sécurité frontend :** ne jamais injecter de données API non échappées via `innerHTML` (préférer `textContent` / création DOM sécurisée contre les XSS).
- **Fiabilité & tests :** séparer la logique métier pure (`src/*.js` : requête, parsing, filtrage, tri, fraîcheur) de la couche DOM (`src/app.js`), afin que toute la logique soit testable à 100 % sans navigateur via `npm test`.
- **Dépôt 100 % public :** ne jamais committer de secrets, tokens, clés API privées ou références à des projets privés.
