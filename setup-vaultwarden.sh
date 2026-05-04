#!/bin/bash

echo "🔐 Setting up Vaultwarden (Bitwarden alternative) for Abbeville Solidaire"
echo "======================================================================"

# Check if DNS is configured
echo "🔍 Checking DNS configuration for vault.abbeville-solidaire.fr..."
VAULT_IP=$(dig +short vault.abbeville-solidaire.fr)
SERVER_IP=$(curl -4 -s ifconfig.me)

if [ -z "$VAULT_IP" ]; then
    echo "❌ DNS not configured for vault.abbeville-solidaire.fr"
    echo "Please add an A record pointing vault.abbeville-solidaire.fr to $SERVER_IP"
    exit 1
elif [ "$VAULT_IP" != "$SERVER_IP" ]; then
    echo "⚠️  DNS configured but pointing to $VAULT_IP instead of $SERVER_IP"
    echo "Please update the A record to point to $SERVER_IP"
    exit 1
else
    echo "✅ DNS correctly configured!"
fi

echo ""
echo "🚀 Step 1: Stopping existing services..."
docker compose down

echo ""
echo "🔄 Step 2: Updating SSL certificate to include vault subdomain..."

# Create temporary nginx config for SSL generation
echo "📝 Creating temporary nginx configuration..."
cat > nginx-temp.conf << 'EOF'
events {
    worker_connections 1024;
}

http {
    client_max_body_size 50M;
    
    upstream frontend {
        server frontend:3000;
    }

    upstream strapi {
        server strapi:1337;
    }

    server {
        listen 80;
        server_name abbeville-solidaire.fr www.abbeville-solidaire.fr vault.abbeville-solidaire.fr;

        # Let's Encrypt ACME challenge
        location /.well-known/acme-challenge/ {
            root /var/www/certbot;
        }

        # Temporary: serve the main app on HTTP during certificate generation
        location / {
            if ($host = vault.abbeville-solidaire.fr) {
                return 444;  # Reject connections to vault during setup
            }
            proxy_pass http://frontend;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
        }

        location /admin {
            if ($host = vault.abbeville-solidaire.fr) {
                return 444;
            }
            proxy_pass http://strapi/admin;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
        }

        location /api/ {
            if ($host = vault.abbeville-solidaire.fr) {
                return 444;
            }
            proxy_pass http://strapi/api/;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        location ~ ^/(content-manager|content-type-builder|content-releases|i18n|upload|users-permissions|email|documentation)/ {
            if ($host = vault.abbeville-solidaire.fr) {
                return 444;
            }
            proxy_pass http://strapi;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
        }

        location /upload {
            if ($host = vault.abbeville-solidaire.fr) {
                return 444;
            }
            proxy_pass http://strapi/upload;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_request_buffering off;
        }

        location /uploads/ {
            if ($host = vault.abbeville-solidaire.fr) {
                return 444;
            }
            proxy_pass http://strapi/uploads/;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
}
EOF

# Backup and use temporary config
cp nginx.conf nginx.conf.backup
cp nginx-temp.conf nginx.conf

echo "⏳ Starting services for SSL certificate generation..."
docker compose up -d nginx strapi frontend
sleep 30

echo "🔐 Generating SSL certificate for vault.abbeville-solidaire.fr..."
docker compose run --rm certbot

# Check if certificate was generated successfully
if docker compose exec nginx ls -la /etc/letsencrypt/live/abbeville-solidaire.fr/ 2>/dev/null | grep -q "cert.pem"; then
    echo "✅ SSL certificate generated successfully!"
    
    echo "🔄 Step 3: Restoring full configuration and starting all services..."
    cp nginx.conf.backup nginx.conf
    rm nginx-temp.conf nginx.conf.backup
    
    # Start all services including Vaultwarden
    docker compose up -d
    
    echo "⏳ Waiting for services to be ready..."
    sleep 45
    
    # Check if Vaultwarden is running
    if docker compose ps vaultwarden | grep -q "Up"; then
        echo ""
        echo "🎉 Vaultwarden setup complete!"
        echo "=============================="
        echo "🌐 Access your Bitwarden vault at: https://vault.abbeville-solidaire.fr"
        echo "🔧 Admin panel: https://vault.abbeville-solidaire.fr/admin"
        echo "🔑 Admin token (save this securely):"
        echo "    $(grep VAULTWARDEN_ADMIN_TOKEN .env | cut -d'=' -f2)"
        echo ""
        echo "📱 Next steps:"
        echo "1. Visit https://vault.abbeville-solidaire.fr to verify it's working"
        echo "2. Create your first user account"
        echo "3. Configure your Bitwarden apps to use: https://vault.abbeville-solidaire.fr"
        echo "4. Access admin panel if needed for user management"
        echo ""
        echo "🔒 Security notes:"
        echo "- Signups are disabled by default"
        echo "- Use invitations to add new users"
        echo "- Admin token is required for admin panel access"
        
    else
        echo "❌ Vaultwarden failed to start. Check logs:"
        docker compose logs vaultwarden
    fi
    
else
    echo "❌ SSL certificate generation failed!"
    echo "Please check:"
    echo "  1. DNS is properly configured (vault.abbeville-solidaire.fr → $SERVER_IP)"
    echo "  2. Ports 80 and 443 are open and accessible"
    echo "  3. No other services are using these ports"
    
    # Restore original config
    if [ -f nginx.conf.backup ]; then
        cp nginx.conf.backup nginx.conf
        rm nginx-temp.conf nginx.conf.backup
    fi
    
    echo "Restoring services..."
    docker compose restart nginx strapi frontend
fi