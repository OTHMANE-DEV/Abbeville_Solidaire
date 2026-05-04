#!/bin/sh

# Script simple pour créer les documentations via l'API Strapi
# Usage: ./create-docs.sh

STRAPI_URL="http://152.53.207.41"

echo "🔄 Création des documentations via API Strapi..."

# Fonction pour créer une documentation
create_doc() {
    local title="$1"
    local description="$2"
    local category="$3"
    local theme="$4"
    local url="$5"
    local order="$6"
    
    local data="{\"data\":{\"titre\":\"$title\",\"description\":\"$description\",\"categorie\":\"$category\",\"ordre\":$order,\"actif\":true"
    
    if [ -n "$theme" ]; then
        data="$data,\"theme\":\"$theme\""
    fi
    
    if [ -n "$url" ]; then
        data="$data,\"url\":\"$url\""
    fi
    
    data="$data}}"
    
    curl -s -X POST "$STRAPI_URL/api/documentations" \
        -H "Content-Type: application/json" \
        -d "$data" > /dev/null
    
    echo "✅ Créé: $title"
}

# Vérifier que Strapi répond
if ! curl -s "$STRAPI_URL/api/documentations" > /dev/null 2>&1; then
    echo "❌ Impossible d'accéder à Strapi sur $STRAPI_URL"
    echo "Vérifiez que les containers sont démarrés avec: docker compose ps"
    exit 1
fi

echo "✅ Strapi accessible, création des documentations..."

# Informations généralistes
create_doc "Gisti" "Site d'information et d'analyse sur les droits des étrangers et l'immigration." "general" "" "https://www.gisti.org/spip.php?page=sommaire" 1

create_doc "Infomigrants" "Actualités et informations pour les migrants et réfugiés." "general" "" "https://www.infomigrants.net/fr/" 2

create_doc "Cimade" "Association de solidarité active avec les migrants, réfugiés et demandeurs d'asile." "general" "" "https://www.lacimade.org/" 3

create_doc "PSM" "Plateforme de soutien aux migrants." "general" "" "https://psmigrants.org/qui-sommes-nous/" 4

# Thème ADA
create_doc "L'ADA" "Allocation pour demandeur d'asile - Service public" "themes" "ada" "https://www.service-public.fr/particuliers/vosdroits/F33314" 1

# Thème CADA
create_doc "Les CADA" "Centres d'accueil pour demandeurs d'asile en France" "themes" "cada" "https://fr.wikipedia.org/wiki/Centre_d%27accueil_de_demandeurs_d%27asile_en_France" 1

# Documents de référence
create_doc "Guide du réfugié multilingue" "Guide du réfugié en français, anglais, arabe, russe" "document" "" "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070158/" 1

create_doc "Stop aux idées reçues sur les enfants migrants" "Nous sommes avant tout des enfants - livret informatif" "document" "" "https://www.solidarite-laique.org/wp-content/uploads/2018/01/Livret-Migrants-A5.pdf" 2

echo "✅ Documentations créées avec succès!"
echo ""
echo "Pour voir les résultats:"
echo "  - API: curl http://152.53.207.41/api/documentations"
echo "  - Site: http://152.53.207.41/ressources" 
echo "  - Admin: http://152.53.207.41/admin"