#!/bin/bash

# SSL Certificate Status Checker for Abbeville Solidaire
# Shows certificate status for all domains

echo "🔍 SSL Certificate Status Check"
echo "==============================="
echo ""

DOMAINS=("abbeville-solidaire.fr" "www.abbeville-solidaire.fr" "vault.abbeville-solidaire.fr")

for domain in "${DOMAINS[@]}"; do
    echo "🌐 Checking: $domain"
    
    # Get certificate expiry date
    EXPIRY=$(echo | openssl s_client -servername "$domain" -connect "$domain:443" 2>/dev/null | openssl x509 -noout -dates 2>/dev/null | grep notAfter | cut -d= -f2)
    
    if [ -n "$EXPIRY" ]; then
        # Convert to timestamp for calculation
        EXPIRY_TIMESTAMP=$(date -d "$EXPIRY" +%s 2>/dev/null)
        NOW_TIMESTAMP=$(date +%s)
        DAYS_LEFT=$(( (EXPIRY_TIMESTAMP - NOW_TIMESTAMP) / 86400 ))
        
        echo "   📅 Expires: $EXPIRY"
        
        if [ "$DAYS_LEFT" -gt 30 ]; then
            echo "   ✅ Status: Good ($DAYS_LEFT days remaining)"
        elif [ "$DAYS_LEFT" -gt 7 ]; then
            echo "   ⚠️  Status: Warning ($DAYS_LEFT days remaining)"
        elif [ "$DAYS_LEFT" -gt 0 ]; then
            echo "   🚨 Status: Critical ($DAYS_LEFT days remaining)"
        else
            echo "   ❌ Status: EXPIRED!"
        fi
    else
        echo "   ❌ Status: Certificate check failed"
    fi
    echo ""
done

echo "📋 Automatic Renewal Status:"
echo "   ⏰ Scheduled: Daily at 2:00 AM and 2:00 PM"
echo "   📝 Log file: /var/log/ssl-renewal.log"

if [ -f /var/log/ssl-renewal.log ]; then
    echo "   📊 Last renewal attempt:"
    tail -n 5 /var/log/ssl-renewal.log | sed 's/^/      /'
fi

echo ""
echo "💡 Commands:"
echo "   ./renew-ssl.sh          - Manual renewal"
echo "   crontab -l              - View scheduled renewals"
echo "   tail -f /var/log/ssl-renewal.log - Monitor renewal logs"