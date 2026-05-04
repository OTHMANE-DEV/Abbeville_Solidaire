# Pre-Transfer Checklist

## ✅ Files Ready for Transfer

Before copying to your Debian VM, verify these files are present and configured:

### Essential Configuration Files
- [ ] `docker-compose.yml` - Container orchestration
- [ ] `nginx.conf` - Reverse proxy configuration  
- [ ] `Site/.env.local` - Frontend environment variables
- [ ] `Site/Dockerfile` - Frontend container build
- [ ] `Site-strapi/Dockerfile` - Strapi container build

### Critical Data Files  
- [ ] `Site-strapi/.tmp/data.db` - SQLite database (1MB+)
- [ ] `Site-strapi/public/uploads/` - Image uploads directory (142+ files)
- [ ] `Site-strapi/src/api/` - Content type definitions

### Application Code
- [ ] `Site/src/` - Next.js frontend code
- [ ] `Site-strapi/src/` - Strapi backend code
- [ ] `Site-strapi/config/` - Strapi configuration

### Documentation
- [ ] `DEPLOYMENT.md` - Deployment guide
- [ ] `deploy.sh` - Automated deployment script

## 🔍 Pre-Transfer Verification

Run these commands to verify everything is working before transfer:

```powershell
# Verify containers are running
docker-compose ps

# Test API endpoints
Invoke-WebRequest -Uri "http://localhost/api/actualites" | Select-Object StatusCode
Invoke-WebRequest -Uri "http://localhost/admin" | Select-Object StatusCode

# Check database size
Get-ChildItem "Site-strapi\.tmp\data.db" | Select-Object Name, Length

# Count uploaded files
(Get-ChildItem "Site-strapi\public\uploads" -File).Count
```

Expected results:
- All containers should be "Up"
- API should return StatusCode 200
- Admin should return StatusCode 200  
- Database should be ~1MB
- Uploads should have 140+ files

## 📦 What to Copy via MobaXterm

Copy the entire folder structure:
```
Abbeville solidaire/
├── Site/
├── Site-strapi/
├── docker-compose.yml
├── nginx.conf
├── DEPLOYMENT.md
├── deploy.sh
└── PRE_TRANSFER_CHECKLIST.md (this file)
```

## 🎯 Next Steps on Debian VM

1. Install Docker and Docker Compose
2. Copy files to `/home/$USER/abbeville-solidaire/`
3. Make deploy script executable: `chmod +x deploy.sh`
4. Run deployment: `./deploy.sh`
