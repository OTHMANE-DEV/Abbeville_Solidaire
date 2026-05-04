@echo off
echo Starting Abbeville Solidaire - Docker Environment...
echo.

echo Checking if Docker is running...
docker version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker is not running!
    echo Please start Docker Desktop and try again.
    echo.
    pause
    exit /b 1
)

echo Building and starting containers...
docker-compose up --build -d

if %errorlevel% neq 0 (
    echo ERROR: Failed to start containers!
    echo Check the logs above for details.
    echo.
    pause
    exit /b 1
)

echo.
echo Waiting for services to start...
timeout /t 15 /nobreak > nul

echo.
echo =====================================
echo Docker Environment Started!
echo =====================================
echo.
echo Website: http://localhost
echo Strapi Admin: http://localhost/admin  
echo Strapi API: http://localhost/api
echo.
echo Useful commands:
echo - Stop: docker-compose down
echo - Logs: docker-compose logs -f
echo - Rebuild: docker-compose up --build -d
echo.
echo Press any key to exit...
pause > nul
