# Bilan de Stage — Semaine 2
**Période : 20 au 24 avril 2026**

| | |
|---|---|
| **Stagiaire** | Othmane BOUALI |
| **Structure d'accueil** | Abbeville Solidaire |
| **Tuteurs entreprise** | Stéphanie / Xavier |
| **Projet** | Internationalisation et accessibilité du site internet |

---

## Objectifs de la semaine

- Définir les critères de choix des outils de traduction
- Comparer les logiciels disponibles et proposer des choix retenus
- Formaliser et soumettre une méthodologie complète (8 points) aux tuteurs
- Démarrer la traduction écrite et orale en anglais du site

---

## 1. Définition des critères de choix des outils de traduction

Avant de sélectionner les outils, j'ai établi une grille de critères afin d'objectiver mes choix et de m'assurer qu'ils correspondent aux contraintes réelles de l'association :

| Critère | Détail |
|---|---|
| **Gratuité** | Coût 0 € pour l'association — aucun abonnement ni frais cachés |
| **Évolutivité** | Possibilité d'ajouter de nouvelles langues (ex. Lingala) sans refonte technique |
| **Qualité linguistique** | Traductions précises, validables par des locuteurs natifs ou des linguistes |
| **Couverture des langues** | Bibliothèque suffisante pour couvrir les langues cibles : anglais, arabe, espagnol, portugais, tigrinia, pachto |
| **Intégration technique** | Compatibilité avec l'environnement Next.js / React du site |
| **Traduction statique et dynamique** | Capacité à gérer les textes fixes (menus, boutons) ET les contenus mis à jour régulièrement (actualités) |
| **Accessibilité audio** | Possibilité de coupler la traduction écrite à une lecture vocale (text-to-speech) |
| **Maintenabilité** | L'association doit pouvoir mettre à jour les traductions de manière autonome après le stage |

---

## 2. Comparaison des logiciels et choix retenus

### 2.1 Traduction des pages fixes (menus, boutons, formulaires…)

| Outil | Points forts | Points faibles | Retenu ? |
|---|---|---|---|
| **Traduction manuelle + fichiers JSON** | Contrôle total, qualité maximale, gratuit | Temps de travail plus long | ✅ **Retenu** — base du système |
| **DeepL API (version gratuite)** | Meilleure qualité de traduction automatique du marché, 500 000 caractères/mois offerts | Ne couvre pas le tigrinia ni le pachto | ✅ **Retenu** — langues courantes |
| **Google Translate API** | Couverture maximale, y compris langues rares | Qualité légèrement inférieure à DeepL, payant au-delà du quota | ✅ **Retenu** — langues rares |
| **LibreTranslate** | Open source, auto-hébergeable | Qualité insuffisante pour un usage public | ❌ Non retenu |

**Choix retenu :** système mixte — traduction manuelle pour les textes importants, assistée par DeepL (langues courantes) et Google Translate (tigrinia, pachto).

### 2.2 Traduction dynamique du fil d'actualité

| Outil | Points forts | Points faibles | Retenu ? |
|---|---|---|---|
| **DeepL API à la demande** | Qualité élevée, intégration simple | Quota limité en version gratuite | ✅ **Retenu** |
| **Google Cloud Translation** | Très large couverture, robuste | Facturation à l'usage si dépassement | ✅ **Retenu** (solution de repli) |
| **Traduction côté navigateur** | Aucun coût serveur | Résultat incohérent selon les appareils | ❌ Non retenu |

### 2.3 Vocalisation des textes (lecture audio)

| Outil | Points forts | Points faibles | Retenu ? |
|---|---|---|---|
| **Web Speech API** | Natif dans tous les navigateurs modernes, gratuit, fonctionne sur mobile | Couverture variable pour langues rares | ✅ **Retenu** — solution principale |
| **Google Cloud Text-to-Speech** | Voix très naturelles, multilingue | Payant après quota | ⚠️ Option de repli |
| **ResponsiveVoice** | Simple à intégrer | Gratuit limité, dépendance externe | ❌ Non retenu |

---

## 3. Méthodologie soumise aux tuteurs — Les 8 points clés

### 3.1 Calendrier prévisionnel

Le projet est organisé sur **6 semaines de stage** :

| Semaine | Période | Contenu |
|---|---|---|
| **S1** | 14 – 18 avril | Prise en main, audit du code, inventaire des textes à traduire |
| **S2** | 20 – 24 avril | Choix des outils, traduction anglaise, envoi de la méthodologie *(semaine en cours)* |
| **S3** | 27 avr. – 1er mai | Traductions arabe et espagnol, intégration de la vocalisation |
| **S4** | 5 – 9 mai | Traductions portugais, tigrinia, pachto |
| **S5** | 12 – 16 mai | Tests complets, corrections, validation avec locuteurs natifs |
| **S6** | 19 – 23 mai | Documentation, livraison finale, formation à l'autonomie |

### 3.2 Outils de programmation utilisés pour le site

Le site repose sur une stack technique moderne :

- **Next.js 14** (React + TypeScript) : framework web rapide, optimisé pour le référencement, idéal pour gérer plusieurs langues
- **Système i18n maison** : chaque langue correspond à un fichier texte structuré (JSON) dans le dossier `src/i18n/locales/`. Le site charge automatiquement le bon fichier selon la langue choisie par le visiteur
- **Strapi** : CMS (gestionnaire de contenu) utilisé pour les actualités et ressources. Les équipes de l'association publient leurs articles depuis une interface simple, sans code
- **Docker** : technologie de déploiement sur le serveur hébergeant le site en ligne
- **Git** : outil de versionnement qui conserve l'historique de toutes les modifications

> **En résumé pour l'association :** le travail de traduction ne touche pas au code du site. Il consiste uniquement à renseigner des fichiers texte (les fichiers JSON), que le site lit automatiquement.

### 3.3 Traduction automatique des parties fixes

Les "parties fixes" sont tous les textes qui ne changent pas : menus de navigation, titres de pages, boutons, formulaires, messages d'erreur, etc. On en dénombre environ **350 sur l'ensemble du site**.

**Procédure appliquée :**

1. Inventaire de tous les textes du code source
2. Centralisation dans un fichier de référence en français (`fr.json`)
3. Traduction automatique via DeepL (anglais, espagnol, portugais, arabe) et Google Translate (tigrinia, pachto)
4. Relecture et correction manuelle pour garantir la qualité
5. Validation si possible par des locuteurs natifs ou des bénévoles de l'association

**Avantage clé pour l'association :** si un texte de l'interface doit être modifié, il suffit d'ouvrir le fichier de langue correspondant et changer la valeur — sans toucher au code.

### 3.4 Traduction dynamique du fil d'actualité

Les actualités et ressources sont publiées en français via Strapi et doivent être rendues accessibles dans toutes les langues sans travail supplémentaire de l'équipe.

**Fonctionnement du système mis en place :**

- Un bouton **"Traduire"** apparaît sur chaque article
- Au clic, le texte est envoyé automatiquement à l'API DeepL ou Google Translate
- La traduction s'affiche instantanément dans la langue choisie
- Les traductions sont **mises en cache** : une fois traduit, un article n'est plus retraduit à chaque visite, ce qui préserve le quota gratuit
- Un bandeau **"Traduction automatique — peut contenir des imprécisions"** informe l'utilisateur

> L'équipe d'Abbeville Solidaire n'a aucune action supplémentaire à effectuer : elle publie en français comme d'habitude, et le système se charge du reste.

### 3.5 Vocalisation des textes — Le mode "Audio"

La vocalisation est la **fonction d'accessibilité principale** du projet. Elle s'adresse aux personnes ayant des difficultés de lecture (faible niveau scolaire, analphabétisme, déficience visuelle).

**Fonctionnement :**

1. L'utilisateur sélectionne sa langue dans le menu
2. Il active le mode Audio (bouton présent sur les pages importantes)
3. En survolant un paragraphe avec la souris — ou en restant appuyé sur mobile — le site lit le texte à voix haute dans la langue choisie

**Technologie utilisée : Web Speech API**
- Intégrée nativement dans Chrome, Firefox, Safari et Edge
- Fonctionne sur ordinateur, téléphone et tablette
- Coût : **0 €**
- Langues supportées : anglais, arabe, espagnol, portugais et d'autres

Pour le tigrinia et le pachto, une solution de repli est prévue avec des fichiers audio pré-enregistrés via Google Text-to-Speech.

### 3.6 Méthodes de validation

Quatre niveaux de contrôle sont appliqués à chaque étape du développement :

**a) Validation du code (TypeScript)**
Commande lancée dans VS Code après chaque modification :
```
npx tsc --noEmit
```
Si le résultat est vide, le code est valide — zéro erreur.

**b) Validation visuelle en local**
```
npm run dev  →  http://localhost:3000
```
Le site est lancé sur l'ordinateur de développement. On navigue sur chaque page dans chaque langue pour vérifier l'affichage.

**c) Validation de production**
```
npm run build
```
Simule les conditions réelles du site en ligne. Détecte des erreurs non visibles en développement.

**d) Validation multi-appareils avec ngrok**
```
ngrok http 3000  →  lien public temporaire
```
ngrok génère un lien internet accessible depuis n'importe quel appareil, sans déploiement. Cela permet de :
- Tester sur téléphone (Android, iPhone) et tablette
- Envoyer le lien aux tuteurs pour un retour immédiat sur une version en cours
- Vérifier la vocalisation sur différents systèmes d'exploitation

### 3.7 Évolutions à envisager

- **Nouvelles langues** : le système est prévu pour les accueillir sans développeur (voir point 3.8)
- **Glossaire associatif** : certains termes propres à l'association ("permanence", "démarche administrative", "titre de séjour"…) mériteraient d'être traduits de manière harmonisée dans toutes les langues, pour éviter des incohérences entre les pages
- **Amélioration continue** : recueillir les retours des usagers sur la qualité des traductions pour les corriger progressivement
- **Mise à jour facilitée** : lorsqu'une page est modifiée en français, un processus simple permettra de régénérer les fichiers de traduction correspondants

### 3.8 Autonomie post-stage — Ajout de nouvelles langues

C'est un point central du projet : **l'association doit pouvoir fonctionner seule après mon départ.**

Procédure pour ajouter une nouvelle langue (exemple : le lingala) :

1. Ouvrir le dossier `Site/src/i18n/locales/`
2. Copier le fichier `fr.json` et le renommer `ln.json` (code ISO du lingala)
3. Traduire les valeurs dans le fichier (uniquement les textes, pas les noms de clés)
4. Ajouter la langue dans le fichier de configuration (`config.ts`) — opération guidée dans la documentation
5. Lancer `npm run dev` et sélectionner la nouvelle langue pour vérifier

**Durée estimée :** 2 à 4 heures par langue, sans compétence en programmation.

Un **guide illustré pas-à-pas** sera remis à l'association en fin de stage.

---

## 4. État d'avancement à la fin de la semaine 2

### Traduction anglaise — écrite

| Page | État |
|---|---|
| Navigation et éléments communs | ✅ Terminé |
| Page d'accueil | ✅ Terminé |
| Qui sommes-nous | ✅ Terminé |
| Nos activités | ✅ Terminé |
| Bienvenue (livret d'accueil complet) | ✅ Terminé |
| Ressources | ✅ Terminé |
| Partenaires | ✅ Terminé |
| Contact | ✅ Terminé |
| Adhésion | ✅ Terminé |

**Avancement traduction écrite anglais : 100%**

### Traduction orale (vocalisation)

- Étude de faisabilité et choix technique effectués
- Intégration du bouton audio prévue en semaine 3
- Tests de la Web Speech API réalisés avec succès en local

**Avancement vocalisation : 30% (architecture décidée, intégration à venir)**

### Architecture technique

- Système de fichiers JSON multilingue : ✅ Opérationnel
- 6 langues déjà déclarées dans la configuration (fr, en, ar, es, pt, ti, ps)
- Structure prête à recevoir les traductions des semaines 3 et 4

---

## 5. Envoi de la méthodologie aux tuteurs

La méthodologie complète (les 8 points ci-dessus) a été formalisée dans un document dédié et **transmise aux tuteurs de l'entreprise** en fin de semaine 2, accompagnée d'un lien ngrok permettant de naviguer directement sur la version anglaise du site.

**Points soumis à validation :**
- Calendrier et délais
- Outils retenus (DeepL, Google Translate, Web Speech API)
- Priorité des langues pour les semaines suivantes
- Principe d'autonomie post-stage

---

## 6. Prochaines étapes — Semaine 3

- Prise en compte des retours des tuteurs sur la méthodologie
- Démarrage des traductions arabe et espagnol
- Intégration du bouton de vocalisation sur les pages prioritaires
- Test de navigation complet en anglais sur mobile via ngrok
- Préparation d'une grille de contrôle qualité des traductions

---

*Bilan rédigé par Othmane BOUALI — Stage Abbeville Solidaire, 24 avril 2026*
