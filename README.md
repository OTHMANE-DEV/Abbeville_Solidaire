# Abbeville Solidaire - Site Web

Site web moderne pour l'association Abbeville Solidaire avec système de gestion de contenu Strapi, déployé avec Docker et nginx.

## 🚀 Technologies utilisées

- **Frontend** : Next.js 14 avec App Router
- **Language** : TypeScript
- **Styling** : CSS personnalisé
- **CMS** : Strapi v5
- **Icons** : Lucide React
- **Containerization** : Docker & Docker Compose
- **Reverse Proxy** : nginx

## 📋 Prérequis

- Docker Desktop
- Docker Compose

## ⚡ Démarrage rapide

### Option 1: Script automatique
```bash
./start-docker.bat
```

### Option 2: Commandes manuelles
```bash
docker-compose up --build -d
```

## 🌐 Accès aux applications

- **Site web**: http://localhost
- **Admin Strapi**: http://localhost/admin
- **API Strapi**: http://localhost/api

## 🔐 Identifiants Admin

- **Email**: admin@abbevillesolidaire.fr
- **Mot de passe**: AdminAbbeville2025!

## 📁 Structure du projet

```
├── Site/                    # Application Next.js
│   ├── src/app/            # Pages et composants
│   ├── public/             # Images et assets
│   ├── Dockerfile          # Configuration Docker Frontend
│   └── package.json
├── Site-strapi/            # CMS Strapi
│   ├── config/             # Configuration Strapi
│   ├── src/api/            # API personnalisées
│   ├── .tmp/data.db        # Base de données SQLite
│   └── Dockerfile          # Configuration Docker Strapi
├── docker-compose.yml      # Orchestration des services
├── nginx.conf             # Configuration du reverse proxy
└── start-docker.bat       # Script de démarrage Docker
```

## 🐳 Gestion Docker

### Démarrer l'environnement
```bash
docker-compose up --build -d
```

### Arrêter l'environnement
```bash
docker-compose down
```

### Voir les logs
```bash
docker-compose logs -f
```

### Reconstruire après modifications
```bash
docker-compose up --build -d
```

## �️ Développement local (alternative)

Si vous préférez développer sans Docker:

1. **Démarrer Strapi**:
   ```bash
   cd Site-strapi
   npm run develop
   ```

2. **Démarrer Frontend**:
   ```bash
   cd Site
   npm run dev
   ```

## �📧 Configuration EmailJS

Les formulaires de contact utilisent EmailJS. La configuration se trouve dans:
- `Site/src/lib/emailjs-config.ts`
- Variables d'environnement dans `Site/.env.local`

## 🎯 Développement

Pour modifier le contenu:
1. Accéder à l'admin Strapi: http://localhost/admin
2. Modifier les actualités, alertes, etc.
3. Le site web se met à jour automatiquement

Pour modifier le design:
1. Modifier les fichiers dans `Site/src/app/`
2. Reconstruire le container: `docker-compose up --build -d frontend`
