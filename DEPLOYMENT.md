# 🚀 BM Agency Website - VPS Deployment Guide

Deploy your BM Agency website to VPS với domain: `https://bmmc.vn/dich-vu-xay-dung-website/`

## 📋 Prerequisites

### Local Machine:

- Node.js 18+ và npm
- Git
- SSH access tới VPS

### VPS Server:

- Ubuntu/CentOS với sudo access
- Nginx web server
- SSL certificate cho bmmc.vn
- Node.js 18+ và npm
- PM2 (optional, for process management)

## 🛠️ Setup Instructions

### 1. Chuẩn bị VPS Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 (for process management)
sudo npm install -g pm2

# Create application directory
sudo mkdir -p /var/www/bmmc.vn/dich-vu-xay-dung-website
sudo chown -R $USER:www-data /var/www/bmmc.vn/dich-vu-xay-dung-website

# Create log directory
sudo mkdir -p /var/log/bm-agency
sudo chown -R $USER:www-data /var/log/bm-agency
```

### 2. Cấu hình SSL & Nginx

```bash
# Backup existing nginx config
sudo cp /etc/nginx/sites-available/default /etc/nginx/sites-available/default.backup

# Copy nginx configuration
sudo cp nginx.conf /etc/nginx/sites-available/bmmc.vn-website

# Enable site
sudo ln -s /etc/nginx/sites-available/bmmc.vn-website /etc/nginx/sites-enabled/

# Test nginx configuration
sudo nginx -t

# Reload nginx
sudo systemctl reload nginx
```

### 3. Configure Environment Variables

```bash
# Copy production environment file
cp .env.production /var/www/bmmc.vn/dich-vu-xay-dung-website/.env.production

# Edit with your actual values
nano /var/www/bmmc.vn/dich-vu-xay-dung-website/.env.production
```

### 4. Deploy từ Local Machine

```bash
# Make deploy script executable
chmod +x deploy.sh

# Update deploy.sh with your VPS details
nano deploy.sh

# Update these variables:
REMOTE_USER="your_vps_username"
REMOTE_HOST="bmmc.vn"

# Run deployment
npm run deploy:production
```

### 5. Setup PM2 (Optional - for Node.js server mode)

```bash
# On VPS server
cd /var/www/bmmc.vn/dich-vu-xay-dung-website

# Start with PM2
pm2 start ecosystem.config.js --env production

# Save PM2 configuration
pm2 save

# Setup PM2 startup script
pm2 startup
sudo env PATH=$PATH:/usr/bin /usr/lib/node_modules/pm2/bin/pm2 startup systemd -u $USER --hp $HOME
```

## 🔧 Manual Deployment Process

Nếu script tự động không hoạt động, bạn có thể deploy thủ công:

```bash
# 1. Build project locally
npm install
npm run build:production

# 2. Create tarball
tar -czf bm-agency-website.tar.gz .next/standalone .next/static public

# 3. Copy to server
scp bm-agency-website.tar.gz user@bmmc.vn:/tmp/

# 4. Extract on server
ssh user@bmmc.vn
cd /var/www/bmmc.vn/dich-vu-xay-dung-website
tar -xzf /tmp/bm-agency-website.tar.gz

# 5. Start application
NODE_ENV=production node server.js
```

## 🌍 Domain Configuration

Website sẽ accessible tại: `https://bmmc.vn/dich-vu-xay-dung-website/`

### URL Structure:

- Homepage: `https://bmmc.vn/dich-vu-xay-dung-website/`
- Assets: `https://bmmc.vn/dich-vu-xay-dung-website/_next/static/...`
- Images: `https://bmmc.vn/dich-vu-xay-dung-website/images/...`

## 📊 Monitoring & Maintenance

### Check Application Status

```bash
# PM2 status
pm2 status

# Application logs
pm2 logs bm-agency-website

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Update Application

```bash
# Run deployment script again
npm run deploy:production

# Or restart PM2
pm2 restart bm-agency-website
```

## 🚨 Troubleshooting

### Common Issues:

1. **404 Error on subdirectory**
   - Check nginx configuration
   - Verify basePath in next.config.ts
   - Check file permissions

2. **Static assets not loading**
   - Verify assetPrefix configuration
   - Check nginx asset handling rules

3. **Build fails**
   - Verify Node.js version (18+)
   - Check dependencies in package.json
   - Clear .next directory and rebuild

4. **Permission denied**
   ```bash
   sudo chown -R $USER:www-data /var/www/bmmc.vn/dich-vu-xay-dung-website
   sudo chmod -R 755 /var/www/bmmc.vn/dich-vu-xay-dung-website
   ```

## 📞 Support

Nếu gặp vấn đề trong quá trình deployment, check:

1. Nginx error logs: `/var/log/nginx/error.log`
2. Application logs: `pm2 logs`
3. System logs: `journalctl -u nginx`

## 🎉 Success!

Sau khi deployment thành công, website sẽ accessible tại:
**https://bmmc.vn/dich-vu-xay-dung-website/**

Congratulations! 🚀
