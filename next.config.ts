import type { NextConfig } from 'next';

const STUDIO_URL = process.env.NEXT_PUBLIC_STUDIO_URL || 'http://localhost:3022';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: ['127.0.0.1', 'localhost'],

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 414, 640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },

  async redirects() {
    return [
      { source: '/design-studio', destination: `${STUDIO_URL}/design-studio`, permanent: false },
      { source: '/desingstudio', destination: `${STUDIO_URL}/design-studio`, permanent: false },
      { source: '/aether', destination: `${STUDIO_URL}/aether/`, permanent: false },
      { source: '/aether/:path*', destination: `${STUDIO_URL}/aether/:path*`, permanent: false },
      { source: '/spatial-3d', destination: `${STUDIO_URL}/spatial-3d/`, permanent: false },
      { source: '/spatial-3d/:path*', destination: `${STUDIO_URL}/spatial-3d/:path*`, permanent: false },
      { source: '/parallax-3d', destination: `${STUDIO_URL}/parallax-3d/`, permanent: false },
      { source: '/parallax-3d/:path*', destination: `${STUDIO_URL}/parallax-3d/:path*`, permanent: false },
      { source: '/cml-wilanow', destination: `${STUDIO_URL}/cml-wilanow/`, permanent: false },
      { source: '/cml-wilanow/:path*', destination: `${STUDIO_URL}/cml-wilanow/:path*`, permanent: false },
      { source: '/ruta', destination: `${STUDIO_URL}/ruta/`, permanent: false },
      { source: '/ruta/:path*', destination: `${STUDIO_URL}/ruta/:path*`, permanent: false },
      { source: '/taskkill', destination: `${STUDIO_URL}/taskkill/?map=scalenie-3016`, permanent: false },
      { source: '/taskkill/:path*', destination: `${STUDIO_URL}/taskkill/:path*`, permanent: false },
      { source: '/vault', destination: `${STUDIO_URL}/vault/`, permanent: false },
      { source: '/vault/:path*', destination: `${STUDIO_URL}/vault/:path*`, permanent: false },
      { source: '/admin/chronos', destination: `${STUDIO_URL}/vault/`, permanent: false },
      { source: '/lekarz/chronos', destination: `${STUDIO_URL}/vault/`, permanent: false },
      { source: '/holding', destination: `${STUDIO_URL}/holding`, permanent: false },
      { source: '/holding/:path*', destination: `${STUDIO_URL}/holding/:path*`, permanent: false },
      { source: '/estetyka/aplikacja-bioelektryczna.html', destination: `${STUDIO_URL}/bioelektryczna/index.html`, permanent: false },
      { source: '/bioelektryczna', destination: `${STUDIO_URL}/bioelektryczna/index.html`, permanent: false },
    ];
  },

  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/bmclinic-home.html' },
        { source: '/myskincode-ai', destination: '/myskincode-ai/index.html' },
        { source: '/ai-studio-app', destination: '/ai-studio-app/index.html' },
        { source: '/chomik', destination: '/chomik/index.html' },
        { source: '/sentinel-shield', destination: '/sentinel-shield/index.html' },
        { source: '/sentinel-toolkit', destination: '/sentinel-toolkit/index.html' },
        { source: '/sentinel-pack', destination: '/sentinel-pack/index.html' },
        { source: '/estetyka', destination: '/estetyka/index.html' },
      ],
      afterFiles: [],
      fallback: [
        { source: '/holding/:path((?!assets/|.*\.).*)', destination: '/holding/index.html' },
        { source: '/mcml', destination: '/mcml/index.html' },
        { source: '/mcml/:path*', destination: '/mcml/index.html' },
        { source: '/myskincode-ai/:path((?!bundle/|.*\.).+)', destination: '/myskincode-ai/index.html' },
        { source: '/ai-studio-app/:path((?!bundle/|.*\.).+)', destination: '/ai-studio-app/index.html' },
        { source: '/chomik/:path((?!assets/|.*\.).+)', destination: '/chomik/index.html' },
        { source: '/sentinel-shield/:path((?!assets/|.*\.).+)', destination: '/sentinel-shield/index.html' },
        { source: '/sentinel-toolkit/:path((?!assets/|.*\.).+)', destination: '/sentinel-toolkit/index.html' },
        { source: '/sentinel-pack/:path((?!assets/|.*\.).+)', destination: '/sentinel-pack/index.html' },
        { source: '/estetyka/:path((?!assets/|.*\.).+)', destination: '/estetyka/index.html' },
      ],
    };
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
              "frame-ancestors 'self' http://localhost:3000 http://127.0.0.1:3000 http://localhost:3022 http://127.0.0.1:3022 http://localhost:3500 http://127.0.0.1:3500",
          },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
