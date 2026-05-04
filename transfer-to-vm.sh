#!/bin/bash

# Transfer Script - Abbeville Solidaire to Debian VM
# This script will transfer all files from Windows to your Debian VM

# Configuration - UPDATE THESE VALUES
VM_IP="152.53.207.41"           # Your VM IP address
VM_USER="root"                  # Your VM username
VM_TARGET_DIR="/root/abbeville-solidaire"  # Target directory on VM
LOCAL_SOURCE_DIR="."            # Current directory (Abbeville solidaire folder)

echo "🚀 Abbeville Solidaire Transfer Script"
echo "======================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "docker-compose.yml" ]; then
    print_error "docker-compose.yml not found. Please run this script from the 'Abbeville solidaire' directory."
    exit 1
fi

print_status "Source directory: $(pwd)"
print_status "Target VM: $VM_USER@$VM_IP"
print_status "Target directory: $VM_TARGET_DIR"

# Test SSH connection
print_status "Testing SSH connection to VM..."
if ! ssh -o ConnectTimeout=10 -o BatchMode=yes $VM_USER@$VM_IP echo "Connection successful" 2>/dev/null; then
    print_error "Cannot connect to VM. Please check:"
    echo "  - VM IP address: $VM_IP"
    echo "  - VM is running and accessible"
    echo "  - SSH keys are set up or you can authenticate"
    exit 1
fi

print_status "✅ SSH connection successful!"

# Remove existing directory on VM
print_status "Cleaning target directory on VM..."
ssh $VM_USER@$VM_IP "rm -rf $VM_TARGET_DIR"
ssh $VM_USER@$VM_IP "mkdir -p $VM_TARGET_DIR"

# Transfer files
print_status "Transferring files to VM..."
print_warning "This may take a few minutes depending on your connection..."

# Use rsync for efficient transfer with progress
if command -v rsync >/dev/null 2>&1; then
    print_status "Using rsync for transfer..."
    rsync -avz --progress \
        --exclude='.git' \
        --exclude='node_modules' \
        --exclude='.next' \
        --exclude='build' \
        --exclude='dist' \
        ./ $VM_USER@$VM_IP:$VM_TARGET_DIR/
else
    print_status "Using scp for transfer..."
    scp -r \
        -o LogLevel=ERROR \
        ./* $VM_USER@$VM_IP:$VM_TARGET_DIR/
fi

if [ $? -eq 0 ]; then
    print_status "✅ File transfer completed successfully!"
else
    print_error "❌ File transfer failed!"
    exit 1
fi

# Set proper permissions on VM
print_status "Setting proper permissions on VM..."
ssh $VM_USER@$VM_IP "cd $VM_TARGET_DIR && chown -R $VM_USER:$VM_USER . && chmod +x *.sh"

# Verify transfer
print_status "Verifying transfer..."
ssh $VM_USER@$VM_IP "cd $VM_TARGET_DIR && ls -la"

print_status "🎉 Transfer completed successfully!"
echo ""
echo "Next steps:"
echo "1. Connect to your VM: ssh $VM_USER@$VM_IP"
echo "2. Navigate to project: cd $VM_TARGET_DIR"
echo "3. Run deployment: ./deploy.sh"
echo ""
echo "Or run everything in one command:"
echo "ssh $VM_USER@$VM_IP 'cd $VM_TARGET_DIR && ./deploy.sh'"
