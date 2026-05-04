# Méthodologie du Projet de Traduction Multilingue
**Site internet d'Abbeville Solidaire**

**Stagiaire :** [Votre Prénom NOM]
**Tuteur :** M. Vaillant
**Date :** 24 avril 2026

---

## Contexte et objectif

Dans le cadre de mon stage à Abbeville Solidaire, j'ai pour mission de rendre le site internet accessible dans plusieurs langues parlées par les publics accueillis par l'association :

> **Langues cibles : Anglais · Arabe · Espagnol · Portugais · Tigrinia · Pachto**

L'objectif est de permettre à toute personne, quelle que soit sa langue, de naviguer sur le site, comprendre les informations pratiques, et accéder aux ressources — y compris à l'oral.

---

## 1. Calendrier prévisionnel

| Semaine | Période | Objectifs |
|---|---|---|
| **Semaine 1** | 14 – 18 avril | Prise en main du projet, audit du code existant, identification de toutes les chaînes de texte à traduire |
| **Semaine 2** | 20 – 24 avril | Définition des critères, choix des outils, traduction complète en **anglais**, envoi de la méthodologie pour validation *(semaine en cours)* |
| **Semaine 3** | 27 avr. – 1er mai | Traductions **arabe** et **espagnol**, intégration du bouton de vocalisation |
| **Semaine 4** | 5 – 9 mai | Traductions **portugais**, **tigrinia**, **pachto** |
| **Semaine 5** | 12 – 16 mai | Tests complets, corrections, validation avec des locuteurs natifs si possible |
| **Semaine 6** | 19 – 23 mai | Documentation de maintenance, livraison finale, formation à l'autonomie |

---

## 2. Outils de programmation utilisés pour le site

Le site est développé avec les technologies suivantes :

- **Next.js 14** (React + TypeScript) — framework web moderne, rapide, adapté au référencement
- **Système i18n (internationalisation) maison** — chaque langue correspond à un fichier JSON dans le dossier `src/i18n/locales/`
- **Strapi** — CMS (système de gestion de contenu) pour les actualités et ressources dynamiques
- **Docker** — conteneurisation pour le déploiement sur serveur
- **Git / GitHub** — versionnement et sauvegarde du code

Le travail de traduction ne nécessite pas de modifier le code du site. Il consiste à renseigner les fichiers de langue (fichiers texte structurés) que le site charge automatiquement selon la langue choisie par le visiteur.

---

## 3. Traduction des parties fixes du site

Les parties fixes sont tous les textes de l'interface qui ne changent pas : menus de navigation, titres de pages, boutons, formulaires, messages d'erreur, etc.

**Méthode retenue : traduction manuelle assistée par intelligence artificielle**

Les étapes sont les suivantes :

1. Identifier chaque texte présent dans le code source (il en existe environ 300 à 400 au total)
2. Les centraliser dans un fichier de référence en français (`fr.json`)
3. Produire une première traduction automatique via **DeepL** (pour les langues bien couvertes : anglais, espagnol, portugais, arabe)
4. Utiliser **Google Translate** pour les langues à faible ressource (tigrinia, pachto)
5. Relire et corriger manuellement, idéalement avec l'aide de locuteurs natifs ou de bénévoles de l'association

**Outils retenus :**

| Outil | Usage | Coût |
|---|---|---|
| **DeepL** | Traduction automatique haute qualité | Gratuit jusqu'à 500 000 caractères/mois |
| **Google Translate** | Langues rares (tigrinia, pachto) | Gratuit jusqu'à 500 000 caractères/mois |
| **Traduction manuelle** | Vérification et corrections | Gratuit |

**État actuel :** la traduction anglaise de l'ensemble du site (9 pages) est **complète** à la date du 24 avril.

---

## 4. Traduction dynamique du fil d'actualité

Le fil d'actualité et les ressources sont gérés via Strapi (le CMS). Ces contenus sont rédigés en français et mis à jour régulièrement par l'équipe de l'association.

**Méthode retenue : traduction à la demande**

- Un bouton "Traduire" apparaît sur chaque article ou ressource
- Au clic, le texte est envoyé à l'API DeepL ou Google Translate et la traduction s'affiche instantanément
- Les traductions sont mises en **cache** pour éviter des appels répétés et limiter la consommation du quota gratuit
- Un message d'avertissement informe l'utilisateur que la traduction est automatique et peut contenir des imprécisions

Cette approche permet de traduire un volume illimité de contenus sans travail manuel supplémentaire pour l'association.

---

## 5. Vocalisation des textes

Certains publics ont des difficultés à lire (analphabétisme, faible niveau scolaire, handicap visuel). La vocalisation permet d'écouter le contenu du site à voix haute.

**Solution retenue : Web Speech API**

Il s'agit d'une fonctionnalité intégrée nativement dans tous les navigateurs modernes (Chrome, Firefox, Safari, Edge), sur ordinateur comme sur téléphone mobile.

- **Gratuit** — aucune API externe, aucun coût
- **Multilingue** — supporte l'arabe, l'anglais, l'espagnol, le portugais et d'autres langues
- **Simple** — un bouton "Écouter" sur les pages clés (ressources pratiques, actualités)
- **Fonctionnel sur téléphone** — particulièrement utile pour les publics qui utilisent principalement un smartphone

En cas d'insuffisance pour le tigrinia ou le pachto : recours à **Google Cloud Text-to-Speech** pour produire des fichiers audio pré-enregistrés.

---

## 6. Méthodes de validation

Quatre niveaux de validation sont appliqués tout au long du développement :

### Niveau 1 — Validation technique (TypeScript)
```
npx tsc --noEmit
```
Cette commande vérifie que le code ne contient aucune erreur de typage. Elle est exécutée après chaque modification et doit retourner aucune sortie (= zéro erreur).

### Niveau 2 — Validation visuelle locale
```
npm run dev → http://localhost:3000
```
Le site est lancé en local dans VS Code. On navigue sur chaque page dans chaque langue pour vérifier le rendu visuel, l'absence de texte manquant, et le bon fonctionnement des interactions.

### Niveau 3 — Validation de production
```
npm run build
```
Génère une version de production du site. Cette étape détecte des erreurs supplémentaires invisibles en développement. Elle est effectuée avant chaque livraison.

### Niveau 4 — Validation multi-appareils via ngrok
```
ngrok http 3000   →   https://[url-temporaire].ngrok.io
```
**ngrok** est un outil qui expose le serveur local sur une URL publique accessible depuis n'importe quel appareil connecté à internet. Cela permet :
- de tester le site sur téléphone portable (Android, iPhone) sans déploiement
- de **partager une version en cours avec M. Vaillant** pour retour immédiat, simplement en lui envoyant un lien
- de tester la vocalisation sur différents systèmes d'exploitation

### Récapitulatif

| Niveau | Outil | Moment |
|---|---|---|
| Erreurs TypeScript | `npx tsc --noEmit` | Après chaque modification |
| Rendu visuel | `npm run dev` + navigateur | En continu |
| Stabilité production | `npm run build` | Avant chaque livraison |
| Test mobile & partage | ngrok | À chaque étape clé |
| Relecture linguistique | Manuel / locuteurs natifs | En fin de semaine |

---

## 7. Évolutions à envisager

- **Nouvelles langues** : le système est prévu pour accueillir de nouvelles langues facilement (voir point 8)
- **Glossaire associatif** : certains termes spécifiques à l'association ("permanence", "accompagnement administratif"…) mériteraient une traduction harmonisée dans toutes les langues
- **Mise à jour des contenus dynamiques** : prévoir un processus simple pour que la traduction automatique soit déclenchée lors de chaque nouvelle publication
- **Amélioration qualitative** : recueillir les retours des usagers sur la qualité des traductions pour les corriger progressivement

---

## 8. Ajout autonome de nouvelles langues après le stage

Le système a été conçu pour que l'association puisse ajouter une nouvelle langue **sans faire appel à un développeur**.

La procédure complète :

1. Aller dans le dossier `Site/src/i18n/locales/`
2. Copier le fichier `fr.json` et le renommer avec le code de la nouvelle langue (ex. : `uk.json` pour l'ukrainien)
3. Traduire les valeurs du fichier (uniquement les textes entre guillemets, jamais les clés)
4. Ouvrir le fichier `Site/src/i18n/config.ts` et ajouter la nouvelle langue dans la liste
5. Tester visuellement en lançant `npm run dev` et en sélectionnant la nouvelle langue sur le site

**Durée estimée :** 2 à 4 heures pour une nouvelle langue, sans compétence en programmation.

Une documentation pas-à-pas illustrée sera remise à l'association en fin de stage.

---

## Récapitulatif des choix retenus

| Besoin | Solution retenue | Coût |
|---|---|---|
| Traduction des textes fixes | Fichiers JSON + DeepL + Google Translate | Gratuit |
| Traduction des actualités | API DeepL à la demande + cache | Gratuit (quota) |
| Vocalisation | Web Speech API (navigateur natif) | Gratuit |
| Validation technique | TypeScript + Next.js build | Gratuit |
| Tests multi-appareils | ngrok | Gratuit |
| Ajout de nouvelles langues | Fichier JSON + documentation | Gratuit |

**Coût total du projet : 0 €** — toutes les solutions retenues sont gratuites dans le cadre d'usage d'une association.

---

*Document soumis à M. Vaillant pour validation — 24 avril 2026*
*Stagiaire : [Votre Prénom NOM] — Abbeville Solidaire*
