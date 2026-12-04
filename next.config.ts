import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: ['127.0.0.1', 'localhost', '10.241.18.12', '172.20.10.13', '*.local', '*.trycloudflare.com'],
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Content-Security-Policy',
            value:
              "frame-ancestors 'self' http://localhost:3000 http://127.0.0.1:3000 http://localhost:3022 http://127.0.0.1:3022 http://10.241.18.12:3000 http://10.241.18.12:3022 http://10.241.18.12:3030 http://172.20.10.13:3000 http://172.20.10.13:3022 https://*.trycloudflare.com",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/holding', destination: '/holding/index.html' },
        { source: '/vault', destination: '/vault/index.html' },
        { source: '/aether', destination: '/aether/index.html' },
        { source: '/spatial-3d', destination: '/spatial-3d/index.html' },
        { source: '/parallax-3d', destination: '/parallax-3d/index.html' },
        { source: '/cml-wilanow', destination: '/cml-wilanow/index.html' },
        { source: '/ruta', destination: '/ruta/index.html' },
        { source: '/bioelektryczna', destination: '/bioelektryczna/index.html' },
      ],
      afterFiles: [],
      fallback: [
        { source: '/holding/:path((?!assets/|.*\\.).*)', destination: '/holding/index.html' },
        { source: '/vault/:path((?!assets/|.*\\.).+)', destination: '/vault/index.html' },
        { source: '/aether/:path((?!assets/|.*\\.).+)', destination: '/aether/index.html' },
        { source: '/spatial-3d/:path((?!assets/|.*\\.).+)', destination: '/spatial-3d/index.html' },
        { source: '/parallax-3d/:path((?!assets/|.*\\.).+)', destination: '/parallax-3d/index.html' },
        { source: '/cml-wilanow/:path((?!bundle/|.*\\.).+)', destination: '/cml-wilanow/index.html' },
        { source: '/ruta/:path((?!assets/|.*\\.).+)', destination: '/ruta/index.html' },
      ],
    };
  },
};

export default nextConfig;
