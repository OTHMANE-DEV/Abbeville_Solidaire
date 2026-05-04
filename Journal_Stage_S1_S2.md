# Journal de Stage — Semaines 1 & 2
**Période couverte : 13 au 24 avril 2026**

| | |
|---|---|
| **Stagiaire** | Othmane BOUALI |
| **Structure d'accueil** | Abbeville Solidaire — Abbeville (80) |
| **Tuteurs entreprise** | Stéphanie / Xavier |
| **Durée totale du stage** | 12 semaines |
| **Intitulé officiel** | Réalisation d'une version multilingue et interactive du site internet de l'Association Abbeville Solidaire, incluant un système de traduction écrite et orale ainsi qu'une fonctionnalité de géolocalisation |

---

## Présentation du projet

Abbeville Solidaire accueille un public très diversifié — personnes migrantes, exilées, en situation précaire — dont une grande partie ne parle pas ou peu le français. Le site internet de l'association est actuellement entièrement en français, ce qui en limite fortement l'accessibilité pour ces publics.

**Mission du stage :**
Rendre le site accessible dans les langues parlées par les personnes accueillies, à l'écrit comme à l'oral, et y intégrer une fonctionnalité de géolocalisation pour aider les usagers à se repérer dans la ville.

**Langues cibles :** Anglais · Arabe · Espagnol · Portugais · Tigrinia · Pachto

**Durée : 12 semaines** — d'avril à juillet 2026

---

## SEMAINE 1 — 13 au 17 avril 2026

### Objectifs de la semaine
- Premier contact avec l'association et les tuteurs
- Découverte du site, de l'association et de la ville d'Abbeville
- Définition précise de la mission
- Récupération du projet informatique

---

### Lundi 13 avril — Prise de contact

**Rencontre avec les tuteurs**

Premier jour de stage. Réunion avec Stéphanie et Xavier pour :
- Présentation de l'association, de ses valeurs et de son public
- Tour des locaux et présentation des bénévoles présents
- Discussion sur les besoins concrets du terrain : des personnes arrivent aux permanences sans parler français, le site ne leur est d'aucun secours aujourd'hui
- Définition des priorités : la traduction est urgente, la géolocalisation est une évolution à intégrer dans un second temps

---

### Découverte de l'association et de son site

**Abbeville Solidaire** est une association loi 1901 dont la mission est d'accompagner et soutenir les personnes migrantes, exilées et en situation précaire dans leurs démarches administratives et leur intégration.

Le site existant propose :
- Des informations pratiques (permanences, contacts, partenaires)
- Un livret d'accueil pour les nouveaux arrivants
- Des ressources (services de santé, logement, aide juridique…)
- Un fil d'actualités géré par l'équipe

**Constat technique lors de la découverte du site :**

- Tous les textes sont en français, codés en dur dans le code source
- Il n'existe aucun système de traduction en place
- Le site est développé avec **Next.js 14** (framework React) et **TypeScript**
- Un CMS **Strapi** gère les contenus dynamiques (actualités, ressources)
- Le tout est déployé via **Docker** sur un serveur distant
- Le code source est versionné avec **Git**

---

### Récupération du projet sur disque dur

Le code source complet du site a été récupéré et installé en local sur le poste de travail :

1. Clonage du dépôt Git
2. Installation des dépendances Node.js (`npm install`)
3. Vérification que le site fonctionne en local (`npm run dev`)
4. Exploration de l'arborescence complète du projet

**Structure du projet découverte :**

```
Site/
├── src/
│   ├── app/                  ← Pages du site (une page = un dossier)
│   │   ├── page.tsx          ← Page d'accueil
│   │   ├── contact/
│   │   ├── adhesion/
│   │   ├── activites/
│   │   ├── bienvenue/        ← Livret d'accueil
│   │   ├── partenaires/
│   │   └── ressources/
│   ├── components/           ← Composants réutilisables (menu, pied de page…)
│   ├── i18n/                 ← Dossier de traduction (vide au départ)
│   └── styles/               ← Feuilles de style CSS
├── public/                   ← Images, PDFs, fichiers statiques
└── package.json              ← Dépendances du projet
```

---

### Définition précise de la demande

À l'issue des échanges de la semaine 1, la mission est précisée ainsi :

| Composante | Description |
|---|---|
| **Traduction des pages fixes** | Tous les textes de l'interface (menus, titres, boutons, formulaires) traduits dans 6 langues |
| **Traduction des contenus dynamiques** | Les actualités et ressources publiées via Strapi, traduites automatiquement |
| **Vocalisation** | Lecture audio des textes dans la langue choisie, utilisable sur mobile |
| **Géolocalisation** | Carte interactive pour aider les usagers à localiser les services utiles autour d'eux |
| **Autonomie post-stage** | Guide permettant à l'association d'ajouter une nouvelle langue sans développeur |

---

### Bilan semaine 1

- ✅ Contact établi avec les tuteurs et l'équipe
- ✅ Site récupéré et fonctionnel en local
- ✅ Architecture technique comprise et documentée
- ✅ Mission définie et validée avec les tuteurs
- ✅ Plan de travail sur 12 semaines esquissé

---
---

## SEMAINE 2 — 20 au 24 avril 2026

### Objectifs de la semaine
- Définir les critères de choix des outils de traduction
- Comparer les outils disponibles et retenir les mieux adaptés
- Construire et soumettre une méthodologie complète (8 points)
- Démarrer la traduction écrite et orale en anglais du site

---

### 1. Définition des critères de choix des outils

Avant de choisir les outils, j'ai établi une grille de critères objectifs adaptés aux contraintes d'une association à but non lucratif :

| Critère | Explication |
|---|---|
| **Gratuité** | Coût 0 € — pas de budget disponible pour des abonnements |
| **Évolutivité** | Pouvoir ajouter une nouvelle langue (ex. le Lingala) sans refonte du site |
| **Qualité linguistique** | Traductions précises, relisables par des locuteurs natifs |
| **Couverture des langues** | Doit couvrir les 6 langues cibles, y compris tigrinia et pachto (peu couvertes) |
| **Intégration technique** | Compatible avec Next.js / React et l'architecture existante |
| **Traduction statique et dynamique** | Gérer à la fois les textes fixes ET les actualités mises à jour régulièrement |
| **Accessibilité audio** | Permettre la lecture vocale des textes sur mobile notamment |
| **Maintenabilité** | L'association doit pouvoir intervenir après le stage sans développeur |

---

### 2. Comparaison des outils et choix retenus

#### 2.1 Traduction des pages fixes

Les textes fixes sont tous les éléments de l'interface qui ne changent pas : menus, titres, boutons, libellés de formulaires, messages d'erreur. On en dénombre environ **350 chaînes de texte** sur l'ensemble du site.

**Solution technique choisie : système de fichiers JSON**

Chaque langue dispose de son propre fichier texte structuré (format JSON). Exemple :

```
fr.json  →  "send": "Envoyer le message"
en.json  →  "send": "Send message"
ar.json  →  "send": "إرسال الرسالة"
```

Le site charge automatiquement le bon fichier selon la langue choisie par le visiteur.

| Outil de traduction | Points forts | Points faibles | Retenu ? |
|---|---|---|---|
| **Traduction manuelle** | Qualité maximale, contrôle total | Lent | ✅ Pour les textes importants |
| **DeepL (version gratuite)** | Meilleure qualité du marché, 500 000 caractères/mois offerts | Ne couvre pas tigrinia ni pachto | ✅ Pour anglais, espagnol, portugais, arabe |
| **Google Translate API** | Couverture maximale toutes langues | Qualité légèrement inférieure | ✅ Pour tigrinia et pachto |
| **LibreTranslate** | Open source, gratuit | Qualité insuffisante | ❌ Non retenu |

**Choix final :** approche mixte — traduction assistée par DeepL pour les langues courantes, Google Translate pour les langues rares, relecture manuelle systématique.

---

#### 2.2 Traduction dynamique du fil d'actualité

Les actualités et ressources sont publiées en français par l'équipe via Strapi. Elles doivent être accessibles dans toutes les langues **sans travail supplémentaire** pour l'association.

**Solution technique mise en place :**

```
Utilisateur arrive sur une actualité
         ↓
Choisit sa langue (ex. arabe)
         ↓
Clique sur le bouton "Traduire"
         ↓
Le site envoie le texte à l'API DeepL / Google
         ↓
La traduction s'affiche
         ↓
Résultat mis en cache → pas de double appel si un autre visiteur
                        demande la même traduction dans la même langue
```

Un bandeau est affiché : **"Traduction automatique — peut contenir des imprécisions"**

| Outil | Avantages | Inconvénients | Retenu ? |
|---|---|---|---|
| **DeepL API** | Haute qualité, intégration simple | Quota 500 000 car./mois | ✅ Solution principale |
| **Google Cloud Translation** | Très large couverture | Payant si dépassement | ✅ Solution de repli |
| **Traduction côté navigateur** | Aucun coût serveur | Incohérences selon appareil | ❌ Non retenu |

---

#### 2.3 Vocalisation des textes

C'est la **fonctionnalité d'accessibilité centrale** du projet, destinée aux personnes ayant des difficultés de lecture.

**Fonctionnement prévu :**
1. L'utilisateur sélectionne sa langue dans le menu
2. Il active le bouton **"Audio"** présent sur les pages clés
3. En survolant un texte (ordinateur) ou en restant appuyé (mobile), le site lit à voix haute dans la langue choisie

**Solution retenue : Web Speech API**

Il s'agit d'une API intégrée nativement dans tous les navigateurs modernes — aucune dépendance externe, aucun coût.

| Outil | Avantages | Inconvénients | Retenu ? |
|---|---|---|---|
| **Web Speech API** | Natif, gratuit, mobile, multilingue | Tigrinia/pachto à vérifier | ✅ Solution principale |
| **Google Cloud Text-to-Speech** | Voix très naturelles | Payant après quota | ⚠️ Repli pour langues rares |
| **ResponsiveVoice** | Simple à intégrer | Gratuit limité | ❌ Non retenu |

---

### 3. Méthodologie soumise aux tuteurs — Les 8 points

#### Point 1 — Calendrier prévisionnel (12 semaines)

| Semaine | Période | Travaux |
|---|---|---|
| **S1** | 13 – 17 avril | Prise de contact, découverte, récupération du projet |
| **S2** | 20 – 24 avril | Choix des outils, traduction anglaise, envoi de la méthodologie *(semaine en cours)* |
| **S3** | 27 avr. – 1er mai | Traductions arabe et espagnol, intégration du bouton audio |
| **S4** | 5 – 9 mai | Traductions portugais, tigrinia, pachto |
| **S5** | 12 – 16 mai | Intégration de la géolocalisation (carte interactive) |
| **S6** | 19 – 23 mai | Tests complets, corrections, validation avec locuteurs natifs |
| **S7** | 26 – 30 mai | Optimisations performance et accessibilité mobile |
| **S8** | 2 – 6 juin | Tests utilisateurs avec des bénévoles et membres du public |
| **S9** | 9 – 13 juin | Corrections issues des retours utilisateurs |
| **S10** | 16 – 20 juin | Documentation technique complète |
| **S11** | 23 – 27 juin | Formation des tuteurs à la maintenance autonome |
| **S12** | 30 juin – 4 juillet | Livraison finale, déploiement, bilan de stage |

---

#### Point 2 — Outils de programmation du site

Le site repose sur une stack technique moderne :

**Next.js 14 + TypeScript (React)**
Framework JavaScript qui génère les pages côté serveur. Avantages : rapidité d'affichage, excellent référencement Google, supporte nativement le multilinguisme.

**Système i18n (internationalisation) maison**
Chaque langue = un fichier JSON dans le dossier `src/i18n/locales/`. Le site lit automatiquement le bon fichier selon la langue choisie. C'est la colonne vertébrale de tout le projet de traduction.

Exemple de structure d'un fichier de langue :
```json
{
  "nav": {
    "home": "Accueil",
    "activities": "Nos activités",
    "contact": "Nous contacter"
  },
  "contact": {
    "send": "Envoyer le message",
    "success": "Message envoyé avec succès !"
  }
}
```

**Strapi (CMS headless)**
Interface d'administration permettant à l'équipe de publier des actualités et ressources sans toucher au code. Les contenus publiés sont ensuite récupérés par Next.js via une API.

**Docker**
Technologie de conteneurisation qui permet de déployer le site de manière identique sur n'importe quel serveur.

**Git / GitHub**
Outil de versionnement : chaque modification est enregistrée avec un historique complet, permettant de revenir en arrière en cas de problème.

**VS Code**
Environnement de développement utilisé pour tout le travail de traduction et d'intégration.

---

#### Point 3 — Traduction automatique des parties fixes

**Problème de départ :** les ~350 textes de l'interface étaient tous codés directement dans le code source des pages (on appelle ça du texte "en dur"). Exemple dans le code original :

```tsx
<h2>Envoyez-nous un message</h2>
<label>Prénom *</label>
<button>Envoyer</button>
```

**Solution mise en œuvre :** chaque texte est extrait et remplacé par une référence à la clé de traduction correspondante :

```tsx
<h2>{t.contact.send_message}</h2>
<label>{t.contact.first_name} *</label>
<button>{t.contact.send}</button>
```

Le `t` est l'objet de traduction chargé depuis le fichier JSON de la langue choisie. Cette opération a été effectuée sur l'ensemble des 9 pages du site durant la semaine 2.

**Procédure appliquée pour chaque page :**
1. Lecture complète du code de la page
2. Identification de tous les textes codés en dur
3. Création des clés dans `fr.json` (référence française)
4. Traduction dans `en.json` (anglais, semaine 2)
5. Remplacement dans le code par `{t.section.clé}`
6. Vérification TypeScript (`npx tsc --noEmit`)
7. Contrôle visuel dans le navigateur

---

#### Point 4 — Traduction dynamique du fil d'actualité

Le fil d'actualités est géré par Strapi. Les contenus sont rédigés en français par les bénévoles de l'association et doivent être traduits automatiquement à la consultation.

**Architecture technique du système :**

```
Strapi (CMS)
    ↓ API REST / GraphQL
Next.js récupère l'article en français
    ↓
L'utilisateur clique sur "Traduire"
    ↓
Requête envoyée au serveur Next.js (route API interne)
    ↓
Le serveur appelle l'API DeepL avec le texte et la langue cible
    ↓
DeepL renvoie la traduction
    ↓
Résultat stocké en cache (Redis ou fichier local)
    ↓
Traduction affichée à l'utilisateur
```

Ce système garantit que l'association n'a **aucune action supplémentaire** à effectuer lors de chaque publication : elle publie en français comme d'habitude.

---

#### Point 5 — Vocalisation des textes

**Objectif :** permettre à une personne ne sachant pas lire (ou ayant des difficultés) d'écouter le contenu du site dans sa langue.

**Implémentation technique prévue (intégration semaine 3) :**

```typescript
// Activation de la lecture vocale sur un élément
const parler = (texte: string, langue: string) => {
  const utterance = new SpeechSynthesisUtterance(texte);
  utterance.lang = langue;  // ex: "ar-SA" pour l'arabe
  window.speechSynthesis.speak(utterance);
};

// Sur mobile : événement "touchstart" (appui long)
// Sur ordinateur : événement "mouseenter" (survol)
```

**Langues et codes utilisés :**

| Langue | Code |
|---|---|
| Anglais | `en-US` |
| Arabe | `ar-SA` |
| Espagnol | `es-ES` |
| Portugais | `pt-PT` |
| Tigrinia | À tester (support variable) |
| Pachto | À tester (support variable) |

---

#### Point 6 — Méthodes de validation

Quatre niveaux de contrôle sont appliqués à chaque étape :

**Niveau 1 — Validation TypeScript**
```bash
npx tsc --noEmit
```
Vérifie l'absence d'erreurs de typage dans tout le projet. Résultat attendu : aucune sortie (= zéro erreur). Exécuté après chaque modification.

**Niveau 2 — Serveur de développement local**
```bash
npm run dev  →  http://localhost:3000
```
Lancé dans VS Code. Permet de naviguer sur le site en temps réel et de vérifier visuellement chaque page dans chaque langue.

**Niveau 3 — Build de production**
```bash
npm run build
```
Simule les conditions réelles du site en ligne. Détecte des erreurs supplémentaires non visibles en développement (images manquantes, imports cassés, erreurs de rendu serveur).

**Niveau 4 — Tests multi-appareils via ngrok**
```bash
# Terminal 1
npm run dev

# Terminal 2
ngrok http 3000
# → Génère : https://abc123.ngrok.io
```

**ngrok** expose le serveur local sur une URL publique temporaire. Avantages :
- Tester sur téléphone iOS / Android sans déploiement
- Envoyer le lien aux tuteurs pour un retour immédiat
- Vérifier la vocalisation sur différents systèmes
- Tester le responsive design dans des conditions réelles

| Niveau | Outil | Quand |
|---|---|---|
| Erreurs de code | `npx tsc --noEmit` | Après chaque modification |
| Rendu visuel | `npm run dev` + navigateur | En continu |
| Stabilité production | `npm run build` | Avant chaque livraison |
| Tests mobile et partage | ngrok | À chaque étape clé |
| Relecture linguistique | Manuel / locuteurs natifs | En fin de semaine |

---

#### Point 7 — Évolutions à envisager

**Court terme (dans le stage) :**
- Intégration de la géolocalisation (carte Leaflet / OpenStreetMap) pour localiser les services utiles
- Glossaire associatif : harmoniser la traduction de termes spécifiques ("permanence", "titre de séjour", "démarche administrative"…)

**Moyen terme (après le stage) :**
- Nouvelles langues selon les publics accueillis (Lingala, Ukrainien, Bambara…)
- Amélioration qualitative : recueillir les retours des usagers sur les traductions
- Mise à jour automatique : lorsqu'un texte est mis à jour en français, déclencher une retraduction

**Long terme :**
- Intégration d'un chatbot multilingue pour répondre aux questions fréquentes
- Application mobile dédiée

---

#### Point 8 — Autonomie post-stage

**Problème à résoudre :** l'association ne doit pas dépendre d'un développeur pour faire évoluer les traductions.

**Solution mise en place :** le système de fichiers JSON est conçu pour être modifiable sans compétence en programmation.

**Procédure pour ajouter une nouvelle langue (ex. le Lingala) :**

```
Étape 1 : Ouvrir le dossier Site/src/i18n/locales/
Étape 2 : Copier le fichier "fr.json"
Étape 3 : Renommer la copie "ln.json" (code ISO du Lingala)
Étape 4 : Ouvrir ln.json et traduire les valeurs
          (uniquement les textes à droite des ":", jamais les clés)
Étape 5 : Ouvrir src/i18n/config.ts
          Ajouter { code: "ln", name: "Lingala" } dans la liste des langues
Étape 6 : Lancer npm run dev et vérifier sur le site
```

**Durée estimée :** 2 à 4 heures par langue.
**Niveau requis :** aucune compétence en programmation — savoir ouvrir et modifier un fichier texte suffit.

Un **guide illustré pas-à-pas** sera remis à l'association lors de la semaine 11.

---

### 4. Avancement des traductions — Bilan semaine 2

#### Traduction écrite en anglais

| Page | Nombre de chaînes traduites | État |
|---|---|---|
| Navigation et éléments communs | ~40 | ✅ Terminé |
| Page d'accueil | ~30 | ✅ Terminé |
| Qui sommes-nous | ~25 | ✅ Terminé |
| Nos activités | ~35 | ✅ Terminé |
| Bienvenue (livret d'accueil complet) | ~80 | ✅ Terminé |
| Ressources | ~20 | ✅ Terminé |
| Partenaires | ~15 | ✅ Terminé |
| Contact | ~30 | ✅ Terminé |
| Adhésion | ~20 | ✅ Terminé |
| **TOTAL** | **~295 chaînes** | **✅ 100%** |

#### Vocalisation

| Étape | État |
|---|---|
| Choix technique (Web Speech API) | ✅ Décidé |
| Étude de faisabilité et tests | ✅ Réalisés |
| Intégration dans le site | 🔄 Semaine 3 |

---

### 5. Envoi de la méthodologie aux tuteurs

La méthodologie complète a été formalisée dans un document dédié et transmise aux tuteurs **Stéphanie et Xavier** en fin de semaine 2, accompagnée d'un lien ngrok permettant de naviguer sur la version anglaise du site sans installation.

**Points soumis à validation :**
- Calendrier prévisionnel sur 12 semaines
- Outils retenus et justifications
- Priorité des langues pour les semaines suivantes
- Principe d'autonomie post-stage

---

### Bilan semaine 2

- ✅ Grille de critères de choix des outils établie
- ✅ Outils comparés et choix justifiés
- ✅ Méthodologie en 8 points formalisée et transmise
- ✅ Traduction anglaise complète du site (100%, ~295 chaînes)
- ✅ Architecture technique du système de vocalisation définie
- 🔄 Intégration du bouton audio : semaine 3

---

## Prochaines étapes — Semaine 3 (27 avril – 1er mai)

- Réception et intégration des retours des tuteurs sur la méthodologie
- Démarrage des traductions arabe et espagnol
- Intégration du bouton de vocalisation (Web Speech API) sur les pages prioritaires
- Test de navigation complet en anglais sur téléphone mobile
- Préparation d'une grille de contrôle qualité des traductions

---

*Journal de stage rédigé par Othmane BOUALI — Stage Abbeville Solidaire, avril 2026*
