# PowerShell Transfer Script - Abbeville Solidaire to Debian VM
# Run this from PowerShell in the "Abbeville solidaire" directory

param(
    [string]$VmIP = "152.53.207.41",
    [string]$VmUser = "root", 
    [string]$VmTargetDir = "/root/abbeville-solidaire"
)

Write-Host "🚀 Abbeville Solidaire Transfer Script" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Green
Write-Host ""

# Check if we're in the right directory
if (!(Test-Path "docker-compose.yml")) {
    Write-Host "❌ docker-compose.yml not found. Please run this script from the 'Abbeville solidaire' directory." -ForegroundColor Red
    exit 1
}

Write-Host "📁 Source directory: $(Get-Location)" -ForegroundColor Yellow
Write-Host "🖥️  Target VM: $VmUser@$VmIP" -ForegroundColor Yellow  
Write-Host "📂 Target directory: $VmTargetDir" -ForegroundColor Yellow
Write-Host ""

# Test SSH connection
Write-Host "🔌 Testing SSH connection to VM..." -ForegroundColor Cyan
try {
    $testResult = ssh -o ConnectTimeout=10 -o BatchMode=yes "$VmUser@$VmIP" "echo 'Connection successful'" 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ SSH connection successful!" -ForegroundColor Green
    } else {
        throw "Connection failed"
    }
} catch {
    Write-Host "❌ Cannot connect to VM. Please check:" -ForegroundColor Red
    Write-Host "  - VM IP address: $VmIP" -ForegroundColor Red
    Write-Host "  - VM is running and accessible" -ForegroundColor Red
    Write-Host "  - SSH keys are set up or you can authenticate" -ForegroundColor Red
    exit 1
}

# Clean target directory on VM
Write-Host "🧹 Cleaning target directory on VM..." -ForegroundColor Cyan
ssh "$VmUser@$VmIP" "rm -rf $VmTargetDir"
ssh "$VmUser@$VmIP" "mkdir -p $VmTargetDir"

# Transfer files using SCP
Write-Host "📤 Transferring files to VM..." -ForegroundColor Cyan
Write-Host "⏳ This may take a few minutes depending on your connection..." -ForegroundColor Yellow
Write-Host ""

# Get list of items to transfer (exclude unnecessary directories)
$itemsToTransfer = Get-ChildItem -Path "." | Where-Object { 
    $_.Name -notmatch '^(\.git|node_modules|\.next|build|dist)$' 
}

$totalItems = $itemsToTransfer.Count
$currentItem = 0

foreach ($item in $itemsToTransfer) {
    $currentItem++
    $percentage = [math]::Round(($currentItem / $totalItems) * 100, 1)
    Write-Host "[$percentage%] Transferring: $($item.Name)" -ForegroundColor Gray
    
    if ($item.PSIsContainer) {
        # Transfer directory recursively
        scp -r "$($item.FullName)" "$VmUser@${VmIP}:$VmTargetDir/" 2>$null
    } else {
        # Transfer file
        scp "$($item.FullName)" "$VmUser@${VmIP}:$VmTargetDir/" 2>$null
    }
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to transfer: $($item.Name)" -ForegroundColor Red
        exit 1
    }
}

Write-Host ""
Write-Host "✅ File transfer completed successfully!" -ForegroundColor Green

# Set proper permissions on VM
Write-Host "🔐 Setting proper permissions on VM..." -ForegroundColor Cyan
ssh "$VmUser@$VmIP" "cd $VmTargetDir; chown -R ${VmUser}:${VmUser} ."
ssh "$VmUser@$VmIP" "cd $VmTargetDir; chmod +x *.sh"

# Verify transfer
Write-Host "🔍 Verifying transfer..." -ForegroundColor Cyan
$verification = ssh "$VmUser@$VmIP" "cd $VmTargetDir; ls -la"
Write-Host $verification

Write-Host ""
Write-Host "🎉 Transfer completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Connect to your VM: ssh $VmUser@$VmIP" -ForegroundColor White
Write-Host "2. Navigate to project: cd $VmTargetDir" -ForegroundColor White  
Write-Host "3. Run deployment: ./deploy.sh" -ForegroundColor White
Write-Host ""
Write-Host "Or run everything in one command:" -ForegroundColor Yellow
Write-Host "ssh $VmUser@$VmIP 'cd $VmTargetDir; ./deploy.sh'" -ForegroundColor White
