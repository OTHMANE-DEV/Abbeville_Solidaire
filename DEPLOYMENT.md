# Deployment Guide - Debian VM

## 📦 Files to Transfer

Transfer the entire project folder to your Debian VM. The key files and directories are:

```
Abbeville solidaire/
├── Site/                          # Next.js Frontend
│   ├── .env.local                 # Environment variables
│   ├── Dockerfile                 # Frontend container config
│   ├── package.json
│   └── src/                       # Application code
├── Site-strapi/                   # Strapi Backend
│   ├── .tmp/data.db              # SQLite database (IMPORTANT!)
│   ├── public/uploads/           # All uploaded images (IMPORTANT!)
│   ├── Dockerfile                # Strapi container config
│   ├── config/                   # Strapi configuration
│   └── src/                      # Content types and API
├── docker-compose.yml            # Main orchestration file
├── nginx.conf                    # Reverse proxy configuration
└── DEPLOYMENT.md                 # This file
```

## 🚀 Prerequisites on Debian VM

Make sure your Debian VM has:

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Install Docker Compose
sudo apt install docker-compose-plugin -y

# Verify installation
docker --version
docker compose version
```

## 🔧 Deployment Steps

1. **Transfer files using MobaXterm**
   - Copy the entire "Abbeville solidaire" folder to `/home/$USER/abbeville-solidaire/`

2. **Set proper permissions**
   ```bash
   cd /home/$USER/abbeville-solidaire/
   sudo chown -R $USER:$USER .
   chmod +x Site/Dockerfile Site-strapi/Dockerfile
   ```

3. **Update environment for production**
   ```bash
   # Edit Site/.env.local if needed
   nano Site/.env.local
   ```

4. **Build and start the application**
   ```bash
   # Make sure you're in the project directory
   cd /home/$USER/abbeville-solidaire/
   
   # Build and start all services
   docker compose up --build -d
   ```

5. **Verify deployment**
   ```bash
   # Check all containers are running
   docker compose ps
   
   # Check logs
   docker compose logs -f
   ```

6. **Access the application**
   - Frontend: `http://your-vm-ip/`
   - Strapi Admin: `http://your-vm-ip/admin`
   - API: `http://your-vm-ip/api/`

## 🔑 Default Credentials

- **Email**: admin@abbevillesolidaire.fr
- **Password**: AdminPass123!

## 🛠 Useful Commands

```bash
# Stop all services
docker compose down

# Restart all services
docker compose restart

# View logs
docker compose logs strapi
docker compose logs frontend
docker compose logs nginx

# Update and rebuild
docker compose down
docker compose up --build -d

# Backup database
cp Site-strapi/.tmp/data.db Site-strapi/.tmp/data.db.backup

# Check container status
docker compose ps
```

## 🌐 Domain Configuration (Optional)

If you want to use a domain name:

1. **Update nginx configuration** in `nginx.conf`
2. **Add SSL/TLS** with Let's Encrypt:
   ```bash
   sudo apt install certbot
   # Follow certbot instructions for your domain
   ```

## 🔍 Troubleshooting

- **Port conflicts**: Make sure port 80 is free
- **Permission issues**: Check file ownership with `ls -la`
- **Database issues**: Verify `Site-strapi/.tmp/data.db` exists
- **Missing images**: Verify `Site-strapi/public/uploads/` contains images

## 📊 System Requirements

- **RAM**: 2GB minimum, 4GB recommended
- **Storage**: 5GB minimum for application + data
- **Network**: Port 80 accessible (or configure different port)
