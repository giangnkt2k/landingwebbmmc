import type { NextConfig } from "next";

// Base path cho subdirectory deployment
const basePath = "/dich-vu-xay-dung-website";

const nextConfig: NextConfig = {
  // Cấu hình cho deployment trên subdirectory
  basePath: basePath,
  assetPrefix: basePath,

  // Output configuration cho static export (nếu cần)
  output: "standalone",

  // Trailing slash để tương thích với web server
  trailingSlash: true,

  // Image optimization
  images: {
    unoptimized: false,
    domains: ["bmmc.vn", "localhost"],
  },

  // Compression
  compress: true,

  // PoweredByHeader
  poweredByHeader: false,

  // Generate ETags for better caching
  generateEtags: true,

  // Experimental features
  experimental: {
    optimizeCss: true,
  },
};

export default nextConfig;
