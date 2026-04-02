#!/bin/bash

# =================================
# BM Agency Website Deployment Script
# Deploy to VPS with subdirectory: /dich-vu-xay-dung-website/
# =================================

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="bm-agency-website"
REMOTE_USER="your_vps_user"
REMOTE_HOST="bmmc.vn"
REMOTE_PATH="/var/www/bmmc.vn/dich-vu-xay-dung-website"
BUILD_PATH="./out"
SUBDIRECTORY="/dich-vu-xay-dung-website"

echo -e "${BLUE}🚀 Starting deployment for BM Agency Website...${NC}"
echo -e "${YELLOW}Target: https://bmmc.vn/dich-vu-xay-dung-website/${NC}"

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Pre-deployment checks
echo -e "\n${YELLOW}📋 Pre-deployment checks...${NC}"

# Check if Node.js is installed
if ! command_exists node; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    exit 1
fi

# Check if npm is installed  
if ! command_exists npm; then
    echo -e "${RED}❌ npm is not installed${NC}"
    exit 1
fi

# Check if rsync is installed (for deployment)
if ! command_exists rsync; then
    echo -e "${RED}❌ rsync is not installed. Please install it first.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ All dependencies check passed${NC}"

# Install dependencies
echo -e "\n${YELLOW}📦 Installing dependencies...${NC}"
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Dependencies installed successfully${NC}"
else
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    exit 1
fi

# Build the application
echo -e "\n${YELLOW}🔨 Building application...${NC}"
npm run build
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Build completed successfully${NC}"
else
    echo -e "${RED}❌ Build failed${NC}"
    exit 1
fi

# Create deployment directory on remote server
echo -e "\n${YELLOW}📁 Preparing remote directory...${NC}"
ssh -o StrictHostKeyChecking=no $REMOTE_USER@$REMOTE_HOST "
    # Create directory if it doesn't exist
    sudo mkdir -p $REMOTE_PATH
    
    # Set proper ownership
    sudo chown -R $REMOTE_USER:www-data $REMOTE_PATH
    
    # Set proper permissions
    sudo chmod -R 755 $REMOTE_PATH
    
    echo 'Remote directory prepared successfully'
"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Remote directory prepared${NC}"
else
    echo -e "${RED}❌ Failed to prepare remote directory${NC}"
    exit 1
fi

# Deploy files to server
echo -e "\n${YELLOW}🚚 Deploying files to server...${NC}"

# Backup existing deployment (if exists)
ssh $REMOTE_USER@$REMOTE_HOST "
    if [ -d '$REMOTE_PATH.backup' ]; then
        sudo rm -rf $REMOTE_PATH.backup
    fi
    if [ -d '$REMOTE_PATH' ]; then
        sudo cp -r $REMOTE_PATH $REMOTE_PATH.backup
        echo 'Backup created successfully'
    fi
"

# Sync files using rsync
rsync -avz --delete \
    --exclude='.git' \
    --exclude='node_modules' \
    --exclude='.env*' \
    .next/standalone/ $REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/

# Copy static files
rsync -avz --delete \
    .next/static/ $REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/.next/static/

# Copy public files  
if [ -d "public" ]; then
    rsync -avz --delete \
        public/ $REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/public/
fi

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Files deployed successfully${NC}"
else
    echo -e "${RED}❌ Failed to deploy files${NC}"
    exit 1
fi

# Set proper permissions on remote server
echo -e "\n${YELLOW}🔐 Setting proper permissions...${NC}"
ssh $REMOTE_USER@$REMOTE_HOST "
    # Set ownership
    sudo chown -R $REMOTE_USER:www-data $REMOTE_PATH
    
    # Set directory permissions
    sudo find $REMOTE_PATH -type d -exec chmod 755 {} \;
    
    # Set file permissions
    sudo find $REMOTE_PATH -type f -exec chmod 644 {} \;
    
    # Make server.js executable if it exists
    if [ -f $REMOTE_PATH/server.js ]; then
        sudo chmod +x $REMOTE_PATH/server.js
    fi
    
    echo 'Permissions set successfully'
"

# Restart web server (nginx/apache)
echo -e "\n${YELLOW}🔄 Restarting web server...${NC}"
ssh $REMOTE_USER@$REMOTE_HOST "
    # Test nginx configuration first
    sudo nginx -t
    
    if [ \$? -eq 0 ]; then
        # Reload nginx if config is valid
        sudo systemctl reload nginx
        echo 'Nginx reloaded successfully'
    else
        echo 'Nginx configuration error - please check manually'
    fi
"

# Test deployment
echo -e "\n${YELLOW}🧪 Testing deployment...${NC}"
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" "https://bmmc.vn/dich-vu-xay-dung-website/")

if [ "$RESPONSE" = "200" ]; then
    echo -e "${GREEN}✅ Website is accessible and responding correctly${NC}"
else
    echo -e "${YELLOW}⚠️ Website returned HTTP $RESPONSE - please check manually${NC}"
fi

# Deployment summary
echo -e "\n${GREEN}🎉 Deployment completed successfully!${NC}"
echo -e "${BLUE}Website URL: https://bmmc.vn/dich-vu-xay-dung-website/${NC}"
echo -e "${BLUE}Deployment Path: $REMOTE_PATH${NC}"
echo -e "${BLUE}Build Time: $(date)${NC}"

# Clean up local build files (optional)
read -p "$(echo -e ${YELLOW}Do you want to clean up local build files? [y/N]: ${NC})" -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    rm -rf .next/
    echo -e "${GREEN}✅ Local build files cleaned up${NC}"
fi

echo -e "\n${GREEN}🚀 Happy coding! Your website is now live!${NC}"