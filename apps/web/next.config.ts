import type { NextConfig } from 'next';

const config: NextConfig = {
  transpilePackages: ['@backlayr/ui', '@backlayr/tokens'],
};

export default config;
