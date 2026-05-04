#!/bin/sh

# Script de diagnostic pour les permissions Strapi
STRAPI_URL="http://152.53.207.41"

echo "🔍 Diagnostic des permissions Strapi..."
echo ""

# Test 1: Vérifier l'accès général à l'API
echo "1️⃣ Test accès API général:"
if curl -s "$STRAPI_URL/api" > /dev/null; then
    echo "✅ API Strapi accessible"
else
    echo "❌ API Strapi inaccessible"
    exit 1
fi

# Test 2: Tester un endpoint qui fonctionne
echo ""
echo "2️⃣ Test endpoint existant (actualites):"
actualites_result=$(curl -s "$STRAPI_URL/api/actualites" | grep -o '"data":\[' | wc -l)
if [ "$actualites_result" -gt 0 ]; then
    echo "✅ Endpoint /api/actualites fonctionne"
else
    echo "⚠️  Endpoint /api/actualites a des problèmes"
fi

# Test 3: Tester l'endpoint documentations
echo ""
echo "3️⃣ Test endpoint documentations:"
doc_http_code=$(curl -s -w "%{http_code}" "$STRAPI_URL/api/documentations" -o /dev/null)
echo "Code HTTP: $doc_http_code"

case $doc_http_code in
    200)
        echo "✅ Endpoint /api/documentations fonctionne"
        ;;
    404)
        echo "❌ Endpoint /api/documentations introuvable (404)"
        echo "   → Le type de contenu n'existe pas OU les permissions ne sont pas configurées"
        ;;
    403)
        echo "❌ Accès refusé (403) - Problème de permissions"
        ;;
    *)
        echo "❌ Erreur inattendue: $doc_http_code"
        ;;
esac

# Test 4: Vérifier les logs récents
echo ""
echo "4️⃣ Logs Strapi récents:"
docker compose logs strapi --tail=3 | grep -E "(documentation|404|error)" || echo "   Aucun log pertinent trouvé"

echo ""
echo "🔧 Actions recommandées:"
echo "   1. Aller dans l'admin: $STRAPI_URL/admin"
echo "   2. Settings → Users & Permissions → Roles → Public"
echo "   3. Activer 'find' et 'findOne' pour Documentation"
echo "   4. Sauvegarder et relancer ce script"