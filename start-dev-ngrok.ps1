# ============================================================
# start-dev-ngrok.ps1
# Lance Strapi (port 1337) + Next.js (port 3000) + ngrok (les deux)
# Puis affiche les URLs publiques
# ============================================================

$SiteDir   = "$PSScriptRoot\Site"
$StrapiDir = "$PSScriptRoot\Site-strapi"

Write-Host ""
Write-Host "=== Arret des processus existants ===" -ForegroundColor Cyan

# Tuer les processus existants sur les ports 3000 et 1337
$ports = @(3000, 1337)
foreach ($port in $ports) {
    $processPids = (netstat -ano | Select-String ":$port\s") | ForEach-Object {
        ($_ -split '\s+')[-1]
    } | Sort-Object -Unique
    foreach ($processPid in $processPids) {
        if ($processPid -match '^\d+$' -and $processPid -ne '0') {
            Stop-Process -Id ([int]$processPid) -Force -ErrorAction SilentlyContinue
        }
    }
}

# Tuer ngrok
Get-Process -Name "ngrok" -ErrorAction SilentlyContinue | Stop-Process -Force

Start-Sleep -Seconds 1

# ============================================================
Write-Host "=== Demarrage de Strapi (port 1337) ===" -ForegroundColor Cyan
$strapiProcess = Start-Process -FilePath "cmd.exe" `
    -ArgumentList "/k", "cd /d `"$StrapiDir`" && npm run develop" `
    -WindowStyle Normal `
    -PassThru
Write-Host "Strapi PID: $($strapiProcess.Id)"

# ============================================================
Write-Host "=== Demarrage de ngrok (tunnels site + strapi) ===" -ForegroundColor Cyan
$ngrokProcess = Start-Process -FilePath "ngrok" `
    -ArgumentList "start", "--all" `
    -WindowStyle Minimized `
    -PassThru
Write-Host "ngrok PID: $($ngrokProcess.Id)"

# Attendre que ngrok soit pret (jusqu a 15s)
Write-Host "Attente de ngrok..." -ForegroundColor Yellow
$ngrokReady = $false
for ($i = 0; $i -lt 15; $i++) {
    Start-Sleep -Seconds 1
    try {
        $tunnels = Invoke-RestMethod -Uri "http://localhost:4040/api/tunnels" -ErrorAction Stop
        if ($tunnels.tunnels.Count -ge 2) {
            $ngrokReady = $true
            break
        }
    } catch {
        # Pas encore pret
    }
}

if (-not $ngrokReady) {
    Write-Host "ATTENTION: ngrok n est pas encore pret. Verifiez la fenetre ngrok." -ForegroundColor Red
    exit 1
}

# Recuperer les URLs
$tunnels = Invoke-RestMethod -Uri "http://localhost:4040/api/tunnels"

$siteUrl   = ($tunnels.tunnels | Where-Object { $_.name -eq "site"   } | Select-Object -First 1).public_url
$strapiUrl = ($tunnels.tunnels | Where-Object { $_.name -eq "strapi" } | Select-Object -First 1).public_url

if (-not $siteUrl)   { $siteUrl   = ($tunnels.tunnels | Where-Object { $_.config.addr -match "3000" })[0].public_url }
if (-not $strapiUrl) { $strapiUrl = ($tunnels.tunnels | Where-Object { $_.config.addr -match "1337" })[0].public_url }

Write-Host ""
Write-Host "URLs ngrok detectees:" -ForegroundColor Green
Write-Host "  Site   : $siteUrl"
Write-Host "  Strapi : $strapiUrl"

# ============================================================
# Ecrire NEXT_PUBLIC_STRAPI_URL dans Site/.env.local
# On garde localhost:1337 car le proxy Next.js s'en charge
Write-Host ""
Write-Host "=== Ecriture de Site/.env.local ===" -ForegroundColor Cyan

$envContent = "NEXT_PUBLIC_STRAPI_URL=http://localhost:1337`nSTRAPI_API_URL=http://localhost:1337"
[System.IO.File]::WriteAllText("$SiteDir\.env.local", $envContent)
Write-Host "Site/.env.local : Strapi = http://localhost:1337 (proxy Next.js active)"

# ============================================================
Write-Host "=== Demarrage de Next.js (port 3000) ===" -ForegroundColor Cyan
$nextProcess = Start-Process -FilePath "cmd.exe" `
    -ArgumentList "/k", "cd /d `"$SiteDir`" && npm run dev" `
    -WindowStyle Normal `
    -PassThru
Write-Host "Next.js PID: $($nextProcess.Id)"

# ============================================================
Write-Host ""
Write-Host "============================================" -ForegroundColor Green
Write-Host "  SITE PUBLIC   : $siteUrl" -ForegroundColor Green
Write-Host "  STRAPI PUBLIC : $strapiUrl" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""
Write-Host "Attendez ~30s que Strapi et Next.js demarrent." -ForegroundColor Yellow
Write-Host "Envoyez ce lien a Stephanie et Xavier : $siteUrl" -ForegroundColor Yellow
Write-Host ""
Write-Host "Appuyez sur une touche pour fermer ce terminal (les serveurs continuent)..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
