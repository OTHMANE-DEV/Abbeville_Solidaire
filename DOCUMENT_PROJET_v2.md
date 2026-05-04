# DOCUMENT DE PROJET — Abbeville Solidaire

## Conception, Développement et Déploiement de la Plateforme Web de l'Association Abbeville Solidaire

**Version du document** : 2.0  
**Date** : 17 avril 2026  
**Réalisé par** : [Nom du stagiaire] — Stagiaire développeur web  
**Structure d'accueil** : Association Abbeville Solidaire  
**Tuteur de stage** : [Nom du tuteur]  
**Période du stage** : 7 avril 2026 — 30 juin 2026 (12 semaines)  
**Contact association** : abbevillesolidaire@hotmail.com  
**URL du site** : https://abbeville-solidaire.fr

---

## TABLE DES MATIÈRES

1. [Présentation générale du projet](#1-présentation-générale-du-projet)
2. [Contexte et diagnostic](#2-contexte-et-diagnostic)
3. [Objectifs du projet](#3-objectifs-du-projet)
4. [Public cible](#4-public-cible)
5. [Description détaillée de la solution technique](#5-description-détaillée-de-la-solution-technique)
6. [Méthodologie et réalisation technique](#6-méthodologie-et-réalisation-technique)
7. [Calendrier de réalisation](#7-calendrier-de-réalisation)
8. [Moyens mobilisés](#8-moyens-mobilisés)
9. [Indicateurs de suivi et évaluation](#9-indicateurs-de-suivi-et-évaluation)
10. [Pérennité du projet](#10-pérennité-du-projet)
11. [Annexes techniques](#11-annexes-techniques)

---

## 1. PRÉSENTATION GÉNÉRALE DU PROJET

### 1.1 Résumé exécutif

Le projet consiste en la conception, le développement et le déploiement d'une plateforme web complète pour l'association **Abbeville Solidaire**, organisation à but non lucratif basée à Abbeville (Picardie, Somme) dédiée à l'accueil, l'accompagnement et l'intégration des personnes migrantes et en situation de précarité.

J'ai développé cette plateforme dans le cadre de mon stage de 12 semaines, en partant d'un besoin exprimé par l'association : disposer d'un outil numérique accessible, multilingue et administrable par les bénévoles eux-mêmes.

La plateforme repose sur une architecture moderne :
- **Frontend** : Next.js 14 (React) avec TypeScript et App Router
- **Backend / CMS** : Strapi v5 (headless CMS) avec base SQLite
- **Infrastructure** : Docker Compose + Nginx reverse proxy + SSL Let's Encrypt
- **Fonctionnalités clés** : 7 langues (dont RTL), synthèse vocale, CMS dynamique, formulaire de contact, carte interactive

### 1.2 Identité de l'association

L'association Abbeville Solidaire porte trois valeurs fondamentales, que j'ai matérialisées dès la page d'accueil du site sous forme de 3 cartes animées :

| Valeur | Texte affiché sur le site |
|--------|---------------------------|
| **Solidarité** | « Nous ne voulons laisser personne, d'où qu'il soit, sur le bord de la route. » |
| **Sensibilité humaine** | « Notre conception de l'humanité nous rend sensibles à la détresse de nos semblables. » |
| **Respect de la dignité** | « Nous sommes convaincus que tout être humain a droit au respect de sa dignité. » |

Ces trois cartes sont animées en cascade via la propriété CSS `animationDelay` (0.2s, 0.6s, 1s) avec la classe `.animate-fade-in`.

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

Avant mon arrivée, l'association ne disposait d'aucune présence web structurée. Les principaux défis identifiés lors de mes premières réunions avec l'équipe :

- **Barrière linguistique** : Le public accueilli parle de nombreuses langues (français, anglais, arabe, espagnol, portugais, tigrinya, pachto) et n'avait aucun accès à l'information dans sa langue
- **Manque de visibilité en ligne** : Aucune vitrine numérique pour communiquer sur les activités et attirer bénévoles, adhérents et partenaires
- **Gestion manuelle des contenus** : L'association ne pouvait pas mettre à jour ses actualités ou publier des alertes sans compétences techniques
- **Dispersion de l'information** : Horaires, lieux, contacts dispersés sur différents supports papier
- **Accessibilité limitée** : Le public accueilli a des niveaux de littératie numérique très variables

### 2.2 Besoins identifiés

À partir de ces constats, j'ai formalisé les besoins suivants :

| Besoin | Priorité | Solution technique retenue |
|--------|----------|---------------------------|
| Site web vitrine | Haute | Next.js 14 avec App Router (SSR pour le SEO) |
| Interface multilingue | Haute | Système i18n custom avec Context API React (7 langues, RTL) |
| Gestion dynamique du contenu | Haute | Strapi v5 headless CMS avec API REST |
| Formulaire de contact | Moyenne | React Hook Form + EmailJS (sans serveur mail dédié) |
| Espace ressources | Moyenne | Collections Strapi `documentation` filtrables par thème |
| Référencement SEO | Moyenne | Métadonnées Next.js, JSON-LD, sitemap.xml, Open Graph |
| Accessibilité | Haute | Web Speech API (synthèse vocale), navigation clavier |
| Adhésion en ligne | Moyenne | Page dédiée avec téléchargement PDF |
| Carte interactive | Moyenne | Leaflet.js avec OpenStreetMap |

---

## 3. OBJECTIFS DU PROJET

### 3.1 Objectif général

**Concevoir, développer et déployer une plateforme web accessible, multilingue et administrable permettant à l'association Abbeville Solidaire de renforcer sa visibilité, d'informer son public et de faciliter l'intégration des personnes accueillies.**

### 3.2 Objectifs spécifiques

#### Objectif 1 — Accessibilité et inclusion numérique

| Élément | Détail |
|---------|--------|
| **Intitulé** | Rendre le site accessible au plus grand nombre |
| **Ce que j'ai développé** | Un système i18n complet avec 7 langues dont 2 RTL (arabe, pachto), un composant `SpeakableText` utilisant la Web Speech Synthesis API (lecture vocale au survol avec délai de 400ms), un `LanguageSwitcher` avec sélecteur de langue et toggle TTS intégrés dans la sidebar |
| **Implémentation** | Contexte React `I18nProvider` avec persistance localStorage, fichiers JSON de traduction par langue, détection automatique de la direction RTL, mapping des codes langue vers les voix du navigateur (fr → fr-FR, ar → ar-SA, etc.) |
| **Résultat attendu** | 100% des pages disponibles dans les 7 langues ; fonctionnalité de lecture vocale opérationnelle |
| **Indicateur** | Score d'accessibilité Lighthouse > 90 ; toutes les langues testées et validées |

#### Objectif 2 — Valorisation des activités de l'association

| Élément | Détail |
|---------|--------|
| **Intitulé** | Présenter l'ensemble des activités et réalisations |
| **Ce que j'ai développé** | Page `/activites` avec système d'onglets (`Tabs.tsx`) affichant 3 catégories : activités régulières (cours FLE, permanences), ateliers (cuisine, numérique, musique), réalisations passées avec galeries photos. Composant `PhotoGrid` adaptatif (grilles `.single`, `.double`, `.triple`, `.multiple`). Composant `PlanningFrise` pour afficher les horaires hebdomadaires |
| **Données** | Contenu statique en Markdown (`contenu/`) + données dynamiques Strapi (actualités par catégorie : À venir, Journée Festive, Sortie, Atelier, Action Militante) |
| **Résultat attendu** | Toutes les activités référencées avec photos, descriptions, horaires et planning visuel |
| **Indicateur** | Nombre d'activités référencées ; taux de consultation de la page |

#### Objectif 3 — Autonomie de gestion pour les bénévoles

| Élément | Détail |
|---------|--------|
| **Intitulé** | Permettre aux bénévoles de gérer le contenu sans compétences techniques |
| **Ce que j'ai développé** | Intégration complète de Strapi v5 avec 4 collections : `actualite` (titre, description, photos, date, catégorie, accueil), `alerte` (titre, message, type cours/permanence, dates), `documentation` (titre, description, thème, fichier/URL, ordre, actif), `media-enrichi` (images, vidéos, audio). L'API est consommée par un service TypeScript `StrapiService` avec gestion d'erreurs et fallback gracieux |
| **Implémentation** | Classe `StrapiService` singleton avec méthodes : `getActualites()`, `getActualitesAccueil()`, `getAlertesByCategorie()`, `getDocumentations()`, `getDocumentationsByTheme()`, `getImageUrl()`, `getImageUrls()`. Timeout de 5 secondes, retour `{ data: [] }` en cas d'erreur |
| **Résultat attendu** | Interface d'administration Strapi accessible à `/admin`, publication d'actualités en moins de 5 minutes |
| **Indicateur** | Nombre d'actualités publiées par mois ; autonomie des bénévoles mesurée en entretien |

#### Objectif 4 — Communication et engagement

| Élément | Détail |
|---------|--------|
| **Intitulé** | Faciliter la mise en relation avec le public et les partenaires |
| **Ce que j'ai développé** | Page `/contact` avec formulaire (prénom, nom, email, message) utilisant React Hook Form. Envoi via EmailJS (SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY en variables d'environnement). Mode simulation en dév quand EmailJS n'est pas configuré. Page `/partenaires` avec logos et descriptions. Page `/adhesion` avec téléchargement du formulaire PDF |
| **Sécurité** | Validation côté client des champs obligatoires ; pas de données sensibles stockées ; email envoyé directement via EmailJS sans transiter par un serveur backend |
| **Résultat attendu** | Formulaire opérationnel avec messages de succès/erreur ; page partenaires à jour |
| **Indicateur** | Nombre de messages reçus ; nombre de téléchargements du formulaire d'adhésion |

#### Objectif 5 — Visibilité en ligne (SEO)

| Élément | Détail |
|---------|--------|
| **Intitulé** | Optimiser le référencement naturel du site |
| **Ce que j'ai développé** | Composant `StructuredData.tsx` avec JSON-LD (Schema.org `Organization`), objet `metadata` Next.js complet dans `layout.tsx` (title, description, keywords, OpenGraph, Twitter Cards), `robots.txt` et `sitemap.xml` statiques, `metadataBase` pointant vers `https://abbeville-solidaire.fr` |
| **Mots-clés ciblés** | « association solidarité Abbeville », « aide migrants Picardie », « cours de français réfugiés », « intégration migrants Somme » |
| **Résultat attendu** | Site indexable par Google avec métadonnées riches |
| **Indicateur** | Position Google ; nombre de visiteurs organiques mensuels |

---

## 4. PUBLIC CIBLE

### 4.1 Bénéficiaires directs

| Public | Profil | Fonctionnalité dédiée sur le site |
|--------|--------|----------------------------------|
| **Personnes migrantes** | Réfugiés, demandeurs d'asile | Interface multilingue (7 langues), synthèse vocale, page `/bienvenue` avec infos pratiques et carte interactive |
| **Personnes en difficulté** | Personnes isolées, en précarité | Page `/ressources` avec documents classés par thème (santé, logement, emploi, droits) |
| **Bénévoles** | Personnes souhaitant s'engager | Page `/contact`, carrousel de l'équipe sur `/qui-sommes-nous` |
| **Adhérents** | Membres de l'association | Page `/adhesion` avec formulaire PDF, actualités en page d'accueil |

### 4.2 Bénéficiaires indirects

| Public | Intérêt |
|--------|---------|
| **Partenaires institutionnels** | Ville d'Abbeville, LDH — page `/partenaires` dédiée |
| **Grand public** | Découvrir l'association via le SEO et les réseaux sociaux (Open Graph) |
| **Bailleurs de fonds** | Évaluer le sérieux et la structuration de l'association |

---

## 5. DESCRIPTION DÉTAILLÉE DE LA SOLUTION TECHNIQUE

### 5.1 Architecture globale

J'ai conçu une architecture en 3 couches, entièrement conteneurisée avec Docker Compose :

```
┌─────────────────────────────────────────────────────────────────┐
│                    COUCHE PRÉSENTATION                           │
│                  Next.js 14 + React 18 + TypeScript              │
│                                                                  │
│  ┌──────────┐ ┌───────────┐ ┌──────────┐ ┌──────────┐          │
│  │ page.tsx │ │activites/ │ │contact/  │ │bienvenue/│ ...      │
│  │ (Accueil)│ │ page.tsx  │ │ page.tsx │ │ page.tsx │          │
│  └──────────┘ └───────────┘ └──────────┘ └──────────┘          │
│                                                                  │
│  ┌──────────────┐ ┌───────────────┐ ┌──────────────────┐       │
│  │  Sidebar.tsx  │ │LanguageSwitcher│ │SpeakableText.tsx│       │
│  │ (navigation) │ │   .tsx        │ │  (accessibilité)│       │
│  └──────────────┘ └───────────────┘ └──────────────────┘       │
│                                                                  │
│  Libs: i18n-context.tsx │ strapi-service.ts │ emailjs-config.ts │
├─────────────────────────────────────────────────────────────────┤
│                      COUCHE API / CMS                            │
│                    Strapi v5 (Headless CMS)                      │
│                                                                  │
│  Collections:                    API REST:                       │
│  ┌───────────┐ ┌──────────┐     GET /api/actualites             │
│  │Actualités │ │ Alertes  │     GET /api/alertes                │
│  │ (accueil) │ │(cours/   │     GET /api/documentations         │
│  │           │ │permanence│     GET /api/media-enrichis          │
│  └───────────┘ └──────────┘     + ?populate=Photos&filters[...] │
│  ┌───────────┐ ┌──────────┐                                     │
│  │  Docs     │ │ Médias   │     Base: SQLite (.tmp/data.db)     │
│  │(par thème)│ │(enrichis)│     Uploads: public/uploads/        │
│  └───────────┘ └──────────┘                                     │
├─────────────────────────────────────────────────────────────────┤
│                   COUCHE INFRASTRUCTURE                          │
│                                                                  │
│  ┌──────────┐    ┌──────────────┐    ┌──────────────────┐      │
│  │  Nginx   │    │   Certbot    │    │   Vaultwarden    │      │
│  │  Proxy   │    │  Let's       │    │   (coffre-fort   │      │
│  │ :80/:443 │    │  Encrypt     │    │    de mots de    │      │
│  │          │    │  SSL auto    │    │    passe)        │      │
│  └──────────┘    └──────────────┘    └──────────────────┘      │
│                                                                  │
│  Docker Compose : 5 services (strapi, frontend, nginx,          │
│                   certbot, vaultwarden)                          │
└─────────────────────────────────────────────────────────────────┘
```

### 5.2 Structure du projet

```
abbeville-solidaire/
├── Site/                                  # Frontend Next.js
│   ├── src/
│   │   ├── app/                          # Pages (App Router)
│   │   │   ├── layout.tsx                # Layout racine (sidebar, providers, SEO)
│   │   │   ├── page.tsx                  # Page d'accueil (héros + valeurs + actualités Strapi)
│   │   │   ├── activites/page.tsx        # Activités (onglets, galeries, planning)
│   │   │   ├── qui-sommes-nous/page.tsx  # Équipe (carrousels bénévoles + activités)
│   │   │   ├── bienvenue/page.tsx        # Bienvenue (carte Leaflet, infos pratiques)
│   │   │   ├── ressources/page.tsx       # Ressources (grille Strapi, filtres par thème)
│   │   │   ├── contact/page.tsx          # Contact (formulaire EmailJS)
│   │   │   ├── adhesion/page.tsx         # Adhésion (téléchargement PDF)
│   │   │   └── partenaires/page.tsx      # Partenaires (logos, descriptions)
│   │   ├── components/
│   │   │   ├── Sidebar.tsx               # Navigation responsive (breakpoint 1025px)
│   │   │   ├── LanguageSwitcher.tsx       # Sélecteur de langue + toggle TTS
│   │   │   ├── SpeakableText.tsx          # Synthèse vocale (Web Speech API)
│   │   │   ├── ClientProviders.tsx        # I18nProvider + GlobalTTSListener
│   │   │   ├── StructuredData.tsx         # JSON-LD Schema.org
│   │   │   ├── PlanningFrise.tsx          # Frise horaire hebdomadaire
│   │   │   ├── InteractiveMap.tsx         # Carte Leaflet avec marqueurs custom
│   │   │   └── ActivitesWithStrapi.tsx    # Composant activités avec données Strapi
│   │   ├── lib/
│   │   │   ├── strapi-service.ts          # Client API Strapi (singleton)
│   │   │   ├── i18n-context.tsx           # Contexte i18n + hook useTranslation()
│   │   │   ├── emailjs-config.ts          # Configuration EmailJS
│   │   │   ├── geocoding.ts              # Géocodage adresses → lat/lng
│   │   │   └── markdown.ts               # Lecture de fichiers Markdown
│   │   ├── i18n/
│   │   │   ├── index.ts                  # Config langues (SUPPORTED_LOCALES)
│   │   │   └── locales/                  # 7 fichiers JSON de traduction
│   │   │       ├── fr.json, en.json, ar.json, es.json, pt.json, ti.json, ps.json
│   │   └── styles/
│   │       └── globals.css               # Variables CSS + classes utilitaires
│   ├── public/                           # Assets statiques (images, robots.txt, sitemap.xml)
│   ├── contenu/                          # Contenu Markdown (valeurs, activités, bénévoles)
│   ├── package.json
│   ├── next.config.js                    # output: 'standalone' pour Docker
│   └── Dockerfile
│
├── Site-strapi/                          # Backend Strapi v5
│   ├── src/api/
│   │   ├── actualite/                    # Collection Actualités
│   │   ├── alerte/                       # Collection Alertes
│   │   ├── documentation/                # Collection Documentations
│   │   └── media-enrichi/                # Collection Médias
│   ├── config/                           # database.ts, server.ts, middlewares.ts
│   ├── .tmp/data.db                      # Base SQLite
│   ├── public/uploads/                   # Fichiers uploadés
│   └── Dockerfile
│
├── docker-compose.yml                    # Orchestration 5 services
├── nginx.conf                            # Reverse proxy + SSL + cache images
└── Scripts de maintenance (*.sh)
```

### 5.3 Pages développées — Détail fonctionnel et technique

#### 🏠 Page d'accueil (`/` — `page.tsx`)

**Fonctionnalités** :
- Section héros avec citation : *« Personne ne quitte son pays au péril de sa vie sans raisons extrêmement graves »*
- Image d'accroche responsive (classe `h-96 object-cover rounded-lg`)
- 3 cartes de valeurs animées en cascade (`.animate-fade-in`, délais 0.2s / 0.6s / 1s)
- Section **actualité à la une** : composant `ActualiteAccueilSection` qui appelle `strapiService.getActualitesAccueil()` pour afficher l'actualité marquée `accueil=true` dans Strapi

**Extrait de code clé** :
```tsx
function ActualiteAccueilSection() {
  const [actualite, setActualite] = useState<ActualiteItem | null>(null);

  useEffect(() => {
    async function fetchActualite() {
      const res = await strapiService.getActualitesAccueil();
      if (res && res.data && res.data.length > 0) {
        setActualite(res.data[0]);
      }
    }
    fetchActualite();
  }, []);

  // PhotoGrid adaptative : grille automatique selon le nombre d'images
  const PhotoGrid = ({ images, altBase }) => {
    let gridClass = 'photo-grid ';
    if (images.length === 1) gridClass += 'single';
    else if (images.length === 2) gridClass += 'double';
    else if (images.length === 3) gridClass += 'triple';
    else gridClass += 'multiple';
    // ...
  };
}
```

#### 👥 Qui sommes-nous (`/qui-sommes-nous`)

**Fonctionnalités** :
- Présentation de l'association et de sa mission
- **Carrousel d'activités** : rotation automatique toutes les 4 secondes (7 images, `setInterval` de 4000ms)
- **Carrousel de bénévoles** : affichage de 5 portraits visibles, rotation toutes les 2 secondes avec calcul de position circulaire :

```tsx
const getVisibleBenevoles = () => {
  const visible = [];
  for (let i = 0; i < 5; i++) {
    const index = (currentBenevoleIndex + i) % benevoles.length;
    visible.push({...benevoles[index], displayIndex: i});
  }
  return visible;
};
```

- Bureau de l'association (Brigitte, Emmanuel, Stéphane)

#### 📋 Nos activités (`/activites`)

**Fonctionnalités** :
- Interface à **onglets** (composant `Tabs.tsx`) avec 3 sections :
  - **Activités régulières** : cours de français (FLE/FLI), permanences — avec composant `PlanningFrise` pour les horaires
  - **Réalisations** : galeries photos des événements passés (fête du Maracajou, ateliers cuisine, marches, sorties)
  - **Événements à venir** : données dynamiques Strapi filtrées par catégorie
- Composant **PhotoGrid** avec 4 layouts CSS adaptés au nombre de photos
- Gestion des **alertes Strapi** (annulations de cours/permanences) via `getAlertesByCategorie()`

#### 🌍 Bienvenue à Abbeville (`/bienvenue`)

**Fonctionnalités** :
- Guide d'accueil pour les nouveaux arrivants
- **Carte interactive** Leaflet (composant `InteractiveMap.tsx`) centrée sur Abbeville (lat: 50.1056, lng: 1.8345, zoom: 13) :

```tsx
const initMap = async () => {
  const L = (await import('leaflet')).default;  // Import dynamique pour SSR
  const map = L.map(mapRef.current).setView([50.1056, 1.8345], 13);
  
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);
  
  // Marqueurs personnalisés avec pin orange dégradé
  markers.forEach((marker, index) => {
    const markerIcon = L.divIcon({
      html: `<div class="custom-marker">
               <div class="marker-pin"></div>
               <div class="marker-number">${index + 1}</div>
             </div>`,
    });
  });
};
```

- **Rotation hebdomadaire du contact téléphonique** calculée automatiquement :

```tsx
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const weekIndex = Math.floor(Date.now() / WEEK_MS) % contacts.length;
```

- Sections thématiques avec icônes Lucide (Heart, MapPin, Clock, Phone, etc.)

#### 📚 Ressources (`/ressources`)

**Fonctionnalités** :
- **Grille de ressources** alimentée par la collection `documentation` de Strapi
- Filtre par **catégorie** et **thème** (Français, Démarches administratives, Logement, Santé, Emploi, Éducation, Droits des étrangers, Solidarité)
- Tri par `ordre` puis par `titre` alphabétique ; filtrage des docs inactifs (`actif === true`)
- Cartes avec actions différenciées (téléchargement fichier vs. lien externe) :

```tsx
const getActionUrl = () => {
  if (documentation.url) return documentation.url;
  if (documentation.fichier?.url) {
    return `${process.env.NEXT_PUBLIC_STRAPI_URL}${documentation.fichier.url}`;
  }
};
```

#### ✉️ Contact (`/contact`)

**Fonctionnalités** :
- Formulaire avec 4 champs : prénom, nom, email, message
- Grille CSS 2 colonnes pour prénom/nom
- **Envoi via EmailJS** (pas de serveur SMTP nécessaire)
- **Mode simulation en développement** quand EmailJS n'est pas configuré
- Messages de statut animés (succès vert / erreur rouge)
- Reset automatique du formulaire après envoi

```tsx
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  if (EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID') {
    // Mode simulation — EmailJS non configuré
    console.log('Mode simulation');
    await new Promise(resolve => setTimeout(resolve, 2000));
  } else {
    await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      { from_name, from_email, to_email: 'abbevillesolidaire@hotmail.com', message },
      EMAILJS_CONFIG.PUBLIC_KEY
    );
  }
  setSubmitStatus('success');
  setFormData({ firstName: '', lastName: '', email: '', message: '' });
};
```

#### 📝 Adhésion (`/adhesion`)

- Informations sur l'adhésion à l'association
- Bouton de téléchargement du **formulaire PDF**
- Cards avec classes `.card`, `.hover-lift`

#### 🤝 Partenaires (`/partenaires`)

- Présentation des partenaires (Ville d'Abbeville, Ligue des Droits de l'Homme, etc.)
- Logos, descriptions et liens vers les sites partenaires

### 5.4 Système d'internationalisation (i18n) — Comment je l'ai fait, étape par étape

Le public de l'association parle **7 langues différentes** (français, anglais, arabe, espagnol, portugais, tigrinya, pachto). Il fallait que tout le site soit accessible dans chacune d'entre elles, y compris les langues qui s'écrivent **de droite à gauche** (arabe et pachto). C'est le défi technique le plus important du projet.

J'ai choisi de construire un système i18n **custom**, sans bibliothèque externe (pas de `next-intl`, pas de `react-i18next`). Pourquoi ? Parce que je voulais :
- Un contrôle total sur le comportement (notamment le support RTL)
- Intégrer la **synthèse vocale** directement dans le système de langue
- Garder le bundle léger (pas de dépendance supplémentaire)
- Apprendre et maîtriser le mécanisme de A à Z

Voici comment j'ai procédé, fichier par fichier :

---

#### ÉTAPE 1 — Créer les fichiers de traduction (7 fichiers JSON)

J'ai créé un dossier `src/i18n/locales/` avec **un fichier JSON par langue** :

```
Site/src/i18n/locales/
├── fr.json    ← Français (langue de base, référence)
├── en.json    ← English
├── ar.json    ← العربية (arabe — RTL)
├── es.json    ← Español
├── pt.json    ← Português
├── ti.json    ← ትግርኛ (tigrinya)
└── ps.json    ← پښتو (pachto — RTL)
```

Chaque fichier a **exactement la même structure**. Le fichier français sert de référence. Voici un extrait de `fr.json` :

```json
{
  "lang": "fr",
  "langName": "Français",
  "dir": "ltr",

  "nav": {
    "about": "Qui sommes-nous ?",
    "activities": "Nos activités",
    "welcome": "Bienvenue à Abbeville",
    "resources": "Documentation",
    "partners": "Nos partenaires",
    "contact": "Nous contacter",
    "membership": "Adhérer",
    "openMenu": "Ouvrir le menu",
    "closeMenu": "Fermer le menu"
  },

  "home": {
    "heroTitle": "Abbeville Solidaire",
    "heroSubtitle": "Association d'aide aux migrants et personnes en difficulté",
    "heroQuote": "Nous pensons que la migration est un droit fondamental de l'humanité",
    "valuesTitle": "Nos valeurs",
    "newsTitle": "Actualités",
    "readMore": "Lire la suite",
    "seeAll": "Voir toutes les actualités"
  },

  "activities": {
    "title": "Nos activités",
    "regularTab": "Activités régulières",
    "upcomingTab": "À venir",
    "pastTab": "Réalisations",
    "permanences": "Permanences",
    "frenchCourses": "Cours de français",
    "workshops": "Ateliers",
    "schedule": "Horaires",
    "location": "Lieu"
  },

  "welcome": { ... },
  "contact": { ... },
  "common":  { ... }
}
```

Et voici le **même fichier en arabe** (`ar.json`) :

```json
{
  "lang": "ar",
  "langName": "العربية",
  "dir": "rtl",

  "nav": {
    "about": "من نحن؟",
    "activities": "أنشطتنا",
    "welcome": "مرحباً بكم في أبفيل",
    "resources": "الوثائق",
    "partners": "شركاؤنا",
    "contact": "اتصل بنا",
    "membership": "انضم إلينا",
    "openMenu": "فتح القائمة",
    "closeMenu": "إغلاق القائمة"
  },

  "home": {
    "heroTitle": "أبفيل سوليدير",
    "heroSubtitle": "جمعية لمساعدة المهاجرين والأشخاص في وضع صعب",
    "heroQuote": "نؤمن بأن الهجرة حق أساسي من حقوق الإنسان",
    "valuesTitle": "قيمنا",
    "newsTitle": "الأخبار",
    "readMore": "اقرأ المزيد",
    "seeAll": "عرض جميع الأخبار"
  }
}
```

**Point important** : toutes les clés sont identiques (`nav.about`, `home.heroTitle`, etc.). Seules les valeurs changent. Si j'oublie une clé dans une langue, TypeScript me prévient immédiatement grâce au typage.

---

#### ÉTAPE 2 — Créer le fichier de configuration des langues (`i18n/index.ts`)

Ce fichier est le **point d'entrée** du système. Il importe tous les fichiers JSON et définit les métadonnées de chaque langue :

```tsx
// Site/src/i18n/index.ts

import fr from './locales/fr.json';
import en from './locales/en.json';
import ar from './locales/ar.json';
import es from './locales/es.json';
import pt from './locales/pt.json';
import ti from './locales/ti.json';
import ps from './locales/ps.json';

// Objet contenant toutes les traductions, indexées par code langue
export const locales = { fr, en, ar, es, pt, ti, ps } as const;

// Type TypeScript : 'fr' | 'en' | 'ar' | 'es' | 'pt' | 'ti' | 'ps'
export type Locale = keyof typeof locales;

// Métadonnées de chaque langue (nom, drapeau, direction d'écriture)
export const SUPPORTED_LOCALES: {
  code: Locale;
  name: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}[] = [
  { code: 'fr', name: 'Français',  flag: '🇫🇷', dir: 'ltr' },
  { code: 'en', name: 'English',   flag: '🇬🇧', dir: 'ltr' },
  { code: 'ar', name: 'العربية',   flag: '🇸🇦', dir: 'rtl' },  // ← RTL !
  { code: 'es', name: 'Español',   flag: '🇪🇸', dir: 'ltr' },
  { code: 'pt', name: 'Português', flag: '🇵🇹', dir: 'ltr' },
  { code: 'ti', name: 'ትግርኛ',     flag: '🇪🇷', dir: 'ltr' },
  { code: 'ps', name: 'پښتو',     flag: '🇦🇫', dir: 'rtl' },  // ← RTL !
];

export const DEFAULT_LOCALE: Locale = 'fr';

// Type des clés de traduction (basé sur le fichier français de référence)
export type TranslationKeys = typeof fr;
```

**Ce que ça fait** :
- `locales` : un objet qui contient toutes les traductions chargées en mémoire
- `Locale` : un type TypeScript qui empêche d'utiliser un code de langue invalide
- `SUPPORTED_LOCALES` : la liste complète avec nom local, emoji drapeau et direction RTL/LTR
- `TranslationKeys` : le type déduit automatiquement du `fr.json`, qui garantit que toutes les clés existent

---

#### ÉTAPE 3 — Créer le Context React (`lib/i18n-context.tsx`)

C'est le **cœur du système**. J'utilise le **Context API** de React pour rendre la langue active et les traductions disponibles dans **tous les composants** de l'application, sans passer de props.

```tsx
// Site/src/lib/i18n-context.tsx
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { locales, DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale, type TranslationKeys } from '../i18n';

// Mapping des codes langue vers les codes BCP 47 pour la synthèse vocale
const SPEECH_LANG_MAP: Record<string, string> = {
  fr: 'fr-FR',
  en: 'en-GB',
  ar: 'ar-SA',
  es: 'es-ES',
  pt: 'pt-PT',
  ti: 'ti-ER',
  ps: 'ps-AF',
};

// Interface du contexte — ce que chaque composant peut utiliser
interface I18nContextType {
  locale: Locale;                                // Langue active ('fr', 'ar', etc.)
  setLocale: (locale: Locale) => void;           // Changer de langue
  t: TranslationKeys;                            // Objet de traductions de la langue active
  dir: 'ltr' | 'rtl';                           // Direction d'écriture
  isRTL: boolean;                                // Raccourci : est-ce du RTL ?
  ttsEnabled: boolean;                           // Synthèse vocale activée ?
  setTtsEnabled: (enabled: boolean) => void;     // Activer/désactiver TTS
  speak: (text: string, lang?: string) => void;  // Lire un texte à voix haute
  stopSpeaking: () => void;                      // Arrêter la lecture
  isSpeaking: boolean;                           // En train de parler ?
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const STORAGE_KEY = 'abbeville-solidaire-locale';     // Clé localStorage pour la langue
const TTS_STORAGE_KEY = 'abbeville-solidaire-tts';    // Clé localStorage pour le TTS
```

**Le Provider** — le composant qui englobe toute l'application :

```tsx
export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [ttsEnabled, setTtsEnabledState] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // 1. Au chargement : récupérer la langue sauvegardée dans localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && saved in locales) {
      setLocaleState(saved as Locale);  // Restaurer le choix de l'utilisateur
    }
    const savedTts = localStorage.getItem(TTS_STORAGE_KEY);
    if (savedTts !== null) {
      setTtsEnabledState(savedTts === 'true');
    }
  }, []);

  // 2. Quand la langue change : mettre à jour le <html lang="..." dir="...">
  useEffect(() => {
    const info = SUPPORTED_LOCALES.find(l => l.code === locale);
    document.documentElement.lang = locale;           // <html lang="ar">
    document.documentElement.dir = info?.dir || 'ltr'; // <html dir="rtl">
  }, [locale]);

  // 3. Fonction de changement de langue (sauvegarde dans localStorage)
  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem(STORAGE_KEY, newLocale);  // Persister le choix
  }, []);

  // 4. Fonction de synthèse vocale
  const speak = useCallback((text: string, lang?: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();  // Arrêter toute lecture en cours

    const langTag = lang || SPEECH_LANG_MAP[locale] || 'fr-FR';
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langTag;   // Voix dans la bonne langue
    utterance.rate = 0.9;       // Vitesse légèrement réduite (plus clair)
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [locale]);

  // 5. Récupérer les traductions de la langue active
  const t = locales[locale] as TranslationKeys;
  const info = SUPPORTED_LOCALES.find(l => l.code === locale);
  const dir = info?.dir || 'ltr';
  const isRTL = dir === 'rtl';

  return (
    <I18nContext.Provider value={{
      locale, setLocale, t, dir, isRTL,
      ttsEnabled, setTtsEnabled, speak, stopSpeaking, isSpeaking
    }}>
      {children}
    </I18nContext.Provider>
  );
}
```

**Le hook `useTranslation()`** — à utiliser dans n'importe quel composant :

```tsx
export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
```

---

#### ÉTAPE 4 — Envelopper l'application avec le Provider

Dans `ClientProviders.tsx`, j'enveloppe toute l'application avec `I18nProvider` pour que le contexte soit disponible partout :

```tsx
// Site/src/components/ClientProviders.tsx
'use client';

import { I18nProvider } from '../lib/i18n-context';
import GlobalTTSListener from './GlobalTTSListener';

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <GlobalTTSListener />
      {children}
    </I18nProvider>
  );
}
```

Et dans `layout.tsx` (le layout racine de Next.js) :

```tsx
// Site/src/app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html lang="fr" dir="ltr">
      <body>
        <ClientProviders>   {/* ← Ici, I18nProvider enveloppe tout */}
          <Sidebar />
          <main>{children}</main>
        </ClientProviders>
      </body>
    </html>
  );
}
```

---

#### ÉTAPE 5 — Utiliser les traductions dans les pages

Dans **chaque page** du site, j'utilise le hook `useTranslation()` pour récupérer les textes dans la langue active :

```tsx
// Exemple : page d'accueil (Site/src/app/page.tsx)
'use client';

import { useTranslation } from '../lib/i18n-context';

export default function HomePage() {
  const { t } = useTranslation();   // ← Récupérer les traductions

  return (
    <div>
      <h1>{t.home.heroTitle}</h1>                    {/* "Abbeville Solidaire" ou "أبفيل سوليدير" */}
      <p>{t.home.heroSubtitle}</p>                    {/* Traduit automatiquement */}
      <blockquote>{t.home.heroQuote}</blockquote>     {/* Citation dans la bonne langue */}
      <h2>{t.home.valuesTitle}</h2>                   {/* "Nos valeurs" ou "قيمنا" */}
    </div>
  );
}
```

**Comment ça marche** :
1. L'utilisateur sélectionne l'arabe dans le `LanguageSwitcher`
2. `setLocale('ar')` est appelé → sauvegardé dans localStorage
3. Le Context met à jour `locale = 'ar'`
4. `t` pointe maintenant vers `locales['ar']` (le fichier `ar.json`)
5. Tous les composants re-rendus avec `{t.home.heroTitle}` = `"أبفيل سوليدير"`
6. `document.documentElement.dir` passe à `'rtl'` → toute la mise en page se renverse

---

#### ÉTAPE 6 — Créer le sélecteur de langue (LanguageSwitcher)

Le composant `LanguageSwitcher.tsx` est le **bouton visible** dans la sidebar qui permet à l'utilisateur de changer de langue :

```tsx
// Site/src/components/LanguageSwitcher.tsx
'use client';

import { useTranslation } from '../lib/i18n-context';
import { SUPPORTED_LOCALES, type Locale } from '../i18n';
import { Globe, ChevronDown, Volume2, VolumeX } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { locale, setLocale, ttsEnabled, setTtsEnabled } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const currentLocale = SUPPORTED_LOCALES.find(l => l.code === locale);

  const handleSelect = (code: Locale) => {
    setLocale(code);      // ← Change la langue dans le Context
    setIsOpen(false);     // ← Ferme le dropdown
  };

  return (
    <div className="language-switcher">
      {/* Bouton qui affiche la langue actuelle */}
      <button onClick={() => setIsOpen(!isOpen)}>
        <Globe size={18} />
        <span>{currentLocale?.flag} {currentLocale?.name}</span>  {/* 🇫🇷 Français */}
        <ChevronDown size={14} />
      </button>

      {/* Dropdown avec les 7 langues */}
      {isOpen && (
        <ul className="language-switcher-dropdown" role="listbox">
          {SUPPORTED_LOCALES.map((loc) => (
            <li key={loc.code}>
              <button
                onClick={() => handleSelect(loc.code)}
                lang={loc.code}       {/* Attribut lang pour l'accessibilité */}
                dir={loc.dir}         {/* RTL pour l'arabe et le pachto */}
              >
                <span>{loc.flag}</span>      {/* 🇸🇦 */}
                <span>{loc.name}</span>       {/* العربية */}
                {loc.code === locale && <span>✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Bouton toggle pour la synthèse vocale */}
      <button onClick={() => setTtsEnabled(!ttsEnabled)}>
        {ttsEnabled ? <Volume2 /> : <VolumeX />}
      </button>
    </div>
  );
};
```

**Détails UX** :
- Fermeture du dropdown au clic extérieur (`mousedown` event listener)
- Fermeture à la touche `Escape`
- Chaque option affiche le nom de la langue **dans sa propre écriture** (العربية, ትግርኛ, پښتو)
- Attributs `aria-expanded`, `aria-haspopup="listbox"`, `role="option"` pour l'accessibilité

---

#### ÉTAPE 7 — Gérer le RTL (droite à gauche)

C'est la partie la plus délicate. Quand l'utilisateur sélectionne l'arabe ou le pachto, **toute l'interface doit se renverser** :
- Les textes s'alignent à droite
- La sidebar passe à droite
- Les icônes de navigation se retournent
- Les marges gauche/droite s'inversent

**Comment ça fonctionne** :

1. Quand `setLocale('ar')` est appelé, le `useEffect` dans le Provider met à jour l'attribut HTML :
```tsx
document.documentElement.dir = 'rtl';  // <html dir="rtl">
```

2. Dans le CSS (`globals.css`), j'utilise le sélecteur `[dir="rtl"]` pour adapter le layout :
```css
/* Sidebar à droite en RTL */
[dir="rtl"] .sidebar {
  left: auto;
  right: 0;
}

/* Marges inversées */
[dir="rtl"] .main-content {
  margin-left: 0;
  margin-right: 280px;    /* La sidebar est maintenant à droite */
}

/* Texte aligné à droite */
[dir="rtl"] .text-content {
  text-align: right;
}

/* Direction des listes et grilles */
[dir="rtl"] .card-grid {
  direction: rtl;
}
```

3. Polices spécifiques chargées dans `layout.tsx` :
```tsx
// Google Fonts pour les écritures non-latines
import { Noto_Naskh_Arabic } from 'next/font/google';   // Arabe + Pachto
import { Noto_Sans_Ethiopic } from 'next/font/google';  // Tigrinya
```

---

#### ÉTAPE 8 — Ajouter la synthèse vocale (SpeakableText)

Pour les personnes qui ne savent pas bien lire, j'ai ajouté la **lecture vocale** de tout texte du site. Le composant `SpeakableText` utilise la **Web Speech Synthesis API** du navigateur :

```tsx
// Site/src/components/SpeakableText.tsx
const SpeakableText: React.FC<SpeakableTextProps> = ({ children, speakText, as: Tag = 'span' }) => {
  const { ttsEnabled, speak, stopSpeaking, isSpeaking } = useTranslation();
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Desktop : lecture au survol (avec délai de 400ms)
  const handleMouseEnter = useCallback(() => {
    if (!ttsEnabled) return;
    hoverTimerRef.current = setTimeout(() => {
      const text = getTextContent();
      if (text.trim()) speak(text);
    }, 400);  // ← Délai pour éviter la lecture au passage rapide de la souris
  }, [ttsEnabled, speak]);

  const handleMouseLeave = useCallback(() => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    stopSpeaking();
  }, [stopSpeaking]);

  // Mobile : tap pour lire, re-tap pour arrêter
  const handleClick = useCallback(() => {
    if (!ttsEnabled) return;
    if (isSpeaking) stopSpeaking();
    else speak(getTextContent());
  }, [ttsEnabled, isSpeaking]);

  // Si TTS désactivé : rendre les enfants normalement (pas de surcharge)
  if (!ttsEnabled) return <Tag>{children}</Tag>;

  return (
    <Tag
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="speakable"
    >
      {children}
      <Volume2 size={14} className="speak-icon" />  {/* Petite icône au survol */}
    </Tag>
  );
};
```

**La voix s'adapte automatiquement à la langue** : quand l'utilisateur est en arabe, la synthèse vocale utilise `ar-SA`; en français, `fr-FR`, etc. Le mapping se fait via `SPEECH_LANG_MAP` dans le contexte.

---

#### ÉTAPE 9 — Ajouter une nouvelle langue (procédure)

Si l'association veut ajouter une 8ème langue (par exemple le dari), voici les étapes exactes :

1. **Copier** `fr.json` vers `dari.json` et traduire toutes les valeurs
2. **Ajouter** l'import dans `i18n/index.ts` :
   ```tsx
   import dari from './locales/dari.json';
   export const locales = { fr, en, ar, es, pt, ti, ps, dari } as const;
   ```
3. **Ajouter** l'entrée dans `SUPPORTED_LOCALES` :
   ```tsx
   { code: 'dari', name: 'دری', flag: '🇦🇫', dir: 'rtl' },
   ```
4. **Ajouter** le mapping vocal dans `i18n-context.tsx` :
   ```tsx
   dari: 'fa-AF',  // Le dari utilise le code farsi afghan
   ```
5. C'est tout. Le `LanguageSwitcher`, le RTL et le TTS fonctionnent automatiquement.

J'ai documenté cette procédure dans le fichier `GUIDE_TRADUCTION.md` livré à l'association.

---

#### Résumé du flux complet

```
Utilisateur clique "العربية" dans le LanguageSwitcher
        │
        ▼
setLocale('ar') appelé dans le Context
        │
        ├── localStorage.setItem('abbeville-solidaire-locale', 'ar')
        │         (mémorisation pour la prochaine visite)
        │
        ├── document.documentElement.lang = 'ar'
        ├── document.documentElement.dir = 'rtl'
        │         (toute la page bascule en RTL)
        │
        ├── t = locales['ar']   (ar.json chargé)
        │         (tous les composants re-rendus avec textes arabes)
        │
        └── SPEECH_LANG_MAP['ar'] = 'ar-SA'
                  (TTS parle maintenant en arabe)
```

| Code i18n | Nom natif | Code Web Speech | Direction | Drapeau |
|-----------|-----------|----------------|-----------|---------|
| `fr` | Français | `fr-FR` | LTR | 🇫🇷 |
| `en` | English | `en-GB` | LTR | 🇬🇧 |
| `ar` | العربية | `ar-SA` | **RTL** | 🇸🇦 |
| `es` | Español | `es-ES` | LTR | 🇪🇸 |
| `pt` | Português | `pt-PT` | LTR | 🇵🇹 |
| `ti` | ትግርኛ | `ti-ER` | LTR | 🇪🇷 |
| `ps` | پښتو | `ps-AF` | **RTL** | 🇦🇫 |

### 5.6 Design et charte graphique

J'ai défini un système de **variables CSS** dans `globals.css` :

```css
:root {
  /* Couleurs principales */
  --primary-color: #8B4513;         /* Marron (identité association) */
  --primary-light: #B8621A;
  --primary-dark: #5D2F0A;
  
  /* Couleurs secondaires */
  --secondary-color: #FF8533;       /* Orange (accents, boutons CTA) */
  --orange-color: #FF8533;
  
  /* Textes */
  --text-color: #4A2C17;            /* Marron foncé */
  --text-light: #6B4423;
  
  /* Fonds */
  --card-background: rgba(250, 245, 240, 0.95);
  --glass-background: rgba(245, 235, 215, 0.85);
  
  /* Ombres */
  --shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  --shadow-colored: 0 2px 8px rgba(139, 69, 19, 0.12);
}
```

**Typographies chargées** :
- **Source Sans Pro** : police principale
- **Noto Sans Ethiopic** : support du tigrinya
- **Noto Naskh Arabic** : support de l'arabe et du pachto

**Breakpoints responsive** :
- Mobile : < 768px (sidebar en overlay, hamburger menu)
- Tablette : 768px – 1024px
- Desktop : ≥ 1025px (sidebar fixe, grilles multi-colonnes)

**Classes utilitaires CSS** :
- `.fade-in`, `.slide-in-left`, `.slide-in-right` : animations d'apparition
- `.card`, `.hover-lift` : cartes avec effet de survol (`translateY`)
- `.animate-fade-in` : animation avec support `animationDelay`
- `.grid grid-3 gap-8` : grille 3 colonnes
- `.photo-grid .single / .double / .triple / .multiple` : grilles photos adaptatives

---

## 6. MÉTHODOLOGIE ET RÉALISATION TECHNIQUE

### 6.1 Méthodologie de développement

J'ai suivi une approche **Agile itérative** organisée en 5 phases, adaptée au contexte d'un stage de 12 semaines :

```
Phase 1          Phase 2          Phase 3              Phase 4          Phase 5
CADRAGE    →    CONCEPTION   →   DÉVELOPPEMENT    →   DÉPLOIEMENT  →  DOCUMENTATION
& ANALYSE       & DESIGN         (3 sprints)          & FORMATION      & CLÔTURE
   S1-S2          S2-S4            S4-S10                S11              S12
```

Chaque sprint de développement a été organisé autour de fonctionnalités complètes (page + composants + intégration + CSS), permettant des démonstrations régulières à l'association.

### 6.2 Phase 1 — Cadrage et analyse (S1-S2)

| Activité | Détail | Livrable |
|----------|--------|----------|
| **Réunions de cadrage** | Entretiens avec Brigitte (coordinatrice) et les bénévoles pour comprendre les besoins, les activités, le public | Compte-rendu des besoins |
| **Audit de l'existant** | Analyse de la communication existante (supports papier, réseaux sociaux) | Diagnostic |
| **Benchmark** | Étude de sites d'associations comparables (structures similaires en France) | Benchmark concurrentiel |
| **Cahier des charges** | Rédaction des spécifications fonctionnelles et techniques | Cahier des charges v1 validé |
| **Choix techniques** | Sélection de la stack (Next.js + Strapi + Docker) en fonction des contraintes (gratuité, performance, facilité d'administration) | Note technique justifiée |

### 6.3 Phase 2 — Conception et design (S2-S4)

| Activité | Détail | Livrable |
|----------|--------|----------|
| **Arborescence** | Définition de la structure : 8 pages principales | Sitemap |
| **Maquettage** | Maquettes desktop et mobile pour chaque page | Maquettes validées |
| **Charte graphique** | Système de variables CSS (marron #8B4513, orange #FF8533, beige transparent) | Charte graphique |
| **Collecte de contenus** | Récupération des textes, photos, documents auprès de l'association | Contenus organisés |
| **Traductions** | Organisation de la traduction des fichiers JSON dans les 7 langues | Fichiers JSON de traduction |

### 6.4 Phase 3 — Développement technique (S4-S10)

#### Sprint 1 — Socle technique et pages principales (S4-S6)

| Tâche | Détail technique |
|-------|-----------------|
| Environnement | Initialisation Next.js 14 (App Router, TypeScript), Strapi v5, Docker Compose |
| Layout racine | `layout.tsx` avec `ClientProviders`, `Sidebar`, `StructuredData`, polices multilingues (Google Fonts) |
| Système i18n | `i18n-context.tsx` (Context API), 7 fichiers de traduction JSON, persistance localStorage, direction RTL auto |
| Navigation | `Sidebar.tsx` responsive (breakpoint 1025px, overlay mobile), `LanguageSwitcher.tsx` (dropdown, click-outside, TTS toggle) |
| Page d'accueil | Section héros avec blockquote, 3 cartes de valeurs animées (`.animate-fade-in`), `ActualiteAccueilSection` connectée à Strapi |
| Page qui-sommes-nous | 2 carrousels auto-rotatifs (images activités : 4s, portraits bénévoles : 2s, 5 visibles en boucle circulaire) |
| Page bienvenue | Carte interactive Leaflet (import dynamique pour SSR), marqueurs custom orange, rotation hebdomadaire des contacts |

#### Sprint 2 — Contenu dynamique et CMS (S7-S8)

| Tâche | Détail technique |
|-------|-----------------|
| Collections Strapi | Création des 4 types de contenu : `actualite`, `alerte`, `documentation`, `media-enrichi` avec leurs schémas JSON |
| Service API | `StrapiService` (classe singleton TypeScript) : 8 méthodes, fetch avec `AbortSignal.timeout(5000)`, fallback `{ data: [] }` |
| Page activités | `ActivitesWithStrapi.tsx` avec onglets (`Tabs.tsx`), `PlanningFrise`, `PhotoGrid` adaptatif, alertes Strapi |
| Page ressources | Grille filtrée par thème (9 thèmes), tri par `ordre` puis `titre`, actions fichier/lien différenciées |
| Page partenaires | Logos, descriptions, liens — données en dur |

#### Sprint 3 — Formulaires, SEO, accessibilité (S9-S10)

| Tâche | Détail technique |
|-------|-----------------|
| Formulaire de contact | `contact/page.tsx` : React Hook Form + EmailJS, grille 2 colonnes, validation, mode simulation en dev, statuts succès/erreur |
| Page adhésion | Téléchargement PDF, call-to-action visuel |
| SEO | `StructuredData.tsx` (JSON-LD Organization), metadata Next.js (title, description, keywords, OpenGraph, Twitter Cards), `sitemap.xml`, `robots.txt` |
| Synthèse vocale | `SpeakableText.tsx` (Web Speech API, délai 400ms au survol, tap mobile), `GlobalTTSListener.tsx`, toggle Volume2/VolumeX |
| Responsive | Sidebar mobile (hamburger + overlay), grilles fluides, images adaptatives, breakpoints 768px / 1025px |
| Animations | CSS `.fade-in`, `.slide-in-left`, `.slide-in-right` + Framer Motion pour transitions |
| Tests | Tests fonctionnels manuels, tests multilingue (7 langues + RTL), responsive (mobile, tablette, desktop), performances (Lighthouse) |

### 6.5 Phase 4 — Déploiement (S11)

| Activité | Détail technique |
|----------|-----------------|
| **Docker** | Build de 3 images : frontend (Next.js standalone), strapi, nginx:alpine |
| **Docker Compose** | `docker-compose.yml` avec 5 services : strapi, frontend, nginx, certbot, vaultwarden |
| **Nginx** | Reverse proxy : `/` → frontend:3000, `/admin` → strapi:1337, `/api/` → strapi:1337, `/uploads/` → strapi avec cache 30 jours |
| **SSL/TLS** | Certbot + Let's Encrypt, TLSv1.2/TLSv1.3, redirection HTTP→HTTPS |
| **Vaultwarden** | Gestionnaire de mots de passe sur `vault.abbeville-solidaire.fr` (WebSocket pour notifications) |
| **Formation** | Formation des bénévoles à Strapi : publication d'actualités, gestion des alertes, ajout de ressources |

**Configuration Nginx — Points clés** :

```nginx
# Frontend Next.js
location / {
  proxy_pass http://frontend;    # :3000 interne
}

# Admin Strapi
location /admin {
  proxy_pass http://strapi/admin;  # :1337 interne
}

# API REST Strapi
location /api/ {
  proxy_pass http://strapi/api/;
}

# Images uploadées — cache 30 jours
location /uploads/ {
  proxy_pass http://strapi/uploads/;
  proxy_cache image_cache;
  expires 30d;
  add_header Cache-Control "public, immutable";
}

# Paramètres globaux
client_max_body_size 50M;    # Upload d'images
gzip on;                     # Compression
```

### 6.6 Phase 5 — Documentation et clôture (S12)

| Activité | Livrable |
|----------|----------|
| Documentation technique | `DEPLOYMENT.md`, `README.md`, `README-DOCUMENTATION-DOCKER.md` |
| Documentation utilisateur | `CMS_SETUP.md` (guide Strapi pour bénévoles), `EMAILJS_SETUP.md` |
| Guide de traduction | `GUIDE_TRADUCTION.md` (ajouter/modifier les traductions) |
| Checklist de transfert | `PRE_TRANSFER_CHECKLIST.md` (reprise par un tiers/futur développeur) |
| Scripts de maintenance | 9 scripts shell : health-check, SSL, deploy, stats, optimisation images, SEO, permissions |
| Rapport de stage | Rapport final : objectifs, réalisations, difficultés, bilan, perspectives |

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
(3 sprints)

PHASE 4                                                  ███
Déploiement &
Formation

PHASE 5                                                       ███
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
| **S6** | 12 — 16 mai | Sprint 1 | Développement des pages "Qui sommes-nous" (carrousels bénévoles/activités) et "Bienvenue à Abbeville" (carte Leaflet) | Pages qui-sommes-nous + bienvenue |
| **S7** | 19 — 23 mai | Sprint 2 | Développement de la page activités (onglets, galeries, PlanningFrise) ; configuration des collections Strapi (actualités, alertes, docs) | Page activités + Strapi configuré |
| **S8** | 26 — 30 mai | Sprint 2 | Intégration API Strapi (StrapiService) ; page ressources (filtres par thème) ; page partenaires | Connexion frontend-Strapi opérationnelle |

#### JUIN 2026 — Finalisation, déploiement et clôture de stage

| Semaine | Dates | Phase | Activités | Livrables |
|---------|-------|-------|-----------|-----------|
| **S9** | 2 — 6 juin | Sprint 3 | Formulaire de contact (React Hook Form + EmailJS) ; page adhésion (téléchargement PDF) ; SEO (StructuredData, metadata, sitemap) | Pages contact + adhésion + SEO |
| **S10** | 9 — 13 juin | Tests & corrections | Synthèse vocale (SpeakableText) ; responsive design (mobile/tablette) ; animations (Framer Motion) ; tests complets | Site responsive + accessible + rapport de tests |
| **S11** | 16 — 20 juin | Déploiement | Config VPS + Docker Compose ; Nginx reverse proxy + SSL ; Vaultwarden ; tests en production ; formation des bénévoles à Strapi | Site en production + formation réalisée |
| **S12** | 23 — 30 juin | Clôture | Derniers ajustements ; documentation complète ; scripts de maintenance ; rapport de stage ; passation | Documentation + rapport de stage + site en ligne |

### 7.3 Jalons clés

| Jalon | Date cible | Critère de validation |
|-------|------------|----------------------|
| **J1** — Cahier des charges validé | 18 avril (fin S2) | Document approuvé par l'association |
| **J2** — Maquettes validées | 2 mai (fin S4) | Maquettes approuvées par l'association |
| **J3** — Environnement technique opérationnel | 2 mai (fin S4) | Docker + Next.js + Strapi fonctionnels en local |
| **J4** — Système multilingue opérationnel | 9 mai (fin S5) | 7 langues fonctionnelles avec RTL + synthèse vocale |
| **J5** — Pages principales complètes | 6 juin (fin S9) | Toutes les 8 pages développées et fonctionnelles |
| **J6** — SEO et accessibilité | 6 juin (fin S9) | Score Lighthouse > 90 |
| **J7** — Tests validés | 13 juin (fin S10) | 0 bug critique, 0 bug majeur |
| **J8** — Mise en production | 20 juin (fin S11) | Site accessible sur https://abbeville-solidaire.fr |
| **J9** — Formation bénévoles | 20 juin (fin S11) | Bénévoles autonomes sur Strapi |
| **J10** — Clôture du stage | 30 juin (fin S12) | Documentation livrée, rapport de stage rendu |

---

## 8. MOYENS MOBILISÉS

### 8.1 Moyens humains

| Rôle | Responsabilité | Implication |
|------|----------------|-------------|
| **Stagiaire développeur** (moi) | Conception, développement frontend/backend, intégration CMS, déploiement Docker, documentation, formation | Tout au long du stage (S1-S12) |
| **Brigitte** (coordinatrice) | Expression des besoins, validation des contenus et maquettes, fourniture des textes et photos | S1-S4 (cadrage/conception) + S11 (formation) |
| **Bénévoles de l'association** | Fourniture de contenus, tests utilisateurs, retours d'expérience | S3-S4, S10-S11 |
| **Traducteurs bénévoles** | Traduction des contenus dans les 7 langues | S3-S6 |

### 8.2 Stack technique complète

| Composant | Technologie | Version | Rôle |
|-----------|-------------|---------|------|
| **Framework frontend** | Next.js (React) | 14.2.32 | Rendu SSR/SSG, App Router, SEO natif |
| **Langage** | TypeScript | 5.x | Typage statique, maintenabilité |
| **Animations** | Framer Motion | 11.3.8 | Transitions fluides (fade-in, slide) |
| **Icônes** | Lucide React | 0.411 | Icônes SVG (Menu, Heart, MapPin, Volume2, etc.) |
| **Formulaires** | React Hook Form | — | Validation côté client |
| **HTTP** | Axios | 1.7.2 | Requêtes API (+ fetch natif) |
| **Data fetching** | React Query | 3.39.3 | Cache et refetch |
| **Email** | EmailJS | 4.4.1 | Envoi d'emails sans serveur SMTP |
| **Cartes** | Leaflet | 1.9.4 | Carte interactive OpenStreetMap |
| **Dates** | date-fns | 3.6.0 | Formatage de dates |
| **Markdown** | Gray-matter + Remark | 15.0.1 | Parsing de contenu Markdown |
| **CMS** | Strapi | 5.x | Headless CMS, API REST, interface admin |
| **Base de données** | SQLite | — | Fichier `.tmp/data.db` (léger, sans serveur) |
| **Conteneurs** | Docker + Compose | — | Déploiement reproductible multi-services |
| **Reverse proxy** | Nginx | Alpine | Routage HTTPS, cache images 30j, gzip |
| **SSL** | Certbot (Let's Encrypt) | — | Certificats HTTPS gratuits, renouvellement auto |
| **Coffre-fort** | Vaultwarden | latest | Gestionnaire de mots de passe de l'association |

### 8.3 Coûts d'infrastructure

| Ressource | Coût |
|-----------|------|
| Serveur VPS Linux | Variable (selon hébergeur) |
| Domaine `abbeville-solidaire.fr` | ~10-15€/an |
| SSL Let's Encrypt | Gratuit |
| EmailJS (plan gratuit) | Gratuit |
| Toute la stack technique (open source) | Gratuit |

---

## 9. INDICATEURS DE SUIVI ET ÉVALUATION

### 9.1 Indicateurs quantitatifs

| Indicateur | Objectif | Outil de mesure | Fréquence |
|------------|----------|-----------------|-----------|
| Visiteurs uniques | > 100/mois (1ère année) | Scripts `stats.sh` / Analytics | Mensuel |
| Pages vues | > 500/mois | Analytics serveur | Mensuel |
| Messages contact reçus | > 5/mois | EmailJS + suivi | Mensuel |
| Actualités publiées dans Strapi | > 2/mois | Admin Strapi | Mensuel |
| Téléchargements formulaire adhésion | > 10/trimestre | Stats serveur | Trimestriel |
| Temps de chargement | < 3 secondes | Lighthouse / WebPageTest | Trimestriel |
| Score Lighthouse (Perf/SEO/Accessibilité) | > 90 | Chrome DevTools | Trimestriel |
| Disponibilité (uptime) | > 99% | `health-check.sh` | Continue |

### 9.2 Indicateurs qualitatifs

| Indicateur | Méthode d'évaluation | Fréquence |
|------------|---------------------|-----------|
| Satisfaction des utilisateurs | Retours directs des bénéficiaires | Semestriel |
| Autonomie des bénévoles sur Strapi | Capacité à publier seuls des actus/alertes | Trimestriel |
| Qualité des traductions | Retours des usagers multilingues | Semestriel |
| Accessibilité perçue | Tests avec le public accueilli | Annuel |

---

## 10. PÉRENNITÉ DU PROJET

### 10.1 Stratégie de pérennisation

| Axe | Ce que j'ai mis en place |
|-----|--------------------------|
| **Autonomie** | Formation des bénévoles à Strapi (publication d'actualités, gestion des alertes, ajout de ressources) |
| **Documentation** | 7 documents de référence livrés (README, DEPLOYMENT, GUIDE_TRADUCTION, CMS_SETUP, EMAILJS_SETUP, PRE_TRANSFER_CHECKLIST, README-DOCUMENTATION-DOCKER) |
| **Maintenance automatisée** | 9 scripts shell : health-check, SSL, deploy, stats, optimisation images, SEO, permissions |
| **Évolutivité** | Architecture modulaire : composants React indépendants, collections Strapi extensibles, Docker facilement redéployable |
| **Coûts maîtrisés** | 100% technologies open source ; seuls le VPS et le domaine ont un coût récurrent |
| **Transfert** | `PRE_TRANSFER_CHECKLIST.md` et documentation complète pour reprise par un développeur futur |

### 10.2 Documents livrés

| Document | Contenu | Public |
|----------|---------|--------|
| `README.md` | Présentation générale du projet | Tous |
| `DEPLOYMENT.md` | Guide de déploiement Docker pas à pas | Technique |
| `GUIDE_TRADUCTION.md` | Comment ajouter/modifier des traductions | Bénévoles |
| `CMS_SETUP.md` | Configuration et utilisation de Strapi | Bénévoles |
| `EMAILJS_SETUP.md` | Configuration du service d'envoi d'emails | Technique |
| `README-DOCUMENTATION-DOCKER.md` | Documentation Docker détaillée | Technique |
| `PRE_TRANSFER_CHECKLIST.md` | Checklist de reprise du projet par un tiers | Technique |

### 10.3 Scripts de maintenance livrés

| Script | Fonction |
|--------|----------|
| `health-check.sh` | Vérifie la disponibilité de tous les services Docker |
| `check-ssl-status.sh` | Vérifie l'état des certificats SSL |
| `renew-ssl.sh` | Renouvelle les certificats Let's Encrypt |
| `deploy.sh` | Déploiement automatisé (build + up) |
| `post-deploy.sh` | Actions post-déploiement |
| `stats.sh` / `detailed-stats.sh` | Statistiques de fréquentation du site |
| `optimize-images.sh` | Optimisation des images |
| `improve-seo.sh` | Améliorations SEO automatisées |
| `diagnose-permissions.sh` | Diagnostic des permissions Docker |

---

## 11. ANNEXES TECHNIQUES

### Annexe A — Arborescence du site

```
abbeville-solidaire.fr/
├── /                          → Page d'accueil (héros + 3 valeurs + actualité Strapi)
├── /qui-sommes-nous           → Présentation + carrousels bénévoles/activités
├── /activites                 → Onglets : régulières, réalisations, événements Strapi
├── /bienvenue                 → Carte Leaflet + infos pratiques nouveaux arrivants
├── /ressources                → Grille Strapi filtrée par thème (9 thèmes)
├── /partenaires               → Logos et descriptions des partenaires
├── /contact                   → Formulaire EmailJS (prénom, nom, email, message)
└── /adhesion                  → Téléchargement formulaire adhésion PDF
```

### Annexe B — Modèle de données Strapi

#### Collection `actualite`
```json
{
  "Titre":       "string (obligatoire)",
  "Description": "text (richtext)",
  "Photos":      "media[] (images multiples)",
  "Date":        "date",
  "Categorie":   "enum [A venir, Journée Festive, Sortie, Atelier, Action Militante]",
  "accueil":     "boolean (afficher en page d'accueil)"
}
```

#### Collection `alerte`
```json
{
  "titre":      "string",
  "message":    "text",
  "type":       "enum [cours, permanence]",
  "actif":      "boolean",
  "date_debut": "date",
  "date_fin":   "date"
}
```

#### Collection `documentation`
```json
{
  "titre":       "string",
  "description": "text",
  "categorie":   "string",
  "theme":       "enum [Français, Démarches Administratives, Logement, Santé, Emploi, Education, Droits des étrangers, Solidarité, Autre]",
  "url":         "string (lien externe)",
  "fichier":     "media (PDF, document)",
  "ordre":       "integer (tri d'affichage)",
  "actif":       "boolean"
}
```

### Annexe C — Variables d'environnement

| Variable | Service | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_STRAPI_URL` | Frontend | URL publique de l'API Strapi |
| `NEXT_PUBLIC_STRAPI_API_TOKEN` | Frontend | Token d'authentification API |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | Frontend | Identifiant du service EmailJS |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | Frontend | Identifiant du template EmailJS |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Frontend | Clé publique EmailJS |
| `DATABASE_CLIENT` | Strapi | Type de base de données (`sqlite`) |
| `DATABASE_FILENAME` | Strapi | Chemin fichier SQLite (`.tmp/data.db`) |
| `PUBLIC_URL` | Strapi | URL publique de Strapi |
| `DEFAULT_ADMIN_EMAIL` | Strapi | Email administrateur Strapi |

### Annexe D — Docker Compose — Services

```yaml
services:
  strapi:           # CMS Strapi v5 — port 1337 interne
    build: ./Site-strapi
    volumes:
      - ./Site-strapi/.tmp:/app/.tmp          # SQLite persisté
      - ./Site-strapi/public/uploads:/app/public/uploads

  frontend:         # Next.js 14 (standalone) — port 3000 interne
    build: ./Site
    depends_on: [strapi]

  nginx:            # Reverse proxy — ports 80/443 exposés
    image: nginx:alpine
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - certbot-etc:/etc/letsencrypt

  certbot:          # Génération/renouvellement certificats SSL
    image: certbot/certbot

  vaultwarden:      # Gestionnaire de mots de passe
    image: vaultwarden/server:latest
```

### Annexe E — Configuration Nginx (résumé)

```nginx
# Upstream servers
upstream frontend  { server frontend:3000; }
upstream strapi    { server strapi:1337; }

# HTTP → HTTPS (redirection automatique)
server {
  listen 80;
  location / { return 301 https://$server_name$request_uri; }
}

# HTTPS — Site principal
server {
  listen 443 ssl http2;
  ssl_protocols TLSv1.2 TLSv1.3;
  
  location /         { proxy_pass http://frontend; }
  location /admin    { proxy_pass http://strapi/admin; }
  location /api/     { proxy_pass http://strapi/api/; }
  location /uploads/ {
    proxy_pass http://strapi/uploads/;
    proxy_cache image_cache;
    expires 30d;
  }
}
```

### Annexe F — Commandes de développement et déploiement

```bash
# Développement local (sans Docker)
cd Site-strapi && npm run develop     # Strapi → http://localhost:1337
cd Site && npm run dev                # Next.js → http://localhost:3000

# Déploiement Docker (production)
docker compose up --build -d          # Build et lancement
docker compose logs -f                # Logs en temps réel
docker compose down                   # Arrêt

# Maintenance
./health-check.sh                     # Vérification des services
./check-ssl-status.sh                 # État des certificats
./renew-ssl.sh                        # Renouvellement SSL
./stats.sh                            # Statistiques de fréquentation
```

---

*Document rédigé dans le cadre du stage de développement web*  
*Période : 7 avril — 30 juin 2026 (12 semaines)*  
*Association Abbeville Solidaire — https://abbeville-solidaire.fr*  
*Contact : abbevillesolidaire@hotmail.com*
