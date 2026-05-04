# DOCUMENT DE PROJET — Abbeville Solidaire

## Plateforme Web de l'Association Abbeville Solidaire

**Version du document** : 1.0  
**Date** : 17 avril 2026  
**Porteur du projet** : Association Abbeville Solidaire  
**Contact** : abbevillesolidaire@hotmail.com  
**Site** : https://abbeville-solidaire.fr  
**Période du stage** : 7 avril 2026 — 30 juin 2026 (12 semaines)

---

## TABLE DES MATIÈRES

1. [Présentation générale du projet](#1-présentation-générale-du-projet)
2. [Contexte et diagnostic](#2-contexte-et-diagnostic)
3. [Objectifs du projet](#3-objectifs-du-projet)
4. [Public cible](#4-public-cible)
5. [Description détaillée de la solution](#5-description-détaillée-de-la-solution)
6. [Méthodologie et approche technique](#6-méthodologie-et-approche-technique)
7. [Calendrier de réalisation](#7-calendrier-de-réalisation)
8. [Moyens mobilisés](#8-moyens-mobilisés)
9. [Indicateurs de suivi et évaluation](#9-indicateurs-de-suivi-et-évaluation)
10. [Pérennité du projet](#10-pérennité-du-projet)
11. [Annexes techniques](#11-annexes-techniques)

---

## 1. PRÉSENTATION GÉNÉRALE DU PROJET

### 1.1 Résumé exécutif

Le projet **Abbeville Solidaire** consiste en la conception, le développement et le déploiement d'une plateforme web complète au service de l'association Abbeville Solidaire, organisation à but non lucratif basée à Abbeville (Picardie, Somme) dédiée à l'accueil, l'accompagnement et l'intégration des personnes migrantes et en situation de précarité.

Cette plateforme numérique vise à :
- **Centraliser l'information** sur les activités, les ressources et les services de l'association
- **Favoriser l'accessibilité** grâce à une interface multilingue (7 langues) et des outils d'accessibilité
- **Faciliter la gestion de contenu** via un CMS (système de gestion de contenu) administrable sans compétences techniques
- **Renforcer la visibilité** de l'association auprès du public, des partenaires et des institutions

### 1.2 Identité de l'association

L'association Abbeville Solidaire porte trois valeurs fondamentales :

| Valeur | Description |
|--------|-------------|
| **Solidarité** | Entraide active entre les membres de la communauté et les personnes accueillies |
| **Humanité** | Conception de l'humanité comme une seule famille, respect inconditionnel de chaque personne |
| **Dignité** | Reconnaissance de la dignité inhérente à chaque être humain, quels que soient son origine et son parcours |

**Convictions fondatrices** :
- La diversité est une force pour la société
- Chaque personne mérite un accueil digne
- L'intégration passe par l'apprentissage, l'accompagnement et la participation active

### 1.3 Équipe de l'association

| Rôle | Personne |
|------|----------|
| Coordinatrice | Brigitte |
| Trésorier | Emmanuel |
| Secrétaire | Stéphane |
| Bénévoles actifs | Christophe Vandenbergh, Lylia Belloul, Xavier, et autres |

---

## 2. CONTEXTE ET DIAGNOSTIC

### 2.1 Constat de départ

Les associations d'aide aux migrants et aux personnes en difficulté font face à plusieurs défis numériques :

- **Barrière linguistique** : Le public accueilli parle de nombreuses langues (français, anglais, arabe, espagnol, portugais, tigrinya, pachto) et n'a pas toujours accès à l'information dans sa langue
- **Manque de visibilité en ligne** : Absence de vitrine numérique adaptée pour communiquer sur les activités et attirer bénévoles, adhérents et partenaires
- **Gestion manuelle des contenus** : Difficulté pour des non-techniciens à mettre à jour les actualités, événements et ressources
- **Dispersion de l'information** : Les informations pratiques (horaires, lieux, contacts) ne sont pas centralisées
- **Accessibilité limitée** : Les personnes en situation de handicap ou peu familiarisées avec le numérique sont exclues

### 2.2 Besoins identifiés

| Besoin | Priorité | Description |
|--------|----------|-------------|
| Site web vitrine | Haute | Présenter l'association, ses valeurs, son équipe et ses activités |
| Multilingue | Haute | Permettre la consultation en 7 langues (dont RTL : arabe, pachto) |
| Gestion dynamique du contenu | Haute | Ajouter/modifier les actualités, alertes et documents sans développeur |
| Formulaire de contact | Moyenne | Recevoir les demandes par email directement |
| Espace ressources | Moyenne | Centraliser les documents utiles (guides, formulaires administratifs) |
| Référencement (SEO) | Moyenne | Être trouvable sur les moteurs de recherche |
| Accessibilité | Haute | Synthèse vocale, navigation simplifiée, contrastes adaptés |
| Adhésion en ligne | Moyenne | Permettre le téléchargement du formulaire d'adhésion |

---

## 3. OBJECTIFS DU PROJET

### 3.1 Objectif général

**Concevoir, développer et déployer une plateforme web accessible, multilingue et administrable permettant à l'association Abbeville Solidaire de renforcer sa visibilité, d'informer son public et de faciliter l'intégration des personnes accueillies.**

### 3.2 Objectifs spécifiques

#### Objectif 1 — Accessibilité et inclusion numérique
| Élément | Détail |
|---------|--------|
| **Intitulé** | Rendre le site accessible au plus grand nombre |
| **Description** | Développer une interface multilingue supportant 7 langues, incluant les langues à écriture droite-gauche (arabe, pachto), avec des fonctionnalités d'accessibilité (synthèse vocale, navigation clavier) |
| **Résultat attendu** | 100% des pages disponibles dans les 7 langues ; fonctionnalité de lecture vocale opérationnelle |
| **Indicateur** | Nombre de langues actives ; score d'accessibilité (Lighthouse > 90) |

#### Objectif 2 — Valorisation des activités
| Élément | Détail |
|---------|--------|
| **Intitulé** | Présenter l'ensemble des activités et réalisations de l'association |
| **Description** | Structurer et afficher les activités régulières (cours de français, permanences), les ateliers (cuisine, numérique, musique), les événements passés et à venir |
| **Résultat attendu** | Page activités complète avec système d'onglets, galeries photos, descriptions détaillées |
| **Indicateur** | Nombre d'activités référencées ; taux de consultation de la page activités |

#### Objectif 3 — Autonomie de gestion
| Élément | Détail |
|---------|--------|
| **Intitulé** | Permettre aux bénévoles de gérer le contenu de manière autonome |
| **Description** | Intégrer un CMS headless (Strapi) permettant d'ajouter des actualités, des alertes (annulations de cours), des ressources documentaires et des médias sans intervention technique |
| **Résultat attendu** | Interface d'administration fonctionnelle ; publication d'actualités en moins de 5 minutes |
| **Indicateur** | Nombre d'actualités publiées par mois ; temps moyen de publication |

#### Objectif 4 — Communication et engagement
| Élément | Détail |
|---------|--------|
| **Intitulé** | Faciliter la mise en relation avec le public et les partenaires |
| **Description** | Mettre en place un formulaire de contact fonctionnel, une page partenaires, une page d'adhésion avec téléchargement du formulaire PDF |
| **Résultat attendu** | Formulaire de contact opérationnel avec envoi automatique ; page partenaires à jour |
| **Indicateur** | Nombre de messages reçus via le formulaire ; nombre de téléchargements du formulaire d'adhésion |

#### Objectif 5 — Visibilité en ligne
| Élément | Détail |
|---------|--------|
| **Intitulé** | Optimiser le référencement naturel (SEO) du site |
| **Description** | Implémenter les bonnes pratiques SEO : métadonnées, données structurées, sitemap, robots.txt, Open Graph, Twitter Cards |
| **Résultat attendu** | Apparition en première page de Google pour "association solidarité Abbeville" |
| **Indicateur** | Position dans les résultats Google ; nombre de visiteurs organiques mensuels |

---

## 4. PUBLIC CIBLE

### 4.1 Bénéficiaires directs

| Public | Profil | Besoin principal |
|--------|--------|-----------------|
| **Personnes migrantes** | Réfugiés, demandeurs d'asile, personnes sans papiers | Accéder aux informations sur les cours de français, les permanences, les ressources administratives — dans leur langue |
| **Personnes en difficulté** | Personnes isolées, en précarité | Connaître les services d'accompagnement individuel, les ateliers, les événements |
| **Bénévoles** | Personnes souhaitant s'engager | Comprendre l'association, connaître les activités, prendre contact |
| **Adhérents** | Membres de l'association | Suivre les actualités, télécharger les formulaires, rester informés |

### 4.2 Bénéficiaires indirects

| Public | Intérêt |
|--------|---------|
| **Partenaires institutionnels** | Ville d'Abbeville, LDH — suivre les actions de l'association |
| **Grand public** | Découvrir l'association, comprendre ses missions |
| **Médias locaux** | Relayer les événements et les actions de l'association |
| **Bailleurs de fonds** | Évaluer l'impact et la structuration de l'association |

---

## 5. DESCRIPTION DÉTAILLÉE DE LA SOLUTION

### 5.1 Architecture globale

La plateforme repose sur une architecture moderne en **3 couches** :

```
┌─────────────────────────────────────────────────────────────┐
│                     COUCHE PRÉSENTATION                      │
│                    (Next.js 14 + React)                       │
│                                                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │ Accueil  │ │Activités │ │Ressources│ │ Contact  │ ...   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
├─────────────────────────────────────────────────────────────┤
│                      COUCHE API / CMS                        │
│                    (Strapi v5 Headless)                       │
│                                                              │
│  ┌───────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │Actualités │ │ Alertes  │ │  Docs    │ │  Médias  │      │
│  └───────────┘ └──────────┘ └──────────┘ └──────────┘      │
├─────────────────────────────────────────────────────────────┤
│                   COUCHE INFRASTRUCTURE                      │
│              (Docker + Nginx + Certbot SSL)                   │
│                                                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌─────────────┐   │
│  │  Nginx   │ │  Docker  │ │   SSL    │ │ Vaultwarden │   │
│  │  Proxy   │ │ Compose  │ │ Certbot  │ │  (Coffre)   │   │
│  └──────────┘ └──────────┘ └──────────┘ └─────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Pages et fonctionnalités détaillées

#### 🏠 Page d'accueil (`/`)
- **Bannière héros** avec citation de l'association et image d'accroche
- **3 cartes visuelles** présentant les valeurs (Solidarité, Humanité, Dignité)
- **Section actualités à la une** : affichage dynamique des actualités marquées "accueil" depuis Strapi
- **Appels à l'action** : lien vers contact, adhésion, activités

#### 👥 Qui sommes-nous (`/qui-sommes-nous`)
- Présentation de l'histoire et de la mission de l'association
- **Carrousel de bénévoles** avec photos et descriptions
- **Carrousel d'activités** avec photos et descriptions
- Composition du bureau (coordinatrice, trésorier, secrétaire)

#### 📋 Nos activités (`/activites`)
- **Système d'onglets** avec 3 sections :
  - **Activités régulières** : cours de français, permanences d'accueil
  - **Réalisations passées** : galeries photos d'événements (fête du Maracajou, sorties, ateliers cuisine, marches)
  - **Événements à venir** : agenda dynamique issu de Strapi
- **Ateliers détaillés** :
  - Cours de français (FLE/FLI)
  - Ateliers cuisine (recettes du monde)
  - Ateliers numériques (en partenariat avec la CAF)
  - Accompagnement individuel
  - Ateliers musique et relaxation

#### 🌍 Bienvenue à Abbeville (`/bienvenue`)
- Présentation de la ville d'Abbeville
- Informations pratiques pour les nouveaux arrivants
- Principes directeurs de l'association
- Sections visuelles avec icônes

#### 📚 Ressources (`/ressources`)
- **Système documentaire** alimenté par Strapi
- **Catégorisation par thème** :
  - Français
  - Démarches administratives
  - Logement
  - Santé
  - Emploi
  - Éducation
  - Droits des étrangers
  - Solidarité
- Téléchargement de fichiers PDF et accès à des liens externes

#### 🤝 Partenaires (`/partenaires`)
- Présentation des partenaires (Ville d'Abbeville, Ligue des Droits de l'Homme, etc.)
- Liens vers les sites partenaires
- Description des collaborations

#### ✉️ Contact (`/contact`)
- **Formulaire de contact** avec validation (React Hook Form)
- **Envoi automatique** par email via EmailJS
- **Messages de confirmation** et gestion d'erreurs
- Adresse : abbevillesolidaire@hotmail.com

#### 📝 Adhésion (`/adhesion`)
- Informations sur l'adhésion à l'association
- **Téléchargement du formulaire d'adhésion PDF**
- Appels à l'action visuels

### 5.3 Système multilingue

Le site supporte **7 langues** avec une infrastructure de traduction complète :

| Code | Langue | Écriture | Statut |
|------|--------|----------|--------|
| `fr` | Français | LTR | Langue par défaut |
| `en` | English | LTR | Complet |
| `ar` | العربية (Arabe) | **RTL** | Complet |
| `es` | Español | LTR | Complet |
| `pt` | Português | LTR | Complet |
| `ti` | ትግርኛ (Tigrinya) | LTR | Complet |
| `ps` | پښتو (Pachto) | **RTL** | Complet |

**Implémentation technique** :
- Fichiers de traduction JSON par langue dans `src/i18n/locales/`
- Contexte React (`i18n-context.tsx`) pour le changement de langue en temps réel
- Composant `LanguageSwitcher` intégré dans la barre latérale
- Gestion automatique de la direction RTL pour l'arabe et le pachto

### 5.4 Accessibilité

| Fonctionnalité | Description |
|----------------|-------------|
| **Synthèse vocale** | Composant `SpeakableText` permettant la lecture vocale du contenu |
| **Navigation clavier** | Navigation complète sans souris |
| **Contrastes** | Respect des normes WCAG |
| **Responsive** | Adaptation mobile/tablette/desktop |
| **RTL** | Support des langues à écriture droite-gauche |

### 5.5 Administration (CMS Strapi)

Le panneau d'administration Strapi permet aux bénévoles de gérer :

| Collection | Actions possibles |
|------------|------------------|
| **Actualités** | Créer, modifier, supprimer des articles avec photos, catégorie et date |
| **Alertes** | Publier des alertes d'annulation (cours, permanences) |
| **Documentation** | Ajouter des ressources classées par thème |
| **Médias** | Gérer les images, fichiers, vidéos et audios |

**Accès** : `https://abbeville-solidaire.fr/admin`

---

## 6. MÉTHODOLOGIE ET APPROCHE TECHNIQUE

### 6.1 Méthodologie de développement

Le projet suit une approche **Agile itérative** organisée en phases :

```
Phase 1          Phase 2          Phase 3          Phase 4          Phase 5
CADRAGE    →    CONCEPTION   →   DÉVELOPPEMENT →  DÉPLOIEMENT  →  MAINTENANCE
& ANALYSE       & DESIGN         & TESTS          & FORMATION      & ÉVOLUTION
```

### 6.2 Phase 1 — Cadrage et analyse des besoins

| Activité | Détail |
|----------|--------|
| **Entretiens** | Réunions avec les responsables de l'association pour identifier les besoins |
| **Audit** | Analyse de l'existant (communication, outils utilisés) |
| **Benchmark** | Étude de sites d'associations similaires |
| **Cahier des charges** | Rédaction des spécifications fonctionnelles et techniques |
| **Livrables** | Document de cadrage, cahier des charges validé |

### 6.3 Phase 2 — Conception et design

| Activité | Détail |
|----------|--------|
| **Arborescence** | Définition de la structure du site (7 pages principales + sous-pages) |
| **Maquettage** | Création des maquettes pour chaque page (desktop + mobile) |
| **Charte graphique** | Définition des couleurs, typographies et composants visuels |
| **Contenus** | Rédaction et traduction des textes dans les 7 langues |
| **Validation** | Revue et approbation des maquettes par l'association |
| **Livrables** | Maquettes validées, charte graphique, contenus rédigés |

### 6.4 Phase 3 — Développement technique

#### 6.4.1 Stack technologique

| Composant | Technologie | Version | Justification |
|-----------|-------------|---------|---------------|
| **Frontend** | Next.js (React) | 14.x | Performance (SSR/SSG), SEO natif, App Router |
| **Langage** | TypeScript | 5.x | Sécurité du typage, maintenabilité |
| **Styling** | CSS personnalisé | — | Léger, pas de dépendance framework CSS |
| **Animations** | Framer Motion | — | Animations fluides et accessibles |
| **Icônes** | Lucide React | — | Icônes SVG optimisées |
| **Formulaires** | React Hook Form | — | Validation performante côté client |
| **CMS** | Strapi | 5.x | Headless, API REST, interface admin intuitive |
| **Base de données** | SQLite | — | Léger, pas de serveur DB séparé nécessaire |
| **Conteneur** | Docker + Compose | — | Déploiement reproductible et isolé |
| **Proxy** | Nginx | Alpine | Reverse proxy performant, SSL |
| **SSL** | Certbot (Let's Encrypt) | — | Certificats HTTPS gratuits et automatiques |
| **Email** | EmailJS | — | Envoi d'emails sans serveur backend dédié |
| **Cartes** | Leaflet.js | — | Cartes interactives open source |
| **Markdown** | Gray-matter + Remark | — | Gestion de contenu statique flexible |

#### 6.4.2 Organisation du développement

| Étape | Description | Priorité |
|-------|-------------|----------|
| 1 | Mise en place de l'environnement (Docker, Next.js, Strapi) | Haute |
| 2 | Développement du layout principal et de la navigation (sidebar, header) | Haute |
| 3 | Intégration du système multilingue (i18n, 7 langues) | Haute |
| 4 | Développement des pages statiques (accueil, qui sommes-nous, bienvenue) | Haute |
| 5 | Développement des pages dynamiques (activités, ressources, actualités) | Haute |
| 6 | Intégration Strapi : collections, API, affichage des données | Haute |
| 7 | Formulaire de contact (React Hook Form + EmailJS) | Moyenne |
| 8 | Page d'adhésion avec téléchargement PDF | Moyenne |
| 9 | Page partenaires | Moyenne |
| 10 | SEO : métadonnées, données structurées, sitemap, robots.txt | Moyenne |
| 11 | Accessibilité : synthèse vocale, contrastes, navigation clavier | Haute |
| 12 | Responsive design : adaptation mobile et tablette | Haute |
| 13 | Tests et corrections | Haute |

#### 6.4.3 Bonnes pratiques appliquées

- **Sécurité** : Protection CORS, variables d'environnement pour les données sensibles, validation des entrées
- **Performance** : Rendu côté serveur (SSR), optimisation des images, lazy loading
- **SEO** : Métadonnées dynamiques, Open Graph, Twitter Cards, JSON-LD (données structurées)
- **Qualité de code** : TypeScript strict, composants réutilisables, séparation des responsabilités
- **Versionnage** : Git pour le contrôle de version

### 6.5 Phase 4 — Déploiement et mise en production

| Activité | Détail |
|----------|--------|
| **Conteneurisation** | Build des images Docker (Frontend, Strapi, Nginx) |
| **Configuration serveur** | Mise en place du VPS, configuration réseau et DNS |
| **Déploiement Docker** | `docker compose up --build -d` |
| **Configuration SSL** | Obtention et configuration des certificats Let's Encrypt |
| **Configuration DNS** | Pointage des domaines vers le serveur |
| **Tests de production** | Vérification de toutes les fonctionnalités en environnement réel |
| **Formation** | Formation des bénévoles à l'utilisation de Strapi |

**Infrastructure de production** :

| Service | Port | URL |
|---------|------|-----|
| Frontend Next.js | 3000 (interne) | https://abbeville-solidaire.fr |
| Strapi CMS | 1337 (interne) | https://abbeville-solidaire.fr/admin |
| API Strapi | 1337 (interne) | https://abbeville-solidaire.fr/api |
| Nginx (proxy) | 80, 443 | — |
| Vaultwarden | 8080 (interne) | https://vault.abbeville-solidaire.fr |

### 6.6 Phase 5 — Maintenance et évolution

| Activité | Fréquence | Détail |
|----------|-----------|--------|
| **Monitoring** | Continue | Scripts de health-check et statistiques |
| **Mises à jour** | Mensuelle | Mise à jour des dépendances et correctifs de sécurité |
| **Sauvegardes** | Hebdomadaire | Sauvegarde de la base de données et des uploads |
| **Renouvellement SSL** | Automatique (90 jours) | Via Certbot |
| **Évolutions fonctionnelles** | Sur demande | Ajout de nouvelles fonctionnalités selon les besoins |
| **Support** | Continue | Assistance technique pour les bénévoles |

---

## 7. CALENDRIER DE RÉALISATION

### 7.1 Planning prévisionnel détaillé

**Durée totale** : 12 semaines (7 avril — 30 juin 2026)

```
                    AVRIL 2026         MAI 2026           JUIN 2026
                 S1   S2   S3   S4   S5   S6   S7   S8   S9  S10  S11  S12
                7/4 14/4 21/4 28/4  5/5 12/5 19/5 26/5  2/6  9/6 16/6 23/6
                ─── ─── ─── ───  ─── ─── ─── ───  ─── ─── ─── ───

PHASE 1          ███ ███
Cadrage &
Analyse

PHASE 2              ███ ███ ███
Conception &
Design

PHASE 3                       ███ ███ ███ ███ ███ ███ ███
Développement
& Tests

PHASE 4                                                  ███ ███
Déploiement &
Formation

PHASE 5                                                       ███ ███ →
Documentation
& Clôture
```

### 7.2 Détail semaine par semaine

#### AVRIL 2026 — Cadrage, conception et démarrage technique

| Semaine | Dates | Phase | Activités | Livrables |
|---------|-------|-------|-----------|-----------|
| **S1** | 7 — 11 avril | Cadrage | Réunions de cadrage avec l'association ; identification des besoins ; audit de l'existant ; benchmark d'associations similaires | Compte-rendu de réunion ; cahier des charges v1 |
| **S2** | 14 — 18 avril | Cadrage / Conception | Rédaction du cahier des charges fonctionnel ; définition de l'arborescence du site ; choix de la charte graphique | Cahier des charges validé ; arborescence |
| **S3** | 21 — 25 avril | Conception | Maquettage des pages principales (desktop + mobile) ; collecte des contenus (textes, photos) ; validation par l'association | Maquettes validées + contenus collectés |
| **S4** | 28 avril — 2 mai | Conception / Dev | Mise en place de l'environnement technique (Next.js, Strapi, Docker) ; développement du layout principal et de la navigation (sidebar) | Environnement de dev opérationnel |

#### MAI 2026 — Développement intensif (sprints 1, 2 et 3)

| Semaine | Dates | Phase | Activités | Livrables |
|---------|-------|-------|-----------|-----------|
| **S5** | 5 — 9 mai | Sprint 1 | Intégration du système multilingue (7 langues, RTL) ; développement de la page d'accueil (héros, valeurs, actualités) | Système i18n opérationnel ; page accueil fonctionnelle |
| **S6** | 12 — 16 mai | Sprint 1 | Développement des pages "Qui sommes-nous" (carrousels bénévoles/activités) et "Bienvenue à Abbeville" | Pages qui-sommes-nous + bienvenue |
| **S7** | 19 — 23 mai | Sprint 2 | Développement de la page activités (onglets, galeries) ; configuration des collections Strapi (actualités, alertes, docs) | Page activités + Strapi configuré |
| **S8** | 26 — 30 mai | Sprint 2 | Intégration API Strapi (actualités, alertes, ressources) ; page ressources ; page partenaires | Connexion frontend-Strapi opérationnelle |

#### JUIN 2026 — Finalisation, déploiement et clôture de stage

| Semaine | Dates | Phase | Activités | Livrables |
|---------|-------|-------|-----------|-----------|
| **S9** | 2 — 6 juin | Sprint 3 | Formulaire de contact (React Hook Form + EmailJS) ; page adhésion (téléchargement PDF) ; SEO (métadonnées, sitemap, données structurées) | Pages contact + adhésion + SEO |
| **S10** | 9 — 13 juin | Tests & corrections | Accessibilité (synthèse vocale, contrastes, navigation clavier) ; responsive design (mobile/tablette) ; animations (Framer Motion) ; tests complets | Site responsive + accessible + rapport de tests |
| **S11** | 16 — 20 juin | Déploiement | Configuration du serveur VPS ; déploiement Docker ; configuration DNS et SSL ; tests en production ; formation des bénévoles à Strapi | Site en production + formation réalisée |
| **S12** | 23 — 30 juin | Clôture | Derniers ajustements ; rédaction de la documentation finale ; rapport de stage ; passation et transfert de compétences | Documentation complète + rapport de stage + site en ligne |

### 7.3 Jalons clés

| Jalon | Date cible | Critère de validation |
|-------|------------|----------------------|
| **J1** — Cahier des charges validé | 18 avril (fin S2) | Document approuvé par l'association |
| **J2** — Maquettes validées | 2 mai (fin S4) | Maquettes approuvées par l'association |
| **J3** — Environnement technique opérationnel | 2 mai (fin S4) | Docker + Next.js + Strapi fonctionnels |
| **J4** — Multilingue opérationnel | 9 mai (fin S5) | 7 langues fonctionnelles avec RTL |
| **J5** — Pages principales complètes | 6 juin (fin S9) | Toutes les pages développées et fonctionnelles |
| **J6** — SEO et accessibilité | 6 juin (fin S9) | Score Lighthouse > 90 |
| **J7** — Tests validés | 13 juin (fin S10) | 0 bug critique, 0 bug majeur |
| **J8** — Mise en production | 20 juin (fin S11) | Site accessible sur abbeville-solidaire.fr |
| **J9** — Formation réalisée | 20 juin (fin S11) | Bénévoles autonomes sur Strapi |
| **J10** — Rapport de stage et clôture | 30 juin (fin S12) | Documentation livrée, rapport de stage rendu |

---

## 8. MOYENS MOBILISÉS

### 8.1 Moyens humains

| Rôle | Responsabilité | Implication |
|------|----------------|-------------|
| **Chef de projet / Développeur** | Développement frontend, intégration CMS, déploiement, maintenance | Tout au long du projet |
| **Coordinatrice de l'association** | Validation des contenus, fourniture des textes et photos, tests utilisateur | Phases 1, 2, 4 |
| **Bénévoles** | Fourniture de contenus, tests, retours d'expérience | Phases 2, 4 |
| **Traducteurs** | Traduction des contenus dans les 7 langues | Phase 2, 3 |

### 8.2 Moyens techniques

| Ressource | Description | Coût |
|-----------|-------------|------|
| **Serveur VPS** | Hébergement Docker (VPS Linux) | Variable (selon hébergeur) |
| **Nom de domaine** | abbeville-solidaire.fr | ~10-15€/an |
| **Certificat SSL** | Let's Encrypt (gratuit) | Gratuit |
| **EmailJS** | Service d'envoi d'emails (plan gratuit) | Gratuit |
| **Docker** | Conteneurisation (open source) | Gratuit |
| **Next.js** | Framework frontend (open source) | Gratuit |
| **Strapi** | CMS headless (open source) | Gratuit |
| **Nginx** | Reverse proxy (open source) | Gratuit |
| **Git** | Versionnage du code | Gratuit |

### 8.3 Moyens logiciels (stack complète)

| Catégorie | Outils |
|-----------|--------|
| **Frontend** | Next.js 14, React, TypeScript, Framer Motion, React Hook Form, Lucide React, Leaflet.js |
| **Backend/CMS** | Strapi v5, SQLite, REST API |
| **Infrastructure** | Docker, Docker Compose, Nginx, Certbot |
| **Communication** | EmailJS |
| **Contenu** | Markdown (Gray-matter, Remark) |
| **Sécurité** | Vaultwarden (gestionnaire de mots de passe) |
| **Développement** | VS Code, Git, Node.js, npm |

---

## 9. INDICATEURS DE SUIVI ET ÉVALUATION

### 9.1 Indicateurs quantitatifs

| Indicateur | Objectif | Outil de mesure | Fréquence |
|------------|----------|-----------------|-----------|
| Nombre de visiteurs uniques | > 100/mois (1ère année) | Analytics / Stats serveur | Mensuel |
| Nombre de pages vues | > 500/mois | Analytics | Mensuel |
| Nombre de messages contact | > 5/mois | EmailJS + suivi | Mensuel |
| Nombre d'actualités publiées | > 2/mois | Strapi admin | Mensuel |
| Nombre de téléchargements adhésion | > 10/trimestre | Stats serveur | Trimestriel |
| Temps de chargement des pages | < 3 secondes | Lighthouse / WebPageTest | Trimestriel |
| Score Lighthouse | > 90 (Performance, SEO, Accessibilité) | Chrome DevTools | Trimestriel |
| Disponibilité du site (uptime) | > 99% | Health-check script | Continue |

### 9.2 Indicateurs qualitatifs

| Indicateur | Méthode d'évaluation | Fréquence |
|------------|---------------------|-----------|
| Satisfaction des utilisateurs | Retours directs, questionnaire envoyé | Semestriel |
| Autonomie des bénévoles sur Strapi | Observation, entretien | Trimestriel |
| Qualité des contenus publiés | Revue éditoriale | Mensuel |
| Pertinence des traductions | Retours des usagers multilingues | Semestriel |
| Accessibilité perçue | Tests avec utilisateurs en situation de handicap | Annuel |

### 9.3 Tableau de bord de suivi

Un tableau de bord sera mis en place pour suivre les indicateurs clés :

| Métrique | Cible | Réel | Statut |
|----------|-------|------|--------|
| Uptime | 99% | — | 🔲 À mesurer |
| Visiteurs/mois | 100+ | — | 🔲 À mesurer |
| Score SEO | 90+ | — | 🔲 À mesurer |
| Score Accessibilité | 90+ | — | 🔲 À mesurer |
| Score Performance | 90+ | — | 🔲 À mesurer |
| Actualités publiées/mois | 2+ | — | 🔲 À mesurer |
| Messages contact/mois | 5+ | — | 🔲 À mesurer |

---

## 10. PÉRENNITÉ DU PROJET

### 10.1 Stratégie de pérennisation

| Axe | Action | Responsable |
|-----|--------|-------------|
| **Autonomie** | Formation des bénévoles à la gestion de contenu via Strapi | Développeur + coordinatrice |
| **Documentation** | Rédaction de guides d'utilisation (admin, publication, traduction) | Développeur |
| **Maintenance technique** | Scripts automatisés de monitoring, renouvellement SSL, sauvegardes | Développeur |
| **Évolutivité** | Architecture modulaire permettant l'ajout de fonctionnalités | Développeur |
| **Coûts maîtrisés** | Utilisation exclusive de technologies open source et gratuites | — |
| **Transfert de compétences** | Documentation technique complète pour reprise par un tiers | Développeur |

### 10.2 Documentation fournie

| Document | Description | Public cible |
|----------|-------------|--------------|
| `README.md` | Présentation générale du projet | Tous |
| `DEPLOYMENT.md` | Guide de déploiement pas à pas | Technique |
| `GUIDE_TRADUCTION.md` | Guide pour ajouter/modifier des traductions | Bénévoles |
| `CMS_SETUP.md` | Configuration et utilisation de Strapi | Bénévoles |
| `EMAILJS_SETUP.md` | Configuration du service d'envoi d'emails | Technique |
| `README-DOCUMENTATION-DOCKER.md` | Documentation Docker | Technique |
| `PRE_TRANSFER_CHECKLIST.md` | Checklist de transfert vers nouvelle infrastructure | Technique |

### 10.3 Scripts de maintenance

| Script | Fonction |
|--------|----------|
| `health-check.sh` | Vérifie la disponibilité de tous les services |
| `check-ssl-status.sh` | Vérifie le statut des certificats SSL |
| `renew-ssl.sh` | Renouvelle les certificats SSL |
| `deploy.sh` | Script de déploiement automatisé |
| `post-deploy.sh` | Actions post-déploiement |
| `stats.sh` / `detailed-stats.sh` | Statistiques du site |
| `optimize-images.sh` | Optimisation des images |
| `improve-seo.sh` | Améliorations SEO automatisées |
| `diagnose-permissions.sh` | Diagnostic des permissions |

---

## 11. ANNEXES TECHNIQUES

### Annexe A — Arborescence du site

```
abbeville-solidaire.fr/
├── /                          → Page d'accueil
├── /qui-sommes-nous           → Présentation de l'association
├── /activites                 → Activités et réalisations
├── /bienvenue                 → Bienvenue à Abbeville
├── /ressources                → Documents et ressources
├── /partenaires               → Partenaires de l'association
├── /contact                   → Formulaire de contact
└── /adhesion                  → Adhésion à l'association
```

### Annexe B — Collections Strapi (modèle de données)

#### Actualité
```
{
  Titre        : string (obligatoire)
  Description  : text (richtext)
  Photos       : media[] (images multiples)
  Date         : date
  Categorie    : enum [A venir, Journée Festive, Sortie, Atelier, Action Militante]
  accueil      : boolean (afficher en page d'accueil)
}
```

#### Alerte
```
{
  titre       : string
  message     : text
  type        : enum [cours, permanence]
  actif       : boolean
  date_debut  : date
  date_fin    : date
}
```

#### Documentation
```
{
  titre       : string
  description : text
  categorie   : string
  theme       : enum [Français, Démarches Administratives, Logement, Santé,
                       Emploi, Education, Droits des étrangers, Solidarité, Autre]
  url         : string
  fichier     : media
  ordre       : integer
  actif       : boolean
}
```

### Annexe C — Variables d'environnement

| Variable | Service | Description |
|----------|---------|-------------|
| `STRAPI_URL` | Frontend | URL interne de l'API Strapi |
| `NEXT_PUBLIC_STRAPI_URL` | Frontend | URL publique de l'API Strapi |
| `DATABASE_CLIENT` | Strapi | Type de base de données (sqlite/mysql/postgres) |
| `DATABASE_FILENAME` | Strapi | Chemin vers le fichier SQLite |
| `ADMIN_EMAIL` | Strapi | Email de l'administrateur |
| `ADMIN_PASSWORD` | Strapi | Mot de passe de l'administrateur |
| `EMAILJS_SERVICE_ID` | Frontend | Identifiant du service EmailJS |
| `EMAILJS_TEMPLATE_ID` | Frontend | Identifiant du template EmailJS |
| `EMAILJS_PUBLIC_KEY` | Frontend | Clé publique EmailJS |

### Annexe D — Commandes Docker

```bash
# Construire et lancer tous les services
docker compose up --build -d

# Voir les logs
docker compose logs -f

# Arrêter les services
docker compose down

# Reconstruire un service spécifique
docker compose up --build -d abbeville-frontend

# Accéder au shell d'un conteneur
docker compose exec abbeville-strapi sh
```

### Annexe E — Langues et fichiers de traduction

| Langue | Fichier | Clés principales |
|--------|---------|-----------------|
| Français | `src/i18n/locales/fr.json` | nav.*, home.*, activities.*, contact.*, etc. |
| English | `src/i18n/locales/en.json` | Même structure |
| العربية | `src/i18n/locales/ar.json` | Même structure + RTL |
| Español | `src/i18n/locales/es.json` | Même structure |
| Português | `src/i18n/locales/pt.json` | Même structure |
| ትግርኛ | `src/i18n/locales/ti.json` | Même structure |
| پښتو | `src/i18n/locales/ps.json` | Même structure + RTL |

---

*Document rédigé le 17 avril 2026 — Association Abbeville Solidaire*  
*Plateforme : https://abbeville-solidaire.fr*  
*Contact : abbevillesolidaire@hotmail.com*
