import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static HTML export: the site is plain files, so it can be hosted for free
  // and never "sleeps" like a server would.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
};

export default nextConfig;
