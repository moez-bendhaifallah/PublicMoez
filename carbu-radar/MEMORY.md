# MEMORY.md - Journal de Relais Multi-Agents (`carbu-radar`)

> Fichier vivant mis à jour par chaque agent à la fin de son jalon pour passer le relais proprement au suivant.

---

## État courant
- **Version :** `0.1.0-alpha` (Jalon 2 terminé)
- **Tests :** `npm test` (26/26 tests verts sur Node 24)
- **CI GitHub Actions :** `.github/workflows/carbu-radar-ci.yml`
- **Sauvegarde miroir :** synchronisation automatique vers GitLab à chaque push sur `main` (`.github/workflows/mirror-gitlab.yml`)

---

## Journal de relais

### Jalon 1 - Google Antigravity (2026-12-28)
- Posé le Harnais Universel à la racine de `PublicMoez` : `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`.
- Créé le socle `carbu-radar/` (`package.json`, `src/config.js`, `tests/smoke.test.js`, `README.md`, `MEMORY.md`).
- Vérifié en direct le schéma de l'API officielle `data.economie.gouv.fr` (9 851 stations actives au 28/12/2026).
- Ajouté le workflow CI `.github/workflows/carbu-radar-ci.yml`.
- **Relais passé au Jalon 2 (OpenAI Codex).**

---

### Jalon 2 - OpenAI Codex (2026-12-28)

- Ajout de `src/api.js` et `src/radar.js` pour interroger le flux officiel, normaliser les stations, classer les prix et calculer la fraîcheur et les économies.
- Interface mobile dans `index.html`, `styles.css` et `src/app.js` avec six carburants, itinéraires et reprise après erreur.
- `tests/api.test.js` et `tests/radar.test.js` ajoutent 22 tests. Les 26 tests passent sous Node 24.18.0.
- Vérification directe du flux Gazole à Lyon (23 stations). Chrome à 360 px avec données simulées, erreur, liste vide et adresse longue contenant du HTML, sans débordement.
- Pour le Jalon 3, vérifier les requêtes depuis GitHub Pages et la navigation mobile réelle. Les statistiques concernent uniquement les 50 premières stations au maximum. Une date future est signalée comme inconnue.

## Cahier des charges du Jalon 2

### 1. Contrat API officiel vérifié (OpenDataSoft v2.1)
- **URL de base** (déjà dans `src/config.js`) :
  `https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/prix-des-carburants-en-france-flux-instantane-v2/records`
- **Paramètres utiles :**
  - `limit=50`
  - `where` :
    - Si saisie = code postal 5 chiffres (ex. `75015`) : `cp="75015"`
    - Si saisie = département 2 ou 3 chiffres (ex. `75` ou `974`) : `code_departement="75"` (ou `startswith(cp, "75")`)
    - Si saisie = nom de ville (ex. `Lyon`) : `search(ville, "Lyon")`
    - Filtrer toujours sur un prix non nul pour le carburant choisi (ex. `gazole_prix is not null`).
  - `order_by` : ex. `gazole_prix asc`
- **Champs JSON vérifiés par station (`results[]`) :**
  - `id` (number), `cp` (string), `ville` (string), `adresse` (string), `departement` (string)
  - Prix & date ISO par carburant :
    - Gazole : `gazole_prix`, `gazole_maj`
    - SP95-E10 : `e10_prix`, `e10_maj`
    - SP98 : `sp98_prix`, `sp98_maj`
    - E85 : `e85_prix`, `e85_maj`
    - SP95 : `sp95_prix`, `sp95_maj`
    - GPLc : `gplc_prix`, `gplc_maj`
  - Infos pratiques : `horaires_automate_24_24` (`"Oui"` / `"Non"`), `services_service` (`string[]` ou `null`), `geom` (`{ lon, lat }`).

### 2. Livrables attendus pour le Jalon 2
1. **Logique métier pure et testable (ES Modules, zéro dépendance) :**
   - `carbu-radar/src/api.js` : construction sécurisée de l'URL de requête (`buildApiUrl`), échappement propre de la recherche utilisateur, appel `fetch` injectable pour les tests.
   - `carbu-radar/src/radar.js` :
     - Normalisation d'une station (`normalizeStation`) : prix formaté, adresse complète, automate 24/24, liste de services courte.
     - Calcul de fraîcheur (`computeFreshness(majIso, now)`) selon les seuils dans `src/config.js` :
       - `<= 24h` : `fresh` (badge vert, ex. « Il y a 4h »)
       - `<= 72h` : `recent` (badge ambre, ex. « Il y a 2j »)
       - `> 72h` ou absent : `stale` (badge gris/rouge, ex. « Ancien : 12j »)
     - Tri par prix croissant (`rankStations`) + option/filtre propre des prix invalides ou manquants.
     - Résumé statistique (`summarizeStations` : prix min, moyen, max, économie potentielle sur un plein de 50 L entre la moins chère et la plus chère).
2. **Interface web statique mobile-first (`carbu-radar/index.html`, `carbu-radar/styles.css`, `carbu-radar/src/app.js`) :**
   - Zéro dépendance externe, aucun débordement horizontal à `360 px`.
   - Formulaire simple : champ Ville / Code postal (ex. `Paris`, `69001`, `33000`) + sélecteur de carburant (`Gazole`, `SP95-E10`, `SP98`, `E85`) + bouton « Rechercher ».
   - Bandeau KPI rapide : meilleur prix trouvé, prix moyen, économie estimée sur un plein de 50 L.
   - Cartes stations claires : rang (#1, #2...), prix mis en avant, badge de fraîcheur coloré, adresse + ville, badge « 24h/24 » si automate, lien discret « Itinéraire » (OpenStreetMap / Google Maps via coordonnées ou adresse).
   - États propres : état initial accueillant, chargement, 0 résultat, erreur réseau avec bouton réessayer.
   - Sécurité XSS : rendu DOM sécurisé (`textContent` / `createElement`, zéro `innerHTML` sur données API).
3. **Tests unitaires complets (`carbu-radar/tests/*.test.js`) :**
   - Couvrir `buildApiUrl` (CP, département, ville, caractères spéciaux), `normalizeStation`, `computeFreshness` (vert/ambre/ancien/invalide), `rankStations` et `summarizeStations`.
   - `npm test` doit passer à 100 % sous Node 24.
4. **Passage de relais :**
   - Ajouter une entrée **« Jalon 2 - OpenAI Codex »** dans ce fichier `carbu-radar/MEMORY.md` (résumé des fichiers ajoutés, nombre de tests, points d'attention éventuels pour la revue du Jalon 3).
   - Ouvrir une PR (ou pousser sur `main` selon l'instruction de l'utilisateur).
