#!/bin/bash

echo "🚀 Setting up HTTPS for abbeville-solidaire.fr"

# Step 1: Create a temporary nginx config for initial SSL cert generation
echo "📝 Creating temporary nginx configuration for SSL certificate generation..."

# Create temporary nginx config without SSL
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

        # Temporary: serve the app on HTTP during certificate generation
        location / {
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
            proxy_pass http://strapi/api/;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        location ~ ^/(content-manager|content-type-builder|content-releases|i18n|upload|users-permissions|email|documentation)/ {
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
            proxy_pass http://strapi/upload;
            proxy_http_version 1.1;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_request_buffering off;
        }

        location /uploads/ {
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

echo "🔄 Step 1: Starting services with temporary HTTP-only configuration..."

# Backup original nginx config and use temporary one
cp nginx.conf nginx.conf.backup
cp nginx-temp.conf nginx.conf

# Start services with temporary config
docker compose down
docker compose up -d nginx strapi frontend

echo "⏳ Waiting for services to be ready..."
sleep 30

echo "🔐 Step 2: Generating SSL certificate..."

# Run certbot to get certificate
docker compose run --rm certbot

echo "🔍 Checking if certificate was generated successfully..."

# Check if certificates exist
if docker compose exec nginx ls -la /etc/letsencrypt/live/abbeville-solidaire.fr/ 2>/dev/null; then
    echo "✅ SSL certificate generated successfully!"
    
    echo "🔄 Step 3: Switching to HTTPS configuration..."
    
    # Restore the full nginx config with HTTPS
    cp nginx.conf.backup nginx.conf
    
    # Restart nginx with HTTPS config
    docker compose restart nginx
    
    echo "🎉 Setup complete! Your site should now be available at:"
    echo "   🌐 https://abbeville-solidaire.fr"
    echo "   🔒 HTTPS is enabled with automatic redirect from HTTP"
    
    # Clean up temporary files
    rm nginx-temp.conf nginx.conf.backup
    
else
    echo "❌ SSL certificate generation failed!"
    echo "Please check that:"
    echo "  1. Your domain abbeville-solidaire.fr points to this server's IP ($(curl -s ifconfig.me))"
    echo "  2. Ports 80 and 443 are open and accessible from the internet"
    echo "  3. No other services are using these ports"
    
    # Restore original config
    cp nginx.conf.backup nginx.conf
    rm nginx-temp.conf nginx.conf.backup
    
    echo "Restoring original configuration..."
    docker compose restart nginx
fi