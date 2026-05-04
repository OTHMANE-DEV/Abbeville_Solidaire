#!/bin/bash

# Post-deployment script pour Abbeville Solidaire
# S'exécute après le démarrage des containers pour initialiser Strapi

set -e

echo "🔧 Post-deployment: Initialisation de Strapi..."

# Attendre que tous les containers soient prêts
sleep 15

# Vérifier que les containers sont en cours d'exécution
if ! docker compose ps | grep -q "Up"; then
    echo "❌ Les containers ne sont pas en cours d'exécution"
    exit 1
fi

echo "✅ Containers actifs, initialisation des documentations..."

# Exécuter le script d'initialisation dans le container Strapi
docker compose exec strapi sh -c "if [ -f /app/init-documentation.sh ]; then chmod +x /app/init-documentation.sh && /app/init-documentation.sh; else echo 'Script non trouvé'; fi"

echo "✅ Post-deployment terminé!"