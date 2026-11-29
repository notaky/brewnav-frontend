import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    const base = process.env.API_BASE_URL?.replace(/\/+$/, '');
    if (!base)
      throw new Error('API_BASE_URL must point to the Rails /api/v1 endpoint');

    return [{ source: '/api/:path*', destination: `${base}/:path*` }];
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
