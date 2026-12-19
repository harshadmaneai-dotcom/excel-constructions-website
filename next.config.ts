import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  trailingSlash: false,
  devIndicators: false,
};

export default nextConfig;
