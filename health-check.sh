#!/bin/bash

# Health Check Script for Abbeville Solidaire
# Run this to check if all services are working properly

echo "🔍 Abbeville Solidaire Health Check"
echo "=================================="

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check if containers are running
echo -e "\n📦 Container Status:"
docker compose ps

# Check if all expected containers are up
containers_up=$(docker compose ps --filter "status=running" --format "table {{.Service}}" | grep -v SERVICE | wc -l)
if [ "$containers_up" -eq 3 ]; then
    echo -e "${GREEN}✅ All 3 containers are running${NC}"
else
    echo -e "${RED}❌ Only $containers_up/3 containers are running${NC}"
fi

echo -e "\n🌐 Service Health:"

# Test frontend
if curl -s -o /dev/null -w "%{http_code}" http://localhost/ | grep -q "200"; then
    echo -e "${GREEN}✅ Frontend (/) is responding${NC}"
else
    echo -e "${RED}❌ Frontend (/) is not responding${NC}"
fi

# Test Strapi API
if curl -s -o /dev/null -w "%{http_code}" http://localhost/api/actualites | grep -q "200"; then
    echo -e "${GREEN}✅ Strapi API (/api/actualites) is responding${NC}"
else
    echo -e "${RED}❌ Strapi API (/api/actualites) is not responding${NC}"
fi

# Test Strapi Admin
if curl -s -o /dev/null -w "%{http_code}" http://localhost/admin | grep -q "200"; then
    echo -e "${GREEN}✅ Strapi Admin (/admin) is responding${NC}"
else
    echo -e "${RED}❌ Strapi Admin (/admin) is not responding${NC}"
fi

# Test uploads
if curl -s -o /dev/null -w "%{http_code}" http://localhost/uploads/1_e7aeb60ea6.jpg | grep -q "200"; then
    echo -e "${GREEN}✅ File uploads are accessible${NC}"
else
    echo -e "${YELLOW}⚠️ Could not verify file uploads${NC}"
fi

echo -e "\n💾 Data Status:"

# Check database
if [ -f "Site-strapi/.tmp/data.db" ]; then
    db_size=$(du -h "Site-strapi/.tmp/data.db" | cut -f1)
    echo -e "${GREEN}✅ Database exists (${db_size})${NC}"
else
    echo -e "${RED}❌ Database file not found${NC}"
fi

# Check uploads directory
if [ -d "Site-strapi/public/uploads" ]; then
    upload_count=$(find Site-strapi/public/uploads -type f | wc -l)
    echo -e "${GREEN}✅ Uploads directory exists (${upload_count} files)${NC}"
else
    echo -e "${RED}❌ Uploads directory not found${NC}"
fi

echo -e "\n📊 Resource Usage:"
docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}"

echo -e "\n🔗 Access URLs:"
SERVER_IP=$(hostname -I | awk '{print $1}')
echo "  Frontend:    http://$SERVER_IP/"
echo "  Admin:       http://$SERVER_IP/admin"
echo "  API:         http://$SERVER_IP/api/actualites"

echo -e "\n💡 Useful commands:"
echo "  docker compose logs -f      # View logs"
echo "  docker compose restart      # Restart services"
echo "  ./health-check.sh           # Run this check again"
