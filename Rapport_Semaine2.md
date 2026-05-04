# Rapport de Stage — Semaine 2
**Période : 20 au 24 avril 2026**
**Stagiaire :** [Votre Prénom NOM]
**Tuteur de stage :** M. Vaillant
**Structure d'accueil :** Abbeville Solidaire

---

## 1. Définition des critères de choix des outils de traduction

Avant de sélectionner les outils, une grille de critères a été établie afin d'objectiver les choix :

| Critère | Description |
|---|---|
| **Gratuité / coût** | Outils gratuits ou à faible coût, compatibles avec le budget d'une association |
| **Évolutivité** | Possibilité d'ajouter de nouvelles langues facilement, sans refonte technique |
| **Qualité linguistique** | Traductions validées ou validables par des locuteurs natifs ou des linguistes |
| **Couverture des langues** | Bibliothèque suffisante incluant les langues cibles du projet (anglais, arabe, tigrinia, pachto, espagnol, portugais…) |
| **Intégration technique** | Compatibilité avec l'environnement Next.js / React du site |
| **Traduction statique vs dynamique** | Capacité à gérer à la fois les contenus fixes (interface) et les contenus dynamiques (actualités, ressources) |
| **Vocalisation** | Disponibilité d'une API de synthèse vocale (text-to-speech) associée |
| **Maintenabilité** | Facilité de mise à jour autonome après la fin du stage |

---

## 2. Comparaison des outils et propositions retenues

### 2.1 Traduction des parties fixes (interface du site)

| Outil | Avantages | Inconvénients | Retenu ? |
|---|---|---|---|
| **Traduction manuelle + fichiers JSON** | Contrôle total, qualité maximale, gratuit | Long, nécessite des locuteurs natifs | ✅ **Retenu** (base) |
| **DeepL API (Free)** | Excellente qualité, 500 000 car./mois gratuit | Langues minoritaires limitées (pas tigrinia) | ✅ **Retenu** (langues supportées) |
| **Google Translate API** | Couverture maximale des langues | Qualité variable, payant au-delà d'un quota | ✅ **Retenu** (langues rares) |
| **LibreTranslate** | Open source, auto-hébergeable, gratuit | Qualité inférieure à DeepL | ⚠️ En réserve |

**Proposition retenue pour les parties fixes :** fichiers de traduction JSON gérés manuellement, avec assistance de DeepL pour les langues courantes et Google Translate pour les langues à faible ressource (tigrinia, pachto).

### 2.2 Traduction dynamique (fil d'actualités, ressources)

| Outil | Avantages | Inconvénients | Retenu ? |
|---|---|---|---|
| **DeepL API** | Qualité élevée, intégration facile | Quota limité en version gratuite | ✅ **Retenu** |
| **Google Cloud Translation** | Très large couverture, fiable | Facturation à l'usage | ✅ **Retenu** (fallback) |
| **Traduction côté client (navigateur)** | Aucun coût serveur | Dépend de l'appareil, latence | ⚠️ Non retenu |

### 2.3 Vocalisation des textes (text-to-speech)

| Outil | Avantages | Inconvénients | Retenu ? |
|---|---|---|---|
| **Web Speech API (navigateur)** | Natif, gratuit, sans API | Couverture langue variable selon OS | ✅ **Retenu** (solution principale) |
| **Google Cloud Text-to-Speech** | Voix naturelles, multilingue | Payant après quota | ⚠️ En option si Web Speech insuffisant |
| **ResponsiveVoice** | Simple, multilingue | Gratuit limité, dépendance externe | ❌ Non retenu |

---

## 3. Échanges avec M. Vaillant — Proposition et validation de la méthodologie

### Objet des échanges

Au cours de la semaine, une proposition de méthodologie globale a été soumise à M. Vaillant pour validation. Les points suivants ont été abordés :

---

### Point 1 — Calendrier prévisionnel

Le calendrier est organisé en **6 semaines de stage** :

- **Semaine 1** : Prise en main du projet, audit de l'existant, identification des pages et chaînes de traduction manquantes
- **Semaine 2** : Définition des critères, choix des outils, début des traductions en anglais *(semaine en cours)*
- **Semaine 3** : Finalisation de la traduction anglaise, début des autres langues prioritaires (arabe, espagnol)
- **Semaine 4** : Langues secondaires (tigrinia, pachto, portugais), intégration de la vocalisation
- **Semaine 5** : Tests utilisateurs, corrections, validation qualitative avec locuteurs natifs si possible
- **Semaine 6** : Documentation, livraison, formation à la maintenance autonome

---

### Point 2 — Outils de programmation utilisés pour le site

Le site est développé avec les technologies suivantes :

- **Next.js 14** (React, TypeScript) — framework principal
- **Système i18n maison** — fichiers JSON par langue dans `src/i18n/locales/`
- **Strapi** (CMS headless) — gestion des contenus dynamiques
- **Docker** — déploiement sur serveur
- **Git** — versionnement du code

---

### Point 3 — Outils de traduction automatique des parties fixes

Méthode adoptée : **traduction manuelle assistée par IA**

1. Identification de toutes les chaînes de texte dans le code source
2. Centralisation dans les fichiers JSON (`fr.json` = référence, puis déclinaisons par langue)
3. Traduction initiale via DeepL ou Google Translate
4. Relecture et correction manuelle, idéalement par un locuteur natif

---

### Point 4 — Outils de traduction dynamique du fil d'actualité

Le contenu dynamique (actualités, ressources) est géré via le CMS Strapi. La stratégie retenue est :

- **Traduction à la demande** : au clic sur un bouton "Traduire", appel à l'API DeepL ou Google Translate
- **Mise en cache** des traductions pour éviter les appels répétés et limiter les coûts
- Affichage d'un avertissement indiquant que la traduction est automatique et peut contenir des imprécisions

---

### Point 5 — Outils de vocalisation des textes

Solution retenue : **Web Speech API** (API native des navigateurs modernes)

- Aucun coût, aucune dépendance externe
- Supporte de nombreuses langues dont l'arabe et l'espagnol
- Intégration directe en JavaScript/React
- Bouton d'écoute à placer sur les contenus clés (actualités, ressources pratiques)

En cas d'insuffisance sur certaines langues : recours à **Google Cloud Text-to-Speech** pour générer des fichiers audio pré-enregistrés.

---

### Point 6 — Méthodes de validation possibles

Plusieurs niveaux de validation sont mis en œuvre tout au long du développement :

#### a) Validation technique — TypeScript
Dans le terminal VS Code, la commande suivante vérifie l'absence d'erreurs de typage dans tout le projet :
```bash
npx tsc --noEmit
```
Si aucune sortie n'apparaît, le code est valide. C'est la première vérification effectuée après chaque modification.

#### b) Validation fonctionnelle — Serveur de développement local
Le site est lancé en local avec :
```bash
npm run dev
```
Next.js démarre un serveur sur `http://localhost:3000` (ou 3001 si le port est occupé). On navigue sur chaque page pour vérifier visuellement le rendu dans chaque langue.

#### c) Validation de production — Build Next.js
Avant tout déploiement, un build de production est généré :
```bash
npm run build
```
Cette étape détecte des erreurs supplémentaires non visibles en développement (pages manquantes, imports cassés, problèmes de rendu serveur).

#### d) Validation sur appareils distants — Exposition via ngrok
Pour tester le site sur un autre appareil (téléphone, tablette) ou le partager avec M. Vaillant pour validation sans déploiement, on utilise **ngrok** :
```bash
npm run dev
# Dans un second terminal :
ngrok http 3000
```
ngrok génère une URL publique temporaire (ex. : `https://abc123.ngrok.io`) accessible depuis n'importe quel appareil connecté à internet. Cela permet :
- De tester l'affichage mobile en conditions réelles
- De soumettre une version en cours à M. Vaillant pour retour immédiat
- De tester la vocalisation sur différents systèmes (iOS, Android, Windows)

#### e) Validation qualitative
Navigation complète dans chaque langue disponible afin de vérifier qu'aucune chaîne de traduction n'est manquante ou affichée en français par défaut.

| Niveau | Outil | Fréquence |
|---|---|---|
| Erreurs TypeScript | `npx tsc --noEmit` | Après chaque modification |
| Rendu visuel local | `npm run dev` + navigateur | En continu |
| Build production | `npm run build` | Avant chaque livraison |
| Test multi-appareils | ngrok | À chaque étape clé |
| Relecture linguistique | Manuel / locuteurs natifs | En fin de semaine |

---

### Point 7 — Évolutions à envisager

- Mise à jour des contenus dynamiques : prévoir un processus de traduction au fil des nouvelles publications
- Amélioration de la qualité des traductions automatiques avec retour des usagers
- Extension à d'autres langues selon les nouveaux publics accueillis par l'association
- Intégration possible d'un glossaire associatif pour harmoniser les termes spécifiques (ex. : "permanence", "démarche administrative"…)

---

### Point 8 — Intégration autonome de nouvelles langues après le stage

Le système est conçu pour permettre une **maintenance autonome** :

1. Créer un nouveau fichier `[code_langue].json` dans `src/i18n/locales/`
2. Copier le fichier `fr.json` comme base et traduire les valeurs (avec DeepL ou autre)
3. Déclarer la nouvelle langue dans le fichier de configuration i18n (`src/i18n/config.ts` ou équivalent)
4. Tester visuellement le rendu sur chaque page
5. Aucune compétence avancée en programmation requise pour cette étape

Une **documentation de maintenance** sera remise en fin de stage.

---

## 4. Avancement des traductions

### Traduction écrite en anglais

- Interface générale (navigation, boutons, messages) : ✅ Complète
- Page d'accueil : ✅ Complète
- Page « Qui sommes-nous » : ✅ Complète
- Page « Nos activités » : ✅ Complète
- Page « Bienvenue » (livret d'accueil) : ✅ Complète
- Page « Ressources » : ✅ Complète
- Page « Partenaires » : ✅ Complète
- Page « Contact » : ✅ Complète
- Page « Adhésion » : ✅ Complète

### Traduction orale (vocalisation)

- Étude de faisabilité réalisée
- Intégration technique en cours de planification pour la semaine 3

---

## 5. Envoi de la méthode validée par M. Vaillant

### Contexte

À l'issue des échanges de la semaine 2, la méthodologie complète du projet a été formalisée dans un document de synthèse et transmise à M. Vaillant pour validation officielle avant de poursuivre les traductions.

### Ce qui a été transmis

Le document envoyé à M. Vaillant comprend les éléments suivants :

1. **Le calendrier prévisionnel détaillé** sur 6 semaines, avec les livrables attendus à chaque étape
2. **La stack technique du site** (Next.js, TypeScript, Strapi, Docker, Git) et le fonctionnement du système de traduction par fichiers JSON
3. **La méthode de traduction des parties fixes** : traduction manuelle assistée par IA (DeepL + Google Translate), centralisée dans des fichiers JSON par langue
4. **La stratégie pour le fil d'actualité dynamique** : traduction à la demande via API, avec mise en cache et avertissement utilisateur
5. **La solution de vocalisation retenue** : Web Speech API (native, gratuite) avec Google Text-to-Speech en option de repli
6. **Le protocole de validation technique** : TypeScript, serveur local, build de production, et exposition via ngrok pour les tests multi-appareils et les relectures à distance
7. **Les axes d'évolution** : nouvelles langues, glossaire associatif, mise à jour des contenus
8. **Le guide d'autonomie** pour permettre à l'association d'ajouter une nouvelle langue sans développeur après la fin du stage

### Format d'envoi

Le document a été transmis par **email** à M. Vaillant, accompagné d'un lien ngrok actif permettant de naviguer directement sur la version en cours du site (traduction anglaise complète) depuis son propre appareil, sans aucune installation.

### Points soumis à validation

- Validation du **calendrier** et des délais envisagés
- Accord sur les **outils retenus** (DeepL, Google Translate, Web Speech API)
- Confirmation de la **priorité des langues** à traiter en semaine 3 et 4
- Validation du principe d'**autonomie post-stage** pour l'ajout de langues
- Feu vert pour **démarrer les traductions arabe et espagnol** dès la semaine suivante

### Résultat attendu

Réception de la validation de M. Vaillant en début de semaine 3, permettant de lancer la suite du projet avec une méthodologie approuvée et documentée.

---

## 6. Prochaines étapes (Semaine 3)

- Réception et prise en compte des retours de M. Vaillant sur la méthodologie
- Démarrage des traductions en arabe et espagnol
- Mise en place du bouton de vocalisation sur les contenus prioritaires
- Premier test de navigation complet du site en anglais
- Préparation d'une grille de test utilisateur

---

*Document préparé par [Votre Prénom NOM] — Stage Abbeville Solidaire, avril 2026*
