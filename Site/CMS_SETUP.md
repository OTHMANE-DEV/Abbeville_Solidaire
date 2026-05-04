# 🎨 Configuration CMS pour Abbeville Solidaire

## 📋 Structure de contenu recommandée

### Collections Strapi à créer :

#### 1. **Bénévoles** (Collection Type)
- Nom (Text)
- Prénom (Text) 
- Photo (Media)


#### 2. **Actualités** (Collection Type)
- Titre (Text)
- Date (Date)
- Contenu (Rich Text)
- Image principale (Media)
- Galerie (Media - Multiple)
- Catégorie (Enumeration: événement, formation, info)
- Publié (Boolean)

#### 3. **Activités Régulières** (Collection Type)
- Nom (Text)
- Description (Rich Text)
- Horaires (Rich Text)
- Lieu (Text)
- Image (Media)
- Photos complémentaires (Media - Multiple)
- Type (Enumeration: permanences, français, autre)

#### 4. **Réalisations** (Collection Type)
- Titre (Text)
- Date (Date)
- Description (Rich Text)
- Photos (Media - Multiple)
- Catégorie (Enumeration: festive, sortie, atelier, militante)

#### 5. **Partenaires** (Collection Type)
- Nom (Text)
- Description (Rich Text)
- Logo (Media)
- Site web (URL)
- Ordre (Number)


## 🚀 Étapes de configuration

### 1. Créer un compte Strapi Cloud
1. Aller sur https://strapi.io/cloud
2. S'inscrire gratuitement
3. Créer un nouveau projet "abbeville-solidaire"

### 2. Configuration des collections
Suivre la structure ci-dessus pour créer chaque collection

### 3. Migration du contenu existant
- Transférer le contenu de `/contenu` vers Strapi
- Uploader toutes les images de `/public`

### 4. Intégration Next.js
- Utiliser l'API REST de Strapi
- Remplacer les fichiers markdown par des calls API
