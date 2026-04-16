import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow server-side fetch to external URLs without restrictions
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000'],
    },
  },
  // Headers for iframe security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Allow our own pages to load in iframes (for preview)
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
