#!/bin/bash

# Script d'initialisation automatique pour Strapi
# Ce script s'exécute après le démarrage de Strapi pour configurer automatiquement
# le type de contenu Documentation et insérer les données initiales

set -e

STRAPI_URL="http://localhost:1337"
MAX_RETRIES=30
RETRY_DELAY=2

echo "🔄 Initialisation de Strapi en cours..."

# Attendre que Strapi soit prêt
wait_for_strapi() {
    echo "⏳ Attente que Strapi soit accessible..."
    for i in $(seq 1 $MAX_RETRIES); do
        if curl -s "$STRAPI_URL/api" >/dev/null 2>&1; then
            echo "✅ Strapi est accessible!"
            return 0
        fi
        echo "   Tentative $i/$MAX_RETRIES - Attente ${RETRY_DELAY}s..."
        sleep $RETRY_DELAY
    done
    echo "❌ Impossible d'accéder à Strapi après $MAX_RETRIES tentatives"
    return 1
}

# Vérifier si les documentations existent déjà
check_documentations_exist() {
    local count=$(curl -s "$STRAPI_URL/api/documentations" | grep -o '"data":\[' | wc -l 2>/dev/null || echo 0)
    if [ "$count" -gt 0 ]; then
        echo "ℹ️  Des documentations existent déjà, arrêt de l'initialisation"
        return 0
    fi
    return 1
}

# Créer les documentations via l'API
create_documentation() {
    local title="$1"
    local description="$2"
    local category="$3"
    local theme="$4"
    local url="$5"
    local order="$6"
    
    local data="{
        \"data\": {
            \"titre\": \"$title\",
            \"description\": \"$description\",
            \"categorie\": \"$category\",
            \"ordre\": $order,
            \"actif\": true"
    
    if [ -n "$theme" ]; then
        data="$data, \"theme\": \"$theme\""
    fi
    
    if [ -n "$url" ]; then
        data="$data, \"url\": \"$url\""
    fi
    
    data="$data }}"
    
    curl -s -X POST "$STRAPI_URL/api/documentations" \
        -H "Content-Type: application/json" \
        -d "$data" > /dev/null
    
    echo "✅ Créé: $title"
}

# Données d'initialisation
init_documentations() {
    echo "📊 Insertion des documentations initiales..."
    
    # Informations généralistes
    create_documentation "Gisti" "Site d'information et d'analyse sur les droits des étrangers et l'immigration." "general" "" "https://www.gisti.org/spip.php?page=sommaire" 1
    create_documentation "Infomigrants" "Actualités et informations pour les migrants et réfugiés." "general" "" "https://www.infomigrants.net/fr/" 2
    create_documentation "Cimade" "Association de solidarité active avec les migrants, réfugiés et demandeurs d'asile." "general" "" "https://www.lacimade.org/" 3
    create_documentation "PSM" "Plateforme de soutien aux migrants." "general" "" "https://psmigrants.org/qui-sommes-nous/" 4
    
    # Informations par thèmes - ADA
    create_documentation "L'ADA" "Allocation pour demandeur d'asile - Service public" "themes" "ada" "https://www.service-public.fr/particuliers/vosdroits/F33314" 1
    
    # Informations par thèmes - CADA
    create_documentation "Les CADA" "Centres d'accueil pour demandeurs d'asile en France" "themes" "cada" "https://fr.wikipedia.org/wiki/Centre_d%27accueil_de_demandeurs_d%27asile_en_France" 1
    
    # Informations par thèmes - CESEDA
    create_documentation "CESEDA" "Code de l'entrée et du séjour des étrangers et du droit d'asile" "themes" "ceseda" "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070158/" 1
    
    # Informations par thèmes - CRA
    create_documentation "Les CRA" "Centres de rétention administrative" "themes" "cra" "https://www.histoire-immigration.fr/politique-et-immigration/qu-est-ce-qu-un-centre-de-retention-administrative" 1
    
    # Informations par thèmes - Demande d'asile
    create_documentation "OFPRA: rapports d'activité" "Rapports d'activité de l'OFPRA" "themes" "demande_asile" "https://www.ofpra.gouv.fr/publications/les-rapports-dactivite" 1
    create_documentation "CNDA: rapport d'activité" "Rapports d'activité de la CNDA" "themes" "demande_asile" "https://www.cnda.fr/publications/rapports-d-activite" 2
    create_documentation "Les pays d'origine - rapports de mission de l'OFPRA" "Publications sur les pays d'origine par l'OFPRA" "themes" "demande_asile" "https://www.ofpra.gouv.fr/publications/publications-pays" 3
    
    # Informations par thèmes - Santé
    create_documentation "Demande AME" "Aide médicale d'État - démarches et informations" "themes" "sante" "https://www.ameli.fr/assure/droits-demarches/situations-particulieres/situation-irreguliere-ame" 1
    
    # Informations par thèmes - Titres de séjour
    create_documentation "Titres de séjour dans la Somme" "Informations sur les titres de séjour à la préfecture de la Somme" "themes" "titre_sejour" "https://www.titredesejour.fr/prefecture-de-la-somme-amiens/" 1
    create_documentation "Demande de régularisation, accès exceptionnel au séjour dans la Somme" "Prise de rendez-vous et démarches de régularisation" "themes" "titre_sejour" "https://www.somme.gouv.fr/layout/set/print/booking/create/3148" 2
    
    # Documents de référence
    create_documentation "Guide du réfugié multilingue" "Guide du réfugié en français, anglais, arabe, russe" "document" "" "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070158/" 1
    create_documentation "Stop aux idées reçues sur les enfants migrants" "Nous sommes avant tout des enfants - livret informatif" "document" "" "https://www.solidarite-laique.org/wp-content/uploads/2018/01/Livret-Migrants-A5.pdf" 2
    create_documentation "Décret janvier 2025 contrôle de l'immigration" "Décret officiel sur le contrôle de l'immigration" "document" "" "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051020622" 3
    
    echo "✅ Toutes les documentations ont été créées!"
}

# Script principal
main() {
    if ! wait_for_strapi; then
        exit 1
    fi
    
    if check_documentations_exist; then
        return 0
    fi
    
    init_documentations
    echo "🎉 Initialisation terminée avec succès!"
}

# Exécuter seulement si appelé directement
if [ "${BASH_SOURCE[0]}" == "${0}" ]; then
    main "$@"
fi