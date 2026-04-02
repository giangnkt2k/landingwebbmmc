# aaPanel Docker Deployment Guide for BM Agency Website

## 🎯 Overview

Deploy BM Agency Website to **https://bmmc.vn/dich-vu-xay-dung-website/** using Docker containers managed by aaPanel.

## 📋 Prerequisites

### VPS Requirements:

- **Ubuntu/CentOS** server with root access
- **Minimum**: 1GB RAM, 1 CPU, 10GB disk space
- **Recommended**: 2GB RAM, 2 CPU, 20GB disk space
- **aaPanel** installed and configured
- **Docker** & **Docker Compose** installed

### Domain Setup:

- Domain `bmmc.vn` pointed to your VPS IP
- SSL certificate configured (optional but recommended)

## 🛠️ Step 1: VPS Preparation

### 1.1 Install aaPanel (if not already installed):

```bash
# Ubuntu/Debian
wget -O install.sh http://www.aapanel.com/script/install-ubuntu_6.0_en.sh && sudo bash install.sh aapanel

# CentOS
yum install -y wget && wget -O install.sh http://www.aapanel.com/script/install_6.0_en.sh && sh install.sh aapanel
```

### 1.2 Install Docker:

```bash
# Add Docker repository
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Start Docker service
sudo systemctl start docker
sudo systemctl enable docker

# Add current user to docker group
sudo usermod -aG docker $USER
```

### 1.3 Install Docker Compose:

```bash
# Download Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.21.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose

# Make executable
sudo chmod +x /usr/local/bin/docker-compose

# Verify installation
docker-compose --version
```

## 🚀 Step 2: Deploy Website

### 2.1 Update Deployment Configuration:

Edit `deploy-docker.sh` and update these variables:

```bash
VPS_USER="root"                    # Your VPS username
VPS_HOST="bmmc.vn"                # Your domain/IP
VPS_PATH="/www/wwwroot/bm-agency" # aaPanel project path
SSH_KEY_PATH="~/.ssh/id_rsa"      # Your SSH key path
```

### 2.2 Make Deploy Script Executable:

```bash
chmod +x deploy-docker.sh
```

### 2.3 Deploy to VPS:

```bash
# Full deployment (build + test + deploy)
./deploy-docker.sh deploy

# Or step by step:
./deploy-docker.sh build    # Build only
./deploy-docker.sh test     # Build + test locally
./deploy-docker.sh deploy   # Full deployment
```

## ⚙️ Step 3: aaPanel Configuration

### 3.1 Create Website in aaPanel:

1. Login to aaPanel: `http://YOUR_VPS_IP:7800`
2. Go to **Website** > **Add site**
3. Configure:
   - **Domain**: `bmmc.vn`
   - **Document Root**: `/www/wwwroot/bmmc.vn` (existing site path)
   - **PHP Version**: Not needed (Docker handles this)

### 3.2 Configure Reverse Proxy:

1. Go to your site settings: **Website** > **bmmc.vn** > **Settings**
2. Click **Reverse Proxy**
3. **Add Proxy Rule**:
   ```
   Proxy Name: BM Agency Website
   Target URL: http://127.0.0.1:3001
   Proxy Directory: /dich-vu-xay-dung-website
   Send Host: ✅ Enabled
   Send IP: ✅ Enabled
   Send Protocol: ✅ Enabled
   ```
4. **Save** configuration

### 3.3 SSL Certificate (Optional but Recommended):

1. Go to **SSL** tab in site settings
2. Choose your preferred method:
   - **Let's Encrypt**: Free SSL (recommended)
   - **Upload**: Custom certificate
   - **Self-signed**: For testing only
3. **Enable** Force HTTPS

## 🔍 Step 4: Verify Deployment

### 4.1 Check Container Status:

```bash
# SSH to your VPS
ssh root@bmmc.vn

# Navigate to project directory
cd /www/wwwroot/bm-agency

# Check running containers
docker-compose ps

# Check logs
docker-compose logs -f
```

### 4.2 Test Website:

- **Direct Container**: `http://YOUR_VPS_IP:3001/dich-vu-xay-dung-website/`
- **Through Proxy**: `https://bmmc.vn/dich-vu-xay-dung-website/`

### 4.3 Health Check:

```bash
# Test local container
curl http://localhost:3001/dich-vu-xay-dung-website/

# Test through proxy
curl https://bmmc.vn/dich-vu-xay-dung-website/
```

## 📊 Step 5: Monitoring & Management

### 5.1 Container Management:

```bash
# View logs
./deploy-docker.sh monitor

# Restart containers
docker-compose restart

# Stop containers
docker-compose down

# Start containers
docker-compose up -d
```

### 5.2 aaPanel Monitoring:

- **System Status**: Monitor CPU, RAM, Disk usage
- **Process Manager**: View Docker processes
- **Log Files**: Check Nginx access/error logs
- **Security**: Monitor for security events

### 5.3 Performance Optimization:

In aaPanel:

1. **Website** > **Performance** > Enable **Page Caching**
2. **Website** > **Performance** > Enable **Static File Caching**
3. **Website** > **Security** > Configure **Rate Limiting**

## 🛡️ Step 6: Security & Backup

### 6.1 Firewall Configuration:

1. **aaPanel** > **Security** > **Firewall**
2. Allow ports: `22` (SSH), `80` (HTTP), `443` (HTTPS), `7800` (aaPanel)
3. Block unnecessary ports

### 6.2 Automated Backups:

1. **aaPanel** > **Files** > **Backup**
2. Schedule backups for:
   - Website files: `/www/wwwroot/bm-agency`
   - Docker configs: `docker-compose.yml`, `Dockerfile`
3. Store backups offsite (Cloud storage recommended)

## 🔧 Troubleshooting

### Common Issues:

#### Container won't start:

```bash
# Check logs
docker-compose logs bm-agency-website

# Check container status
docker ps -a

# Rebuild container
docker-compose down
docker-compose up -d --build
```

#### Proxy not working:

1. Verify aaPanel reverse proxy configuration
2. Check if port 3001 is accessible: `netstat -tlnp | grep 3001`
3. Test direct container access: `curl http://localhost:3001/dich-vu-xay-dung-website/`

#### SSL issues:

1. Verify domain DNS points to VPS IP
2. Check SSL certificate validity in aaPanel
3. Ensure port 443 is open in firewall

#### Performance issues:

```bash
# Check resource usage
docker stats

# Check system resources
htop

# Optimize Docker
docker system prune -af
```

## 🚀 Deployment Commands Reference

```bash
# Build Docker image only
./deploy-docker.sh build

# Test locally
./deploy-docker.sh test

# Full deployment
./deploy-docker.sh deploy

# Monitor logs
./deploy-docker.sh monitor

# Rollback deployment
./deploy-docker.sh rollback

# Show help
./deploy-docker.sh help
```

## 📞 Support & Maintenance

### Regular Maintenance Tasks:

- **Weekly**: Check logs and system resources
- **Monthly**: Update Docker images and packages
- **Quarterly**: Review security settings and backups

### Performance Monitoring:

- Website response time: `https://bmmc.vn/dich-vu-xay-dung-website/`
- Container resource usage: `docker stats`
- aaPanel dashboard metrics

### Updates & Scaling:

- **Code Updates**: Re-run `./deploy-docker.sh deploy`
- **Resource Scaling**: Increase VPS specs in hosting panel
- **Load Balancing**: Add multiple containers with aaPanel load balancer

---

## ✅ Deployment Checklist

- [ ] VPS with aaPanel installed
- [ ] Docker & Docker Compose installed
- [ ] SSH key access configured
- [ ] Domain DNS configured
- [ ] `deploy-docker.sh` updated with VPS details
- [ ] Successful local test (`./deploy-docker.sh test`)
- [ ] Deployed to VPS (`./deploy-docker.sh deploy`)
- [ ] aaPanel reverse proxy configured
- [ ] SSL certificate enabled
- [ ] Website accessible at `https://bmmc.vn/dich-vu-xay-dung-website/`
- [ ] Monitoring and backups configured

🎉 **Deployment Complete!** Your BM Agency website is now live at **https://bmmc.vn/dich-vu-xay-dung-website/**
