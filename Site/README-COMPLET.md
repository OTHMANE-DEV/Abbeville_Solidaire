# Site Web Abbeville Solidaire

Site web moderne pour l'association Abbeville Solidaire, développé avec Next.js et TypeScript, intégrant Strapi comme CMS pour la gestion dynamique du contenu.

## 🎯 Objectifs

- **Site vitrine moderne** : Présentation claire des activités et valeurs de l'association
- **Gestion de contenu dynamique** : Interface Strapi pour que les adhérents puissent ajouter du contenu
- **Design responsive** : Adapté à tous les appareils (mobile, tablette, desktop)
- **Performance optimale** : Technologies modernes pour une expérience utilisateur fluide

## 🚀 Technologies utilisées

- **Frontend** : Next.js 14 (App Router), React 18, TypeScript
- **Styling** : CSS personnalisé inspiré du template HTML5UP Striped
- **CMS** : Strapi (à configurer séparément)
- **API** : Axios pour les requêtes vers Strapi
- **Icons** : Lucide React
- **Dates** : date-fns
- **Déploiement** : Compatible Vercel

## 📁 Structure du projet

```
src/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── activites/         # Page des activités
│   ├── bienvenue/         # Page bienvenue à Abbeville
│   ├── qui-sommes-nous/   # Page présentation association
│   ├── ressources/        # Page espace ressources
│   ├── partenaires/       # Page nos partenaires
│   ├── contact/           # Page contact
│   └── adhesion/          # Page adhésion
├── components/            # Composants React réutilisables
│   └── Layout.tsx         # Layout avec sidebar et navigation
├── lib/                   # Utilitaires et services
│   └── strapi.ts          # API Strapi
├── styles/                # Styles CSS
│   └── globals.css        # Styles globaux
└── types/                 # Types TypeScript
    └── index.ts           # Définitions des types
```

## 🎨 Pages créées

### ✅ Pages principales
- **Accueil** (`/`) - Présentation, valeurs, actualité récente
- **Activités** (`/activites`) - Activités régulières, réalisations, événements
- **Bienvenue** (`/bienvenue`) - Guide d'accueil par domaines (logement, santé, etc.)
- **Qui sommes-nous** (`/qui-sommes-nous`) - Présentation, valeurs, équipe
- **Ressources** (`/ressources`) - Documents, guides, vidéos
- **Partenaires** (`/partenaires`) - Partenaires institutionnels et associatifs

### ✅ Pages fonctionnelles
- **Contact** (`/contact`) - Formulaire et informations de contact
- **Adhésion** (`/adhesion`) - Formulaire d'adhésion en ligne

## 🔧 Installation et développement

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation
```bash
# Cloner le projet
git clone [url-du-repo]
cd abbeville-solidaire

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.local.example .env.local
# Éditer .env.local avec vos configurations
```

### Configuration Strapi
1. Installer et configurer Strapi séparément
2. Créer les types de contenu suivants dans Strapi :
   - `valeurs` (titre, description, ordre)
   - `actualites` (titre, contenu, image, date, type)
   - `activites` (titre, description, dates, lieu, etc.)
   - `activite-categories` (nom, slug, ordre)
   - `benevoles` (prénom, nom, photo, description, role)
   - `partenaires` (nom, description, logo, url, type)
   - `ressources` (titre, description, catégorie, fichier)

3. Configurer l'URL Strapi dans `.env.local` :
```bash
NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337
```

### Lancement
```bash
# Développement
npm run dev

# Production
npm run build
npm start
```

## 🎨 Personnalisation du design

Le design s'inspire du template HTML5UP Striped avec :
- **Sidebar fixe** avec navigation principale
- **Couleurs** : Bleu principal (#2563eb), variations pour les états
- **Typography** : Titres en Inter, texte lisible
- **Layout responsive** : Mobile-first avec breakpoints adaptatifs
- **Composants** : Cards, boutons, formulaires stylés

### Modification des couleurs
Éditer `src/styles/globals.css` :
```css
:root {
  --primary-color: #2563eb;  /* Bleu principal */
  --secondary-color: #64748b; /* Gris secondaire */
  /* ... */
}
```

## 📝 Gestion de contenu

### Contenu statique (fallback)
Si Strapi n'est pas configuré, le site affiche du contenu statique défini dans chaque page.

### Contenu dynamique (via Strapi)
Une fois Strapi configuré :
1. Les adhérents peuvent se connecter à l'admin Strapi
2. Ajouter/modifier les actualités, activités, ressources
3. Le site se met à jour automatiquement

### API Strapi
Toutes les interactions avec Strapi passent par `src/lib/strapi.ts` :
- Récupération des données
- Gestion des médias
- Formatage des dates
- Gestion d'erreurs

## 🚀 Déploiement

### Vercel (recommandé)
1. Connecter le repo GitHub à Vercel
2. Configurer les variables d'environnement
3. Déploiement automatique à chaque push

### Variables d'environnement de production
```bash
NEXT_PUBLIC_STRAPI_API_URL=https://votre-strapi.herokuapp.com
```

## 📋 Fonctionnalités implémentées

### ✅ Navigation
- Sidebar responsive avec toutes les pages
- Navigation mobile avec menu hamburger
- Liens footer (Contact, Adhésion)
- Breadcrumbs automatiques

### ✅ Contenu dynamique
- Chargement des données depuis Strapi
- Affichage conditionnel avec fallbacks
- Gestion des erreurs de connexion
- Types TypeScript pour la sécurité

### ✅ Formulaires
- Formulaire de contact avec validation
- Formulaire d'adhésion complet
- États de chargement et confirmation
- Validation côté client

### ✅ Design & UX
- Design responsive mobile-first
- Animations et transitions
- Loading states
- Messages d'erreur/succès

## 🔄 Prochaines étapes

### Intégration complète Strapi
- [ ] Configuration du backend Strapi
- [ ] Tests de l'API en production
- [ ] Formation des adhérents à l'interface

### Améliorations fonctionnelles
- [ ] Système de recherche avancée
- [ ] Newsletter (intégration Mailchimp/Brevo)
- [ ] Galerie photos pour les événements
- [ ] Calendrier interactif des activités

### SEO et Performance
- [ ] Métadonnées optimisées
- [ ] Sitemap automatique
- [ ] Optimisation images
- [ ] Analytics (Google Analytics)

## 🤝 Contribution

Pour contribuer au projet :
1. Fork le repository
2. Créer une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -am 'Ajoute nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Créer une Pull Request

## 📞 Support

- **Email** : contact@abbeville-solidaire.org
- **Issues GitHub** : Pour les bugs et demandes de fonctionnalités
- **Documentation Strapi** : [strapi.io](https://strapi.io)
- **Documentation Next.js** : [nextjs.org](https://nextjs.org)

## 📄 Licence

Projet développé pour l'association Abbeville Solidaire.
Template HTML5UP Striped sous licence Creative Commons Attribution.

---

*Développé avec ❤️ pour Abbeville Solidaire*
