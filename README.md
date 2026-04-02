# 🚀 BM Agency Website

> Modern, responsive business website built with Next.js 16, TypeScript, and Tailwind CSS

[![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)](https://www.docker.com/)

## 🌐 Live Website

**Production**: [https://bmmc.vn/dich-vu-xay-dung-website/](https://bmmc.vn/dich-vu-xay-dung-website/)

## ✨ Features

### 🎨 **Modern Design**

- **Glassmorphism UI** - Stunning glass effects and gradients
- **Parallax Scrolling** - Smooth animated backgrounds with star particles
- **Responsive Design** - Mobile-first approach, works on all devices
- **GSAP Animations** - Professional scroll-triggered animations
- **Lucide React Icons** - Consistent and beautiful iconography

### 🛠 **Technical Excellence**

- **Next.js 16 with Turbopack** - Latest React framework with optimized bundling
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **WordPress Integration** - Custom API endpoints for blog content
- **Performance Optimized** - React Compiler ready, useMemo optimizations

### 🚀 **Deployment Ready**

- **Docker Support** - Production-ready containerization
- **aaPanel Integration** - VPS deployment with control panel
- **Nginx Configuration** - Reverse proxy and SSL support
- **PM2 Process Management** - Production process monitoring
- **Health Checks** - Container monitoring and auto-restart

### 🎯 **Business Features**

- **Hero Section** - Compelling landing page with call-to-actions
- **Services Portfolio** - Showcase of company services
- **Project Gallery** - Horizontal scrolling project showcase
- **Blog Integration** - WordPress blog posts with featured images
- **Contact Forms** - Lead generation and customer inquiries
- **Pricing Tables** - Service pricing and packages

## 🚀 **Quick Start**

### Prerequisites

- Node.js 18+ and npm
- Docker (for containerized deployment)
- Git

### Development

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/bm-agency-website.git
cd bm-agency-website

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configurations

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the website.

### Docker Development

```bash
# Build and run with Docker
npm run docker:test

# For production build
npm run docker:build
npm run docker:run
```

## 🌐 **Deployment**

### Docker + aaPanel VPS

1. **Configure deployment:**

   ```bash
   # Edit deploy-docker.sh
   VPS_USER="your_username"
   VPS_HOST="your_domain.com"
   VPS_PATH="/www/wwwroot/your_project"
   ```

2. **Deploy to production:**

   ```bash
   # Build and deploy
   npm run docker:deploy

   # Monitor deployment
   npm run docker:monitor
   ```

3. **Configure aaPanel reverse proxy:**
   - Add site: `your_domain.com`
   - Reverse proxy: `http://127.0.0.1:3001`
   - Proxy directory: `/dich-vu-xay-dung-website`
   - Enable SSL certificate

## 🔧 **Available Scripts**

| Script                   | Description              |
| :----------------------- | :----------------------- |
| `npm run dev`            | Start development server |
| `npm run build`          | Build for production     |
| `npm run start`          | Start production server  |
| `npm run lint`           | Run ESLint               |
| `npm run docker:build`   | Build Docker image       |
| `npm run docker:run`     | Run Docker container     |
| `npm run docker:test`    | Build and test locally   |
| `npm run docker:deploy`  | Deploy to VPS            |
| `npm run docker:monitor` | Monitor deployment logs  |

## ⚙️ **Environment Variables**

```bash
# WordPress API
NEXT_PUBLIC_WORDPRESS_API_URL=https://bmmc.vn/wp-json
WORDPRESS_API_USERNAME=your_username
WORDPRESS_API_PASSWORD=your_app_password

# Deployment
NODE_ENV=production
NEXT_PUBLIC_BASE_PATH=/dich-vu-xay-dung-website
```

## 📚 **Documentation**

- [Deployment Guide](AAPANEL-DEPLOYMENT.md) - Complete VPS setup instructions
- [WordPress Integration](WORDPRESS_SELF_HOSTED_SOLUTION.md) - API setup guide

## 📄 **License**

This project is proprietary software owned by **BM Agency**. All rights reserved.

## 📞 **Support**

- **Website**: [https://bmmc.vn](https://bmmc.vn)
- **Email**: info@bmmc.vn

---

<div align="center">

**Built with ❤️ by BM Agency Team**

⭐ Star this repo if you find it helpful!

</div>
