# Site Web Abbeville Solidaire - Next.js + Strapi

Site web moderne pour l'association Abbeville Solidaire avec système de gestion de contenu Strapi.

## 🚀 Technologies utilisées

- **Frontend** : Next.js 14 avec App Router
- **Language** : TypeScript
- **Styling** : CSS personnalisé inspiré du template Striped
- **CMS** : Strapi v4
- **Icons** : Lucide React
- **Animations** : CSS + Framer Motion

## 📋 Prérequis

- Node.js 18.x ou supérieur
- npm ou yarn
- Git

## ⚡ Installation rapide

### 1. Installation des dépendances

```bash
# Installer les dépendances
npm install

# Ou avec yarn
yarn install
```

### 2. Configuration de l'environnement

Le fichier `.env.local` est déjà créé avec :
```
STRAPI_API_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337
```

### 3. Démarrage du serveur de développement

```bash
npm run dev
# ou
yarn dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📁 Structure du projet

```
src/
├── app/                    # App Router de Next.js
│   ├── layout.tsx         # Layout racine
│   ├── page.tsx           # Page d'accueil
│   ├── activites/         # Page des activités
│   ├── bienvenue/         # Page bienvenue à Abbeville
│   ├── qui-sommes-nous/   # Page qui sommes-nous
│   ├── ressources/        # Page des ressources
│   ├── partenaires/       # Page des partenaires
│   ├── contact/           # Page de contact
│   └── adhesion/          # Page d'adhésion
├── components/            # Composants React réutilisables
│   ├── Layout.tsx        # Layout principal avec sidebar
│   ├── Tabs.tsx          # Système d'onglets
│   ├── Modal.tsx         # Composant modal
│   └── ...
├── lib/                  # Bibliothèques et utilitaires
│   ├── strapi.ts        # Service API Strapi
│   └── utils.ts         # Fonctions utilitaires
├── types/               # Types TypeScript
│   └── index.ts        # Types pour Strapi et React
└── styles/             # Styles CSS
    └── globals.css     # Styles globaux
```

## 🎨 Fonctionnalités du site

### Pages principales :

1. **Accueil** (/) :
   - Logo et accroche principale
   - Section des 3 valeurs en vignettes
   - Dernière actualité avec photo et titre

2. **Nos activités** (/activites) :
   - 3 sous-sections en onglets :
     - Activités régulières (permanences, cours de français)
     - Nos réalisations (journées festives, sorties, ateliers, actions militantes)
     - Prochaines actualités

3. **Bienvenue à Abbeville** (/bienvenue) :
   - Texte introductif adapté du livret
   - Sections avec icônes par rubrique

4. **Qui sommes-nous ?** (/qui-sommes-nous) :
   - Texte de présentation (425 mots de Lylia)
   - Nos statuts (PDF)
   - Liste des partenaires
   - Galerie de portraits des bénévoles

5. **Espace de ressources** (/ressources) :
   - Guides pratiques et documents administratifs
   - Sections thématiques (demandeurs d'asile, etc.)
   - Documents de référence et vidéos

6. **Nos partenaires** (/partenaires) :
   - Liste des partenaires avec logos
   - Descriptions et liens

### Fonctionnalités :

- **Navigation responsive** avec sidebar
- **Système d'onglets** pour les sections complexes
- **Modales** pour contact et adhésion
- **Recherche** dans le contenu
- **Gestion des médias** via Strapi
- **Formulaires de contact**
- **Optimisation SEO** avec Next.js

## 🔧 Configuration Strapi

### Installation de Strapi

```bash
# Dans un dossier séparé
npx create-strapi-app@latest abbeville-solidaire-cms --quickstart
cd abbeville-solidaire-cms
npm run develop
```

### Types de contenu à créer dans Strapi :

1. **valeurs** (Collection Type)
   - titre (Text)
   - description (Rich Text)
   - ordre (Number)
   - publie (Boolean)

2. **actualites** (Collection Type)
   - titre (Text)
   - contenu (Rich Text)
   - image (Media)
   - date_publication (Date)
   - date_evenement (Date, optionnel)
   - type (Enumeration: actualite, evenement, sortie, atelier, action)
   - publie (Boolean)
   - archive (Boolean)

3. **activites-regulieres** (Collection Type)
   - nom (Text)
   - description (Rich Text)
   - lieu (Text)
   - adresse (Rich Text)
   - image_lieu (Media)
   - horaires (JSON)
   - dates_special (Rich Text)
   - alertes (Rich Text)
   - actif (Boolean)
   - ordre (Number)

4. **realisations** (Collection Type)
   - titre (Text)
   - description (Rich Text)
   - date (Date)
   - images (Media)
   - categorie (Enumeration: festive, sortie, atelier, militante)
   - publie (Boolean)

5. **benevoles** (Collection Type)
   - prenom (Text)
   - nom (Text, optionnel)
   - photo (Media)
   - description (Rich Text)
   - role (Text)
   - affichage_public (Boolean)
   - ordre (Number)

6. **partenaires** (Collection Type)
   - nom (Text)
   - description (Rich Text)
   - logo (Media)
   - url (Text)
   - type (Enumeration: institutionnel, associatif, entreprise, autre)
   - actif (Boolean)
   - ordre (Number)

7. **ressources** (Collection Type)
   - titre (Text)
   - description (Rich Text)
   - categorie (Enumeration: general, demandeur_asile, non_demandeur, document, video)
   - fichier (Media)
   - url (Text)
   - url_video (Text)
   - publie (Boolean)
   - ordre (Number)

8. **contact** (Single Type)
   - adresse_postale (Rich Text)
   - email (Email)
   - telephones (JSON)
   - horaires_permanence (Rich Text)
   - lieu_permanence (Rich Text)

9. **informations-generale** (Single Type)
   - texte_accueil (Rich Text)
   - image_hero (Media)
   - texte_qui_sommes_nous (Rich Text)
   - texte_bienvenue (Rich Text)
   - statuts_pdf (Media)
   - bulletin_adhesion_pdf (Media)

### Configuration des permissions

Pour chaque Collection Type, autoriser en lecture seule (find et findOne) pour le rôle Public.

## 🎯 Scripts disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Démarrage en production
npm run start

# Vérification TypeScript
npm run type-check

# Linting
npm run lint
```

## 📱 Responsive Design

Le site est entièrement responsive avec :
- **Desktop** : Sidebar fixe à gauche
- **Tablet** : Sidebar réduite
- **Mobile** : Menu hamburger avec overlay

## 🔒 Sécurité et Performance

- **TypeScript** pour la sécurité des types
- **Optimisation des images** avec Next.js Image
- **Lazy loading** des composants
- **Cache API** pour les données Strapi
- **SEO optimisé** avec métadonnées

## 🚀 Déploiement

### Frontend (Vercel recommandé)

```bash
# Build de production
npm run build

# Déployer sur Vercel
npx vercel
```

### Variables d'environnement de production

```
STRAPI_API_URL=https://votre-strapi.com
NEXT_PUBLIC_STRAPI_API_URL=https://votre-strapi.com
```

### Backend Strapi

Déployer Strapi sur un VPS ou service cloud avec base de données PostgreSQL.

## 📞 Support

- **Documentation** : README.md
- **Issues** : GitHub Issues
- **Contact** : contact@abbeville-solidaire.org

## 📄 Licence

Basé sur le template "Striped" de HTML5 UP (CC BY 3.0).
Adaptations et contenu © Abbeville Solidaire 2025.

---

## 🔧 Prochaines étapes pour finaliser

1. **Installer les dépendances** : `npm install`
2. **Démarrer Next.js** : `npm run dev`
3. **Installer Strapi** dans un dossier séparé
4. **Configurer les types de contenu** dans Strapi
5. **Ajouter du contenu de test** dans Strapi
6. **Tester l'intégration** entre Next.js et Strapi
7. **Ajouter les images** dans le dossier public/
8. **Finaliser les styles** selon les préférences
9. **Tester la responsivité** sur différents appareils
10. **Déployer** en production

Le site est maintenant prêt pour le développement avec Next.js et Strapi ! 🎉
