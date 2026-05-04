#!/bin/bash

# Vaultwarden Management Script for Abbeville Solidaire

VAULTWARDEN_URL="https://vault.abbeville-solidaire.fr"
COMPOSE_FILE="/root/abbeville-solidaire/docker-compose.yml"

show_help() {
    echo "Vaultwarden Management Script for Abbeville Solidaire"
    echo "====================================================="
    echo ""
    echo "Usage: $0 <command>"
    echo ""
    echo "Commands:"
    echo "  status      - Show Vaultwarden service status"
    echo "  logs        - Show Vaultwarden logs"
    echo "  restart     - Restart Vaultwarden service"
    echo "  stop        - Stop Vaultwarden service"
    echo "  start       - Start Vaultwarden service"
    echo "  backup      - Create backup of Vaultwarden data"
    echo "  restore     - Restore from backup (requires backup file path)"
    echo "  admin-token - Show admin token"
    echo "  health      - Check service health"
    echo "  ssl-status  - Check SSL certificate status"
    echo "  ssl-renew   - Manually renew SSL certificates"
    echo "  help        - Show this help message"
    echo ""
}

show_status() {
    echo "🔍 Vaultwarden Service Status"
    echo "============================="
    
    if docker compose -f "$COMPOSE_FILE" ps vaultwarden | grep -q "Up"; then
        echo "✅ Vaultwarden is running"
        
        # Check if accessible
        if curl -s -o /dev/null -w "%{http_code}" "$VAULTWARDEN_URL" | grep -q "200\|404"; then
            echo "✅ Vaultwarden is accessible at $VAULTWARDEN_URL"
        else
            echo "⚠️  Vaultwarden is running but not accessible externally"
        fi
        
        echo ""
        docker compose -f "$COMPOSE_FILE" ps vaultwarden
    else
        echo "❌ Vaultwarden is not running"
        echo ""
        docker compose -f "$COMPOSE_FILE" ps vaultwarden
    fi
}

show_logs() {
    echo "📋 Vaultwarden Logs (last 50 lines)"
    echo "===================================="
    docker compose -f "$COMPOSE_FILE" logs --tail=50 vaultwarden
}

restart_service() {
    echo "🔄 Restarting Vaultwarden..."
    docker compose -f "$COMPOSE_FILE" restart vaultwarden
    echo "✅ Vaultwarden restarted"
}

stop_service() {
    echo "⏹️  Stopping Vaultwarden..."
    docker compose -f "$COMPOSE_FILE" stop vaultwarden
    echo "✅ Vaultwarden stopped"
}

start_service() {
    echo "▶️  Starting Vaultwarden..."
    docker compose -f "$COMPOSE_FILE" start vaultwarden
    echo "✅ Vaultwarden started"
}

create_backup() {
    BACKUP_DIR="/root/backups/vaultwarden"
    TIMESTAMP=$(date +%Y%m%d_%H%M%S)
    BACKUP_FILE="vaultwarden_backup_$TIMESTAMP.tar.gz"
    
    echo "💾 Creating Vaultwarden backup..."
    
    mkdir -p "$BACKUP_DIR"
    
    # Stop Vaultwarden to ensure consistent backup
    echo "⏹️  Temporarily stopping Vaultwarden for backup..."
    docker compose -f "$COMPOSE_FILE" stop vaultwarden
    
    # Create backup
    docker run --rm \
        -v "$(docker volume inspect abbeville-solidaire_vw-data -f '{{ .Mountpoint }}'):/source:ro" \
        -v "$BACKUP_DIR:/backup" \
        alpine:latest \
        tar czf "/backup/$BACKUP_FILE" -C /source .
    
    # Restart Vaultwarden
    docker compose -f "$COMPOSE_FILE" start vaultwarden
    
    echo "✅ Backup created: $BACKUP_DIR/$BACKUP_FILE"
    echo "📊 Backup size: $(du -h "$BACKUP_DIR/$BACKUP_FILE" | cut -f1)"
}

restore_backup() {
    if [ -z "$2" ]; then
        echo "❌ Please provide backup file path"
        echo "Usage: $0 restore <backup-file-path>"
        exit 1
    fi
    
    BACKUP_FILE="$2"
    
    if [ ! -f "$BACKUP_FILE" ]; then
        echo "❌ Backup file not found: $BACKUP_FILE"
        exit 1
    fi
    
    echo "⚠️  WARNING: This will replace all current Vaultwarden data!"
    echo "Backup file: $BACKUP_FILE"
    echo ""
    read -p "Are you sure you want to continue? (yes/no): " confirm
    
    if [ "$confirm" != "yes" ]; then
        echo "❌ Restore cancelled"
        exit 0
    fi
    
    echo "🔄 Restoring Vaultwarden from backup..."
    
    # Stop Vaultwarden
    docker compose -f "$COMPOSE_FILE" stop vaultwarden
    
    # Restore data
    docker run --rm \
        -v "$(docker volume inspect abbeville-solidaire_vw-data -f '{{ .Mountpoint }}'):/target" \
        -v "$(dirname "$BACKUP_FILE"):/backup:ro" \
        alpine:latest \
        sh -c "rm -rf /target/* && tar xzf /backup/$(basename "$BACKUP_FILE") -C /target"
    
    # Start Vaultwarden
    docker compose -f "$COMPOSE_FILE" start vaultwarden
    
    echo "✅ Restore completed"
}

show_admin_token() {
    echo "🔑 Vaultwarden Admin Token"
    echo "=========================="
    
    if [ -f "/root/abbeville-solidaire/.env" ]; then
        ADMIN_TOKEN=$(grep VAULTWARDEN_ADMIN_TOKEN /root/abbeville-solidaire/.env | cut -d'=' -f2)
        echo "Admin Token: $ADMIN_TOKEN"
        echo ""
        echo "🔧 Admin panel: $VAULTWARDEN_URL/admin"
        echo "💡 Use this token to access the admin panel"
    else
        echo "❌ .env file not found"
    fi
}

check_health() {
    echo "🏥 Vaultwarden Health Check"
    echo "==========================="
    
    # Check if container is running
    if ! docker compose -f "$COMPOSE_FILE" ps vaultwarden | grep -q "Up"; then
        echo "❌ Container is not running"
        return 1
    fi
    
    # Check HTTP response
    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$VAULTWARDEN_URL" || echo "000")
    
    case $HTTP_CODE in
        200|404)
            echo "✅ HTTP: Service responding ($HTTP_CODE)"
            ;;
        000)
            echo "❌ HTTP: Service not reachable"
            ;;
        *)
            echo "⚠️  HTTP: Unexpected response ($HTTP_CODE)"
            ;;
    esac
    
    # Check SSL certificate
    if echo | openssl s_client -connect vault.abbeville-solidaire.fr:443 -servername vault.abbeville-solidaire.fr 2>/dev/null | grep -q "Verify return code: 0"; then
        echo "✅ SSL: Certificate valid"
    else
        echo "⚠️  SSL: Certificate issue"
    fi
    
    # Show resource usage
    echo ""
    echo "📊 Resource Usage:"
    docker stats --no-stream --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}" abbeville-vaultwarden
}

check_ssl_status() {
    echo "🔐 SSL Certificate Status"
    echo "========================"
    
    if [ -x "$(dirname "$COMPOSE_FILE")/check-ssl-status.sh" ]; then
        "$(dirname "$COMPOSE_FILE")/check-ssl-status.sh"
    else
        echo "❌ SSL status script not found"
    fi
}

renew_ssl() {
    echo "🔄 Manual SSL Certificate Renewal"
    echo "================================="
    
    if [ -x "$(dirname "$COMPOSE_FILE")/renew-ssl.sh" ]; then
        "$(dirname "$COMPOSE_FILE")/renew-ssl.sh"
    else
        echo "❌ SSL renewal script not found"
    fi
}

# Main command handling
case "$1" in
    status)
        show_status
        ;;
    logs)
        show_logs
        ;;
    restart)
        restart_service
        ;;
    stop)
        stop_service
        ;;
    start)
        start_service
        ;;
    backup)
        create_backup
        ;;
    restore)
        restore_backup "$@"
        ;;
    admin-token)
        show_admin_token
        ;;
    health)
        check_health
        ;;
    ssl-status)
        check_ssl_status
        ;;
    ssl-renew)
        renew_ssl
        ;;
    help|--help|-h)
        show_help
        ;;
    "")
        echo "❌ No command specified"
        echo ""
        show_help
        exit 1
        ;;
    *)
        echo "❌ Unknown command: $1"
        echo ""
        show_help
        exit 1
        ;;
esac