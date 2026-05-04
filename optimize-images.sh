#!/bin/bash

echo "🚀 Optimisation des performances des images..."

echo "🔄 Redémarrage de nginx avec la nouvelle configuration de cache..."
cd /root/abbeville-solidaire

# Redémarrer nginx pour appliquer la nouvelle configuration
docker compose restart nginx

echo "⏳ Attente que nginx soit prêt..."
sleep 5

echo "🧹 Effacement du cache nginx existant (si présent)..."
docker compose exec nginx find /var/cache/nginx -type f -delete 2>/dev/null || true

echo "✅ Optimisations appliquées !"
echo ""
echo "🔍 Améliorations mises en place :"
echo "  • ✅ Mise en cache nginx pour les images (24h)"
echo "  • ✅ Headers de cache pour les navigateurs (30 jours)" 
echo "  • ✅ Compression gzip activée"
echo "  • ✅ Cache nginx partagé entre les requêtes"
echo ""
echo "📊 Test des performances :"
echo "  🌐 Visitez votre site : https://abbeville-solidaire.fr"
echo "  🔧 Outils de test recommandés :"
echo "     - F12 → Network tab (pour voir les temps de chargement)"
echo "     - https://gtmetrix.com ou https://pagespeed.web.dev"
echo ""
echo "💡 Les premières visites peuvent encore être lentes (cache vide),"
echo "   mais les visites suivantes seront beaucoup plus rapides !"