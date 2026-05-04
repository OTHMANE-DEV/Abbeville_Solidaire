# Simple PowerShell Transfer Script
param(
    [string]$VmIP = "152.53.207.41",
    [string]$VmUser = "root",
    [string]$VmTargetDir = "/root/abbeville-solidaire"
)

Write-Host "Abbeville Solidaire Transfer Script" -ForegroundColor Green
Write-Host "===================================" -ForegroundColor Green

# Check if we're in the right directory
if (!(Test-Path "docker-compose.yml")) {
    Write-Host "ERROR: docker-compose.yml not found. Run this from the 'Abbeville solidaire' directory." -ForegroundColor Red
    exit 1
}

Write-Host "Source: $(Get-Location)" -ForegroundColor Yellow
Write-Host "Target: $VmUser@$VmIP`:$VmTargetDir" -ForegroundColor Yellow

# Test connection
Write-Host "Testing SSH connection..." -ForegroundColor Cyan
$testCmd = "ssh -o ConnectTimeout=10 $VmUser@$VmIP 'echo Connection OK'"
$result = Invoke-Expression $testCmd 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Cannot connect to VM. Check IP, SSH access, etc." -ForegroundColor Red
    exit 1
}
Write-Host "SSH connection successful!" -ForegroundColor Green

# Clean target directory
Write-Host "Cleaning target directory..." -ForegroundColor Cyan
Invoke-Expression "ssh $VmUser@$VmIP 'rm -rf $VmTargetDir'"
Invoke-Expression "ssh $VmUser@$VmIP 'mkdir -p $VmTargetDir'"

# Transfer files
Write-Host "Transferring files (this may take a few minutes)..." -ForegroundColor Cyan

# Use tar for efficient transfer
Write-Host "Creating archive..." -ForegroundColor Gray
$excludes = @(".git", "node_modules", ".next", "build", "dist")
$tarCmd = "tar --exclude='.git' --exclude='node_modules' --exclude='.next' --exclude='build' --exclude='dist' -czf transfer.tar.gz *"
Invoke-Expression $tarCmd

if (Test-Path "transfer.tar.gz") {
    Write-Host "Uploading archive..." -ForegroundColor Gray
    $scpCmd = "scp transfer.tar.gz $VmUser@$VmIP`:$VmTargetDir/"
    Invoke-Expression $scpCmd
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Extracting on VM..." -ForegroundColor Gray
        Invoke-Expression "ssh $VmUser@$VmIP 'cd $VmTargetDir && tar -xzf transfer.tar.gz && rm transfer.tar.gz'"
        Remove-Item "transfer.tar.gz" -Force
        
        # Set permissions
        Write-Host "Setting permissions..." -ForegroundColor Cyan
        Invoke-Expression "ssh $VmUser@$VmIP 'cd $VmTargetDir && chown -R $VmUser`:$VmUser . && chmod +x *.sh'"
        
        Write-Host "Transfer completed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Yellow
        Write-Host "1. ssh $VmUser@$VmIP" -ForegroundColor White
        Write-Host "2. cd $VmTargetDir" -ForegroundColor White
        Write-Host "3. ./deploy.sh" -ForegroundColor White
        Write-Host ""
        Write-Host "Or run: ssh $VmUser@$VmIP 'cd $VmTargetDir && ./deploy.sh'" -ForegroundColor Cyan
    } else {
        Write-Host "Upload failed!" -ForegroundColor Red
        Remove-Item "transfer.tar.gz" -Force -ErrorAction SilentlyContinue
        exit 1
    }
} else {
    Write-Host "Failed to create archive!" -ForegroundColor Red
    exit 1
}
