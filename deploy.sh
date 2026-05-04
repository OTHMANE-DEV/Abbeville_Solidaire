#!/bin/bash

# Abbeville Solidaire - Debian VM Deployment Script
# Run this script after transferring files to your Debian VM

set -e

echo "🚀 Starting Abbeville Solidaire deployment..."

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
    echo "Run: curl -fsSL https://get.docker.com -o get-docker.sh && sudo sh get-docker.sh"
    exit 1
fi

# Check if Docker Compose is available
if ! docker compose version &> /dev/null; then
    print_error "Docker Compose is not available. Please install docker-compose-plugin."
    echo "Run: sudo apt install docker-compose-plugin -y"
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "docker-compose.yml" ]; then
    print_error "docker-compose.yml not found. Please run this script from the project root directory."
    exit 1
fi

print_status "Checking required files..."

# Check essential files exist
required_files=(
    "docker-compose.yml"
    "nginx.conf"
    "Site/Dockerfile"
    "Site-strapi/Dockerfile"
    "Site/.env.local"
    "Site-strapi/.tmp/data.db"
)

for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        print_error "Required file missing: $file"
        exit 1
    fi
done

print_status "All required files found!"

# Check if uploads directory exists
if [ ! -d "Site-strapi/public/uploads" ]; then
    print_warning "Uploads directory not found. Creating empty directory..."
    mkdir -p Site-strapi/public/uploads
fi

# Set proper permissions
print_status "Setting proper permissions..."
sudo chown -R $USER:$USER .
chmod +x Site/Dockerfile Site-strapi/Dockerfile

# Stop any existing containers
print_status "Stopping any existing containers..."
docker compose down 2>/dev/null || true

# Build and start the application
print_status "Building and starting containers..."
docker compose up --build -d

# Wait a moment for containers to start
print_status "Waiting for containers to initialize..."
sleep 10

# Check if containers are running
print_status "Checking container status..."
if docker compose ps | grep -q "Up"; then
    print_status "✅ Containers are running!"
    
    # Display container status
    docker compose ps
    
    echo ""
    print_status "🎉 Deployment successful!"
    
    # Initialisation automatique des documentations Strapi
    print_status "🔧 Initialisation des documentations Strapi..."
    if [ -f "./post-deploy.sh" ]; then
        ./post-deploy.sh || print_warning "L'initialisation des documentations a échoué, vous pouvez la faire manuellement"
    fi
    
    echo ""
    echo "Access your application:"
    echo "  Frontend: http://$(hostname -I | awk '{print $1}')/"
    echo "  Admin:    http://$(hostname -I | awk '{print $1}')/admin"
    echo ""
    echo "Default admin credentials:"
    echo "  Email:    admin@abbevillesolidaire.fr"
    echo "  Password: AdminAbbeville2025!"
    echo ""
    echo "Useful commands:"
    echo "  docker compose logs -f          # View logs"
    echo "  docker compose restart          # Restart all services"  
    echo "  docker compose down             # Stop all services"
    echo "  ./post-deploy.sh                # Re-initialize documentations"
    
else
    print_error "❌ Some containers failed to start!"
    echo ""
    print_status "Container status:"
    docker compose ps
    echo ""
    print_status "Logs:"
    docker compose logs --tail=20
    exit 1
fi
