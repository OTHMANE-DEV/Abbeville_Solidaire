#!/bin/bash

# Script pour analyser les visiteurs uniques sur 30 jours

echo "Visiteurs uniques par jour sur les 30 derniers jours :"
echo "=================================================="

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

# Boucle sur les 30 derniers jours
for i in $(seq 0 29); do
    # Calculer la date il y a i jours  
    if date --version >/dev/null 2>&1; then
        # Linux/GNU date
        day=$(date -d "$i days ago" +"%d")
        month_num=$(date -d "$i days ago" +"%m")
        year=$(date -d "$i days ago" +"%Y")
    else
        # macOS/BSD date
        day=$(date -v -${i}d +"%d")
        month_num=$(date -v -${i}d +"%m")
        year=$(date -v -${i}d +"%Y")
    fi
    
    month_abbr=$(get_month_abbr $month_num)
    target_date="$day/$month_abbr/$year"
    
    # Extraire les visiteurs uniques pour cette date depuis les logs nginx
    visitors=$(docker logs abbeville-nginx 2>/dev/null | \
        grep "GET /" | \
        grep "\[$target_date:" | \
        awk '{print $1}' | \
        sort | uniq | wc -l)
    
    if [ "$visitors" -gt 0 ]; then
        echo "$target_date: $visitors visiteurs uniques"
    fi
done