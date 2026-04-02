#!/bin/bash

# =================================================================
# BM Agency Website - Docker Deployment Script for aaPanel VPS 
# Deploy to: https://bmmc.vn/dich-vu-xay-dung-website/
# =================================================================

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
PROJECT_NAME="bm-agency"
CONTAINER_NAME="bm-agency-website"
IMAGE_NAME="bm-agency-website:latest"
HOST_PORT="3001"
CONTAINER_PORT="3000"

# VPS Configuration (update these with your details)
VPS_USER="root"                    # ← Update with your VPS username
VPS_HOST="bmmc.vn"                # ← Your domain/IP
VPS_PATH="/www/wwwroot/bm-agency" # ← aaPanel project path
SSH_KEY_PATH="~/.ssh/id_rsa"      # ← Your SSH key path

# Functions
print_header() {
    echo -e "${BLUE}$1${NC}"
    echo "=================================================="
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if Docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    print_success "Docker is available"
}

# Build Docker image
build_image() {
    print_header "Building Docker Image"
    
    echo "Building $IMAGE_NAME..."
    if docker build -t $IMAGE_NAME .; then
        print_success "Docker image built successfully"
    else
        print_error "Failed to build Docker image"
        exit 1
    fi
}

# Test Docker container locally
test_local() {
    print_header "Testing Container Locally"
    
    echo "Starting container for local testing..."
    docker run -d --name ${CONTAINER_NAME}-test -p 3002:3000 $IMAGE_NAME
    
    echo "Waiting for container to be ready..."
    sleep 10
    
    # Health check
    if curl -f http://localhost:3002/dich-vu-xay-dung-website > /dev/null 2>&1; then
        print_success "Local test passed - Container is working"
    else
        print_warning "Local test failed - Check container logs"
        docker logs ${CONTAINER_NAME}-test
    fi
    
    # Cleanup test container
    docker stop ${CONTAINER_NAME}-test
    docker rm ${CONTAINER_NAME}-test
    
    print_success "Local testing completed"
}

# Deploy to VPS with aaPanel
deploy_to_vps() {
    print_header "Deploying to VPS with aaPanel"
    
    echo "Preparing deployment files..."
    
    # Create deployment directory on VPS
    ssh -i $SSH_KEY_PATH $VPS_USER@$VPS_HOST "mkdir -p $VPS_PATH"
    
    # Copy project files to VPS
    echo "Uploading project files..."
    rsync -avz --delete \
        --exclude 'node_modules' \
        --exclude '.next' \
        --exclude '.git' \
        --exclude '*.log' \
        -e "ssh -i $SSH_KEY_PATH" \
        . $VPS_USER@$VPS_HOST:$VPS_PATH/
    
    # Deploy on VPS
    ssh -i $SSH_KEY_PATH $VPS_USER@$VPS_HOST << EOF
        cd $VPS_PATH
        
        echo "🔄 Deploying BM Agency Website with Docker..."
        
        # Stop existing containers
        docker-compose down || true
        
        # Remove old images (optional - comment out to keep cache)
        # docker rmi $IMAGE_NAME || true
        
        # Build and start containers
        docker-compose up -d --build
        
        # Wait for services to be ready
        echo "⏳ Waiting for services to start..."
        sleep 20
        
        # Health check
        if docker-compose ps | grep -q "Up"; then
            echo "✅ Deployment successful!"
            echo "🌐 Website available at: https://bmmc.vn/dich-vu-xay-dung-website/"
        else
            echo "❌ Deployment failed - checking logs..."
            docker-compose logs
            exit 1
        fi
        
        # Show container status
        echo "📊 Container Status:"
        docker-compose ps
        
        # Show resource usage
        echo "💾 Resource Usage:"
        docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}"
EOF

    if [ $? -eq 0 ]; then
        print_success "VPS Deployment completed successfully!"
        print_success "Website is now live at: https://bmmc.vn/dich-vu-xay-dung-website/"
    else
        print_error "VPS Deployment failed"
        exit 1
    fi
}

# Setup aaPanel reverse proxy (instructions)
setup_aapanel_proxy() {
    print_header "aaPanel Reverse Proxy Setup Instructions"
    
    echo "🔧 Manual setup required in aaPanel:"
    echo "1. Go to Website > Add Site"
    echo "2. Domain: bmmc.vn"
    echo "3. Go to Site Settings > Reverse Proxy"
    echo "4. Add proxy rule:"
    echo "   - Proxy Name: BM Agency Website"
    echo "   - Target URL: http://127.0.0.1:$HOST_PORT"
    echo "   - Proxy Directory: /dich-vu-xay-dung-website"
    echo "   - Enable: Send Host, Send IP, Send Protocol"
    echo "5. Certificate: Enable SSL if available"
    
    print_warning "Complete these steps in aaPanel after deployment"
}

# Monitoring and logs
monitor_deployment() {
    print_header "Monitoring Deployment"
    
    ssh -i $SSH_KEY_PATH $VPS_USER@$VPS_HOST << EOF
        cd $VPS_PATH
        
        echo "📊 Real-time Logs (Ctrl+C to exit):"
        docker-compose logs -f --tail=50
EOF
}

# Rollback function
rollback() {
    print_header "Rolling Back Deployment"
    
    ssh -i $SSH_KEY_PATH $VPS_USER@$VPS_HOST << EOF
        cd $VPS_PATH
        
        echo "🔄 Rolling back to previous version..."
        docker-compose down
        
        # Restore from backup (if available)
        if [ -d "backup/" ]; then
            cp -r backup/* .
            docker-compose up -d --build
            echo "✅ Rollback completed"
        else
            echo "❌ No backup available for rollback"
        fi
EOF
}

# Main deployment function
main() {
    print_header "BM Agency Website - Docker Deployment"
    
    case "${1:-deploy}" in
        "build")
            check_docker
            build_image
            ;;
        "test")
            check_docker
            build_image
            test_local
            ;;
        "deploy")
            check_docker
            build_image
            test_local
            deploy_to_vps
            setup_aapanel_proxy
            ;;
        "monitor")
            monitor_deployment
            ;;
        "rollback")
            rollback
            ;;
        "help"|"--help"|"-h")
            echo "Usage: $0 [command]"
            echo ""
            echo "Commands:"
            echo "  build      Build Docker image only"
            echo "  test       Build and test locally"
            echo "  deploy     Full deployment (default)"
            echo "  monitor    Show deployment logs"
            echo "  rollback   Rollback to previous version"
            echo "  help       Show this help message"
            echo ""
            echo "Environment setup required:"
            echo "  - Update VPS_USER, VPS_HOST in this script"
            echo "  - Ensure SSH key access to VPS"
            echo "  - Docker and docker-compose on VPS"
            echo "  - aaPanel reverse proxy configuration"
            ;;
        *)
            print_error "Unknown command: $1"
            echo "Use '$0 help' for available commands"
            exit 1
            ;;
    esac
}

# Execute main function
main "$@"