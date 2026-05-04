#!/bin/bash

# SSL Certificate Renewal Script for Abbeville Solidaire
# Handles renewal of certificates including vault.abbeville-solidaire.fr

LOG_FILE="/var/log/ssl-renewal.log"
PROJECT_DIR="/root/abbeville-solidaire"

# Function to log with timestamp
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

log "🔄 Starting SSL certificate renewal process..."

cd "$PROJECT_DIR" || {
    log "❌ Failed to change to project directory: $PROJECT_DIR"
    exit 1
}

# Check if services are running
if ! docker compose ps --quiet nginx >/dev/null 2>&1; then
    log "❌ Docker services are not running"
    exit 1
fi

log "📋 Current certificate status:"
docker compose exec nginx openssl x509 -in /etc/letsencrypt/live/abbeville-solidaire.fr/fullchain.pem -noout -dates 2>/dev/null | tee -a "$LOG_FILE" || log "⚠️ Could not read current certificate"

# Attempt renewal
log "🔄 Attempting certificate renewal..."
if docker compose run --rm certbot renew --quiet; then
    log "✅ Certificate renewal successful"
    
    # Test nginx configuration before reload
    if docker compose exec nginx nginx -t >/dev/null 2>&1; then
        log "✅ Nginx configuration test passed"
        
        # Reload nginx to use renewed certificates
        if docker compose exec nginx nginx -s reload >/dev/null 2>&1; then
            log "✅ Nginx reloaded successfully"
            
            # Verify all services are still running
            if docker compose ps --quiet nginx vaultwarden strapi frontend >/dev/null 2>&1; then
                log "✅ All services are running normally"
                log "🎉 SSL certificate renewal completed successfully!"
            else
                log "⚠️ Some services may not be running after renewal"
                docker compose ps | tee -a "$LOG_FILE"
            fi
        else
            log "❌ Failed to reload nginx"
            exit 1
        fi
    else
        log "❌ Nginx configuration test failed"
        docker compose exec nginx nginx -t 2>&1 | tee -a "$LOG_FILE"
        exit 1
    fi
else
    log "⚠️ Certificate renewal was not needed or failed"
    # Check if renewal was actually needed
    RENEWAL_OUTPUT=$(docker compose run --rm certbot renew --dry-run 2>&1)
    if echo "$RENEWAL_OUTPUT" | grep -q "not yet due for renewal"; then
        log "ℹ️ Certificates are not yet due for renewal"
        exit 0
    else
        log "❌ Certificate renewal failed"
        echo "$RENEWAL_OUTPUT" | tee -a "$LOG_FILE"
        exit 1
    fi
fi

log "📋 Updated certificate status:"
docker compose exec nginx openssl x509 -in /etc/letsencrypt/live/abbeville-solidaire.fr/fullchain.pem -noout -dates 2>/dev/null | tee -a "$LOG_FILE" || log "⚠️ Could not read renewed certificate"