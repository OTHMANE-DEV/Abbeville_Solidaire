# Abbeville Solidaire - Transfer Script for Windows
# Run this from PowerShell to transfer files to Debian VM

param(
    [Parameter(Mandatory=$true)]
    [string]$VMAddress,
    
    [Parameter(Mandatory=$false)]
    [string]$VMUser = "root",
    
    [Parameter(Mandatory=$false)]
    [string]$TargetPath = "/root/abbeville-solidaire"
)

Write-Host "🚀 Abbeville Solidaire - Transfer to Debian VM" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "docker-compose.yml")) {
    Write-Host "❌ Error: docker-compose.yml not found!" -ForegroundColor Red
    Write-Host "Please run this script from the 'Abbeville solidaire' directory" -ForegroundColor Yellow
    exit 1
}

Write-Host "📋 Transfer Details:" -ForegroundColor Yellow
Write-Host "  VM Address: $VMAddress"
Write-Host "  VM User: $VMUser"  
Write-Host "  Target Path: $TargetPath"
Write-Host ""

# Verify essential files exist
$requiredFiles = @(
    "docker-compose.yml",
    "nginx.conf", 
    "deploy.sh",
    "Site\.env.local",
    "Site-strapi\.tmp\data.db"
)

Write-Host "🔍 Checking required files..." -ForegroundColor Yellow
$allFilesExist = $true

foreach ($file in $requiredFiles) {
    if (Test-Path $file) {
        Write-Host "  ✅ $file" -ForegroundColor Green
    } else {
        Write-Host "  ❌ $file (MISSING)" -ForegroundColor Red
        $allFilesExist = $false
    }
}

if (-not $allFilesExist) {
    Write-Host ""
    Write-Host "❌ Some required files are missing. Please ensure all files are present." -ForegroundColor Red
    exit 1
}

# Count uploads
$uploadsCount = 0
if (Test-Path "Site-strapi\public\uploads") {
    $uploadsCount = (Get-ChildItem "Site-strapi\public\uploads" -File).Count
}

Write-Host "  ✅ Site-strapi\public\uploads ($uploadsCount files)" -ForegroundColor Green
Write-Host ""

# Show file sizes
Write-Host "📊 Key File Sizes:" -ForegroundColor Yellow
$dbFile = Get-Item "Site-strapi\.tmp\data.db"
Write-Host "  Database: $([math]::Round($dbFile.Length/1MB,2)) MB"

if (Test-Path "Site-strapi\public\uploads") {
    $uploadsSize = (Get-ChildItem "Site-strapi\public\uploads" -Recurse -File | Measure-Object -Property Length -Sum).Sum
    Write-Host "  Uploads: $([math]::Round($uploadsSize/1MB,2)) MB"
}

Write-Host ""

# Prepare VM commands
$vmCommands = @"
# Clean and prepare target directory
sudo rm -rf $TargetPath 2>/dev/null || true
mkdir -p $TargetPath
sudo chown -R $VMUser`:$VMUser $TargetPath
echo "✅ Target directory prepared: $TargetPath"
"@

Write-Host "🧹 Step 1: Preparing VM directory..." -ForegroundColor Yellow
Write-Host "Executing on VM: $VMAddress" -ForegroundColor Cyan

# Execute preparation commands on VM
try {
    $vmCommands | ssh "$VMUser@$VMAddress" 'bash -s'
    Write-Host "✅ VM directory prepared successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to prepare VM directory: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Make sure SSH access is working: ssh $VMUser@$VMAddress" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "📤 Step 2: Transferring files..." -ForegroundColor Yellow
Write-Host "This may take a few minutes depending on your connection speed..." -ForegroundColor Cyan

# Use SCP to transfer files
try {
    # Transfer all files and directories
    $scpCommand = "scp -r * $VMUser@$VMAddress`:$TargetPath/"
    Write-Host "Executing: $scpCommand" -ForegroundColor Gray
    
    Invoke-Expression $scpCommand
    
    Write-Host "✅ Files transferred successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ File transfer failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Alternative transfer methods:" -ForegroundColor Yellow
    Write-Host "1. Use MobaXterm drag & drop" -ForegroundColor Cyan
    Write-Host "2. Use WinSCP" -ForegroundColor Cyan  
    Write-Host "3. Manual SCP: scp -r * $VMUser@$VMAddress`:$TargetPath/" -ForegroundColor Cyan
    exit 1
}

Write-Host ""
Write-Host "🔧 Step 3: Setting permissions on VM..." -ForegroundColor Yellow

$permissionCommands = @"
cd $TargetPath
chmod +x deploy.sh health-check.sh vm-prepare.sh
sudo chown -R $VMUser`:$VMUser .
echo "✅ Permissions set successfully"
"@

try {
    $permissionCommands | ssh "$VMUser@$VMAddress" 'bash -s'
    Write-Host "✅ Permissions configured" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Warning: Could not set permissions automatically" -ForegroundColor Yellow
    Write-Host "Run manually on VM: chmod +x $TargetPath/deploy.sh $TargetPath/health-check.sh" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "🎉 Transfer Complete!" -ForegroundColor Green
Write-Host "===================" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next Steps on VM ($VMAddress):" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Connect to your VM:" -ForegroundColor Cyan
Write-Host "   ssh $VMUser@$VMAddress" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Navigate to project:" -ForegroundColor Cyan  
Write-Host "   cd $TargetPath" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Run automated deployment:" -ForegroundColor Cyan
Write-Host "   ./deploy.sh" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Or run manually:" -ForegroundColor Cyan
Write-Host "   docker compose up --build -d" -ForegroundColor Gray
Write-Host ""
Write-Host "5. Check health:" -ForegroundColor Cyan
Write-Host "   ./health-check.sh" -ForegroundColor Gray
Write-Host ""
Write-Host "🌐 After deployment, access your application at:" -ForegroundColor Yellow
Write-Host "   Frontend: http://$VMAddress/" -ForegroundColor Green
Write-Host "   Admin:    http://$VMAddress/admin" -ForegroundColor Green
Write-Host ""
Write-Host "🔑 Default admin credentials:" -ForegroundColor Yellow
Write-Host "   Email:    admin@abbevillesolidaire.fr" -ForegroundColor Green
Write-Host "   Password: AdminPass123!" -ForegroundColor Green
