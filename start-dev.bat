@echo off
@echo off
echo ============================================
echo   Abbeville Solidaire - Local Development
echo ============================================
echo.
echo This script runs the applications locally (without Docker)
echo For Docker deployment, use start-docker.bat instead
echo.

echo Starting Strapi CMS...
start "Strapi CMS" cmd /k "cd Site-strapi && npm run develop"

echo Waiting 10 seconds for Strapi to start...
timeout /t 10 /nobreak > nul

echo Starting Next.js Frontend...
start "Next.js Frontend" cmd /k "cd Site && npm run dev"

echo.
echo =====================================
echo Local Development Environment Started!
echo =====================================
echo.
echo Frontend: http://localhost:3000
echo Strapi Admin: http://localhost:1337/admin
echo Strapi API: http://localhost:1337/api
echo.
echo Press any key to exit (apps will continue running)...
pause > nul
