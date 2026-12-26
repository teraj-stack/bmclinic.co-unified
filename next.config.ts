import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: ['127.0.0.1', 'localhost', '10.241.18.12', '172.20.10.13', '*.local', '*.trycloudflare.com'],

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 414, 640, 750, 828, 1080, 1200, 1920, 2560, 3840],
    qualities: [75, 85, 90, 95],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },

  // Studio redirects (:3022) are handled dynamically in middleware.ts to preserve LAN/team hostnames
  async redirects() {
    return [
      { source: '/desingstudio', destination: '/design-studio', permanent: true },
      { source: '/polityka', destination: '/polityka-prywatnosci', permanent: true },
      { source: '/teleporady', destination: '/e-wizyty', permanent: true },
      { source: '/lp/zylaki-naczynka', destination: '/lp/flebologia', permanent: true },
      { source: '/chirurgia-ogolna', destination: '/uslugi/chirurgia-ogolna', permanent: true },
      { source: '/rezerwacja/chirurgia', destination: '/rezerwacja/chirurgia-ogolna', permanent: true },
      { source: '/uslugi/medycyna-estetyczna', destination: '/medycyna-estetyczna', permanent: true },
      { source: '/uslugi/proktologia', destination: '/proktologia', permanent: true },
      { source: '/uslugi/zylaki-naczynka', destination: '/flebologia', permanent: true },
      { source: '/estetyka/Twoj%20problem.dc.html', destination: '/twoj-problem', permanent: true },
      { source: '/estetyka/Twoj problem.dc.html', destination: '/twoj-problem', permanent: true },
    ];
  },

  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/bmclinic-home.html' },
        { source: '/ikonki', destination: '/ikony' },
        { source: '/ikona', destination: '/ikony' },
        { source: '/icons', destination: '/ikony' },
        { source: '/ikony-spolecznosciowe', destination: '/ikony' },
        { source: '/myskincode-ai', destination: '/myskincode-ai/index.html' },
        { source: '/ai-studio-app', destination: '/ai-studio-app/index.html' },
        { source: '/sentinel-shield', destination: '/sentinel-shield/index.html' },
        { source: '/sentinel-toolkit', destination: '/sentinel-toolkit/index.html' },
        { source: '/sentinel-pack', destination: '/sentinel-pack/index.html' },
        { source: '/estetyka', destination: '/estetyka/index.html' },
      ],
      afterFiles: [],
      fallback: [
        { source: '/mcml', destination: '/mcml/index.html' },
        { source: '/mcml/:path*', destination: '/mcml/index.html' },
        { source: '/myskincode-ai/:path((?!bundle/|.*\.).+)', destination: '/myskincode-ai/index.html' },
        { source: '/ai-studio-app/:path((?!bundle/|.*\.).+)', destination: '/ai-studio-app/index.html' },
        { source: '/sentinel-shield/:path((?!assets/|.*\.).+)', destination: '/sentinel-shield/index.html' },
        { source: '/sentinel-toolkit/:path((?!assets/|.*\.).+)', destination: '/sentinel-toolkit/index.html' },
        { source: '/sentinel-pack/:path((?!assets/|.*\.).+)', destination: '/sentinel-pack/index.html' },
        { source: '/estetyka/:path((?!assets/|.*\.).+)', destination: '/estetyka/index.html' },
      ],
    };
  },

  async headers() {
    const isProd = process.env.NODE_ENV === 'production';
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(self), microphone=(self), geolocation=(), payment=(self)',
          },
          ...(isProd
            ? [
                {
                  key: 'Strict-Transport-Security',
                  value: 'max-age=63072000; includeSubDomains; preload',
                },
              ]
            : []),
          {
            key: 'Content-Security-Policy',
            value: isProd
              ? "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests"
              : "frame-ancestors 'self' http://localhost:3000 http://127.0.0.1:3000 http://localhost:3022 http://127.0.0.1:3022 http://localhost:3500 http://127.0.0.1:3500 http://10.241.18.12:3000 http://10.241.18.12:3022 http://10.241.18.12:3030 http://172.20.10.13:3000 http://172.20.10.13:3022 https://*.trycloudflare.com; object-src 'none'",
          },
        ],
      },
      ...(process.env.NODE_ENV === 'production'
        ? [{
            source: '/_next/static/(.*)',
            headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
          }]
        : [{
            source: '/_next/static/(.*)',
            headers: [{ key: 'Cache-Control', value: 'no-store, must-revalidate' }],
          }]),
    ];
  },
};

export default nextConfig;
