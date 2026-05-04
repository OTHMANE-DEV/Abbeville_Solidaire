# Documentation Dynamique avec Strapi

Ce système permet de gérer dynamiquement les ressources de la page Documentation via Strapi, au lieu d'avoir des liens hardcodés dans le code.

## 🎯 Objectif

Permettre aux administrateurs d'ajouter, modifier et organiser les ressources documentaires depuis l'interface d'administration de Strapi, sans avoir besoin de modifier le code source.

## 📊 Structure des Données

### Type de Contenu: `Documentation`

| Champ | Type | Obligatoire | Description |
|-------|------|-------------|-------------|
| `titre` | String | ✅ | Titre de la ressource |
| `description` | Text | ✅ | Description détaillée |
| `url` | String | ❌ | Lien externe (site web) |
| `fichier` | Media | ❌ | Fichier téléchargeable (PDF, etc.) |
| `url_video` | String | ❌ | Lien vidéo (YouTube, Vimeo) |
| `categorie` | Enum | ✅ | Catégorie principale |
| `theme` | Enum | ❌ | Sous-thème (pour catégorie 'themes') |
| `ordre` | Number | ❌ | Ordre d'affichage (défaut: 0) |
| `actif` | Boolean | ✅ | Ressource active (défaut: true) |

### Catégories Disponibles

1. **general** - Informations généralistes
2. **themes** - Informations par thèmes spécifiques
3. **document** - Documents écrits de référence
4. **video** - Documents vidéos

### Thèmes Disponibles (pour catégorie 'themes')

- `ada` - l'ADA
- `cada` - Les CADA  
- `ceseda` - Code de l'entrée et du séjour
- `cra` - Les CRA
- `demande_asile` - Demande d'asile
- `sante` - Santé
- `titre_sejour` - Titres de séjour dans la Somme
- `regul_travail` - Régularisation par le travail
- `mineurs` - Mineurs étrangers isolés
- `angleterre` - Départs vers l'Angleterre
- `expulsions` - Observatoire des expulsions

## 🚀 Installation et Configuration

### 1. Démarrer Strapi

```bash
cd Site-strapi
npm run develop
```

### 2. Configurer les Permissions

1. Aller dans **Settings > Users & Permissions Plugin > Roles > Public**
2. Activer les permissions pour **Documentation**:
   - ✅ `find` (lecture de toutes les documentations)
   - ✅ `findOne` (lecture d'une documentation)

### 3. Importer les Données Existantes

Deux options disponibles:

#### Option A: Import Automatique (Recommandé)

```bash
cd Site-strapi
node insert-documentations.js
```

#### Option B: Import Manuel

1. Aller dans **Content Manager > Documentation**
2. Créer manuellement chaque entrée en utilisant les données de `migration-documentations.js`

### 4. Configurer l'URL Strapi dans Next.js

Vérifier que la variable d'environnement est définie:

```bash
# Dans Site/.env.local
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

### 5. Activer la Nouvelle Page

Renommer les fichiers dans `Site/src/app/ressources/`:

```bash
cd Site/src/app/ressources/
mv page.tsx page_old.tsx
mv page_with_strapi.tsx page.tsx
```

## 📝 Utilisation

### Ajouter une Nouvelle Ressource

1. Aller dans **Strapi Admin > Content Manager > Documentation**
2. Cliquer sur **"+ Create new entry"**
3. Remplir les champs:
   - **Titre**: Nom de la ressource
   - **Description**: Description détaillée
   - **Catégorie**: Choisir parmi general/themes/document/video
   - **Thème**: Seulement si catégorie = 'themes'
   - **URL/Fichier/URL Vidéo**: Au moins un des trois
   - **Ordre**: Pour l'ordre d'affichage (optionnel)
   - **Actif**: Cocher pour rendre visible
4. Cliquer sur **"Save"** puis **"Publish"**

### Types de Ressources

#### 📄 Document Web (URL)
- Remplir uniquement le champ **URL**
- Ex: Site web, page gouvernementale

#### 📁 Fichier Téléchargeable  
- Télécharger un fichier dans le champ **Fichier**
- Ex: PDF, document Word

#### 🎥 Vidéo
- Remplir uniquement le champ **URL Vidéo**
- Ex: Lien YouTube, Vimeo

### Organiser par Catégories

#### Informations Généralistes (`general`)
Ressources d'information générale sur l'immigration

#### Informations par Thèmes (`themes`)
Ressources spécifiques à un thème particulier
- ⚠️ **Obligatoire**: Sélectionner un **Thème**

#### Documents de Référence (`document`)
Documents officiels, guides, rapports

#### Vidéos (`video`)
Contenu vidéo éducatif

## 🔧 Maintenance

### Désactiver une Ressource

1. Aller dans **Content Manager > Documentation**
2. Cliquer sur l'entrée à désactiver
3. Décocher **"Actif"**
4. Sauvegarder et publier

### Réorganiser l'Affichage

Modifier le champ **Ordre** des entrées (nombre croissant = affiché en premier)

### Ajouter un Nouveau Thème

1. Modifier le schéma Strapi: `Site-strapi/src/api/documentation/content-types/documentation/schema.json`
2. Ajouter le nouveau thème dans l'enum **theme**
3. Modifier le fichier Next.js: `Site/src/app/ressources/page.tsx`
4. Ajouter le label dans **THEME_LABELS**
5. Redémarrer Strapi

## 🔍 API Endpoints

- `GET /api/documentations` - Liste toutes les documentations
- `GET /api/documentations?populate=fichier` - Avec les fichiers
- `GET /api/documentations?filters[actif][$eq]=true` - Seulement les actives
- `GET /api/documentations?filters[categorie][$eq]=general` - Par catégorie
- `GET /api/documentations?sort=ordre:asc,titre:asc` - Triées

## ⚠️ Points Importants

1. **Permissions**: Vérifier que le rôle Public a accès en lecture aux documentations
2. **URLs Strapi**: Les fichiers téléchargés auront des URLs relatives (ex: `/uploads/fichier.pdf`)
3. **Thèmes**: Le champ `theme` n'est utilisé que pour la catégorie `themes`
4. **Performance**: La page charge toutes les documentations puis filtre côté client