#!/bin/bash

echo "📊 STATISTIQUES DÉTAILLÉES - abbeville-solidaire.fr"
echo "=================================================="
echo ""

# Fonction pour convertir le nom du mois en abréviation anglaise
get_month_abbr() {
    case $1 in
        01) echo "Jan" ;;
        02) echo "Feb" ;;
        03) echo "Mar" ;;
        04) echo "Apr" ;;
        05) echo "May" ;;
        06) echo "Jun" ;;
        07) echo "Jul" ;;
        08) echo "Aug" ;;
        09) echo "Sep" ;;
        10) echo "Oct" ;;
        11) echo "Nov" ;;
        12) echo "Dec" ;;
    esac
}

echo "🔍 ANALYSE DES VISITEURS (filtrage des bots)"
echo "============================================="

# Récupérer les logs nginx des 7 derniers jours
LOGS=$(docker logs abbeville-nginx 2>/dev/null | grep -E "GET|POST" | tail -10000)

# Filtrer les bots courants (liste des User Agents de bots)
REAL_VISITORS=$(echo "$LOGS" | \
    grep -v -i -E "(bot|crawler|spider|scan|check|monitor|curl|wget|python|go-http|apache-httpclient|java|ruby|perl|php|node)" | \
    grep -v -E "(robots\.txt|sitemap\.xml|\.ico|\.png|\.jpg|\.css|\.js)" | \
    grep "GET /" | \
    grep -E "Mozilla|Chrome|Safari|Firefox|Edge")

echo ""
echo "👥 VISITEURS RÉELS (derniers 7 jours) :"
echo "----------------------------------------"

for i in $(seq 0 6); do
    if date --version >/dev/null 2>&1; then
        day=$(date -d "$i days ago" +"%d")
        month_num=$(date -d "$i days ago" +"%m")
        year=$(date -d "$i days ago" +"%Y")
    else
        day=$(date -v -${i}d +"%d")
        month_num=$(date -v -${i}d +"%m")
        year=$(date -v -${i}d +"%Y")
    fi
    
    month_abbr=$(get_month_abbr $month_num)
    target_date="$day/$month_abbr/$year"
    
    real_visitors=$(echo "$REAL_VISITORS" | \
        grep "\[$target_date:" | \
        awk '{print $1}' | \
        sort | uniq | wc -l)
    
    if [ "$real_visitors" -gt 0 ]; then
        echo "  📅 $target_date: $real_visitors visiteurs réels"
    fi
done

echo ""
echo "📄 PAGES LES PLUS CONSULTÉES (derniers 7 jours) :"
echo "================================================="

# Analyser les pages les plus visitées
echo "$REAL_VISITORS" | \
    awk '{print $7}' | \
    grep -E "^/[^?]*" | \
    sed 's/?.*$//' | \
    sort | uniq -c | sort -nr | head -10 | \
    while read count page; do
        case "$page" in
            "/") page_name="🏠 Page d'accueil" ;;
            "/qui-sommes-nous") page_name="👥 Qui sommes-nous" ;;
            "/activites") page_name="🎯 Nos activités" ;;
            "/contact") page_name="📞 Contact" ;;
            "/ressources") page_name="📚 Ressources" ;;
            "/partenaires") page_name="🤝 Partenaires" ;;
            "/adhesion") page_name="✍️ Adhésion" ;;
            "/admin"*) page_name="🔧 Administration" ;;
            "/api"*) page_name="🔌 API" ;;
            *) page_name="📋 $page" ;;
        esac
        printf "  %-4s vues - %s\n" "$count" "$page_name"
    done

echo ""
echo "🤖 ANALYSE DES BOTS ET CRAWLERS :"
echo "================================="

BOT_ACTIVITY=$(docker logs abbeville-nginx 2>/dev/null | \
    grep -i -E "(bot|crawler|spider|scan)" | \
    tail -1000)

echo "$BOT_ACTIVITY" | \
    grep -o -i -E "(googlebot|bingbot|facebookexternalhit|twitterbot|linkedinbot|whatsapp|telegrambot|slackbot|discordbot|crawler|spider)" | \
    sort | uniq -c | sort -nr | head -5 | \
    while read count bot; do
        case "$bot" in
            *google*) bot_name="🔍 Google Bot" ;;
            *bing*) bot_name="🌐 Bing Bot" ;;
            *facebook*) bot_name="📘 Facebook Bot" ;;
            *twitter*) bot_name="🐦 Twitter Bot" ;;
            *linkedin*) bot_name="💼 LinkedIn Bot" ;;
            *) bot_name="🤖 $bot" ;;
        esac
        printf "  %-4s requêtes - %s\n" "$count" "$bot_name"
    done

echo ""
echo "🌍 TOP 10 DES ADRESSES IP (tous visiteurs) :"
echo "============================================"

docker logs abbeville-nginx 2>/dev/null | \
    grep "GET /" | tail -5000 | \
    awk '{print $1}' | \
    sort | uniq -c | sort -nr | head -10 | \
    while read count ip; do
        printf "  %-4s requêtes - %s\n" "$count" "$ip"
    done

echo ""
echo "⚡ RÉSUMÉ :"
echo "=========="

# Calculer les totaux
total_requests=$(docker logs abbeville-nginx 2>/dev/null | grep "GET /" | tail -5000 | wc -l)
real_requests=$(echo "$REAL_VISITORS" | wc -l)
bot_requests=$(echo "$BOT_ACTIVITY" | wc -l)

echo "  📊 Total requêtes (5000 dernières): $total_requests"
echo "  👥 Visiteurs réels estimés: $real_requests"
echo "  🤖 Requêtes de bots: $bot_requests"

if [ "$total_requests" -gt 0 ]; then
    real_percent=$(( real_requests * 100 / total_requests ))
    echo "  📈 Pourcentage de trafic réel: ~$real_percent%"
fi

echo ""
echo "💡 EXPLICATION DU TRAFIC ÉLEVÉ :"
echo "================================"
echo "  🔍 Indexation par les moteurs de recherche (Google, Bing, etc.)"
echo "  🤖 Bots automatiques qui scannent votre site"
echo "  🔒 Outils de sécurité qui vérifient les vulnérabilités"
echo "  📊 Services de monitoring et d'analyse"
echo "  🌐 Partage sur les réseaux sociaux (génère des previews)"
echo ""
echo "➡️  Les 165 'visiteurs' incluent probablement beaucoup de bots !"
echo "➡️  Le nombre réel de visiteurs humains est probablement plus faible."
echo ""