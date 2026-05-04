# 📚 Gestion Dynamique des Documentations - Guide Docker

Ce guide explique comment utiliser le nouveau système de documentation dynamique avec Strapi dans l'environnement Docker d'Abbeville Solidaire.

## 🎯 Nouveauté

La page **Documentation** (`/ressources`) utilise maintenant Strapi pour gérer dynamiquement les ressources au lieu d'avoir des liens hardcodés dans le code. Cela permet d'ajouter, modifier et organiser les ressources depuis l'interface d'administration sans recompiler le site.

## 🚀 Déploiement

### 1. Déploiement Standard

```bash
# Le déploiement standard inclut maintenant l'initialisation automatique
./deploy.sh
```

Le script `deploy.sh` va :
- Construire et démarrer tous les containers
- Initialiser automatiquement le type de contenu "Documentation" 
- Insérer les ressources existantes dans Strapi
- Configurer les permissions d'accès

### 2. Réinitialisation des Documentations

Si vous voulez réinitialiser ou ajouter les documentations manuellement :

```bash
# Réexécuter l'initialisation
./post-deploy.sh
```

## 📊 Structure des Documentations

### Catégories Disponibles

1. **Informations généralistes** (`general`)
   - Sites d'information générale (Gisti, Cimade, etc.)

2. **Informations par thèmes** (`themes`) 
   - Ressources spécialisées par thème (ADA, CADA, etc.)
   - Nécessite de sélectionner un **thème** spécifique

3. **Documents écrits** (`document`)
   - Guides, rapports, documents officiels

4. **Documents vidéos** (`video`)
   - Contenu multimédia éducatif

### Thèmes Disponibles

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

## 🔧 Administration

### Accéder à l'Admin Strapi

```bash
# URL d'administration
http://[IP-DE-VOTRE-VM]/admin

# Identifiants par défaut
Email: admin@abbevillesolidaire.fr
Mot de passe: AdminAbbeville2025!
```

### Gérer les Documentations

1. **Connexion** : Se connecter à l'admin Strapi
2. **Navigation** : Aller dans `Content Manager > Collection Types > Documentation`
3. **Actions disponibles** :
   - ✅ **Créer** : `+ Create new entry`
   - ✏️ **Modifier** : Cliquer sur une entrée existante
   - 🗑️ **Supprimer** : Bouton de suppression
   - 👁️ **Activer/Désactiver** : Champ `actif`

### Ajouter une Nouvelle Ressource

1. Cliquer sur `+ Create new entry`
2. Remplir les champs :
   - **Titre** : Nom de la ressource
   - **Description** : Description complète
   - **Catégorie** : `general`, `themes`, `document`, ou `video`
   - **Thème** : Seulement si catégorie = `themes`
   - **URL** : Lien externe (optionnel)
   - **Fichier** : Upload d'un document (optionnel)  
   - **URL Vidéo** : Lien YouTube/Vimeo (optionnel)
   - **Ordre** : Ordre d'affichage (nombre)
   - **Actif** : Cocher pour rendre visible
3. **Sauvegarder** et **Publier**

### Types de Ressources

| Type | Champs à remplir | Exemple |
|------|------------------|---------|
| **Lien Web** | `url` | Site gouvernemental |
| **Fichier** | `fichier` (upload) | PDF, document Word |
| **Vidéo** | `url_video` | Lien YouTube |

## 🔍 Permissions et Sécurité

### Permissions Configurées

- **Public** : Lecture seule des documentations publiées
- **Admin** : Gestion complète des contenus
- **API** : Accès via `/api/documentations`

### Accès API

```bash
# Toutes les documentations actives
curl http://[IP-VM]/api/documentations?filters[actif][$eq]=true

# Par catégorie
curl http://[IP-VM]/api/documentations?filters[categorie][$eq]=general

# Avec fichiers uploadés
curl http://[IP-VM]/api/documentations?populate=fichier
```

## 🛠 Maintenance

### Sauvegarder les Données

```bash
# Sauvegarder la base de données Strapi
docker compose exec strapi cp .tmp/data.db /app/backup-$(date +%Y%m%d).db

# Sauvegarder les fichiers uploadés  
docker compose exec strapi tar -czf /app/uploads-backup-$(date +%Y%m%d).tar.gz public/uploads/
```

### Restaurer les Données

```bash
# Arrêter les services
docker compose down

# Restaurer la base de données
cp backup-YYYYMMDD.db Site-strapi/.tmp/data.db

# Restaurer les uploads
tar -xzf uploads-backup-YYYYMMDD.tar.gz -C Site-strapi/public/

# Redémarrer
docker compose up -d
```

### Vérifier les Logs

```bash
# Logs généraux
docker compose logs -f

# Logs Strapi seulement
docker compose logs -f strapi

# Logs Frontend seulement  
docker compose logs -f frontend
```

## ⚡ Dépannage

### Les documentations n'apparaissent pas

1. **Vérifier Strapi** :
   ```bash
   curl http://[IP-VM]/api/documentations
   ```

2. **Vérifier les permissions** :
   - Admin Strapi > Settings > Users & Permissions > Roles > Public
   - Activer `find` et `findOne` pour Documentation

3. **Réinitialiser les données** :
   ```bash
   ./post-deploy.sh
   ```

### Erreur de connexion à l'API

1. **Vérifier nginx** :
   ```bash
   docker compose logs nginx
   ```

2. **Vérifier les variables d'environnement** :
   ```bash
   docker compose exec frontend env | grep STRAPI
   ```

### Interface admin inaccessible

1. **Vérifier le mot de passe** : `AdminAbbeville2025!`
2. **Réinitialiser l'admin** :
   ```bash
   docker compose exec strapi npm run strapi admin:reset
   ```

## 🔄 Migration depuis l'Ancien Système

L'ancienne page avec des liens hardcodés a été sauvegardée dans `page_hardcoded_backup.tsx`. En cas de problème, vous pouvez revenir temporairement à l'ancien système :

```bash
cd Site/src/app/ressources/
mv page.tsx page_strapi.tsx
mv page_hardcoded_backup.tsx page.tsx
# Puis rebuilder : docker compose up --build -d
```

## 📞 Support

En cas de problème, vérifiez :
1. Les logs Docker : `docker compose logs -f`
2. L'état des containers : `docker compose ps`
3. La connectivité API : `curl http://[IP-VM]/api/documentations`
4. Les permissions Strapi dans l'admin panel