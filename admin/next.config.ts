import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(process.cwd(), '..') },
  transpilePackages: ['@openwarnde/shared'],
};

export default nextConfig;
